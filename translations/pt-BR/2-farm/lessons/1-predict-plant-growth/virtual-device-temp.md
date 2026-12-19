# Medir a temperatura - Hardware IoT virtual

Nesta parte da lição, você adicionará um sensor de temperatura ao seu dispositivo IoT virtual.

## Hardware virtual

O dispositivo IoT virtual usará um sensor Grove Digital de umidade e temperatura simulado. Isso mantém este laboratório igual ao uso de um Raspberry Pi com um sensor Grove DHT11 físico.

O sensor combina um **sensor de temperatura** com um **sensor de umidade**, mas, neste laboratório, você está interessado apenas no componente do sensor de temperatura. Em um dispositivo IoT físico, o sensor de temperatura seria um [termistor](https://wikipedia.org/wiki/Thermistor) que mede a temperatura detectando uma alteração na resistência à medida que a temperatura muda. Os sensores de temperatura geralmente são sensores digitais que convertem internamente a resistência medida em uma temperatura em graus Celsius (ou Kelvin, ou Fahrenheit).

### Adicionar os sensores ao CounterFit

Para usar um sensor virtual de umidade e temperatura, você precisa adicionar os dois sensores ao aplicativo CounterFit

#### Tarefa - adicionar os sensores ao CounterFit

Adicione os sensores de umidade e temperatura ao aplicativo CounterFit.

1. Crie um novo aplicativo Python no computador, em uma pasta chamada `temperature-sensor` com um único arquivo chamado `app.py` e um ambiente virtual Python, e adicione os pacotes pip do CounterFit.

    > ⚠️ Você pode consultar [as instruções para criar e configurar um projeto Python do CounterFit na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instale um pacote Pip adicional para instalar um shim do CounterFit para o sensor DHT11. Certifique-se de instalá-lo em um terminal com o ambiente virtual ativado.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Verifique se o aplicativo Web CounterFit está em execução

1. Crie um sensor de umidade:

    1. Na caixa *Criar sensor* no painel *Sensores* abra a lista da caixa *Tipo de sensor* e selecione *Umidade*.

    1. Deixe *Unidades* definido como *Porcentagem*

    1. Verifique se *Pino* está definido como *5*

    1. Selecione o botão **Adicionar** para criar o sensor de umidade no pino 5

    ![Configurações do sensor de umidade](../../../../../translated_images/pt-BR/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    O sensor de umidade será criado e aparecerá na lista de sensores.

    ![O sensor de umidade criado](../../../../../translated_images/pt-BR/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Crie um sensor de temperatura:

    1. Na caixa *Criar sensor* no painel *Sensores* abra a lista da caixa *Tipo de sensor* e selecione *Temperatura*.

    1. Deixe *Unidades* definido como *Celsius*

    1. Verifique se *Pino* está definido como *6*

    1. Selecione o botão **Adicionar** para criar o sensor de temperatura no pino 6

    ![Configurações do sensor de temperatura](../../../../../translated_images/pt-BR/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    O sensor de temperatura será criado e aparecerá na lista de sensores.

    ![O sensor de temperatura criado](../../../../../translated_images/pt-BR/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programar o aplicativo do sensor de temperatura

Agora, o aplicativo do sensor de temperatura pode ser programado usando os sensores do CounterFit.

### Tarefa - programar o aplicativo do sensor de temperatura

Programe o aplicativo do sensor de temperatura.

1. Certifique-se de que o `temperature-sensor` aplicativo esteja aberto no VS Code

1. Abra o `app.py` arquivo

1. Adicione o código a seguir ao início de `app.py` para conectar o aplicativo ao CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Adicione o código a seguir ao `app.py` arquivo para importar as bibliotecas necessárias:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    A `from seeed_dht import DHT` instrução `DHT` classe do sensor para interagir com um sensor de temperatura Grove virtual usando um shim do `counterfit_shims_seeed_python_dht` módulo.

1. Adicione o código a seguir após o código acima para criar uma instância da classe que gerencia o sensor virtual de umidade e temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Isso declara uma instância da `DHT` classe que gerencia o sensor virtual **D**igital **U**midade e **T**emperatura. O primeiro parâmetro informa ao código que o sensor usado é um sensor virtual *DHT11* sensor. O segundo parâmetro informa ao código que o sensor está conectado à porta `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Adicione um loop infinito após o código acima para consultar o valor do sensor de temperatura e imprimi-lo no console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A chamada para `sensor.read()` retorna uma tupla com umidade e temperatura. Você precisa apenas do valor da temperatura, então a umidade é ignorada. Em seguida, o valor da temperatura é impresso no console.

1. Adicione uma pequena pausa de dez segundos ao final do `loop` já que não é necessário verificar continuamente os níveis de temperatura. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(10)
    ```

1. No Terminal do VS Code, com um ambiente virtual ativado, execute o seguinte para iniciar seu aplicativo Python:

    ```sh
    python app.py
    ```

1. No aplicativo CounterFit, altere o valor do sensor de temperatura que será lido pelo aplicativo. Você pode fazer isso de uma destas duas maneiras:

    * Insira um número na caixa *Valor* do sensor de temperatura e selecione o botão **Definir** . O número inserido será o valor retornado pelo sensor.

    * Marque a caixa de seleção *Aleatório* e insira um valor *Mín.* e *Máx.* Depois, selecione o botão **Definir** . Cada vez que o sensor fizer uma leitura, ele lerá um número aleatório entre *Mín.* e *Máx.*.

    Você deverá ver os valores definidos aparecendo no console. Altere as configurações de *Valor* ou *Aleatório* para ver o valor mudar.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Você encontra este código na pasta [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Seu programa do sensor de temperatura funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->