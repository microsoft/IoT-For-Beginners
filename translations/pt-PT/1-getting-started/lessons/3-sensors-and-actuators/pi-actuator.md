# Criar uma luz de presença - Raspberry Pi

Nesta parte da lição, vai adicionar um LED ao Raspberry Pi e utilizá-lo para criar uma luz de presença.

## Hardware

A luz de presença precisa agora de um atuador.

O atuador é um **LED**, um [díodo emissor de luz](https://wikipedia.org/wiki/Light-emitting_diode) que emite luz quando a corrente passa por ele. Este é um atuador digital com 2 estados: ligado e desligado. Enviar o valor 1 liga o LED e enviar 0 desliga-o. O LED é um atuador Grove externo e tem de ser ligado ao Grove Base hat do Raspberry Pi.

A lógica da luz de presença em pseudocódigo é:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Ligar o LED

O LED Grove é fornecido como um módulo com uma seleção de LEDs, permitindo-lhe escolher a cor.

#### Tarefa - ligar o LED

Ligue o LED.

![Um LED Grove](../../../../../translated_images/pt-PT/grove-led.6c853be93f473cf2.webp)

1. Escolha o seu LED favorito e insira as pernas nos dois orifícios do módulo do LED.

    Os LEDs são díodos emissores de luz, e os díodos são dispositivos eletrónicos que só permitem a passagem da corrente num sentido. Isto significa que o LED tem de ser ligado com a polaridade correta; caso contrário, não funcionará.

    Uma das pernas do LED é o pino positivo e a outra é o pino negativo. O LED não é perfeitamente redondo e é ligeiramente mais achatado de um dos lados. O lado ligeiramente mais achatado corresponde ao pino negativo. Quando ligar o LED ao módulo, certifique-se de que o pino do lado arredondado está ligado à tomada assinalada com **+** no exterior do módulo e de que o lado mais achatado está ligado à tomada mais próxima do centro do módulo.

1. O módulo do LED tem um botão giratório que permite controlar a luminosidade. Para começar, aumente-a ao máximo, rodando o botão no sentido contrário ao dos ponteiros do relógio até ao limite, com uma pequena chave Phillips.

1. Insira uma extremidade de um cabo Grove na tomada do módulo do LED. Só pode ser inserido numa posição.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada digital assinalada com **D5** no Grove Base hat ligado ao Pi. Esta tomada é a segunda a contar da esquerda, na fila de tomadas junto aos pinos GPIO.

![O LED Grove ligado à tomada D5](../../../../../translated_images/pt-PT/pi-led.97f1d474981dc35d.webp)

## Programar a luz de presença

Agora é possível programar a luz de presença utilizando o sensor de luz Grove e o LED Grove.

### Tarefa - programar a luz de presença

Programe a luz de presença.

1. Ligue o Pi e aguarde que arranque

1. Abra no VS Code o projeto da luz de presença que criou na parte anterior desta tarefa, executando-o diretamente no Pi ou ligando-se através da extensão Remote SSH.

1. Adicione o seguinte código ao `app.py` ficheiro para importar uma biblioteca necessária. Deve ser adicionado no início, abaixo das outras `import` linhas.

    ```python
    from grove.grove_led import GroveLed
    ```

    A instrução `from grove.grove_led import GroveLed` importa o `GroveLed` das bibliotecas Python Grove. Esta biblioteca contém código para interagir com um LED Grove.

1. Adicione o seguinte código depois da `light_sensor` declaração para criar uma instância da classe que controla o LED:

    ```python
    led = GroveLed(5)
    ```

    A linha `led = GroveLed(5)` cria uma instância da classe `GroveLed` ligada ao pino **D5** - o pino digital Grove ao qual o LED está ligado.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adicione uma verificação dentro do ciclo `while` e antes de `time.sleep` para verificar os níveis de luminosidade e ligar ou desligar o LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Este código verifica o valor de `light` . Se for inferior a 300, chama o método `on` da classe `GroveLed` , que envia o valor digital 1 para o LED, ligando-o. Se o valor de luminosidade for igual ou superior a 300, chama o método `off` , enviando o valor digital 0 para o LED, desligando-o.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. No Terminal do VS Code, execute o seguinte comando para iniciar a aplicação Python:

    ```sh
    python3 app.py
    ```

    Os valores de luminosidade serão apresentados na consola.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Tape e destape o sensor de luz. Repare que o LED se acende quando o nível de luminosidade é igual ou inferior a 300 e se apaga quando o nível de luminosidade é superior a 300.

    > 💁 Se o LED não se acender, certifique-se de que está ligado com a polaridade correta e de que o botão giratório está na posição de luminosidade máxima.

![O LED ligado ao Pi a acender-se e a apagar-se à medida que o nível de luminosidade muda](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Pode encontrar este código na pasta [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 O programa da luz de presença funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->