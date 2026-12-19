# Ovládejte své noční světlo přes internet – Wio Terminal

V této části lekce odešlete telemetrii s úrovněmi osvětlení ze zařízení Wio Terminal do brokeru MQTT.

## Instalace knihoven Arduino pro JSON

Oblíbeným způsobem odesílání zpráv přes MQTT je použití formátu JSON. Pro JSON existuje knihovna Arduino, která usnadňuje čtení a zápis dokumentů JSON.

### Úkol

Nainstalujte knihovnu ArduinoJson.

1. Otevřete projekt nočního světla ve VS Code.

1. Přidejte následující řádek jako další položku do `lib_deps` seznamu v souboru `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Tím se importuje [ArduinoJson](https://arduinojson.org), knihovna Arduino pro práci s JSON.

## Publikování telemetrie

Dalším krokem je vytvořit dokument JSON s telemetrií a odeslat jej brokeru MQTT.

### Úkol – publikování telemetrie

Publikujte telemetrii do brokeru MQTT.

1. Přidejte následující kód na konec souboru `config.h` k definování názvu tématu telemetrie pro broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Téma `CLIENT_TELEMETRY_TOPIC` je téma, na které bude zařízení publikovat úrovně osvětlení.

1. Otevřete `main.cpp` soubor

1. Přidejte následující `#include` direktivu na začátek souboru:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Přidejte následující kód do funkce `loop` těsně před `delay`:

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

    Tento kód načte úroveň osvětlení a pomocí ArduinoJson vytvoří dokument JSON, který tuto úroveň obsahuje. Ten se pak serializuje do řetězce a klient MQTT jej publikuje do tématu MQTT pro telemetrii.

1. Nahrajte kód do zařízení Wio Terminal a pomocí sériového monitoru sledujte, jak se úrovně osvětlení odesílají do brokeru MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Tento kód najdete v [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) složce.

😀 Úspěšně jste odeslali telemetrii ze svého zařízení.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->