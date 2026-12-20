# Monte uma luz noturna - Wio Terminal

Nesta parte da lição, você adicionará um LED ao seu Wio Terminal e o usará para criar uma luz noturna.

## Hardware

Agora, a luz noturna precisa de um atuador.

O atuador é um **LED**, um [diodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando a corrente passa por ele. Este é um atuador digital com 2 estados: ligado e desligado. Enviar o valor 1 acende o LED, e enviar 0 o apaga. Este é um atuador Grove externo e precisa ser conectado ao Wio Terminal.

A lógica da luz noturna em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conecte o LED

O LED Grove vem em um módulo com uma seleção de LEDs, permitindo escolher a cor.

#### Tarefa - conecte o LED

Conecte o LED.

![Um LED Grove](../../../../../translated_images/pt-BR/grove-led.6c853be93f473cf2.webp)

1. Escolha seu LED favorito e insira as pernas nos dois orifícios do módulo do LED.

    LEDs são diodos emissores de luz, e diodos são dispositivos eletrônicos que só permitem a passagem de corrente em uma direção. Isso significa que o LED precisa ser conectado na orientação correta; caso contrário, não funcionará.

    Uma das pernas do LED é o pino positivo, e a outra é o pino negativo. O LED não é perfeitamente redondo e é um pouco mais achatado de um lado. O lado um pouco mais achatado corresponde ao pino negativo. Ao conectar o LED ao módulo, certifique-se de que o pino do lado arredondado esteja conectado ao soquete marcado como **+** na parte externa do módulo, e que o lado mais achatado esteja conectado ao soquete mais próximo do centro do módulo.

1. O módulo do LED tem um botão giratório que permite controlar o brilho. Para começar, gire-o totalmente no sentido anti-horário, até onde der, usando uma chave Phillips pequena.

1. Insira uma extremidade de um cabo Grove no soquete do módulo do LED. Ele só encaixa em uma orientação.

1. Com o Wio Terminal desconectado do computador ou de outra fonte de alimentação, conecte a outra extremidade do cabo Grove ao soquete Grove do lado direito do Wio Terminal, olhando para a tela. Esse é o soquete mais distante do botão liga/desliga.

    > 💁 O soquete Grove do lado direito pode ser usado com sensores e atuadores analógicos ou digitais. O soquete do lado esquerdo é apenas para sensores e atuadores I<sup>2</sup>C e digitais. I<sup>2</sup>C será abordado em uma lição futura.

![O LED Grove conectado ao soquete do lado direito](../../../../../translated_images/pt-BR/wio-led.265a1897e72d7f21.webp)

## Programe a luz noturna

Agora, a luz noturna pode ser programada usando o sensor de luz integrado e o LED Grove.

### Tarefa - programe a luz noturna

Programe a luz noturna.

1. Abra no VS Code o projeto da luz noturna que você criou na parte anterior desta atividade

1. Adicione a linha a seguir ao final da `setup` função:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Esta linha configura o pino usado para se comunicar com o LED pela porta Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Adicione o código a seguir imediatamente antes de `delay` na função loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Este código verifica o valor de `light` . Se esse valor for menor que 300, ele envia um valor de `HIGH` para o pino digital `D0` . Esse `HIGH` é um valor de 1, que acende o LED. Se a intensidade da luz for maior ou igual a 300, um valor de `LOW` 0 é enviado ao pino, apagando o LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Reconecte o Wio Terminal ao computador e carregue o novo código, como fez antes.

1. Conecte o Monitor Serial. Os valores de luminosidade serão exibidos no terminal.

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

1. Cubra e descubra o sensor de luz. Observe como o LED acende quando o nível de luminosidade é 300 ou menos e apaga quando o nível é maior que 300.

![O LED conectado ao Wio acendendo e apagando conforme o nível de luminosidade muda](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Você encontra esse código na pasta [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Seu programa de luz noturna funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->