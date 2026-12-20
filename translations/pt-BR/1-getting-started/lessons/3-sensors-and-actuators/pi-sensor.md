# Criar uma luz noturna - Raspberry Pi

Nesta parte da aula, você vai adicionar um sensor de luz ao Raspberry Pi.

## Hardware

O sensor desta aula é um **sensor de luz** que usa um [fotodiodo](https://wikipedia.org/wiki/Photodiode) para converter a luz em um sinal elétrico. Este é um sensor analógico que envia um valor inteiro de 0 a 1.000, indicando uma quantidade relativa de luz que não corresponde a nenhuma unidade padrão de medida, como [lux](https://wikipedia.org/wiki/Lux).

O sensor de luz é um sensor Grove externo e precisa ser conectado ao Grove Base Hat do Raspberry Pi.

### Conectar o sensor de luz

O sensor de luz Grove usado para detectar os níveis de luz precisa ser conectado ao Raspberry Pi.

#### Tarefa - conectar o sensor de luz

Conecte o sensor de luz

![Um sensor de luz Grove](../../../../../translated_images/pt-BR/grove-light-sensor.b8127b7c434e632d.webp)

1. Insira uma das extremidades de um cabo Grove no soquete do módulo do sensor de luz. Ele só encaixa em uma posição.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao soquete analógico identificado como **A0** no Grove Base Hat conectado ao Pi. Esse soquete é o segundo da direita, na fileira de soquetes ao lado dos pinos GPIO.

![O sensor de luz Grove conectado ao soquete A0](../../../../../translated_images/pt-BR/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programar o sensor de luz

Agora, o dispositivo pode ser programado usando o sensor de luz Grove.

### Tarefa - programar o sensor de luz

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização

1. Abra no VS Code o projeto da luz noturna que você criou na parte anterior desta tarefa, executando-o diretamente no Pi ou conectando-se usando a extensão Remote SSH.

1. Abra o `app.py` arquivo e remova todo o código dele

1. Adicione o código a seguir ao `app.py` arquivo para importar algumas bibliotecas necessárias:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    A `import time` instrução importa o `time` módulo que será usado mais adiante nesta tarefa.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Adicione o código a seguir depois do código acima para criar uma instância da classe que gerencia o sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A linha `light_sensor = GroveLightSensor(0)` cria uma instância da classe `GroveLightSensor` conectando-a ao pino **A0** - o pino analógico Grove ao qual o sensor de luz está conectado.

1. Adicione um loop infinito depois do código acima para consultar o valor do sensor de luz e exibi-lo no console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Isso vai ler o nível de luz atual em uma escala de 0 a 1.023 usando a `light` propriedade da classe `GroveLightSensor` . Essa propriedade lê o valor analógico do pino. Em seguida, esse valor é exibido no console.

1. Adicione uma pequena pausa de um segundo ao final do `loop` pois não é necessário verificar os níveis de luz continuamente. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(1)
    ```

1. No Terminal do VS Code, execute o comando a seguir para iniciar seu aplicativo Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão exibidos no console. Cubra e descubra o sensor de luz, e os valores vão mudar:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Você encontra esse código na pasta [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Foi um sucesso adicionar um sensor ao seu programa de luz noturna!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->