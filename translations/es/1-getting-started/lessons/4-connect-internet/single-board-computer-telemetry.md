# Controla tu luz nocturna a través de Internet: hardware IoT virtual y Raspberry Pi

En esta parte de la lección, enviarás telemetría con niveles de luz desde tu Raspberry Pi o dispositivo IoT virtual a un agente MQTT.

## Publicar telemetría

El siguiente paso es crear un documento JSON con telemetría y enviarlo al agente MQTT.

### Tarea

Publica telemetría en el agente MQTT.

1. Abre el proyecto de la luz nocturna en VS Code.

1. Si utilizas un dispositivo IoT virtual, asegúrate de que el terminal esté ejecutando el entorno virtual. Si utilizas una Raspberry Pi, no usarás un entorno virtual.

1. Añade la siguiente importación en la parte superior del `app.py` archivo:

    ```python
    import json
    ```

    La `json` biblioteca se utiliza para codificar la telemetría como un documento JSON.

1. Añade lo siguiente después de la `client_name` declaración:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    El `client_telemetry_topic` es el tema MQTT en el que el dispositivo publicará los niveles de luz.

1. Sustituye el contenido del `while True:` bucle al final del archivo por lo siguiente:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Este código empaqueta el nivel de luz en un documento JSON y lo publica en el agente MQTT. Luego, hace una pausa para reducir la frecuencia con la que se envían los mensajes.

1. Ejecuta el código de la misma manera que ejecutaste el código de la parte anterior de la tarea. Si utilizas un dispositivo IoT virtual, asegúrate de que la aplicación CounterFit esté en ejecución y de que el sensor de luz y el LED se hayan creado en los pines correctos.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 Puedes encontrar este código en la carpeta [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) o en la carpeta [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 Has enviado correctamente telemetría desde tu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->