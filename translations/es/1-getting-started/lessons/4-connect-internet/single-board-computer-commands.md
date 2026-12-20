# Controla la luz nocturna a través de Internet: hardware virtual de IoT y Raspberry Pi

En esta parte de la lección, te suscribirás a los comandos enviados desde un agente MQTT a tu Raspberry Pi o dispositivo IoT virtual.

## Suscribirse a comandos

El siguiente paso es suscribirse a los comandos enviados desde el agente MQTT y responder a ellos.

### Tarea

Suscríbete a los comandos.

1. Abre el proyecto de la luz nocturna en VS Code.

1. Si usas un dispositivo IoT virtual, asegúrate de que el terminal esté ejecutando el entorno virtual. Si usas una Raspberry Pi, no usarás un entorno virtual.

1. Añade el siguiente código después de las definiciones de `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    El `server_command_topic` es el tema MQTT al que se suscribirá el dispositivo para recibir comandos del LED.

1. Añade el siguiente código justo antes del bucle principal, después de la `mqtt_client.loop_start()` línea:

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

    Este código define una función, `handle_command`, que lee un mensaje como un documento JSON y busca el valor de la propiedad `led_on` . Si está establecido en `True` , el LED se enciende; de lo contrario, se apaga.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Ejecuta el código del mismo modo que ejecutaste el código de la parte anterior de la tarea. Si usas un dispositivo IoT virtual, asegúrate de que la aplicación CounterFit esté en ejecución y de que el sensor de luz y el LED se hayan creado en los pines correctos.

1. Ajusta los niveles de luz detectados por tu dispositivo físico o virtual. Los mensajes recibidos y los comandos enviados se mostrarán en el terminal. El LED también se encenderá y apagará según el nivel de luz.

> 💁 Puedes encontrar este código en la carpeta [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) o en la carpeta [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 Has programado correctamente tu dispositivo para que responda a los comandos de un agente MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->