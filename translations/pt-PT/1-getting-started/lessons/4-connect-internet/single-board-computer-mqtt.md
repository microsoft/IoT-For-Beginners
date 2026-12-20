# Controlar a luz de presença através da Internet - Hardware IoT virtual e Raspberry Pi

O dispositivo IoT tem de ser programado para comunicar com *test.mosquitto.org* através de MQTT, para enviar valores de telemetria com a leitura do sensor de luz e receber comandos para controlar o LED.

Nesta parte da lição, vai ligar o seu Raspberry Pi ou dispositivo IoT virtual a um broker MQTT.

## Instalar o pacote de cliente MQTT

Para comunicar com o broker MQTT, tem de instalar uma biblioteca MQTT através do pacote pip no seu Pi ou no seu ambiente virtual, se estiver a utilizar um dispositivo virtual.

### Tarefa

Instale o pacote pip

1. Abra o projeto da luz de presença no VS Code.

1. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que o terminal está a executar o ambiente virtual. Se estiver a utilizar um Raspberry Pi, não vai utilizar um ambiente virtual.

1. Execute o seguinte comando para instalar o pacote MQTT através do pip:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programar o dispositivo

O dispositivo está pronto para ser programado.

### Tarefa

Escreva o código do dispositivo.

1. Adicione a seguinte instrução de importação no início do `app.py` ficheiro:

    ```python
    import paho.mqtt.client as mqtt
    ```

    A `paho.mqtt.client` biblioteca permite que a sua aplicação comunique através de MQTT.

1. Adicione o seguinte código depois das definições do sensor de luz e do LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Substitua `<ID>` por um ID exclusivo que será utilizado como nome deste cliente do dispositivo e, mais tarde, nos tópicos em que este dispositivo publica e subscreve. O *test.mosquitto.org* é um broker público utilizado por muitas pessoas, incluindo outros alunos que estão a realizar este trabalho. Ter nomes exclusivos para o cliente MQTT e para os tópicos garante que o seu código não entra em conflito com o de outras pessoas. Também vai precisar deste ID quando criar o código do servidor, mais adiante neste trabalho.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Adicione o seguinte código abaixo deste novo código para criar um objeto cliente MQTT e estabelecer ligação ao broker MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Este código cria o objeto cliente utilizando a API de callback da versão 2 do Paho, com `client_id` definido como o seu nome de cliente exclusivo. Estabelece ligação ao broker MQTT público e inicia um ciclo de processamento que é executado numa thread em segundo plano e fica à escuta de mensagens em quaisquer tópicos subscritos. O Paho 2 requer o Python 3.7 ou posterior; utilize uma versão do Python atualmente suportada.

1. Execute o código da mesma forma que executou o código da parte anterior do trabalho. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que a aplicação CounterFit está em execução e de que o sensor de luz e o LED foram criados nos pinos corretos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Pode encontrar este código na pasta [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ou na pasta [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Ligou o seu dispositivo a um broker MQTT com sucesso.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->