# Controle sua luminária noturna pela Internet - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, você enviará telemetria com os níveis de luz do seu Raspberry Pi ou dispositivo IoT virtual para um broker MQTT.

## Publicar telemetria

A próxima etapa é criar um documento JSON com a telemetria e enviá-lo ao broker MQTT.

### Tarefa

Publique a telemetria no broker MQTT.

1. Abra o projeto da luminária noturna no VS Code.

1. Se estiver usando um dispositivo IoT virtual, verifique se o terminal está executando o ambiente virtual. Se estiver usando um Raspberry Pi, você não usará um ambiente virtual.

1. Adicione a seguinte importação ao início do `app.py` arquivo:

    ```python
    import json
    ```

    A `json` biblioteca é usada para codificar a telemetria como um documento JSON.

1. Adicione o seguinte após a `client_name` declaração:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    O `client_telemetry_topic` é o tópico MQTT para o qual o dispositivo publicará os níveis de luz.

1. Substitua o conteúdo do `while True:` loop que fica no final do arquivo pelo seguinte:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Este código empacota o nível de luz em um documento JSON e o publica no broker MQTT. Em seguida, ele aguarda para reduzir a frequência de envio das mensagens.

1. Execute o código da mesma forma que executou o código da parte anterior da tarefa. Se estiver usando um dispositivo IoT virtual, verifique se o aplicativo CounterFit está em execução e se o sensor de luz e o LED foram criados nos pinos corretos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Você pode encontrar este código na pasta [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ou na pasta [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Você enviou telemetria do seu dispositivo com sucesso.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->