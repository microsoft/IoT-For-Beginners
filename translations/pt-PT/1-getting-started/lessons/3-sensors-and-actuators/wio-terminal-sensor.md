# Adicionar um sensor - Wio Terminal

Nesta parte da lição, irá utilizar o sensor de luz do seu Wio Terminal.

## Hardware

O sensor utilizado nesta lição é um **sensor de luz** que utiliza um [fotodíodo](https://wikipedia.org/wiki/Photodiode) para converter a luz num sinal elétrico. Este é um sensor analógico que envia um valor inteiro entre 0 e 1 023, indicando a quantidade relativa de luz, que não corresponde a nenhuma unidade de medida padrão, como [lux](https://wikipedia.org/wiki/Lux).

O sensor de luz está integrado no Wio Terminal e é visível através da janela de plástico transparente na parte de trás.

![O sensor de luz na parte de trás do Wio Terminal](../../../../../translated_images/pt-PT/wio-light-sensor.b1f529f3c95f5165.webp)

## Programar o sensor de luz

O dispositivo pode agora ser programado para utilizar o sensor de luz integrado.

### Tarefa

Programe o dispositivo.

1. Abra no VS Code o projeto nightlight que criou na parte anterior desta tarefa

1. Adicione a seguinte linha ao fim da `setup` função:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Esta linha configura os pinos utilizados para comunicar com o hardware do sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Elimine o conteúdo da `loop` função.

1. Adicione o seguinte código à `loop` função agora vazia.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Este código lê um valor analógico do pino `WIO_LIGHT` . Isto lê um valor entre 0 e 1 023 do sensor de luz integrado. Este valor é depois enviado para a porta série, para que o possa ler no Monitor Série enquanto este código estiver a ser executado. `Serial.print` escreve o texto sem uma quebra de linha no fim, por isso cada linha começará com `Light value:` e terminará com o valor real da luz.

1. Adicione um pequeno atraso de um segundo (1 000 ms) no fim da `loop` uma vez que não é necessário verificar continuamente os níveis de luz. Um atraso reduz o consumo de energia do dispositivo.

    ```cpp
    delay(1000);
    ```

1. Volte a ligar o Wio Terminal ao computador e carregue o novo código, como fez anteriormente.

1. Ligue o Monitor Série. Os valores da luz serão apresentados no terminal. Tape e destape o sensor de luz na parte de trás do Wio Terminal e os valores irão mudar.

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

> 💁 Pode encontrar este código na pasta [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 A adição de um sensor ao seu programa de luz noturna foi bem-sucedida!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->