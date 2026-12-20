# Controle sua luz noturna pela Internet - Wio Terminal

Nesta parte da lição, você vai se inscrever para receber comandos enviados de um broker MQTT para o seu Wio Terminal.

## Inscreva-se para receber comandos

A próxima etapa é se inscrever para receber os comandos enviados pelo broker MQTT e responder a eles.

### Tarefa

Inscreva-se para receber comandos.

1. Abra o projeto nightlight no VS Code.

1. Adicione o seguinte código ao final do `config.h` arquivo para definir o nome do tópico dos comandos:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    O `SERVER_COMMAND_TOPIC` é o tópico em que o dispositivo vai se inscrever para receber comandos do LED.

1. Adicione a seguinte linha ao final da `reconnectMQTTClient` função para se inscrever no tópico de comandos quando o cliente MQTT se reconectar:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Adicione o seguinte código abaixo da `reconnectMQTTClient` função.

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

    Esta função será o callback que o cliente MQTT chamará quando receber uma mensagem do servidor.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Adicione o seguinte código à `createMQTTClient` função:

    ```cpp
    client.setCallback(clientCallback);
    ```

    Este código define o `clientCallback` como o callback a ser chamado quando uma mensagem é recebida do broker MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Carregue o código no seu Wio Terminal e use o Serial Monitor para ver os níveis de luz enviados ao broker MQTT.

1. Ajuste os níveis de luz detectados pelo seu dispositivo físico ou virtual. Você verá mensagens sendo recebidas e comandos sendo enviados no terminal. Também verá o LED sendo ligado e desligado dependendo do nível de luz.

> Você pode encontrar este código na pasta [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) pasta.

😀 Você programou seu dispositivo com sucesso para responder a comandos de um broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->