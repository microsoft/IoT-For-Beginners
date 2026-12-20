# Upravljajte nočno lučko prek interneta – Wio Terminal

V tem delu lekcije boste s svojega Wio Terminala posredovali telemetrijske podatke o ravni svetlobe posredniku MQTT.

## Namestite knjižnice Arduino za JSON

Priljubljen način pošiljanja sporočil prek MQTT je uporaba JSON-a. Za JSON obstaja knjižnica Arduino, ki olajša branje in zapisovanje dokumentov JSON.

### Naloga

Namestite knjižnico Arduino JSON.

1. V VS Code odprite projekt nočne lučke.

1. Dodajte naslednjo vrstico na `lib_deps` seznam v `platformio.ini` datoteki:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    S tem uvozite [ArduinoJson](https://arduinojson.org), knjižnico Arduino za JSON.

## Objavljanje telemetrijskih podatkov

Naslednji korak je, da ustvarite dokument JSON s telemetrijskimi podatki in ga pošljete posredniku MQTT.

### Naloga – objavite telemetrijske podatke

Objavite telemetrijske podatke posredniku MQTT.

1. Na konec datoteke dodajte naslednjo kodo `config.h` za določitev imena teme za telemetrijo pri posredniku MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Ime `CLIENT_TELEMETRY_TOPIC` je tema, na katero bo naprava objavljala ravni svetlobe.

1. Odprite `main.cpp` datoteko

1. Dodajte naslednjo `#include` direktivo na vrh datoteke:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Dodajte naslednjo kodo znotraj `loop` funkcije, tik pred `delay`:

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

    Ta koda prebere raven svetlobe in s knjižnico ArduinoJson ustvari dokument JSON, ki vsebuje to vrednost. Nato se dokument serializira v niz, odjemalec MQTT pa ga objavi na temi MQTT za telemetrijo.

1. Naložite kodo v svoj Wio Terminal in si v serijskem monitorju oglejte ravni svetlobe, poslane posredniku MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 To kodo najdete v mapi [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Uspešno ste poslali telemetrijske podatke iz svoje naprave.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->