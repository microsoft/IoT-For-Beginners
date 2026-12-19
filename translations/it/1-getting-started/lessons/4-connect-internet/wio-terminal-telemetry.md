# Controlla la tua luce notturna via Internet - Wio Terminal

In questa parte della lezione, invierai dati di telemetria con i livelli di luce dal tuo Wio Terminal al broker MQTT.

## Installa le librerie JSON per Arduino

Un modo diffuso per inviare messaggi tramite MQTT è usare JSON. Esiste una libreria Arduino per JSON che semplifica la lettura e la scrittura di documenti JSON.

### Attività

Installa la libreria Arduino JSON.

1. Apri il progetto della luce notturna in VS Code.

1. Aggiungi quanto segue come riga aggiuntiva all'elenco `lib_deps` nel `platformio.ini` file:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Questo importa [ArduinoJson](https://arduinojson.org), una libreria JSON per Arduino.

## Pubblica i dati di telemetria

Il passaggio successivo consiste nel creare un documento JSON con i dati di telemetria e inviarlo al broker MQTT.

### Attività - pubblica i dati di telemetria

Pubblica i dati di telemetria sul broker MQTT.

1. Aggiungi il codice seguente alla fine del `config.h` file per definire il nome dell'argomento dei dati di telemetria per il broker MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Il `CLIENT_TELEMETRY_TOPIC` è l'argomento su cui il dispositivo pubblicherà i livelli di luce.

1. Apri il `main.cpp` file

1. Aggiungi la seguente `#include` direttiva all'inizio del file:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Aggiungi il codice seguente all'interno della `loop` funzione, subito prima di `delay`:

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

    Questo codice legge il livello di luce e crea un documento JSON che contiene questo livello usando ArduinoJson. Il documento viene quindi serializzato in una stringa e pubblicato sull'argomento MQTT dei dati di telemetria dal client MQTT.

1. Carica il codice sul tuo Wio Terminal e usa il Monitor seriale per vedere i livelli di luce inviati al broker MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Puoi trovare questo codice nella cartella [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Hai inviato correttamente i dati di telemetria dal tuo dispositivo.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->