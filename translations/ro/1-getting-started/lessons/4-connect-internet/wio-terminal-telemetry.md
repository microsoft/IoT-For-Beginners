# Controlează-ți lumina de noapte prin Internet - Wio Terminal

În această parte a lecției, vei trimite date de telemetrie cu nivelurile de lumină de pe Wio Terminal către brokerul MQTT.

## Instalează bibliotecile JSON pentru Arduino

O modalitate populară de a trimite mesaje prin MQTT este utilizarea JSON. Există o bibliotecă Arduino pentru JSON, care facilitează citirea și scrierea documentelor JSON.

### Sarcină

Instalează biblioteca Arduino JSON.

1. Deschide proiectul pentru lumina de noapte în VS Code.

1. Adaugă următoarea linie suplimentară la `lib_deps` lista din `platformio.ini` fișier:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Aceasta importă [ArduinoJson](https://arduinojson.org), o bibliotecă JSON pentru Arduino.

## Publică date de telemetrie

Următorul pas este să creezi un document JSON cu date de telemetrie și să îl trimiți către brokerul MQTT.

### Sarcină - publică date de telemetrie

Publică date de telemetrie către brokerul MQTT.

1. Adaugă următorul cod la sfârșitul fișierului `config.h` pentru a defini numele subiectului pentru datele de telemetrie de la brokerul MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Variabila `CLIENT_TELEMETRY_TOPIC` este subiectul către care dispozitivul va publica nivelurile de lumină.

1. Deschide `main.cpp` fișierul

1. Adaugă următoarea `#include` directivă în partea de sus a fișierului:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Adaugă următorul cod în interiorul funcției `loop` , chiar înainte de `delay`:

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

    Acest cod citește nivelul de lumină și creează un document JSON folosind ArduinoJson, care conține acest nivel. Apoi, documentul este serializat într-un șir și publicat pe subiectul MQTT pentru datele de telemetrie de către clientul MQTT.

1. Încarcă codul pe Wio Terminal și folosește Monitorul Serial pentru a vedea nivelurile de lumină trimise către brokerul MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Poți găsi acest cod în folderul [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Ai trimis cu succes date de telemetrie de pe dispozitivul tău.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->