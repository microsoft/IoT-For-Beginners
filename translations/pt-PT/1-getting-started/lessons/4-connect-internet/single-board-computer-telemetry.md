# Controlar a luz de presença através da Internet - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, vai enviar telemetria com os níveis de luminosidade do seu Raspberry Pi ou dispositivo IoT virtual para um broker MQTT.

## Publicar telemetria

O passo seguinte é criar um documento JSON com a telemetria e enviá-lo para o broker MQTT.

### Tarefa

Publique telemetria no broker MQTT.

1. Abra o projeto da luz de presença no VS Code.

1. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que o terminal está a executar o ambiente virtual. Se estiver a utilizar um Raspberry Pi, não vai utilizar um ambiente virtual.

1. Adicione a seguinte importação ao início do `app.py` ficheiro:

    ```python
    import json
    ```

    A `json` biblioteca é utilizada para codificar a telemetria como um documento JSON.

1. Adicione o seguinte após a declaração `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    O `client_telemetry_topic` é o tópico MQTT para o qual o dispositivo vai publicar os níveis de luminosidade.

1. Substitua o conteúdo do `while True:` ciclo no final do ficheiro pelo seguinte:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Este código agrupa o nível de luminosidade num documento JSON e publica-o no broker MQTT. Em seguida, aguarda para reduzir a frequência com que as mensagens são enviadas.

1. Execute o código da mesma forma que executou o código da parte anterior do trabalho. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que a aplicação CounterFit está em execução e de que o sensor de luminosidade e o LED foram criados nos pinos corretos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Pode encontrar este código na pasta [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) ou na pasta [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Enviou telemetria com êxito a partir do seu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->