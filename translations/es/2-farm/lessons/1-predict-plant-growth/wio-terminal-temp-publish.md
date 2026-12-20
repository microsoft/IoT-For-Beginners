# Publicar la temperatura - Wio Terminal

En esta parte de la lección, publicarás por MQTT los valores de temperatura detectados por Wio Terminal para poder usarlos más adelante para calcular los grados-día de crecimiento (GDD).

## Publicar la temperatura

Una vez leída la temperatura, se puede publicar por MQTT a un código de «servidor» que leerá los valores y los almacenará para usarlos en un cálculo de GDD. Los microcontroladores no leen la hora de Internet ni llevan un registro del tiempo con un reloj en tiempo real de fábrica; hay que programar el dispositivo para que lo haga, suponiendo que tenga el hardware necesario.

Para simplificar las cosas en esta lección, no se enviará la hora junto con los datos del sensor; en su lugar, el código del servidor podrá añadirla más adelante, cuando reciba los mensajes.

### Tarea

Programa el dispositivo para que publique los datos de temperatura.

1. Abre el `temperature-sensor` proyecto de Wio Terminal

1. Repite los pasos que seguiste en la lección 4 para conectarte a MQTT y enviar telemetría. Usarás el mismo intermediario público de Mosquitto.

    Los pasos son los siguientes:

    - Añade las bibliotecas Seeed WiFi y MQTT al `.ini` archivo
    - Añade el archivo de configuración y el código para conectarte a WiFi
    - Añade el código para conectarte al intermediario MQTT
    - Añade el código para publicar telemetría

    > ⚠️ Consulta las [instrucciones para conectarte a MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) y las [instrucciones para enviar telemetría](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) de la lección 4, si es necesario.

1. Asegúrate de que el `CLIENT_NAME` en el `config.h` archivo de encabezado refleje este proyecto:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Para la telemetría, en lugar de enviar un valor de luz, envía el valor de temperatura leído por el sensor DHT en una propiedad del documento JSON llamada `temperature` cambiando la `loop` función en `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. No es necesario leer el valor de temperatura muy a menudo; no cambiará mucho en poco tiempo, así que configura el `delay` en la `loop` función en 10 minutos:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 La `delay` función toma el tiempo en milisegundos; para que sea más fácil leer el valor, se pasa como resultado de un cálculo. Hay 1,000 ms en un segundo y 60 s en un minuto, así que 10 x (60 s en un minuto) x (1000 ms en un segundo) da como resultado un retraso de 10 minutos.

1. Carga esto en tu Wio Terminal y usa el monitor serie para ver cómo se envía la temperatura al intermediario MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Puedes encontrar este código en la carpeta [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Has publicado correctamente la temperatura como telemetría desde tu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->