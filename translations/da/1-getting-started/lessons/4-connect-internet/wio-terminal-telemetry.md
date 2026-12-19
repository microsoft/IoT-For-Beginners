# Styr din natlampe via internettet – Wio Terminal

I denne del af lektionen sender du telemetri med lysniveauer fra din Wio Terminal til MQTT-brokeren.

## Installer JSON-bibliotekerne til Arduino

En populær måde at sende meddelelser via MQTT på er at bruge JSON. Der findes et Arduino-bibliotek til JSON, som gør det nemmere at læse og skrive JSON-dokumenter.

### Opgave

Installer Arduino JSON-biblioteket.

1. Åbn natlampeprojektet i VS Code.

1. Tilføj følgende som en ekstra linje på `lib_deps` listen i `platformio.ini` filen:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Dette importerer [ArduinoJson](https://arduinojson.org), et Arduino JSON-bibliotek.

## Publicer telemetri

Næste trin er at oprette et JSON-dokument med telemetri og sende det til MQTT-brokeren.

### Opgave – publicer telemetri

Publicer telemetri til MQTT-brokeren.

1. Tilføj følgende kode nederst i `config.h` filen for at definere navnet på telemetriemnet til MQTT-brokeren:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Det `CLIENT_TELEMETRY_TOPIC` er det emne, som enheden publicerer lysniveauerne på.

1. Åbn `main.cpp` filen

1. Tilføj følgende `#include` direktiv øverst i filen:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Tilføj følgende kode i `loop` funktionen, lige før `delay`:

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

    Denne kode aflæser lysniveauet og opretter et JSON-dokument med dette niveau ved hjælp af ArduinoJson. Derefter serialiseres dokumentet til en streng og publiceres på MQTT-emnet for telemetri af MQTT-klienten.

1. Upload koden til din Wio Terminal, og brug Serial Monitor til at se lysniveauerne, der sendes til MQTT-brokeren.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Du kan finde denne kode i [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) mappen.

😀 Du har sendt telemetri fra din enhed.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->