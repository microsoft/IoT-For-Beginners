# Controla tu luz nocturna a través de Internet - Wio Terminal

En esta parte de la lección, te suscribirás a los comandos enviados desde un agente MQTT a tu Wio Terminal.

## Suscríbete a los comandos

El siguiente paso es suscribirte a los comandos enviados desde el agente MQTT y responder a ellos.

### Tarea

Suscríbete a los comandos.

1. Abre el proyecto de la luz nocturna en VS Code.

1. Añade el siguiente código al final del `config.h` archivo para definir el nombre del tema de los comandos:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    El `SERVER_COMMAND_TOPIC` es el tema al que se suscribirá el dispositivo para recibir comandos del LED.

1. Añade la siguiente línea al final de la `reconnectMQTTClient` función para suscribirte al tema de comandos cuando el cliente MQTT se vuelva a conectar:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. Añade el siguiente código debajo de la `reconnectMQTTClient` función.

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

    Esta función será la devolución de llamada que el cliente MQTT ejecutará cuando reciba un mensaje del servidor.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. Añade el siguiente código a la función `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    Este código establece `clientCallback` como la función de devolución de llamada que se ejecutará cuando se reciba un mensaje del agente MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. Carga el código en tu Wio Terminal y usa el monitor serie para ver los niveles de luz que se envían al agente MQTT.

1. Ajusta los niveles de luz que detecta tu dispositivo físico o virtual. Verás que se reciben mensajes y se envían comandos en el terminal. También verás cómo se enciende y se apaga el LED según el nivel de luz.

> 💁 Puedes encontrar este código en la carpeta [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) .

😀 Has programado correctamente tu dispositivo para que responda a los comandos de un agente MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->