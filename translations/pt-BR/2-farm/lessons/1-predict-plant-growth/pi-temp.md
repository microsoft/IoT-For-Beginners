# Medir a temperatura - Raspberry Pi

Nesta parte da lição, você adicionará um sensor de temperatura ao Raspberry Pi.

## Hardware

O sensor que você usará é um [sensor de umidade e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores em um único componente. Ele é bastante popular, e há vários sensores disponíveis comercialmente que combinam temperatura, umidade e, às vezes, pressão atmosférica. O componente do sensor de temperatura é um termistor de coeficiente de temperatura negativo (NTC) , um termistor cuja resistência diminui à medida que a temperatura aumenta.

Este é um sensor digital, portanto tem um ADC integrado para criar um sinal digital com os dados de temperatura e umidade que o microcontrolador pode ler.

### Conectar o sensor de temperatura

O sensor de temperatura Grove pode ser conectado ao Raspberry Pi.

#### Tarefa

Conecte o sensor de temperatura

![Um sensor de temperatura Grove](../../../../../translated_images/pt-BR/grove-dht11.07f8eafceee17004.webp)

1. Insira uma extremidade de um cabo Grove no conector do sensor de umidade e temperatura. Ele só encaixa de um jeito.

1. Com o Raspberry Pi desligado, conecte a outra extremidade do cabo Grove ao conector digital identificado como **D5** no Grove Base Hat conectado ao Pi. Esse conector é o segundo a partir da esquerda, na fileira de conectores ao lado dos pinos GPIO.

![O sensor de temperatura Grove conectado ao conector A0](../../../../../translated_images/pt-BR/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programar o sensor de temperatura

Agora, o dispositivo pode ser programado para usar o sensor de temperatura conectado.

### Tarefa

Programe o dispositivo.

1. Ligue o Pi e aguarde a inicialização

1. Abra o VS Code diretamente no Pi ou conecte-se usando a extensão Remote SSH.

    > ⚠️ Você pode consultar [as instruções para configurar e iniciar o VS Code na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. No terminal, crie uma nova pasta no `pi` diretório pessoal do usuário chamada `temperature-sensor`. Crie um arquivo nesta pasta chamado `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Abra esta pasta no VS Code

1. Para usar o sensor de temperatura e umidade, é necessário instalar um pacote Pip adicional. No Terminal do VS Code, execute o seguinte comando para instalar esse pacote Pip no Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Adicione o seguinte código ao arquivo `app.py` para importar as bibliotecas necessárias:

    ```python
    import time
    from seeed_dht import DHT
    ```

    A instrução `from seeed_dht import DHT` importa a classe `DHT` para interagir com um sensor de temperatura Grove do `seeed_dht` módulo.

1. Adicione o seguinte código depois do código acima para criar uma instância da classe que gerencia o sensor de temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Isso declara uma instância da classe `DHT` que gerencia o sensor de **D**igital **H**umidade e **T**emperatura. O primeiro parâmetro informa ao código que o sensor usado é o *DHT11* sensor - a biblioteca que você está usando oferece suporte a outras variantes deste sensor. O segundo parâmetro informa ao código que o sensor está conectado à porta digital `D5` no Grove Base Hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adicione um loop infinito depois do código acima para consultar o valor do sensor de temperatura e imprimi-lo no console:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A chamada a `sensor.read()` retorna uma tupla com a umidade e a temperatura. Você só precisa do valor da temperatura, então a umidade é ignorada. Em seguida, o valor da temperatura é impresso no console.

1. Adicione uma pequena pausa de dez segundos ao final do `loop` pois não é necessário verificar os níveis de temperatura continuamente. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(10)
    ```

1. No Terminal do VS Code, execute o seguinte para iniciar seu aplicativo Python:

    ```sh
    python3 app.py
    ```

    Você deverá ver os valores de temperatura sendo exibidos no console. Use algo para aquecer o sensor, como pressionar o polegar contra ele ou usar um ventilador, para ver os valores mudarem:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Você pode encontrar este código na pasta [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) do projeto.

😀 Seu programa do sensor de temperatura funcionou!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->