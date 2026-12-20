# Medir a temperatura - Raspberry Pi

Nesta parte da lição, vai adicionar um sensor de temperatura ao seu Raspberry Pi.

## Hardware

O sensor que vai utilizar é um [sensor de humidade e temperatura DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), que combina 2 sensores num único dispositivo. É bastante popular e existem vários sensores disponíveis no mercado que combinam temperatura, humidade e, por vezes, pressão atmosférica. O componente do sensor de temperatura é um termístor de coeficiente de temperatura negativo (NTC) — um termístor cuja resistência diminui à medida que a temperatura aumenta.

Este é um sensor digital, pelo que inclui um ADC integrado para gerar um sinal digital com os dados de temperatura e humidade que o microcontrolador pode ler.

### Ligar o sensor de temperatura

O sensor de temperatura Grove pode ser ligado ao Raspberry Pi.

#### Tarefa

Ligue o sensor de temperatura

![Um sensor de temperatura Grove](../../../../../translated_images/pt-PT/grove-dht11.07f8eafceee17004.webp)

1. Insira uma extremidade de um cabo Grove na tomada do sensor de humidade e temperatura. Só é possível inseri-la num sentido.

1. Com o Raspberry Pi desligado, ligue a outra extremidade do cabo Grove à tomada digital assinalada com **D5** no Grove Base Hat ligado ao Pi. Esta tomada é a segunda a contar da esquerda, na fila de tomadas junto aos pinos GPIO.

![O sensor de temperatura Grove ligado à tomada A0](../../../../../translated_images/pt-PT/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programar o sensor de temperatura

Agora, o dispositivo pode ser programado para utilizar o sensor de temperatura ligado.

### Tarefa

Programe o dispositivo.

1. Ligue o Pi e aguarde que arranque

1. Inicie o VS Code diretamente no Pi ou ligue-se através da extensão Remote SSH.

    > ⚠️ Pode consultar [as instruções para configurar e iniciar o VS Code na lição 1, se necessário](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. No terminal, crie uma nova pasta na `pi` diretoria pessoal do utilizador com o nome `temperature-sensor`. Crie um ficheiro nesta pasta com o nome `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Abra esta pasta no VS Code

1. Para utilizar o sensor de temperatura e humidade, é necessário instalar um pacote Pip adicional. No Terminal do VS Code, execute o seguinte comando para instalar este pacote Pip no Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Adicione o seguinte código ao ficheiro `app.py` para importar as bibliotecas necessárias:

    ```python
    import time
    from seeed_dht import DHT
    ```

    A `from seeed_dht import DHT` instrução importa a classe `DHT` do sensor para interagir com um sensor de temperatura Grove do módulo `seeed_dht` .

1. Adicione o seguinte código após o código acima para criar uma instância da classe que gere o sensor de temperatura:

    ```python
    sensor = DHT("11", 5)
    ```

    Isto declara uma instância da classe `DHT` que gere o sensor de **D**igital **H**umidade e **T**emperatura. O primeiro parâmetro indica ao código que o sensor utilizado é o *DHT11* — a biblioteca que está a utilizar também suporta outras variantes deste sensor. O segundo parâmetro indica ao código que o sensor está ligado à porta digital `D5` no Grove Base Hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Adicione um ciclo infinito após o código acima para consultar o valor do sensor de temperatura e apresentá-lo na consola:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    A chamada a `sensor.read()` devolve um tuplo com a humidade e a temperatura. Só precisa do valor da temperatura, por isso a humidade é ignorada. Em seguida, o valor da temperatura é apresentado na consola.

1. Adicione uma pequena pausa de dez segundos no fim de `loop` uma vez que não é necessário verificar continuamente os níveis de temperatura. Uma pausa reduz o consumo de energia do dispositivo.

    ```python
    time.sleep(10)
    ```

1. No Terminal do VS Code, execute o seguinte para executar a sua aplicação Python:

    ```sh
    python3 app.py
    ```

    Deverá ver valores de temperatura a serem apresentados na consola. Aqueça o sensor de alguma forma, por exemplo, pressionando-o com o polegar ou utilizando uma ventoinha, para ver os valores mudar:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Pode encontrar este código na pasta [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 O seu programa do sensor de temperatura foi bem-sucedido!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->