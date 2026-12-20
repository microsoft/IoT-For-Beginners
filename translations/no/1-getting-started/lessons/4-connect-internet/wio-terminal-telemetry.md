# Styr nattlyset via Internett – Wio Terminal

I denne delen av leksjonen sender du telemetri med lysnivåer fra Wio Terminal til MQTT-megleren.

## Installer Arduino JSON-bibliotekene

En populær måte å sende meldinger via MQTT på er å bruke JSON. Det finnes et Arduino-bibliotek for JSON som gjør det enklere å lese og skrive JSON-dokumenter.

### Oppgave

Installer Arduino JSON-biblioteket.

1. Åpne nattlysprosjektet i VS Code.

1. Legg til følgende som en ekstra linje i `lib_deps` listen i `platformio.ini` filen:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Dette importerer [ArduinoJson](https://arduinojson.org), et Arduino JSON-bibliotek.

## Publiser telemetri

Neste trinn er å opprette et JSON-dokument med telemetri og sende det til MQTT-megleren.

### Oppgave – publiser telemetri

Publiser telemetri til MQTT-megleren.

1. Legg til følgende kode nederst i `config.h` filen for å definere navnet på telemetriemnet for MQTT-megleren:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    er `CLIENT_TELEMETRY_TOPIC` emnet enheten publiserer lysnivåer til.

1. Åpne `main.cpp` filen

1. Legg til følgende `#include` direktiv øverst i filen:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Legg til følgende kode i `loop` funksjonen, rett før `delay`:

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

    Denne koden leser lysnivået og oppretter et JSON-dokument som inneholder dette nivået, ved hjelp av ArduinoJson. Deretter serialiseres det til en streng og publiseres på MQTT-telemetriemnet av MQTT-klienten.

1. Last opp koden til Wio Terminal, og bruk Serial Monitor for å se lysnivåene som sendes til MQTT-megleren.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Du finner denne koden i [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) -mappen.

😀 Du har sendt telemetri fra enheten din.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->