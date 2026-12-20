# Capturar uma imagem - Wio Terminal

Nesta parte da lição, vai adicionar uma câmara ao Wio Terminal e capturar imagens com ela.

## Hardware

O Wio Terminal precisa de uma câmara.

A câmara que vai utilizar é uma [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Trata-se de uma câmara de 2 megapíxeis baseada no sensor de imagem OV2640. Comunica através de uma interface SPI para capturar imagens e utiliza I<sup>2</sup>C para configurar o sensor.

## Ligar a câmara

A ArduCam não tem uma tomada Grove; em vez disso, liga-se aos barramentos SPI e I<sup>2</sup>C através dos pinos GPIO do Wio Terminal.

### Tarefa - ligar a câmara

Ligue a câmara.

![Um sensor ArduCam](../../../../../translated_images/pt-PT/arducam.20e4e4cbb2682965.webp)

1. Os pinos na base da ArduCam têm de ser ligados aos pinos GPIO do Wio Terminal. Para encontrar mais facilmente os pinos certos, coloque o autocolante dos pinos GPIO fornecido com o Wio Terminal à volta dos pinos:

    ![O Wio Terminal com o autocolante dos pinos GPIO colocado](../../../../../translated_images/pt-PT/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Utilizando cabos jumper, faça as seguintes ligações:

    | Pino da ArduCAM | Pino do Wio Terminal | Descrição                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Seleção do chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Saída do controlador SPI, entrada do periférico |
    | MISO        | 21 (SPI_MISO)    | Entrada do controlador SPI, saída do periférico |
    | SCK         | 23 (SPI_SCLK)    | Relógio série SPI                        |
    | GND         | 6 (GND)          | Terra - 0 V                             |
    | VCC         | 4 (5V)           | Alimentação de 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Dados série              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Relógio série             |

    ![O Wio Terminal ligado à ArduCam com cabos jumper](../../../../../translated_images/pt-PT/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    As ligações GND e VCC fornecem uma alimentação de 5 V à ArduCam. Esta funciona a 5 V, ao contrário dos sensores Grove, que funcionam a 3 V. A alimentação provém diretamente da ligação USB-C que alimenta o dispositivo.

    > 💁 Na ligação SPI, as etiquetas dos pinos da ArduCam e os nomes dos pinos do Wio Terminal utilizados no código continuam a usar a convenção de nomenclatura antiga. As instruções desta lição utilizarão a nova convenção, exceto quando os nomes dos pinos forem usados no código.

1. Agora pode ligar o Wio Terminal ao computador.

## Programar o dispositivo para ligar à câmara

Agora, o Wio Terminal pode ser programado para utilizar a câmara ArduCAM ligada.

### Tarefa - programar o dispositivo para ligar à câmara

1. Crie um projeto Wio Terminal completamente novo com o PlatformIO. Dê a este projeto o nome `fruit-quality-detector`. Adicione código à `setup` função para configurar a porta série.

1. Adicione código para ligar à rede Wi-Fi, colocando as credenciais da rede num ficheiro chamado `config.h`. Não se esqueça de adicionar as bibliotecas necessárias ao ficheiro `platformio.ini` .

1. A biblioteca ArduCam não está disponível como uma biblioteca Arduino que possa ser instalada a partir do ficheiro `platformio.ini` . Em vez disso, terá de ser instalada a partir do código-fonte disponível na página GitHub do projeto. Pode obtê-lo de uma das seguintes formas:

    * Clonando o repositório de [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Acedendo ao repositório no GitHub em [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) e transferindo o código como um ficheiro zip através do botão **Code** .

1. Só precisa da pasta `ArduCAM` deste código. Copie a pasta inteira para a pasta `lib` do seu projeto.

    > ⚠️ Tem de copiar a pasta inteira, para que o código fique em `lib/ArduCam`. Não copie apenas o conteúdo da pasta `ArduCam` para a pasta `lib` , copie a pasta inteira.

1. O código da biblioteca ArduCam funciona com vários tipos de câmara. O tipo de câmara a utilizar é configurado através de opções do compilador — isto mantém a biblioteca compilada o mais pequena possível, removendo o código das câmaras que não está a utilizar. Para configurar a biblioteca para a câmara OV2640, adicione o seguinte ao fim do ficheiro `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Isto define duas opções do compilador:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Adicione um ficheiro de cabeçalho à pasta `src` com o nome `camera.h`. Este ficheiro conterá o código para comunicar com a câmara. Adicione o seguinte código a este ficheiro:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Este é um código de baixo nível que configura a câmara utilizando as bibliotecas ArduCam e, quando necessário, extrai as imagens através do barramento SPI. Este código é muito específico da ArduCam, por isso não precisa de se preocupar, por agora, com o seu funcionamento.

1. Em `main.cpp`, adicione o seguinte código por baixo das outras instruções `include` para incluir este novo ficheiro e criar uma instância da classe da câmara:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Isto cria uma `Camera` que guarda as imagens como JPEG com uma resolução de 640 por 480. Embora sejam suportadas resoluções superiores (até 3280x2464), o classificador de imagens funciona com imagens muito mais pequenas (227x227) , pelo que não é necessário capturar e enviar imagens maiores.

1. Adicione o seguinte código a seguir para definir uma função que configure a câmara:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Esta `setupCamera` função começa por configurar o pino de seleção do chip SPI (`PIN_SPI_SS`) como alto, fazendo do Wio Terminal o controlador SPI. Em seguida, inicia os barramentos I<sup>2</sup>C e SPI. Por fim, inicializa a classe da câmara, que configura as definições do sensor da câmara e garante que tudo está corretamente ligado.

1. Chame esta função no fim da função `setup` :

    ```cpp
    setupCamera();
    ```

1. Compile e carregue este código e verifique a saída no monitor série. Se vir `Error setting up the camera!` , verifique a cablagem para garantir que todos os cabos ligam os pinos corretos da ArduCam aos pinos GPIO corretos do Wio Terminal e que todos os cabos jumper estão bem encaixados.

## Capturar uma imagem

Agora, o Wio Terminal pode ser programado para capturar uma imagem quando se prime um botão.

### Tarefa - capturar uma imagem

1. Os microcontroladores executam o seu código continuamente, por isso não é fácil desencadear uma ação como tirar uma fotografia sem reagir a um sensor. O Wio Terminal tem botões, pelo que a câmara pode ser configurada para ser acionada por um deles. Adicione o seguinte código ao fim da função `setup` para configurar o botão C ((um dos três botões na parte superior, o mais próximo do interruptor de alimentação)).

    ![O botão C na parte superior, mais próximo do interruptor de alimentação](../../../../../translated_images/pt-PT/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    O modo de `INPUT_PULLUP` inverte essencialmente uma entrada. Por exemplo, normalmente, um botão envia um sinal baixo quando não está premido e um sinal alto quando está premido. Quando está definido como `INPUT_PULLUP`, envia um sinal alto quando não está premido e um sinal baixo quando está premido.

1. Adicione uma função vazia para responder à pressão do botão, antes da função `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Chame esta função no método `loop` quando o botão for premido:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Este código verifica se o botão está premido. Se estiver, a função `buttonPressed` é chamada e o ciclo é interrompido durante 2 segundos. Isto dá tempo para soltar o botão, evitando que uma pressão prolongada seja registada duas vezes.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Adicione o seguinte código à função `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Este código inicia a captura pela câmara chamando `startCapture`. O hardware da câmara não funciona devolvendo os dados quando estes são solicitados; em vez disso, envia-se uma instrução para iniciar a captura e a câmara trabalha em segundo plano para capturar a imagem, convertê-la para JPEG e guardá-la numa memória intermédia local da própria câmara. A chamada `captureReady` verifica então se a captura da imagem terminou.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compile e carregue este código e verifique a saída no monitor série. Sempre que premir o botão C, será capturada uma imagem e verá o tamanho da imagem enviado para o monitor série.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    As imagens terão tamanhos diferentes. São comprimidas como JPEG e o tamanho de um ficheiro JPEG com determinada resolução depende do conteúdo da imagem.

> 💁 Pode encontrar este código na pasta [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Capturou imagens com êxito com o Wio Terminal.

## Opcional - verificar as imagens da câmara utilizando um cartão SD

A forma mais fácil de ver as imagens capturadas pela câmara é guardá-las num cartão SD no Wio Terminal e, em seguida, visualizá-las no computador. Siga este passo se tiver um cartão microSD disponível e uma ranhura para cartões microSD no computador ou um adaptador.

O Wio Terminal só suporta cartões microSD até 16 GB. Se tiver um cartão SD maior, não funcionará.

### Tarefa - verificar as imagens da câmara utilizando um cartão SD

1. Formate um cartão microSD como FAT32 ou exFAT utilizando as aplicações adequadas no computador (Utilitário de Discos no macOS, Explorador de Ficheiros no Windows ou ferramentas de linha de comandos no Linux)

1. Insira o cartão microSD na ranhura logo abaixo do interruptor de alimentação. Certifique-se de que o insere completamente, até ouvir um clique e ficar no lugar. Poderá ter de o empurrar com a unha ou com uma ferramenta fina.

1. Adicione as seguintes instruções include no início do ficheiro `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Adicione a seguinte função antes da função `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Isto configura o cartão SD através do barramento SPI.

1. Chame esta função a partir da função `setup` :

    ```cpp
    setupSDCard();
    ```

1. Adicione o seguinte código acima da função `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Isto define uma variável global para a contagem de ficheiros. É utilizada nos nomes dos ficheiros de imagem para que seja possível capturar várias imagens com nomes de ficheiro incrementais — `1.jpg`, `2.jpg` e assim sucessivamente.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Chame a função `saveToSDCard` a partir da função `buttonPressed` . A chamada deve ser feita **antes de** eliminar a memória intermédia:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compile e carregue este código e verifique a saída no monitor série. Sempre que premir o botão C, será capturada uma imagem e guardada no cartão SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Desligue o Wio Terminal e ejete o cartão microSD, empurrando-o ligeiramente para dentro e largando-o; este saltará para fora. Poderá ter de utilizar uma ferramenta fina para o fazer. Insira o cartão microSD no computador para ver as imagens.

    ![Uma imagem de uma banana capturada com a ArduCam](../../../../../translated_images/pt-PT/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Poderão ser necessárias algumas imagens para que o equilíbrio de brancos da câmara se ajuste. Isto será visível pela cor das imagens capturadas; as primeiras poderão ter cores incorretas. Pode sempre contornar esta situação alterando o código para capturar algumas imagens que serão ignoradas na função `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->