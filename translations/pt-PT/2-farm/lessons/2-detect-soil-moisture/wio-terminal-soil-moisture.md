# Medir a humidade do solo — Wio Terminal

Nesta parte da lição, vai adicionar um sensor capacitivo de humidade do solo ao Wio Terminal e ler os valores obtidos.

## Hardware

O Wio Terminal precisa de um sensor capacitivo de humidade do solo.

O sensor que vai utilizar é um [Sensor capacitivo de humidade do solo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mede a humidade do solo detetando a capacitância do solo, uma propriedade que varia com a humidade. À medida que a humidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, pelo que se liga a pinos analógicos do Wio Terminal, utilizando um ADC integrado para gerar um valor entre 0 e 1023.

### Ligar o sensor de humidade do solo

O sensor de humidade do solo Grove pode ser ligado à porta analógica/digital configurável do Wio Terminal.

#### Tarefa — ligar o sensor de humidade do solo

Ligue o sensor de humidade do solo.

![Um sensor de humidade do solo Grove](../../../../../translated_images/pt-PT/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor de humidade do solo. O cabo só encaixa numa posição.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado direito do Wio Terminal, olhando para o ecrã. É a tomada mais afastada do botão de alimentação.

![O sensor de humidade do solo Grove ligado à tomada do lado direito](../../../../../translated_images/pt-PT/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Insira o sensor de humidade do solo na terra. Tem uma «linha de posição máxima» — uma linha branca ao longo do sensor. Insira o sensor até à linha, mas não para além dela.

![O sensor de humidade do solo Grove na terra](../../../../../translated_images/pt-PT/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Agora pode ligar o Wio Terminal ao computador.

## Programar o sensor de humidade do solo

Agora já pode programar o Wio Terminal para utilizar o sensor de humidade do solo ligado.

### Tarefa — programar o sensor de humidade do solo

Programe o dispositivo.

1. Crie um projeto Wio Terminal totalmente novo com o PlatformIO. Dê a este projeto o nome `soil-moisture-sensor`. Adicione código na `setup` função para configurar a porta série.

    > ⚠️ Se necessário, pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Não existe uma biblioteca para este sensor; em vez disso, pode ler o pino analógico utilizando a função Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Comece por configurar o pino analógico como entrada, para que os valores possam ser lidos, adicionando o seguinte à `setup` função.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Isto configura o pino `A0` , o pino analógico/digital combinado, como pino de entrada para leitura da tensão.

1. Adicione o seguinte à `loop` função para ler a tensão deste pino:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Por baixo deste código, adicione o seguinte para imprimir o valor na porta série:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Por fim, adicione um atraso de 10 segundos no final:

    ```cpp
    delay(10000);
    ```

1. Compile e carregue o código para o Wio Terminal.

    > ⚠️ Se necessário, pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Depois de carregar o código, pode monitorizar a humidade do solo através do monitor série. Adicione água à terra ou retire o sensor da terra e observe a alteração do valor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    No exemplo de saída acima, pode ver a tensão diminuir à medida que se adiciona água.

> 💁 Pode encontrar este código na pasta [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) do projeto.

😀 O programa do sensor de humidade do solo foi concluído com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->