# Az éjjeli lámpa vezérlése az interneten keresztül – Wio Terminal

A lecke ezen részében fényerősségi telemetriaadatokat küldesz a Wio Terminalról az MQTT-brókernek.

## A JSON Arduino-könyvtárak telepítése

Az MQTT-n keresztüli üzenetküldés egyik népszerű módja a JSON használata. A JSON-hoz készült Arduino-könyvtár megkönnyíti a JSON-dokumentumok olvasását és írását.

### Feladat

Telepítsd az Arduino JSON-könyvtárat.

1. Nyisd meg az éjjeli lámpa projektet a VS Code-ban.

1. Add hozzá a következő sort a `lib_deps` listájához a `platformio.ini` fájlban:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ez importálja az [ArduinoJson](https://arduinojson.org)Arduino JSON-könyvtárat.

## Telemetria közzététele

A következő lépés egy telemetriaadatokat tartalmazó JSON-dokumentum létrehozása és elküldése az MQTT-brókernek.

### Feladat – telemetria közzététele

Tegyél közzé telemetriaadatokat az MQTT-brókernek.

1. Add hozzá a következő kódot a `config.h` fájl végéhez, hogy meghatározd az MQTT-bróker telemetriatémájának nevét:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    A `CLIENT_TELEMETRY_TOPIC` az a téma, amelyre az eszköz közzéteszi a fényerősségi adatokat.

1. Nyisd meg a `main.cpp` fájlt

1. Add hozzá a következő `#include` direktívát a fájl elejéhez:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Add hozzá a következő kódot a `loop` függvénybe, közvetlenül a `delay`:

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

    Ez a kód beolvassa a fényerősségi értéket, majd az ArduinoJson segítségével létrehoz egy JSON-dokumentumot, amely ezt az értéket tartalmazza. Ezután karakterlánccá alakítja, és az MQTT-kliens közzéteszi a telemetria MQTT-témáján.

1. Töltsd fel a kódot a Wio Terminalra, majd a Soros monitorral ellenőrizd, hogy a fényerősségi adatok elküldődnek-e az MQTT-brókernek.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Ezt a kódot itt találod: [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) mappában.

😀 Sikeresen küldtél telemetriaadatokat az eszközödről.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->