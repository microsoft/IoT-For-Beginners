# Udgiv temperatur – virtuel IoT-hardware og Raspberry Pi

I denne del af lektionen udgiver du temperaturværdierne, der registreres af Raspberry Pi eller den virtuelle IoT-enhed, via MQTT, så de senere kan bruges til at beregne GDD.

## Udgiv temperaturen

Når temperaturen er blevet aflæst, kan den udgives via MQTT til noget "serverkode", der aflæser værdierne og gemmer dem, så de er klar til brug i en GDD-beregning.

### Opgave – udgiv temperaturen

Programmér enheden til at udgive temperaturdataene.

1. Åbn `temperature-sensor` app-projektet, hvis det ikke allerede er åbent

1. Gentag trinnene fra lektion 4 for at oprette forbindelse til MQTT og sende telemetri. Du skal bruge den samme offentlige Mosquitto-broker.

    Trinnene er:

    - Tilføj MQTT-pip-pakken
    - Tilføj koden, der opretter forbindelse til MQTT-brokeren
    - Tilføj koden, der udgiver telemetri

    > ⚠️ Se [vejledningen til at oprette forbindelse til MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) og [vejledningen til at sende telemetri](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) fra lektion 4, hvis det er nødvendigt.

1. Sørg for, at `client_name` afspejler projektets navn:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. For telemetrien skal du i stedet for at sende en lysværdi sende temperaturværdien, der aflæses fra DHT-sensoren, i en egenskab i JSON-dokumentet med navnet `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperaturværdien behøver ikke at blive aflæst særlig ofte – den ændrer sig ikke meget på kort tid, så indstil `time.sleep` til 10 minutter:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` funktionen tager tiden i sekunder, så for at gøre værdien lettere at aflæse angives den som resultatet af en beregning. Der er 60 sekunder på et minut, så 10 x (60 sekunder på et minut) giver en forsinkelse på 10 minutter.

1. Kør koden på samme måde, som du kørte koden fra den forrige del af opgaven. Hvis du bruger en virtuel IoT-enhed, skal du sørge for, at CounterFit-appen kører, og at fugtigheds- og temperatursensorerne er oprettet på de korrekte ben.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Du kan finde denne kode i mappen [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) eller i mappen [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Du har nu udgivet temperaturen som telemetri fra din enhed.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->