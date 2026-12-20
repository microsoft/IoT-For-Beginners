# Controla tu luz nocturna a través de Internet - Wio Terminal

En esta parte de la lección, enviarás telemetría con los niveles de luz desde tu Wio Terminal al agente MQTT.

## Instala las bibliotecas JSON de Arduino

Una forma popular de enviar mensajes por MQTT es usar JSON. Hay una biblioteca de Arduino para JSON que facilita la lectura y escritura de documentos JSON.

### Tarea

Instala la biblioteca Arduino JSON.

1. Abre el proyecto de luz nocturna en VS Code.

1. Añade lo siguiente como una línea adicional a la `lib_deps` lista del `platformio.ini` archivo:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Esto importa [ArduinoJson](https://arduinojson.org), una biblioteca JSON de Arduino.

## Publica telemetría

El siguiente paso es crear un documento JSON con telemetría y enviarlo al agente MQTT.

### Tarea: publicar telemetría

Publica telemetría en el agente MQTT.

1. Añade el siguiente código al final del `config.h` archivo para definir el nombre del tema de telemetría para el agente MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    El `CLIENT_TELEMETRY_TOPIC` es el tema en el que el dispositivo publicará los niveles de luz.

1. Abre el `main.cpp` archivo

1. Añade la siguiente `#include` directiva al principio del archivo:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Añade el siguiente código dentro de la función `loop` , justo antes de `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Este código lee el nivel de luz y crea un documento JSON con ese nivel usando ArduinoJson. Luego, este se serializa en una cadena y el cliente MQTT lo publica en el tema MQTT de telemetría.

1. Sube el código a tu Wio Terminal y usa el Monitor serie para ver los niveles de luz que se envían al agente MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Puedes encontrar este código en la carpeta llamada [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Has enviado correctamente telemetría desde tu dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->