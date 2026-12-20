# Ler dados GPS - Wio Terminal

Nesta parte da lição, vai adicionar um sensor GPS ao Wio Terminal e ler os valores do sensor.

## Hardware

O Wio Terminal precisa de um sensor GPS.

O sensor que vai utilizar é um [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Este sensor pode ligar-se a vários sistemas GPS, para obter uma localização rápida e precisa. O sensor é composto por 2 partes: os componentes eletrónicos principais do sensor e uma antena externa, ligada por um fio fino, para captar as ondas de rádio dos satélites.

Este é um sensor UART, pelo que envia dados GPS através de UART.

### Ligar o sensor GPS

O sensor GPS Grove pode ser ligado ao Wio Terminal.

#### Tarefa - ligar o sensor GPS

Ligue o sensor GPS.

![Um sensor GPS Grove](../../../../../translated_images/pt-PT/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor GPS. Só é possível inseri-la numa posição.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado esquerdo do Wio Terminal, quando olha para o ecrã. Esta é a tomada mais próxima do botão de alimentação.

    ![O sensor GPS Grove ligado à tomada do lado esquerdo](../../../../../translated_images/pt-PT/wio-gps-sensor.19fd52b81ce58095.webp)

1. Posicione o sensor GPS de modo que a antena ligada tenha visibilidade do céu, idealmente junto a uma janela aberta ou no exterior. É mais fácil obter um sinal mais nítido quando não há nada a obstruir a antena.

1. Agora pode ligar o Wio Terminal ao computador.

1. O sensor GPS tem 2 LEDs: um LED azul que pisca quando os dados são transmitidos e um LED verde que pisca a cada segundo quando são recebidos dados dos satélites. Certifique-se de que o LED azul está a piscar quando liga o Wio Terminal. Após alguns minutos, o LED verde piscará; caso contrário, poderá ter de reposicionar a antena.

## Programar o sensor GPS

Agora já pode programar o Wio Terminal para utilizar o sensor GPS ligado.

### Tarefa - programar o sensor GPS

Programe o dispositivo.

1. Crie um novo projeto Wio Terminal com o PlatformIO. Dê a este projeto o nome `gps-sensor`. Adicione código à `setup` função para configurar a porta série.

1. Adicione a seguinte diretiva include ao início do `main.cpp` ficheiro. Esta diretiva inclui um ficheiro de cabeçalho com funções para configurar a porta Grove do lado esquerdo para UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Abaixo desta linha, adicione a seguinte linha de código para declarar uma ligação de porta série à porta UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Tem de adicionar algum código para redirecionar alguns processadores de sinais internos para esta porta série. Adicione o seguinte código abaixo da `Serial3` declaração:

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

1. Na `setup` função abaixo, onde a porta `Serial` está configurada, configure a porta série UART com o seguinte código:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Abaixo deste código, na `setup` função, adicione o seguinte código para ligar o pino Grove à porta série:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Adicione a seguinte função antes da `loop` função para enviar os dados GPS para o monitor série:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Na `loop` função, adicione o seguinte código para ler da porta série UART e apresentar a saída no monitor série:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Este código lê da porta série UART. A função `readStringUntil` lê até encontrar um carácter terminador, neste caso, uma nova linha. Isto irá ler uma frase NMEA completa (As frases NMEA terminam com um carácter de nova linha). Enquanto for possível ler dados da porta série UART, estes são lidos e enviados para o monitor série através da função `printGPSData` . Quando já não for possível ler mais dados, a função `loop` aguarda 1 segundo (1 000 ms).

1. Compile e carregue o código para o Wio Terminal.

1. Depois de carregar o código, pode monitorizar os dados GPS através do monitor série.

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

> 💁 Pode encontrar este código na pasta [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 O programa do sensor GPS foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->