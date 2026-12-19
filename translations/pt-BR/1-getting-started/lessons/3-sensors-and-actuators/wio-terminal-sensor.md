# Adicionar um sensor - Wio Terminal

Nesta parte da lição, você usará o sensor de luz do seu Wio Terminal.

## Hardware

O sensor desta lição é um **sensor de luz** que usa um [fotodiodo](https://wikipedia.org/wiki/Photodiode) para converter a luz em um sinal elétrico. Esse é um sensor analógico que envia um valor inteiro de 0 a 1.023 indicando uma quantidade relativa de luz, que não corresponde a nenhuma unidade de medida padrão, como [lux](https://wikipedia.org/wiki/Lux).

O sensor de luz é integrado ao Wio Terminal e pode ser visto através da janela de plástico transparente na parte de trás.

![O sensor de luz na parte de trás do Wio Terminal](../../../../../translated_images/pt-BR/wio-light-sensor.b1f529f3c95f5165.webp)

## Programar o sensor de luz

Agora, o dispositivo pode ser programado para usar o sensor de luz integrado.

### Tarefa

Programe o dispositivo.

1. Abra no VS Code o projeto nightlight que você criou na parte anterior desta tarefa

1. Adicione a seguinte linha ao final da `setup` função:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Esta linha configura os pinos usados para se comunicar com o hardware do sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Exclua o conteúdo da `loop` função.

1. Adicione o seguinte código à `loop` função agora vazia.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Este código lê um valor analógico do `WIO_LIGHT` pino. Isso lê um valor de 0 a 1.023 do sensor de luz integrado. Esse valor é então enviado à porta serial para que você possa lê-lo no Monitor Serial enquanto esse código estiver em execução. `Serial.print` escreve o texto sem uma quebra de linha no final, então cada linha começará com `Light value:` e terminará com o valor real da luz.

1. Adicione um pequeno atraso de um segundo (1.000 ms) ao final da `loop` pois os níveis de luz não precisam ser verificados continuamente. Um atraso reduz o consumo de energia do dispositivo.

    ```cpp
    delay(1000);
    ```

1. Reconecte o Wio Terminal ao computador e carregue o novo código como fez antes.

1. Conecte o Monitor Serial. Os valores de luz serão exibidos no terminal. Cubra e descubra o sensor de luz na parte de trás do Wio Terminal, e os valores mudarão.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 Você pode encontrar este código na pasta [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) correspondente.

😀 Foi um sucesso adicionar um sensor ao programa da luz noturna.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->