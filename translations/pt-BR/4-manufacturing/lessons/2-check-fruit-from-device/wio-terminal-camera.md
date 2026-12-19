# Capturar uma imagem - Wio Terminal

Nesta parte da lição, você adicionará uma câmera ao Wio Terminal e capturará imagens com ela.

## Hardware

O Wio Terminal precisa de uma câmera.

A câmera que você usará é uma [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). É uma câmera de 2 megapixels baseada no sensor de imagem OV2640. Ela se comunica por uma interface SPI para capturar imagens e usa I<sup>2</sup>C para configurar o sensor.

## Conectar a câmera

A ArduCam não tem um conector Grove; em vez disso, ela se conecta aos barramentos SPI e I<sup>2</sup>C pelos pinos GPIO do Wio Terminal.

### Tarefa - conectar a câmera

Conecte a câmera.

![Um sensor ArduCam](../../../../../translated_images/pt-BR/arducam.20e4e4cbb2682965.webp)

1. Os pinos na base da ArduCam precisam ser conectados aos pinos GPIO do Wio Terminal. Para facilitar a identificação dos pinos corretos, coloque o adesivo dos pinos GPIO que acompanha o Wio Terminal ao redor dos pinos:

    ![O Wio Terminal com o adesivo dos pinos GPIO](../../../../../translated_images/pt-BR/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Usando fios jumper, faça as seguintes conexões:

    | Pino da ArduCAM | Pino do Wio Terminal | Descrição                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Seleção do chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Saída do controlador SPI, entrada do periférico |
    | MISO        | 21 (SPI_MISO)    | Entrada do controlador SPI, saída do periférico |
    | SCK         | 23 (SPI_SCLK)    | Clock serial SPI                        |
    | GND         | 6 (GND)          | Terra - 0 V                             |
    | VCC         | 4 (5V)           | Fonte de alimentação de 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>Dados seriais C              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>Clock serial C             |

    ![O Wio Terminal conectado à ArduCam com fios jumper](../../../../../translated_images/pt-BR/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    As conexões GND e VCC fornecem uma fonte de alimentação de 5 V para a ArduCam. Ela funciona com 5 V, ao contrário dos sensores Grove, que funcionam com 3 V. Essa energia vem diretamente da conexão USB-C que alimenta o dispositivo.

    > 💁 Na conexão SPI, os rótulos dos pinos na ArduCam e os nomes dos pinos do Wio Terminal usados no código ainda seguem a convenção de nomenclatura antiga. As instruções desta lição usarão a nova convenção, exceto quando os nomes dos pinos forem usados no código.

1. Agora você pode conectar o Wio Terminal ao computador.

## Programar o dispositivo para se conectar à câmera

Agora é possível programar o Wio Terminal para usar a câmera ArduCAM conectada.

### Tarefa - programar o dispositivo para se conectar à câmera

1. Crie um novo projeto para o Wio Terminal usando o PlatformIO. Dê a este projeto o nome `fruit-quality-detector`. Adicione o código na `setup` função para configurar a porta serial.

1. Adicione o código para se conectar ao Wi-Fi, colocando suas credenciais de Wi-Fi em um arquivo chamado `config.h`. Não se esqueça de adicionar as bibliotecas necessárias ao arquivo `platformio.ini` .

1. A biblioteca ArduCam não está disponível como uma biblioteca Arduino que possa ser instalada pelo arquivo `platformio.ini` . Em vez disso, será necessário instalá-la a partir do código-fonte disponível na página do GitHub deles. Você pode fazer isso de uma das seguintes maneiras:

    * Clonando o repositório de [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Acessando o repositório no GitHub em [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) e baixando o código como um arquivo ZIP pelo botão **Code** .

1. Você só precisa da pasta `ArduCAM` deste código. Copie a pasta inteira para a pasta `lib` do seu projeto.

    > ⚠️ É preciso copiar a pasta inteira, para que o código fique em `lib/ArduCam`. Não copie apenas o conteúdo da pasta `ArduCam` para a pasta `lib` ; copie a pasta inteira.

1. O código da biblioteca ArduCam funciona com vários tipos de câmera. O tipo de câmera que você quer usar é configurado por meio de flags do compilador — assim, a biblioteca compilada fica o menor possível, removendo o código das câmeras que você não está usando. Para configurar a biblioteca para a câmera OV2640, adicione o seguinte ao final do arquivo `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Isso define duas flags do compilador:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Adicione um arquivo de cabeçalho à pasta `src` chamado `camera.h`. Ele conterá o código para se comunicar com a câmera. Adicione o seguinte código a esse arquivo:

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

    Este é um código de baixo nível que configura a câmera usando as bibliotecas ArduCam e extrai as imagens quando necessário por meio do barramento SPI. Este código é muito específico da ArduCam, então não é preciso se preocupar com o funcionamento dele neste momento.

1. Em `main.cpp`, adicione o seguinte código abaixo das outras instruções `include` para incluir este novo arquivo e criar uma instância da classe da câmera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Isso cria uma `Camera` que salva as imagens como JPEGs com resolução de 640 por 480. Embora haja suporte a resoluções maiores (de até 3280x2464), o classificador de imagens funciona com imagens bem menores (de 227x227) ; portanto, não há necessidade de capturar e enviar imagens maiores.

1. Adicione o seguinte código abaixo para definir uma função que configura a câmera:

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

    Esta `setupCamera` função começa configurando o pino de seleção do chip SPI (`PIN_SPI_SS`) como alto, definindo o Wio Terminal como controlador SPI. Em seguida, inicia os barramentos I<sup>2</sup>C e SPI. Por fim, inicializa a classe da câmera, que configura as definições do sensor e garante que tudo esteja conectado corretamente.

1. Chame esta função no final da `setup` função:

    ```cpp
    setupCamera();
    ```

1. Compile e carregue este código e verifique a saída no monitor serial. Se você vir `Error setting up the camera!` verifique a fiação para garantir que todos os cabos estejam conectados aos pinos corretos da ArduCam e aos pinos GPIO corretos do Wio Terminal, e que todos os fios jumper estejam bem encaixados.

## Capturar uma imagem

Agora é possível programar o Wio Terminal para capturar uma imagem quando um botão for pressionado.

### Tarefa - capturar uma imagem

1. Os microcontroladores executam seu código continuamente, então não é fácil acionar algo como tirar uma foto sem reagir a um sensor. O Wio Terminal tem botões, portanto a câmera pode ser configurada para ser acionada por um deles. Adicione o seguinte código ao final da `setup` função para configurar o botão C (um dos três botões na parte superior, o mais próximo do interruptor de energia).

    ![O botão C na parte superior, mais próximo do interruptor de energia](../../../../../translated_images/pt-BR/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    O modo de `INPUT_PULLUP` basicamente inverte uma entrada. Por exemplo, normalmente um botão enviaria um sinal baixo quando não estivesse pressionado e um sinal alto quando estivesse pressionado. Quando definido como `INPUT_PULLUP`, ele envia um sinal alto quando não está pressionado e um sinal baixo quando está pressionado.

1. Adicione uma função vazia para responder ao pressionamento do botão, antes da `loop` função:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Chame esta função no `loop` método quando o botão for pressionado:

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

    Esta tecla verifica se o botão está pressionado. Se estiver, a função `buttonPressed` é chamada e o loop aguarda por 2 segundos. Isso dá tempo para soltar o botão, evitando que um pressionamento longo seja registrado duas vezes.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Adicione o seguinte código à `buttonPressed` função:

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

    Este código inicia a captura da câmera chamando `startCapture`. O hardware da câmera não funciona retornando os dados quando você os solicita; em vez disso, você envia uma instrução para iniciar a captura, e a câmera trabalha em segundo plano para capturar a imagem, convertê-la em JPEG e armazená-la em um buffer local na própria câmera. A chamada `captureReady` verifica então se a captura da imagem foi concluída.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compile e carregue este código e verifique a saída no monitor serial. Cada vez que você pressionar o botão C, uma imagem será capturada e o tamanho dela será enviado ao monitor serial.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Imagens diferentes terão tamanhos diferentes. Elas são compactadas como JPEGs, e o tamanho de um arquivo JPEG para uma determinada resolução depende do conteúdo da imagem.

> 💁 Você pode encontrar este código na pasta [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Você capturou imagens com sucesso usando o Wio Terminal.

## Opcional - verificar as imagens da câmera usando um cartão SD

A maneira mais fácil de ver as imagens capturadas pela câmera é gravá-las em um cartão SD no Wio Terminal e depois visualizá-las no computador. Faça esta etapa se você tiver um cartão microSD extra e um leitor de cartões microSD no computador, ou um adaptador.

O Wio Terminal só é compatível com cartões microSD de até 16 GB. Se o seu cartão SD tiver capacidade maior, ele não funcionará.

### Tarefa - verificar as imagens da câmera usando um cartão SD

1. Formate um cartão microSD como FAT32 ou exFAT usando os aplicativos apropriados no computador (Utilitário de Disco no macOS, Explorador de Arquivos no Windows ou ferramentas de linha de comando no Linux)

1. Insira o cartão microSD no soquete logo abaixo do interruptor de energia. Empurre-o até o fim, até ouvir um clique e ele ficar encaixado. Talvez seja necessário empurrá-lo com a unha ou com uma ferramenta fina.

1. Adicione as seguintes instruções include no início do arquivo `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Adicione a seguinte função antes da `setup` função:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Isso configura o cartão SD usando o barramento SPI.

1. Chame esta função a partir da `setup` função:

    ```cpp
    setupSDCard();
    ```

1. Adicione o seguinte código acima da `buttonPressed` função:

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

    Isso define uma variável global para a contagem de arquivos. Ela é usada nos nomes dos arquivos de imagem para que várias imagens possam ser capturadas com nomes incrementais - `1.jpg`, `2.jpg` e assim por diante.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Chame a função `saveToSDCard` a partir da função `buttonPressed` . A chamada deve ocorrer **antes de** o buffer ser excluído:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compile e carregue este código e verifique a saída no monitor serial. Cada vez que você pressionar o botão C, uma imagem será capturada e salva no cartão SD.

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

1. Desligue o cartão microSD e ejete-o empurrando-o levemente para dentro e soltando; ele saltará para fora. Talvez seja necessário usar uma ferramenta fina para fazer isso. Insira o cartão microSD no computador para visualizar as imagens.

    ![Uma imagem de uma banana capturada usando a ArduCam](../../../../../translated_images/pt-BR/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Pode ser necessário capturar algumas imagens para que o balanço de branco da câmera se ajuste. Você perceberá isso pela cor das imagens capturadas; as primeiras podem parecer com as cores incorretas. Você pode contornar isso alterando o código para capturar algumas imagens que serão ignoradas na `setup` função.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->