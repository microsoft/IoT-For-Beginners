# Criar uma luz noturna - Wio Terminal

Nesta parte da lição, vai adicionar um LED ao seu Wio Terminal e utilizá-lo para criar uma luz noturna.

## Hardware

A luz noturna precisa agora de um atuador.

O atuador é um **LED**, um [díodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando a corrente elétrica passa por ele. Este é um atuador digital com 2 estados: ligado e desligado. O envio do valor 1 liga o LED e o envio do valor 0 desliga-o. Trata-se de um atuador Grove externo, que tem de ser ligado ao Wio Terminal.

A lógica da luz noturna em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ligar o LED

O LED Grove é fornecido como um módulo com vários LEDs à escolha, para que possa selecionar a cor.

#### Tarefa - ligar o LED

Ligue o LED.

![Um LED Grove](../../../../../translated_images/pt-PT/grove-led.6c853be93f473cf2.webp)

1. Escolha o seu LED favorito e insira os terminais nos dois orifícios do módulo LED.

    Os LEDs são díodos emissores de luz, e os díodos são dispositivos eletrónicos que só permitem a passagem da corrente num sentido. Isto significa que o LED tem de ser ligado na orientação correta; caso contrário, não funcionará.

    Um dos terminais do LED é positivo e o outro é negativo. O LED não é perfeitamente redondo e é ligeiramente mais achatado de um dos lados. O lado ligeiramente mais achatado corresponde ao terminal negativo. Ao ligar o LED ao módulo, certifique-se de que o terminal do lado arredondado está ligado à tomada assinalada com **+** no lado exterior do módulo, e de que o lado mais achatado está ligado à tomada mais próxima do centro do módulo.

1. O módulo LED tem um botão rotativo que permite controlar a luminosidade. Para começar, rode-o totalmente no sentido contrário ao dos ponteiros do relógio, utilizando uma chave de fendas Phillips pequena.

1. Insira uma extremidade de um cabo Grove na tomada do módulo LED. Só é possível inseri-lo numa orientação.

1. Com o Wio Terminal desligado do computador ou de outra fonte de alimentação, ligue a outra extremidade do cabo Grove à tomada Grove do lado direito do Wio Terminal, olhando para o ecrã. Esta é a tomada mais afastada do botão de alimentação.

    > 💁 A tomada Grove do lado direito pode ser utilizada com sensores e atuadores analógicos ou digitais. A tomada do lado esquerdo destina-se a I<sup>2</sup>C e apenas a sensores e atuadores digitais. I<sup>2</sup>C será abordado numa lição posterior.

![O LED Grove ligado à tomada do lado direito](../../../../../translated_images/pt-PT/wio-led.265a1897e72d7f21.webp)

## Programar a luz noturna

Agora é possível programar a luz noturna utilizando o sensor de luz incorporado e o LED Grove.

### Tarefa - programar a luz noturna

Programe a luz noturna.

1. Abra no VS Code o projeto da luz noturna que criou na parte anterior desta tarefa

1. Adicione a seguinte linha no fim da `setup` função:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Esta linha configura o pino utilizado para comunicar com o LED através da porta Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Adicione o código seguinte imediatamente antes de `delay` na função loop:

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

    Este código verifica o valor de `light` . Se for inferior a 300, envia um valor de `HIGH` para o `D0` pino digital. Este `HIGH` é o valor 1, que liga o LED. Se o nível de luz for igual ou superior a 300, é enviado um valor de `LOW` 0 para o pino, desligando o LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Volte a ligar o Wio Terminal ao computador e carregue o novo código, tal como fez anteriormente.

1. Ligue o Monitor Série. Os valores de luz serão apresentados no terminal.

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

1. Tape e destape o sensor de luz. Repare que o LED se acende quando o nível de luz é igual ou inferior a 300 e se apaga quando o nível de luz é superior a 300.

![O LED ligado ao WIO acende-se e apaga-se à medida que o nível de luz muda](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Pode encontrar este código na pasta [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 O programa da luz noturna foi executado com êxito!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->