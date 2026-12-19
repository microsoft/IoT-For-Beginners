# Criar uma luz de presença - Raspberry Pi

Nesta parte da lição, vai adicionar um sensor de luz ao seu Raspberry Pi.

## Hardware

O sensor utilizado nesta lição é um **sensor de luz** que utiliza um [fotodíodo](https://wikipedia.org/wiki/Photodiode) para converter a luz num sinal elétrico. Este é um sensor analógico que envia um valor inteiro de 0 a 1 000, indicando uma quantidade relativa de luz que não corresponde a nenhuma unidade de medida padrão, como [lux](https://wikipedia.org/wiki/Lux).

O sensor de luz Grove é um sensor externo e tem de ser ligado ao Grove Base Hat no Raspberry Pi.

### Ligar o sensor de luz

O sensor de luz Grove, utilizado para detetar os níveis de luz, tem de ser ligado ao Raspberry Pi.

#### Tarefa - ligar o sensor de luz

Ligue o sensor de luz

![Um sensor de luz Grove](../../../../../translated_images/pt-PT/grove-light-sensor.b8127b7c434e632d.webp)

1. Insira uma extremidade de um cabo Grove na tomada do módulo do sensor de luz. Só encaixa numa posição.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada analógica identificada com **A0** no Grove Base Hat ligado ao Pi. Esta tomada é a segunda a contar da direita, na fila de tomadas junto aos pinos GPIO.

![O sensor de luz Grove ligado à tomada A0](../../../../../translated_images/pt-PT/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programar o sensor de luz

O dispositivo pode agora ser programado utilizando o sensor de luz Grove.

### Tarefa - programar o sensor de luz

Programe o dispositivo.

1. Ligue o Pi e aguarde que arranque

1. Abra no VS Code o projeto da luz de presença que criou na parte anterior desta tarefa, quer esteja a ser executado diretamente no Pi, quer esteja ligado através da extensão Remote SSH.

1. Abra o `app.py` ficheiro e elimine todo o código existente

1. Adicione o seguinte código ao `app.py` ficheiro para importar algumas bibliotecas necessárias:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    A `import time` instrução importa o `time` módulo que será utilizado mais adiante nesta tarefa.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Adicione o seguinte código após o código acima para criar uma instância da classe que gere o sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A linha `light_sensor = GroveLightSensor(0)` cria uma instância da `GroveLightSensor` classe que se liga ao pino **A0** - o pino Grove analógico ao qual o sensor de luz está ligado.

1. Adicione um ciclo infinito após o código acima para consultar o valor do sensor de luz e apresentá-lo na consola:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Isto irá ler o nível de luz atual numa escala de 0 a 1 023, utilizando a `light` propriedade da `GroveLightSensor` classe. Esta propriedade lê o valor analógico do pino. Em seguida, este valor é apresentado na consola.

1. Adicione uma pequena pausa de um segundo no final de `loop` uma vez que não é necessário verificar continuamente os níveis de luz. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(1)
    ```

1. No Terminal do VS Code, execute o seguinte comando para executar a sua aplicação Python:

    ```sh
    python3 app.py
    ```

    Os valores da luz serão apresentados na consola. Tape e destape o sensor de luz e os valores irão mudar:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Pode encontrar este código na [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) pasta.

😀 Adicionar um sensor ao programa da sua luz de presença foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->