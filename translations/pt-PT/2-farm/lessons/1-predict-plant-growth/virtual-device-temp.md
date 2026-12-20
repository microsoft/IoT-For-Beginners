# Medir a temperatura - Hardware IoT virtual

Nesta parte da lição, irá adicionar um sensor de temperatura ao seu dispositivo IoT virtual.

## Hardware virtual

O dispositivo IoT virtual utilizará um sensor Grove Digital de humidade e temperatura simulado. Assim, este laboratório mantém-se igual ao que faria com um Raspberry Pi e um sensor Grove DHT11 físico.

O sensor combina um **sensor de temperatura** com um **sensor de humidade**, mas, neste laboratório, só lhe interessa a componente do sensor de temperatura. Num dispositivo IoT físico, o sensor de temperatura seria um [termístor](https://wikipedia.org/wiki/Thermistor) que mede a temperatura detetando uma alteração na resistência à medida que a temperatura muda. Os sensores de temperatura são geralmente sensores digitais que convertem internamente a resistência medida numa temperatura em graus Celsius (ou Kelvin, ou Fahrenheit).

### Adicionar os sensores ao CounterFit

Para utilizar um sensor virtual de humidade e temperatura, tem de adicionar os dois sensores à aplicação CounterFit

#### Tarefa - adicionar os sensores ao CounterFit

Adicione os sensores de humidade e temperatura à aplicação CounterFit.

1. Crie uma nova aplicação Python no seu computador, numa pasta chamada `temperature-sensor` com um único ficheiro chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Pode consultar [as instruções para criar e configurar um projeto Python do CounterFit na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit para o sensor DHT11. Certifique-se de que o instala a partir de um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Certifique-se de que a aplicação Web CounterFit está em execução

1. Crie um sensor de humidade:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista da caixa *Tipo de sensor* e selecione *Humidade*.

    1. Mantenha *Unidades* definido como *Percentagem*

    1. Certifique-se de que *Pino* está definido como *5*

    1. Selecione o botão **Adicionar** para criar o sensor de humidade no pino 5

    ![As definições do sensor de humidade](../../../../../translated_images/pt-PT/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    O sensor de humidade será criado e aparecerá na lista de sensores.

    ![O sensor de humidade criado](../../../../../translated_images/pt-PT/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Crie um sensor de temperatura:

    1. Na caixa *Criar sensor* do painel *Sensores* , abra a lista da caixa *Tipo de sensor* e selecione *Temperatura*.

    1. Mantenha *Unidades* definido como *Celsius*

    1. Certifique-se de que *Pino* está definido como *6*

    1. Selecione o botão **Adicionar** para criar o sensor de temperatura no pino 6

    ![As definições do sensor de temperatura](../../../../../translated_images/pt-PT/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    O sensor de temperatura será criado e aparecerá na lista de sensores.

    ![O sensor de temperatura criado](../../../../../translated_images/pt-PT/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programar a aplicação do sensor de temperatura

Agora, a aplicação do sensor de temperatura pode ser programada utilizando os sensores do CounterFit.

### Tarefa - programar a aplicação do sensor de temperatura

Programe a aplicação do sensor de temperatura.

1. Certifique-se de que a aplicação `temperature-sensor` está aberta no VS Code

1. Abra o ficheiro `app.py` ficheiro

1. Adicione o seguinte código ao início de `app.py` para ligar a aplicação ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o seguinte código ao ficheiro `app.py` para importar as bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    A instrução `from seeed_dht import DHT` importa a classe do `DHT` sensor para interagir com um sensor de temperatura Grove virtual utilizando um shim do módulo `counterfit_shims_seeed_python_dht` .

1. Adicione o seguinte código após o código acima para criar uma instância da classe que gere o sensor virtual de humidade e temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Isto declara uma instância da classe `DHT` que gere o sensor virtual **D**igital **de h**umidade e **t**emperatura. O primeiro parâmetro indica ao código que o sensor utilizado é um sensor virtual *DHT11* . O segundo parâmetro indica ao código que o sensor está ligado à porta `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Adicione um ciclo infinito após o código acima para consultar o valor do sensor de temperatura e imprimi-lo na consola:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A chamada a `sensor.read()` devolve um tuplo de humidade e temperatura. Só precisa do valor da temperatura, por isso a humidade é ignorada. Em seguida, o valor da temperatura é impresso na consola.

1. Adicione uma pequena pausa de dez segundos no final de `loop` uma vez que não é necessário verificar continuamente os níveis de temperatura. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(10)
    ```

1. No Terminal do VS Code, com um ambiente virtual ativado, execute o seguinte comando para executar a sua aplicação Python:

    ```sh
    python app.py
    ```

1. Na aplicação CounterFit, altere o valor do sensor de temperatura que será lido pela aplicação. Pode fazê-lo de uma de duas formas:

    * Introduza um número na caixa *Valor* do sensor de temperatura e, em seguida, selecione o botão **Definir** . O número introduzido será o valor devolvido pelo sensor.

    * Selecione a caixa de verificação *Aleatório* e introduza um valor *Mín.* e um valor *Máx.* , e, em seguida, selecione o botão **Definir** . Sempre que o sensor ler um valor, irá ler um número aleatório entre *Mín.* e *Máx.*.

    Deverá ver os valores definidos a aparecer na consola. Altere as definições de *Valor* ou *Aleatório* para ver o valor mudar.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Pode encontrar este código na pasta [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 O programa do sensor de temperatura funcionou com sucesso!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->