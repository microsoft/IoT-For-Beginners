# Crie uma luz noturna - Raspberry Pi

Nesta parte da lição, você adicionará um LED ao Raspberry Pi e o usará para criar uma luz noturna.

## Hardware

Agora, a luz noturna precisa de um atuador.

O atuador é um **LED**, diodo [diodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando uma corrente passa por ele. Esse é um atuador digital com 2 estados: ligado e desligado. Enviar o valor 1 acende o LED, e enviar 0 o apaga. O LED é um atuador Grove externo e precisa ser conectado ao Grove Base Hat no Raspberry Pi.

A lógica da luz noturna em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Conecte o LED

O LED Grove vem como um módulo com uma seleção de LEDs, permitindo escolher a cor.

#### Tarefa - conecte o LED

Conecte o LED.

![Um LED Grove](../../../../../translated_images/pt-BR/grove-led.6c853be93f473cf2.webp)

1. Escolha seu LED favorito e insira as pernas nos dois orifícios do módulo de LED.

    LEDs são diodos emissores de luz, e os diodos são dispositivos eletrônicos que conduzem corrente em apenas uma direção. Isso significa que o LED precisa ser conectado na orientação correta; caso contrário, não funcionará.

    Uma das pernas do LED é o pino positivo, e a outra é o pino negativo. O LED não é perfeitamente redondo e é um pouco mais achatado de um lado. O lado um pouco mais achatado é o pino negativo. Ao conectar o LED ao módulo, certifique-se de que o pino ao lado arredondado esteja conectado ao soquete marcado **+** na parte externa do módulo, e que o lado mais achatado esteja conectado ao soquete mais próximo do centro do módulo.

1. O módulo de LED tem um botão giratório que permite controlar o brilho. Para começar, coloque-o no máximo, girando-o no sentido anti-horário até o fim com uma pequena chave Phillips.

1. Insira uma extremidade de um cabo Grove no soquete do módulo de LED. Ele só encaixa em uma orientação.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao soquete digital marcado **D5** no Grove Base Hat conectado ao Pi. Esse soquete é o segundo a partir da esquerda, na fileira de soquetes ao lado dos pinos GPIO.

![O LED Grove conectado ao soquete D5](../../../../../translated_images/pt-BR/pi-led.97f1d474981dc35d.webp)

## Programe a luz noturna

Agora, a luz noturna pode ser programada usando o sensor de luz Grove e o LED Grove.

### Tarefa - programe a luz noturna

Programe a luz noturna.

1. Ligue o Pi e aguarde a inicialização

1. Abra no VS Code o projeto da luz noturna que você criou na parte anterior desta tarefa, executando-o diretamente no Pi ou conectando-se usando a extensão Remote SSH.

1. Adicione o seguinte código ao `app.py` arquivo para importar uma biblioteca necessária. Isso deve ser adicionado no início, abaixo das outras `import` linhas.

    ```python
    from grove.grove_led import GroveLed
    ```

    A `from grove.grove_led import GroveLed` instrução importa o `GroveLed` da biblioteca Python do Grove. Essa biblioteca contém código para interagir com um LED Grove.

1. Adicione o seguinte código após a `light_sensor` declaração para criar uma instância da classe que controla o LED:

    ```python
    led = GroveLed(5)
    ```

    A linha `led = GroveLed(5)` cria uma instância da classe `GroveLed` conectada ao pino **D5** - o pino digital Grove ao qual o LED está conectado.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adicione uma verificação dentro do `while` loop e antes do `time.sleep` para verificar os níveis de luz e acender ou apagar o LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código verifica o valor de `light` . Se for menor que 300, chama o método `on` da classe `GroveLed` , que envia o valor digital 1 ao LED, acendendo-o. Se o valor de luz for maior ou igual a 300, chama o método `off` , enviando o valor digital 0 ao LED e apagando-o.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. No Terminal do VS Code, execute o seguinte comando para iniciar seu aplicativo Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão exibidos no console.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Cubra e descubra o sensor de luz. Observe como o LED acende quando o nível de luz é 300 ou menos e apaga quando o nível de luz é maior que 300.

    > 💁 Se o LED não acender, verifique se ele está conectado na orientação correta e se o botão giratório está no máximo.

![O LED conectado ao Pi acendendo e apagando conforme o nível de luz muda](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Você encontra esse código na pasta [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Seu programa de luz noturna funcionou!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->