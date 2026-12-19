# Medir a temperatura - Wio Terminal

Nesta parte da lição, você adicionará um sensor de temperatura ao Wio Terminal e lerá os valores de temperatura obtidos por ele.

## Hardware

O Wio Terminal precisa de um sensor de temperatura.

O sensor que você usará é um [sensor de umidade e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores em um único componente. Ele é bastante popular, e há vários sensores disponíveis comercialmente que combinam temperatura, umidade e, às vezes, pressão atmosférica. O componente do sensor de temperatura é um termistor de coeficiente de temperatura negativo (NTC) , um termistor cuja resistência diminui à medida que a temperatura aumenta.

Este é um sensor digital, portanto tem um ADC integrado para gerar um sinal digital com os dados de temperatura e umidade que o microcontrolador pode ler.

### Conectar o sensor de temperatura

O sensor de temperatura Grove pode ser conectado à porta digital do Wio Terminal.

#### Tarefa - conectar o sensor de temperatura

Conecte o sensor de temperatura.

![Um sensor de temperatura Grove](../../../../../translated_images/pt-BR/grove-dht11.07f8eafceee17004.webp)

1. Insira uma extremidade de um cabo Grove no conector do sensor de umidade e temperatura. Ele só encaixa em uma orientação.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra extremidade do cabo Grove ao conector Grove do lado direito do Wio Terminal, olhando para a tela. Esse é o conector mais distante do botão liga/desliga.

![O sensor de temperatura Grove conectado ao conector do lado direito](../../../../../translated_images/pt-BR/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programar o sensor de temperatura

Agora, o Wio Terminal pode ser programado para usar o sensor de temperatura conectado.

### Tarefa: programar o sensor de temperatura

Programe o dispositivo.

1. Crie um projeto totalmente novo para o Wio Terminal usando o PlatformIO. Dê a este projeto o nome `temperature-sensor`. Adicione código à função `setup` para configurar a porta serial.

    > ⚠️ Se necessário, consulte [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Adicione uma dependência de biblioteca para a biblioteca Seeed Grove Humidity and Temperature ao arquivo `platformio.ini` do projeto:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Se necessário, consulte [as instruções para adicionar bibliotecas a um projeto PlatformIO no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Adicione as seguintes `#include` diretivas no início do arquivo, abaixo das existentes `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Isso importa os arquivos necessários para interagir com o sensor. O arquivo de cabeçalho `DHT.h` contém o código do próprio sensor, e adicionar o cabeçalho `SPI.h` garante que o código necessário para se comunicar com o sensor seja vinculado quando o aplicativo for compilado.

1. Antes da função`setup` , declare o sensor DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Isso declara uma instância da classe `DHT` que gerencia o sensor **D**igital de **U**midade e **T**emperatura. `D0`, conectado à porta *DHT11* sensor - a biblioteca que você está usando oferece suporte a outras variantes desse sensor.

1. Na função `setup` , adicione código para configurar a conexão serial:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. No final da função `setup` , após a última `delay`, adicione uma chamada para iniciar o sensor DHT:

    ```cpp
    dht.begin();
    ```

1. Na função `loop` , adicione código para consultar o sensor e imprimir a temperatura na porta serial:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Este código declara um array vazio de 2 valores float e o passa para a chamada de `readTempAndHumidity` na instância `DHT` . Essa chamada preenche o array com 2 valores: a umidade é armazenada no item de índice 0 do array (lembre-se de que, em C++, os índices dos arrays começam em 0, então o item de índice 0 é o 'primeiro' item do array), e a temperatura é armazenada no item de índice 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compile e carregue o código no Wio Terminal.

    > ⚠️ Se necessário, consulte [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Depois de carregar o código, você pode monitorar a temperatura usando o monitor serial:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Você encontra este código na pasta [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Seu programa do sensor de temperatura funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->