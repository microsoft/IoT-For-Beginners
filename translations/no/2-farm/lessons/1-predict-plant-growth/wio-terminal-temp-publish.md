# Publiser temperatur – Wio Terminal

I denne delen av leksjonen publiserer du temperaturverdiene som Wio Terminal registrerer, via MQTT, slik at de kan brukes senere til å beregne GDD.

## Publiser temperaturen

Når temperaturen er lest av, kan den publiseres via MQTT til noe «serverkode» som leser verdiene og lagrer dem, slik at de er klare til bruk i en GDD-beregning. Mikrokontrollere leser ikke av tiden fra Internett og holder ikke oversikt over tiden med en sanntidsklokke som standard. Enheten må programmeres til å gjøre dette, forutsatt at den har nødvendig maskinvare.

For å forenkle denne leksjonen sendes ikke tiden sammen med sensordataene. I stedet kan serverkoden legge den til senere når den mottar meldingene.

### Oppgave

Programmer enheten til å publisere temperaturdataene.

1. Åpne `temperature-sensor` Wio Terminal-prosjektet

1. Gjenta trinnene du fulgte i leksjon 4 for å koble til MQTT og sende telemetri. Du skal bruke den samme offentlige Mosquitto-megleren.

    Slik gjør du det:

    - Legg til Seeed WiFi- og MQTT-bibliotekene i `.ini` filen
    - Legg til konfigurasjonsfilen og koden for å koble til WiFi
    - Legg til koden for å koble til MQTT-megleren
    - Legg til koden for å publisere telemetri

    > ⚠️ Se [instruksjonene for å koble til MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) og [instruksjonene for å sende telemetri](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) fra leksjon 4 hvis du trenger det.

1. Sørg for at `CLIENT_NAME` i `config.h` headerfilen gjenspeiler dette prosjektet:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. For telemetrien skal du i stedet for å sende en lysverdi sende temperaturverdien som leses av DHT-sensoren, i en egenskap i JSON-dokumentet som heter `temperature` ved å endre `loop` funksjonen i `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Temperaturverdien trenger ikke å leses av særlig ofte – den endrer seg ikke mye på kort tid, så sett `delay` i `loop` funksjonen til 10 minutter:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` funksjonen tar tiden i millisekunder, så for å gjøre verdien enklere å lese av, sendes den som resultatet av en beregning. Det er 1 000 ms i et sekund og 60 s i et minutt, så 10 x ((60 s i et minutt)) x ((1 000 ms i et sekund)) gir en forsinkelse på 10 minutter.

1. Last opp dette til Wio Terminal, og bruk seriemonitoren til å se temperaturen som sendes til MQTT-megleren.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Du finner denne koden i mappen [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Du har publisert temperaturen som telemetri fra enheten din.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->