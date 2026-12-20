# Controle sua luz noturna pela Internet - Hardware virtual de IoT e Raspberry Pi

Nesta parte da lição, você vai se inscrever para receber comandos enviados por um broker MQTT para seu Raspberry Pi ou dispositivo IoT virtual.

## Inscreva-se para receber comandos

A próxima etapa é se inscrever para receber os comandos enviados pelo broker MQTT e responder a eles.

### Tarefa

Inscreva-se para receber comandos.

1. Abra o projeto da luz noturna no VS Code.

1. Se estiver usando um dispositivo IoT virtual, verifique se o terminal está executando o ambiente virtual. Se estiver usando um Raspberry Pi, você não usará um ambiente virtual.

1. Adicione o código a seguir após as definições de `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    O `server_command_topic` é o tópico MQTT ao qual o dispositivo se inscreverá para receber comandos do LED.

1. Adicione o código a seguir logo acima do loop principal, após a `mqtt_client.loop_start()` linha:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Este código define uma função, `handle_command`, que lê uma mensagem como um documento JSON e procura o valor da `led_on` propriedade. Se estiver definido como `True` o LED é ligado; caso contrário, é desligado.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Execute o código da mesma forma que você executou o código da parte anterior da atividade. Se estiver usando um dispositivo IoT virtual, verifique se o aplicativo CounterFit está em execução e se o sensor de luz e o LED foram criados nos pinos corretos.

1. Ajuste os níveis de luz detectados pelo seu dispositivo físico ou virtual. As mensagens recebidas e os comandos enviados serão exibidos no terminal. O LED também será ligado e desligado de acordo com o nível de luz.

> 💁 Você encontra este código na pasta [código de comandos/dispositivo virtual](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ou na pasta [código de comandos/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Você programou seu dispositivo com sucesso para responder aos comandos de um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->