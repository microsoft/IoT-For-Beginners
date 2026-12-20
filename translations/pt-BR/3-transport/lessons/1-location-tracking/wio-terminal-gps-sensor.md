# Ler dados de GPS - Wio Terminal

Nesta parte da lição, você adicionará um sensor GPS ao Wio Terminal e lerá os valores dele.

## Hardware

O Wio Terminal precisa de um sensor GPS.

O sensor que você usará é um [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Esse sensor pode se conectar a vários sistemas GPS para obter uma localização rápida e precisa. O sensor é composto por 2 partes: os componentes eletrônicos principais do sensor e uma antena externa conectada por um fio fino para captar as ondas de rádio dos satélites.

Este é um sensor UART, então envia dados de GPS por UART.

### Conectar o sensor GPS

O sensor GPS Grove pode ser conectado ao Wio Terminal.

#### Tarefa - conectar o sensor GPS

Conecte o sensor GPS.

![Um sensor GPS Grove](../../../../../translated_images/pt-BR/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insira uma das extremidades de um cabo Grove no conector do sensor GPS. Ele só encaixa em uma posição.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra extremidade do cabo Grove ao conector Grove do lado esquerdo do Wio Terminal, olhando para a tela. Esse é o conector mais próximo do botão liga/desliga.

    ![O sensor GPS Grove conectado ao conector do lado esquerdo](../../../../../translated_images/pt-BR/wio-gps-sensor.19fd52b81ce58095.webp)

1. Posicione o sensor GPS de modo que a antena acoplada tenha visibilidade do céu, de preferência perto de uma janela aberta ou ao ar livre. É mais fácil obter um sinal nítido quando não há nada obstruindo a antena.

1. Agora você pode conectar o Wio Terminal ao computador.

1. O sensor GPS tem 2 LEDs: um LED azul que pisca quando os dados são transmitidos e um LED verde que pisca a cada segundo ao receber dados dos satélites. Certifique-se de que o LED azul esteja piscando ao ligar o Wio Terminal. Após alguns minutos, o LED verde piscará; caso contrário, talvez seja necessário reposicionar a antena.

## Programar o sensor GPS

Agora o Wio Terminal pode ser programado para usar o sensor GPS conectado.

### Tarefa - programar o sensor GPS

Programe o dispositivo.

1. Crie um novo projeto para Wio Terminal usando o PlatformIO. Dê a este projeto o nome `gps-sensor`. Adicione código à função `setup` para configurar a porta serial.

1. Adicione a seguinte diretiva include no início do arquivo `main.cpp` . Ela inclui um arquivo de cabeçalho com funções para configurar a porta Grove do lado esquerdo para UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Abaixo disso, adicione a seguinte linha de código para declarar uma conexão de porta serial com a porta UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Você precisa adicionar um código para redirecionar alguns manipuladores de sinais internos para essa porta serial. Adicione o seguinte código abaixo da declaração `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Na função `setup` abaixo, onde a porta `Serial` é configurada, configure a porta serial UART com o seguinte código:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Abaixo deste código, na função `setup` , adicione o seguinte código para conectar o pino Grove à porta serial:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Adicione a seguinte função antes da função `loop` para enviar os dados de GPS ao monitor serial:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Na função `loop` , adicione o seguinte código para ler da porta serial UART e imprimir a saída no monitor serial:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Este código lê da porta serial UART. A função `readStringUntil` lê até encontrar um caractere terminador, neste caso, uma quebra de linha. Isso lerá uma sentença NMEA inteira (As sentenças NMEA terminam com um caractere de quebra de linha). Enquanto houver dados disponíveis para leitura na porta serial UART, eles serão lidos e enviados ao monitor serial por meio da função `printGPSData` . Quando não houver mais dados disponíveis para leitura, a função `loop` aguarda 1 segundo (1.000 ms).

1. Compile e carregue o código no Wio Terminal.

1. Depois de carregado, você pode monitorar os dados de GPS usando o monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Você pode encontrar este código na pasta [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 O programa do sensor GPS funcionou corretamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->