# Medir a umidade do solo - Wio Terminal

Nesta parte da lição, você adicionará um sensor capacitivo de umidade do solo ao Wio Terminal e lerá os valores dele.

## Hardware

O Wio Terminal precisa de um sensor capacitivo de umidade do solo.

O sensor que você usará é um [Sensor capacitivo de umidade do solo](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), que mede a umidade do solo detectando a capacitância do solo, uma propriedade que muda conforme a umidade do solo muda. À medida que a umidade do solo aumenta, a tensão diminui.

Este é um sensor analógico, então ele se conecta aos pinos analógicos do Wio Terminal, usando um ADC integrado para gerar um valor de 0 a 1.023.

### Conectar o sensor de umidade do solo

O sensor de umidade do solo Grove pode ser conectado à porta analógica/digital configurável do Wio Terminal.

#### Tarefa - conectar o sensor de umidade do solo

Conecte o sensor de umidade do solo.

![Um sensor de umidade do solo Grove](../../../../../translated_images/pt-BR/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insira uma extremidade de um cabo Grove no conector do sensor de umidade do solo. Ele só encaixa em uma posição.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra extremidade do cabo Grove ao conector Grove do lado direito do Wio Terminal, olhando para a tela. Esse é o conector mais distante do botão liga/desliga.

![O sensor de umidade do solo Grove conectado ao conector do lado direito](../../../../../translated_images/pt-BR/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Insira o sensor de umidade do solo na terra. Ele tem uma 'linha de posição máxima' — uma linha branca que atravessa o sensor. Insira o sensor até essa linha, mas não ultrapasse-a.

![O sensor de umidade do solo Grove na terra](../../../../../translated_images/pt-BR/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Agora você pode conectar o Wio Terminal ao computador.

## Programar o sensor de umidade do solo

Agora o Wio Terminal pode ser programado para usar o sensor de umidade do solo conectado.

### Tarefa - programar o sensor de umidade do solo

Programe o dispositivo.

1. Crie um novo projeto do Wio Terminal usando o PlatformIO. Chame este projeto `soil-moisture-sensor`. Adicione código na `setup` função para configurar a porta serial.

    > ⚠️ Você pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Não há uma biblioteca para este sensor; em vez disso, você pode ler o pino analógico usando a função Arduino integrada [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) função. Comece configurando o pino analógico como entrada para que os valores possam ser lidos dele, adicionando o seguinte à `setup` função.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Isso configura o `A0` pino, o pino analógico/digital combinado como um pino de entrada, do qual a tensão pode ser lida.

1. Adicione o seguinte à `loop` função para ler a tensão deste pino:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Abaixo deste código, adicione o código a seguir para imprimir o valor na porta serial:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Por fim, adicione um atraso de 10 segundos:

    ```cpp
    delay(10000);
    ```

1. Compile e carregue o código no Wio Terminal.

    > ⚠️ Você pode consultar [as instruções para criar um projeto PlatformIO no projeto 1, lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Depois de carregar o código, você pode monitorar a umidade do solo usando o monitor serial. Adicione um pouco de água à terra ou retire o sensor da terra e veja o valor mudar.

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

    No exemplo de saída acima, você pode ver a tensão cair à medida que a água é adicionada.

> 💁 Você pode encontrar este código na pasta [código/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 O programa do sensor de umidade do solo foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->