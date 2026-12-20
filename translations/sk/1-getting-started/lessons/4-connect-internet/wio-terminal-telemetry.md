# Ovládajte svoje nočné svetlo cez internet – Wio Terminal

V tejto časti lekcie odošlete telemetrické údaje o úrovni osvetlenia zo zariadenia Wio Terminal do sprostredkovateľa MQTT.

## Nainštalujte knižnice Arduino pre JSON

Obľúbeným spôsobom odosielania správ cez MQTT je použitie JSON. Knižnica Arduino pre JSON uľahčuje čítanie a zapisovanie dokumentov JSON.

### Úloha

Nainštalujte knižnicu ArduinoJson.

1. Otvorte projekt nočného svetla vo VS Code.

1. Pridajte nasledujúci riadok navyše do zoznamu `lib_deps` v súbore `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Týmto sa importuje [ArduinoJson](https://arduinojson.org), knižnica Arduino pre JSON.

## Publikovanie telemetrie

Ďalším krokom je vytvorenie dokumentu JSON s telemetrickými údajmi a jeho odoslanie do sprostredkovateľa MQTT.

### Úloha – publikovanie telemetrie

Publikujte telemetriu do sprostredkovateľa MQTT.

1. Pridajte nasledujúci kód na koniec `config.h` súboru na definovanie názvu témy telemetrie pre sprostredkovateľa MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Názov `CLIENT_TELEMETRY_TOPIC` je téma, na ktorú bude zariadenie odosielať údaje o úrovni osvetlenia.

1. Otvorte `main.cpp` súbor

1. Pridajte nasledujúcu `#include` direktívu na začiatok súboru:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Pridajte nasledujúci kód do funkcie `loop` tesne pred `delay`:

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

    Tento kód načíta úroveň osvetlenia a pomocou knižnice ArduinoJson vytvorí dokument JSON, ktorý túto úroveň obsahuje. Potom sa dokument serializuje do reťazca a klient MQTT ho publikuje v téme MQTT pre telemetriu.

1. Nahrajte kód do zariadenia Wio Terminal a pomocou sériového monitora sledujte, ako sa údaje o úrovni osvetlenia odosielajú do sprostredkovateľa MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Tento kód nájdete v priečinku [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Úspešne ste odoslali telemetriu zo svojho zariadenia.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->