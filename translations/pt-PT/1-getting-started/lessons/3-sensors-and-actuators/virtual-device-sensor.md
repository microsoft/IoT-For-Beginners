# Criar uma luz de presença - Hardware IoT virtual

Nesta parte da lição, vai adicionar um sensor de luz ao seu dispositivo IoT virtual.

## Hardware virtual

A luz de presença precisa de um sensor, criado na aplicação CounterFit.

O sensor é um **sensor de luz**. Num dispositivo IoT físico, seria um [fotodíodo](https://wikipedia.org/wiki/Photodiode) que converte a luz num sinal elétrico. Os sensores de luz são sensores analógicos que enviam um valor inteiro indicativo da quantidade relativa de luz, que não corresponde a nenhuma unidade de medida padrão, como [lux](https://wikipedia.org/wiki/Lux).

### Adicionar os sensores ao CounterFit

Para utilizar um sensor de luz virtual, tem de o adicionar à aplicação CounterFit

#### Tarefa - adicionar os sensores ao CounterFit

Adicione o sensor de luz à aplicação CounterFit.

1. Certifique-se de que a aplicação Web CounterFit está em execução desde a parte anterior desta tarefa. Caso contrário, inicie-a.

1. Crie um sensor de luz:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista da caixa *Tipo de sensor* e selecione *Luz*.

    1. Deixe as *Unidades* definidas como *Sem unidades*

    1. Certifique-se de que o *Pino* está definido como *0*

    1. Selecione o botão **Adicionar** para criar o sensor de luz no pino 0

    ![As definições do sensor de luz](../../../../../translated_images/pt-PT/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    O sensor de luz será criado e apresentado na lista de sensores.

    ![O sensor de luz criado](../../../../../translated_images/pt-PT/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programar o sensor de luz

Agora, o dispositivo pode ser programado para utilizar o sensor de luz integrado.

### Tarefa - programar o sensor de luz

Programe o dispositivo.

1. Abra no VS Code o projeto da luz de presença que criou na parte anterior desta tarefa. Se necessário, termine e volte a criar o terminal para garantir que está a ser executado com o ambiente virtual.

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código ao início do `app.py` ficheiro, juntamente com as restantes instruções `import` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    A `import time` instrução importa o módulo Python `time` que será utilizado mais tarde nesta tarefa.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Adicione o seguinte código ao fim do ficheiro para criar instâncias das classes que gerem o sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A linha `light_sensor = GroveLightSensor(0)` cria uma instância da classe `GroveLightSensor` que se liga ao pino **0** - o pino Grove do CounterFit ao qual o sensor de luz está ligado.

1. Adicione um ciclo infinito depois do código acima para consultar o valor do sensor de luz e apresentá-lo na consola:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Isto irá ler o nível de luz atual utilizando a propriedade `light` da classe `GroveLightSensor` . Esta propriedade lê o valor analógico do pino. Em seguida, este valor é apresentado na consola.

1. Adicione uma pequena pausa de um segundo no fim do ciclo `while` , uma vez que não é necessário verificar continuamente os níveis de luz. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(1)
    ```

1. No terminal do VS Code, execute o seguinte comando para executar a sua aplicação Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão apresentados na consola. Inicialmente, este valor será 0.

1. Na aplicação CounterFit, altere o valor do sensor de luz que será lido pela aplicação. Pode fazê-lo de uma de duas formas:

    * Introduza um número na caixa *Valor* do sensor de luz e, em seguida, selecione o botão **Definir** . O número introduzido será o valor devolvido pelo sensor.

    * Marque a caixa de verificação *Aleatório* e introduza um valor *Mín.* e um valor *Máx.* , em seguida, selecione o botão **Definir** . Sempre que o sensor ler um valor, será lido um número aleatório entre *Mín.* e *Máx.*.

    Os valores definidos serão apresentados na consola. Altere as definições de *Valor* ou de *Aleatório* para fazer o valor mudar.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Pode encontrar este código na pasta [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 O seu programa da luz de presença foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->