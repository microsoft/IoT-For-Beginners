# Bedien je nachtlampje via internet - Wio Terminal

In dit deel van de les verstuur je telemetrie met lichtniveaus van je Wio Terminal naar de MQTT-broker.

## Installeer de JSON-bibliotheken voor Arduino

Een populaire manier om berichten via MQTT te versturen is met JSON. Er is een Arduino-bibliotheek voor JSON die het lezen en schrijven van JSON-documenten eenvoudiger maakt.

### Taak

Installeer de Arduino JSON-bibliotheek.

1. Open het nachtlampjesproject in VS Code.

1. Voeg het volgende toe als extra regel aan de `lib_deps` lijst in het `platformio.ini` bestand:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Dit importeert [ArduinoJson](https://arduinojson.org), een Arduino JSON-bibliotheek.

## Telemetrie publiceren

De volgende stap is een JSON-document met telemetrie maken en dit naar de MQTT-broker versturen.

### Taak - telemetrie publiceren

Publiceer telemetrie naar de MQTT-broker.

1. Voeg de volgende code toe aan het einde van het `config.h` bestand om de naam van het telemetrieonderwerp voor de MQTT-broker te definiëren:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    De `CLIENT_TELEMETRY_TOPIC` is het onderwerp waarnaar het apparaat lichtniveaus publiceert.

1. Open het `main.cpp` bestand

1. Voeg de volgende `#include` directive toe bovenaan het bestand:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Voeg de volgende code toe binnen de `loop` functie, vlak vóór de `delay`:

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

    Deze code leest het lichtniveau uit en maakt met ArduinoJson een JSON-document met dit niveau. Dit wordt vervolgens geserialiseerd naar een tekenreeks en door de MQTT-client gepubliceerd op het MQTT-telemetrieonderwerp.

1. Upload de code naar je Wio Terminal en gebruik de seriële monitor om de lichtniveaus te bekijken die naar de MQTT-broker worden verstuurd.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Je vindt deze code in de map [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Je hebt met succes telemetrie vanaf je apparaat verstuurd.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->