# Controlar a luz noturna através da Internet - Hardware IoT virtual e Raspberry Pi

Nesta parte da lição, vai subscrever os comandos enviados por um broker MQTT para o seu Raspberry Pi ou dispositivo IoT virtual.

## Subscrever comandos

O passo seguinte é subscrever os comandos enviados pelo broker MQTT e responder-lhes.

### Tarefa

Subscreva os comandos.

1. Abra o projeto da luz noturna no VS Code.

1. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que o terminal está a executar o ambiente virtual. Se estiver a utilizar um Raspberry Pi, não irá utilizar um ambiente virtual.

1. Adicione o seguinte código após as definições de `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    O `server_command_topic` é o tópico MQTT a que o dispositivo irá subscrever para receber comandos para o LED.

1. Adicione o seguinte código imediatamente antes do ciclo principal, após a `mqtt_client.loop_start()` linha:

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

    Este código define uma função, `handle_command`, que lê uma mensagem como um documento JSON e procura o valor da propriedade `led_on` . Se estiver definida como `True` o LED acende-se; caso contrário, apaga-se.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Execute o código da mesma forma que executou o código da parte anterior da tarefa. Se estiver a utilizar um dispositivo IoT virtual, certifique-se de que a aplicação CounterFit está em execução e de que o sensor de luz e o LED foram criados nos pinos corretos.

1. Ajuste os níveis de luz detetados pelo seu dispositivo físico ou virtual. As mensagens recebidas e os comandos enviados serão apresentados no terminal. O LED também se acenderá e apagará consoante o nível de luz.

> 💁 Pode encontrar este código na pasta [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ou na pasta [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Programou com sucesso o seu dispositivo para responder aos comandos de um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->