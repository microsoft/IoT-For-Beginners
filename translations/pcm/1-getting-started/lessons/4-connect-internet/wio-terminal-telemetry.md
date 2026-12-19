# Control ya nightlight ova di Internet - Wio Terminal

For dis part of di lesson, you go send telemetry wey get light levels from ya Wio Terminal go di MQTT broker.

## Install di JSON Arduino libraries

One popular way to send messages ova MQTT na to use JSON. One Arduino library dey for JSON wey dey make am easier to read and write JSON documents.

### Task

Install di Arduino JSON library.

1. Open di nightlight project for VS Code.

1. Add dis as one extra line to di `lib_deps` list inside di `platformio.ini` file:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Dis one import [ArduinoJson](https://arduinojson.org), one Arduino JSON library.

## Publish telemetry

Di next step na to create one JSON document wey get telemetry, then send am go di MQTT broker.

### Task - publish telemetry

Publish telemetry go di MQTT broker.

1. Add dis code for di bottom of di `config.h` file to set di telemetry topic name for di MQTT broker:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Di `CLIENT_TELEMETRY_TOPIC` na di topic wey di device go publish light levels to.

1. Open di `main.cpp` file

1. Add dis `#include` directive for di top of di file:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Add dis code inside di `loop` function, just before di `delay`:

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

    Dis code dey read di light level, then e dey create one JSON document with ArduinoJson wey contain dis level. After dat, e turn am to one string and di MQTT client publish am for di telemetry MQTT topic.

1. Upload di code go ya Wio Terminal, then use di Serial Monitor to see di light levels wey dey go di MQTT broker.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 You fit find dis code for di [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) folder.

😀 You don successfully send telemetry from ya device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->