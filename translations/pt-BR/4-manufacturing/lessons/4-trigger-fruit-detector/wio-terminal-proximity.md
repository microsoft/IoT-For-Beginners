# Detectar proximidade - Wio Terminal

Nesta parte da lição, você adicionará um sensor de proximidade ao Wio Terminal e fará a leitura da distância.

## Hardware

O Wio Terminal precisa de um sensor de proximidade.

O sensor que você usará é um [sensor de distância Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Esse sensor usa um módulo de medição a laser para detectar distâncias. Ele tem um alcance de 10 mm a 2.000 mm (1 cm a 2 m), e relata valores nessa faixa com bastante precisão, informando 8.109 mm para distâncias acima de 1.000 mm.

O medidor de distância a laser fica na parte de trás do sensor, no lado oposto ao conector Grove.

Este é um sensor I<sup>2</sup>C.

### Conecte o sensor Time of Flight

O sensor Grove Time of Flight pode ser conectado ao Wio Terminal.

#### Tarefa - conecte o sensor Time of Flight

Conecte o sensor Time of Flight.

![Um sensor Grove Time of Flight](../../../../../translated_images/pt-BR/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insira uma ponta de um cabo Grove no conector do sensor Time of Flight. Ele só encaixa em uma posição.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra ponta do cabo Grove ao conector Grove do lado esquerdo do Wio Terminal, olhando para a tela. Esse é o conector mais próximo do botão de ligar. Este é um conector digital e I<sup>2</sup>C combinado.

![O sensor Grove Time of Flight conectado ao conector esquerdo](../../../../../translated_images/pt-BR/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Agora você pode conectar o Wio Terminal ao computador.

## Programe o sensor Time of Flight

Agora é possível programar o Wio Terminal para usar o sensor Time of Flight conectado.

### Tarefa - programe o sensor Time of Flight

1. Crie um novo projeto Wio Terminal usando o PlatformIO. Dê a este projeto o nome `distance-sensor`. Adicione código à função `setup` para configurar a porta serial.

1. Adicione uma dependência de biblioteca para a biblioteca do sensor de distância Seeed Grove Time of Flight ao arquivo `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Em `main.cpp`, adicione o seguinte código abaixo das diretivas include existentes para declarar uma instância da classe `Seeed_vl53l0x` que interage com o sensor Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Adicione o seguinte código ao final da função `setup` para inicializar o sensor:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Na função `loop` , leia um valor do sensor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Esse código inicializa uma estrutura de dados para receber os dados e, em seguida, a passa para o método `PerformSingleRangingMeasurement` , que a preencherá com a medição da distância.

1. Abaixo disso, escreva a medição da distância e, em seguida, aguarde 1 segundo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compile, carregue e execute este código. Você poderá ver as medições de distância no monitor serial. Posicione objetos perto do sensor e você verá a medição da distância:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    O medidor de distância fica na parte de trás do sensor, então use o lado correto ao medir a distância.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pt-BR/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Você encontra esse código na pasta [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Seu programa do sensor de proximidade foi um sucesso!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->