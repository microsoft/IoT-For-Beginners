# Publicar la temperatura - Hardware IoT virtual y Raspberry Pi

En esta parte de la lección, publicarás los valores de temperatura detectados por la Raspberry Pi o el dispositivo IoT virtual mediante MQTT para poder utilizarlos más adelante para calcular los GDD.

## Publicar la temperatura

Una vez leída la temperatura, se puede publicar mediante MQTT a algún código de «servidor» que lea los valores y los almacene para utilizarlos en un cálculo de GDD.

### Tarea: publicar la temperatura

Programa el dispositivo para publicar los datos de temperatura.

1. Abre el proyecto de la aplicación `temperature-sensor` si aún no está abierto

1. Repite los pasos que seguiste en la lección 4 para conectarte a MQTT y enviar telemetría. Usarás el mismo agente público de Mosquitto.

    Estos son los pasos:

    - Añade el paquete pip de MQTT
    - Añade el código para conectarte al agente MQTT
    - Añade el código para publicar telemetría

    > ⚠️ Consulta las [instrucciones para conectarse a MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) y las [instrucciones para enviar telemetría](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) de la lección 4, si es necesario.

1. Asegúrate de que el `client_name` refleje el nombre de este proyecto:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Para la telemetría, en lugar de enviar un valor de luz, envía el valor de temperatura leído por el sensor DHT en una propiedad del documento JSON llamada `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. No es necesario leer el valor de temperatura muy a menudo: no cambiará mucho en poco tiempo, así que establece el `time.sleep` en 10 minutos:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 La función `sleep` recibe el tiempo en segundos, así que, para que sea más fácil leer el valor, se pasa como resultado de un cálculo. Hay 60 s en un minuto, así que 10 × (60 s en un minuto) da un retraso de 10 minutos.

1. Ejecuta el código del mismo modo que ejecutaste el de la parte anterior de la tarea. Si utilizas un dispositivo IoT virtual, asegúrate de que la aplicación CounterFit esté en ejecución y de que los sensores de humedad y temperatura se hayan creado en los pines correctos.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Puedes encontrar este código en la carpeta [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) o en la carpeta [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Has publicado correctamente la temperatura como telemetría desde tu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->