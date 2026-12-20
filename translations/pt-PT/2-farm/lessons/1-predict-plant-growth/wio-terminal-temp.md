# Medir a temperatura - Wio Terminal

Nesta parte da lição, vai adicionar um sensor de temperatura ao Wio Terminal e ler os valores de temperatura.

## Hardware

O Wio Terminal precisa de um sensor de temperatura.

O sensor que vai utilizar é um [sensor de humidade e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores num único componente. É bastante popular, havendo vários sensores disponíveis comercialmente que combinam temperatura, humidade e, por vezes, pressão atmosférica. O componente do sensor de temperatura é um termístor de coeficiente de temperatura negativo (NTC) , um termístor cuja resistência diminui à medida que a temperatura aumenta.

Este é um sensor digital, pelo que tem um ADC integrado para criar um sinal digital com os dados de temperatura e humidade que o microcontrolador consegue ler.

### Ligar o sensor de temperatura

O sensor de temperatura Grove pode ser ligado à porta digital do Wio Terminal.

#### Tarefa - ligar o sensor de temperatura

Ligue o sensor de temperatura.

![Um sensor de temperatura Grove](../../../../../translated_images/pt-PT/grove-dht11.07f8eafceee17004.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor de humidade e temperatura. Só encaixa numa posição.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado direito do Wio Terminal, olhando para o ecrã. É a tomada mais afastada do botão de alimentação.

![O sensor de temperatura Grove ligado à tomada do lado direito](../../../../../translated_images/pt-PT/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programar o sensor de temperatura

Agora já é possível programar o Wio Terminal para utilizar o sensor de temperatura ligado.

### Tarefa: programar o sensor de temperatura

Programe o dispositivo.

1. Crie um projeto Wio Terminal completamente novo com o PlatformIO. Dê ao projeto o nome `temperature-sensor`. Adicione código à `setup` função para configurar a porta série.

    > ⚠️ Se necessário, pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Adicione uma dependência da biblioteca Seeed Grove Humidity and Temperature aos projetos `platformio.ini` ficheiro:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Se necessário, pode consultar [as instruções para adicionar bibliotecas a um projeto PlatformIO no projeto 1, lição 4](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Adicione as seguintes `#include` diretivas ao início do ficheiro, por baixo das existentes `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Isto importa os ficheiros necessários para interagir com o sensor. O `DHT.h` ficheiro de cabeçalho contém o código do próprio sensor, e adicionar o `SPI.h` cabeçalho garante que o código necessário para comunicar com o sensor é ligado quando a aplicação é compilada.

1. Antes da`setup` função, declare o sensor DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Isto declara uma instância da `DHT` classe que gere o **D**igital **H**umidade e **T**emperatura sensor. Este está ligado à porta `D0`, a tomada Grove do lado direito do Wio Terminal. O segundo parâmetro indica ao código que o sensor utilizado é o *DHT11* sensor - a biblioteca utilizada também suporta outras variantes deste sensor.

1. Na `setup` função, adicione código para configurar a ligação série:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. No final da `setup` função, depois do último `delay`, adicione uma chamada para iniciar o sensor DHT:

    ```cpp
    dht.begin();
    ```

1. Na `loop` função, adicione código para chamar o sensor e imprimir a temperatura na porta série:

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

    Este código declara um array vazio com 2 valores de vírgula flutuante e passa-o à chamada a `readTempAndHumidity` na instância `DHT` . Esta chamada preenche o array com 2 valores: a humidade é colocada no elemento de índice 0 do array (lembre-se de que, em C++, os arrays começam no índice 0, pelo que o elemento de índice 0 é o «primeiro» elemento do array), e a temperatura é colocada no elemento de índice 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compile e carregue o código para o Wio Terminal.

    > ⚠️ Se necessário, pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Depois de carregar o código, pode monitorizar a temperatura utilizando o monitor série:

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

> 💁 Pode encontrar este código na pasta [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 O programa do sensor de temperatura funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->