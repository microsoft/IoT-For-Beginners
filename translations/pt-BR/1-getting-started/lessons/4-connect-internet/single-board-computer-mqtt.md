# Controle sua luz noturna pela Internet - Hardware IoT virtual e Raspberry Pi

O dispositivo IoT precisa ser programado para se comunicar com *test.mosquitto.org* usando MQTT para enviar valores de telemetria com a leitura do sensor de luz e receber comandos para controlar o LED.

Nesta parte da lição, você conectará seu Raspberry Pi ou dispositivo IoT virtual a um broker MQTT.

## Instale o pacote do cliente MQTT

Para se comunicar com o broker MQTT, você precisa instalar um pacote pip de biblioteca MQTT no seu Pi ou no ambiente virtual, caso esteja usando um dispositivo virtual.

### Tarefa

Instale o pacote pip

1. Abra o projeto da luz noturna no VS Code.

1. Se estiver usando um dispositivo IoT virtual, certifique-se de que o terminal esteja executando o ambiente virtual. Se estiver usando um Raspberry Pi, você não usará um ambiente virtual.

1. Execute o seguinte comando para instalar o pacote pip MQTT:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Programe o dispositivo

O dispositivo está pronto para ser programado.

### Tarefa

Escreva o código do dispositivo.

1. Adicione a seguinte importação ao início do `app.py` arquivo:

    ```python
    import paho.mqtt.client as mqtt
    ```

    A `paho.mqtt.client` biblioteca permite que seu aplicativo se comunique por MQTT.

1. Adicione o seguinte código após as definições do sensor de luz e do LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Substitua `<ID>` por um ID exclusivo que será usado como nome deste cliente do dispositivo e, posteriormente, para os tópicos que este dispositivo publica e assina. O *test.mosquitto.org* broker é público e usado por muitas pessoas, incluindo outros alunos que estão fazendo esta atividade. Usar um nome de cliente MQTT e nomes de tópicos exclusivos garante que seu código não entre em conflito com o de outras pessoas. Você também precisará desse ID ao criar o código do servidor mais adiante nesta atividade.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Adicione o seguinte código abaixo desse novo código para criar um objeto cliente MQTT e conectar-se ao broker MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Este código cria o objeto cliente usando a API de callback versão 2 do Paho, com `client_id` definido como seu nome de cliente exclusivo. Ele se conecta ao broker MQTT público e inicia um loop de processamento que é executado em uma thread em segundo plano, escutando mensagens em quaisquer tópicos assinados. O Paho 2 requer Python 3.7 ou mais recente; use uma versão do Python que ainda tenha suporte.

1. Execute o código da mesma forma que executou o código da parte anterior da atividade. Se estiver usando um dispositivo IoT virtual, certifique-se de que o aplicativo CounterFit esteja em execução e que o sensor de luz e o LED tenham sido criados nos pinos corretos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Você pode encontrar este código na pasta [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) ou na pasta [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 Você conectou seu dispositivo a um broker MQTT com sucesso.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->