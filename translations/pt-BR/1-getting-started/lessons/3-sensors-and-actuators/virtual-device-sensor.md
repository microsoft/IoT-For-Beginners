# Criar uma luz noturna - Hardware virtual de IoT

Nesta parte da lição, você adicionará um sensor de luz ao seu dispositivo IoT virtual.

## Hardware virtual

A luz noturna precisa de um sensor, criado no aplicativo CounterFit.

O sensor é um **sensor de luz**. Em um dispositivo IoT físico, seria um [fotodiodo](https://wikipedia.org/wiki/Photodiode) que converte a luz em um sinal elétrico. Os sensores de luz são sensores analógicos que enviam um valor inteiro indicando uma quantidade relativa de luz, sem correspondência com nenhuma unidade de medida padrão, como [lux](https://wikipedia.org/wiki/Lux).

### Adicionar os sensores ao CounterFit

Para usar um sensor de luz virtual, você precisa adicioná-lo ao aplicativo CounterFit

#### Tarefa - adicionar os sensores ao CounterFit

Adicione o sensor de luz ao aplicativo CounterFit.

1. Verifique se o aplicativo Web CounterFit está em execução desde a parte anterior desta tarefa. Caso contrário, inicie-o.

1. Crie um sensor de luz:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista suspensa da caixa *Tipo de sensor* e selecione *Luz*.

    1. Deixe *Unidades* definido como *NoUnits*

    1. Verifique se o *Pino* está definido como *0*

    1. Selecione o botão **Adicionar** para criar o sensor de luz no Pino 0

    ![As configurações do sensor de luz](../../../../../translated_images/pt-BR/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    O sensor de luz será criado e aparecerá na lista de sensores.

    ![O sensor de luz criado](../../../../../translated_images/pt-BR/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programar o sensor de luz

Agora, o dispositivo pode ser programado para usar o sensor de luz integrado.

### Tarefa - programar o sensor de luz

Programe o dispositivo.

1. Abra no VS Code o projeto da luz noturna que você criou na parte anterior desta tarefa. Se necessário, encerre e recrie o terminal para garantir que ele esteja sendo executado usando o ambiente virtual.

1. Abra o arquivo `app.py` arquivo

1. Adicione o código a seguir ao início do `app.py` arquivo, junto com as outras instruções `import` para importar algumas bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    A instrução `import time` importa o módulo Python `time` que será usado posteriormente nesta tarefa.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Adicione o código a seguir ao final do arquivo para criar instâncias de classes que gerenciam o sensor de luz:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    A linha `light_sensor = GroveLightSensor(0)` cria uma instância da classe `GroveLightSensor` conectada ao pino **0** - o pino CounterFit Grove ao qual o sensor de luz está conectado.

1. Adicione um loop infinito depois do código acima para consultar o valor do sensor de luz e exibi-lo no console:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Isso lerá o nível de luz atual usando a propriedade `light` da classe `GroveLightSensor` . Essa propriedade lê o valor analógico do pino. Em seguida, esse valor é exibido no console.

1. Adicione uma breve pausa de um segundo no final do loop `while` , pois não é necessário verificar os níveis de luz continuamente. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(1)
    ```

1. No Terminal do VS Code, execute o comando a seguir para executar seu aplicativo Python:

    ```sh
    python3 app.py
    ```

    Os valores de luz serão exibidos no console. Inicialmente, esse valor será 0.

1. No aplicativo CounterFit, altere o valor do sensor de luz que será lido pelo aplicativo. Você pode fazer isso de uma destas duas maneiras:

    * Insira um número na caixa *Valor* do sensor de luz e selecione o botão **Definir** . O número inserido será o valor retornado pelo sensor.

    * Marque a caixa de seleção *Aleatório* e insira um valor *Mín.* e um valor *Máx.* , depois selecione o botão **Definir** . Cada vez que o sensor fizer uma leitura, ele lerá um número aleatório entre *Mín.* e *Máx.*.

    Os valores definidos serão exibidos no console. Altere as configurações de *Valor* ou de *Aleatório* para fazer o valor mudar.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Você pode encontrar este código na pasta [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Seu programa de luz noturna foi um sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->