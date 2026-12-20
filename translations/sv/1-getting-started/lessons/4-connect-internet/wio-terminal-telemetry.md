# Styr din nattlampa via Internet – Wio Terminal

I den här delen av lektionen skickar du telemetri med ljusnivåer från din Wio Terminal till MQTT-mäklaren.

## Installera JSON-biblioteken för Arduino

Ett populärt sätt att skicka meddelanden via MQTT är att använda JSON. Det finns ett Arduino-bibliotek för JSON som gör det enklare att läsa och skriva JSON-dokument.

### Uppgift

Installera Arduino JSON-biblioteket.

1. Öppna nattlampsprojektet i VS Code.

1. Lägg till följande som en extra rad i `lib_deps` listan i `platformio.ini` filen:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Detta importerar [ArduinoJson](https://arduinojson.org), ett Arduino-bibliotek för JSON.

## Publicera telemetri

Nästa steg är att skapa ett JSON-dokument med telemetri och skicka det till MQTT-mäklaren.

### Uppgift – publicera telemetri

Publicera telemetri till MQTT-mäklaren.

1. Lägg till följande kod längst ned i `config.h` filen för att definiera telemetriämnets namn för MQTT-mäklaren:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    är `CLIENT_TELEMETRY_TOPIC` det ämne som enheten publicerar ljusnivåer till.

1. Öppna `main.cpp` filen

1. Lägg till följande `#include` direktiv längst upp i filen:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Lägg till följande kod inuti `loop` funktionen, precis före `delay`:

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

    Den här koden läser av ljusnivån och skapar ett JSON-dokument med ArduinoJson som innehåller nivån. Dokumentet serialiseras sedan till en sträng och publiceras på MQTT-telemetriämnet av MQTT-klienten.

1. Ladda upp koden till din Wio Terminal och använd Serial Monitor för att se ljusnivåerna som skickas till MQTT-mäklaren.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Du hittar den här koden i mappen [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Du har skickat telemetri från enheten.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->