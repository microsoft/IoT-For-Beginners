# Detetar proximidade - Wio Terminal

Nesta parte da lição, vai adicionar um sensor de proximidade ao Wio Terminal e ler a distância medida.

## Hardware

O Wio Terminal precisa de um sensor de proximidade.

O sensor que vai utilizar é um [sensor de distância Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Este sensor utiliza um módulo de medição a laser para detetar a distância. Tem um alcance de 10 mm a 2000 mm (1 cm - 2 m), e apresenta valores dentro desse intervalo com bastante precisão, indicando 8109 mm para distâncias superiores a 1000 mm.

O telémetro a laser encontra-se na parte de trás do sensor, no lado oposto à tomada Grove.

Este é um sensor I<sup>2</sup>C.

### Ligar o sensor Time of Flight

O sensor Grove Time of Flight pode ser ligado ao Wio Terminal.

#### Tarefa - ligar o sensor Time of Flight

Ligue o sensor Time of Flight.

![Um sensor Grove Time of Flight](../../../../../translated_images/pt-PT/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor Time of Flight. Só pode ser inserida numa orientação.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado esquerdo do Wio Terminal, olhando para o ecrã. Esta é a tomada mais próxima do botão de alimentação. Esta é uma tomada combinada digital e I<sup>2</sup>C.

![O sensor Grove Time of Flight ligado à tomada do lado esquerdo](../../../../../translated_images/pt-PT/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Agora pode ligar o Wio Terminal ao computador.

## Programar o sensor Time of Flight

Agora é possível programar o Wio Terminal para utilizar o sensor Time of Flight ligado.

### Tarefa - programar o sensor Time of Flight

1. Crie um projeto Wio Terminal novo com o PlatformIO. Dê ao projeto o nome `distance-sensor`. Adicione código na função `setup` para configurar a porta série.

1. Adicione uma dependência da biblioteca do sensor de distância Seeed Grove Time of Flight ao ficheiro `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Em `main.cpp`, adicione o seguinte abaixo das diretivas include existentes para declarar uma instância da `Seeed_vl53l0x` classe para interagir com o sensor Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Adicione o seguinte no fim da função `setup` para inicializar o sensor:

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

    Este código inicializa uma estrutura de dados para receber os dados e, em seguida, passa-a para o `PerformSingleRangingMeasurement` método, onde será preenchida com a medição da distância.

1. Abaixo, escreva a medição da distância e, em seguida, aguarde 1 segundo:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Compile, carregue e execute este código. Poderá ver as medições de distância no monitor série. Coloque objetos perto do sensor para ver a medição da distância:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    O telémetro encontra-se na parte de trás do sensor, por isso, certifique-se de que utiliza o lado correto ao medir a distância.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/pt-PT/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Pode encontrar este código na pasta [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 O programa do sensor de proximidade foi executado com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->