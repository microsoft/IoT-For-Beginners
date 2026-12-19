# Controla a luz noturna através da Internet - Wio Terminal

Nesta parte da lição, irá subscrever comandos enviados por um broker MQTT para o seu Wio Terminal.

## Subscrever comandos

O passo seguinte é subscrever os comandos enviados pelo broker MQTT e responder-lhes.

### Tarefa

Subscreva comandos.

1. Abra o projeto nightlight no VS Code.

1. Adicione o código seguinte ao final do ficheiro `config.h` para definir o nome do tópico dos comandos:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    O `SERVER_COMMAND_TOPIC` é o tópico que o dispositivo irá subscrever para receber comandos para o LED.

1. Adicione a linha seguinte ao final da função `reconnectMQTTClient` para subscrever o tópico de comandos quando o cliente MQTT voltar a estabelecer ligação:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Adicione o código seguinte abaixo da função `reconnectMQTTClient` .

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    Esta função será o callback que o cliente MQTT irá chamar quando receber uma mensagem do servidor.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Adicione o código seguinte à função `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Este código define `clientCallback` como callback a chamar quando é recebida uma mensagem do broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Carregue o código no seu Wio Terminal e use o Monitor Série para ver os níveis de luz enviados para o broker MQTT.

1. Ajuste os níveis de luz detetados pelo seu dispositivo físico ou virtual. Verá mensagens a serem recebidas e comandos a serem enviados no terminal. Também verá o LED a acender-se e a apagar-se, consoante o nível de luz.

> 💁 Pode encontrar este código na pasta [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Programou com sucesso o seu dispositivo para responder aos comandos de um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->