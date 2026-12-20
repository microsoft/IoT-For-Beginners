# Publisere temperatur – virtuell IoT-maskinvare og Raspberry Pi

I denne delen av leksjonen publiserer du temperaturverdiene som Raspberry Pi eller den virtuelle IoT-enheten registrerer, via MQTT, slik at de kan brukes senere til å beregne GDD.

## Publisere temperaturen

Når temperaturen er lest, kan den publiseres via MQTT til noe «server»-kode som leser verdiene og lagrer dem slik at de kan brukes til en GDD-beregning.

### Oppgave – publiser temperaturen

Programmer enheten til å publisere temperaturdataene.

1. Åpne `temperature-sensor` app-prosjektet hvis det ikke allerede er åpent

1. Gjenta trinnene fra leksjon 4 for å koble til MQTT og sende telemetri. Du skal bruke den samme offentlige Mosquitto-megleren.

    Slik gjør du det:

    - Legg til MQTT-pip-pakken
    - Legg til kode for å koble til MQTT-megleren
    - Legg til kode for å publisere telemetri

    > ⚠️ Se [instruksjonene for å koble til MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) og [instruksjonene for å sende telemetri](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) fra leksjon 4 hvis du trenger det.

1. Sørg for at `client_name` gjenspeiler navnet på dette prosjektet:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. For telemetrien skal du i stedet for å sende en lysverdi sende temperaturverdien som leses fra DHT-sensoren, i en egenskap i JSON-dokumentet som heter `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperaturverdien trenger ikke å leses særlig ofte – den endrer seg ikke mye i løpet av kort tid, så sett `time.sleep` til 10 minutter:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funksjonen `sleep` tar tiden i sekunder, så for å gjøre verdien enklere å lese sendes den som resultatet av en beregning. Det er 60 s i et minutt, så 10 x (60 s i et minutt) gir en forsinkelse på 10 minutter.

1. Kjør koden på samme måte som du kjørte koden fra forrige del av oppgaven. Hvis du bruker en virtuell IoT-enhet, må du sørge for at CounterFit-appen kjører, og at fuktighets- og temperatursensorene er opprettet på de riktige pinnene.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Du finner denne koden i mappen [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) eller i mappen [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Du har publisert temperaturen som telemetri fra enheten din.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->