# Udgiv temperatur - Wio Terminal

I denne del af lektionen udgiver du temperaturværdierne, som Wio Terminal registrerer, via MQTT, så de senere kan bruges til at beregne GDD.

## Udgiv temperaturen

Når temperaturen er blevet aflæst, kan den udgives via MQTT til noget "serverkode", der aflæser værdierne og gemmer dem, så de er klar til at blive brugt til en GDD-beregning. Mikrokontrollere aflæser ikke tiden fra internettet og holder ikke automatisk styr på tiden med et realtidsur. Enheden skal programmeres til det, forudsat at den har den nødvendige hardware.

For at gøre tingene enklere i denne lektion sendes tiden ikke sammen med sensordataene. I stedet kan serverkoden tilføje den senere, når den modtager meddelelserne.

### Opgave

Programmer enheden til at udgive temperaturdataene.

1. Åbn `temperature-sensor` Wio Terminal-projektet

1. Gentag trinnene fra lektion 4 for at oprette forbindelse til MQTT og sende telemetridata. Du skal bruge den samme offentlige Mosquitto-broker.

    Trinnene er:

    - Føj Seeed WiFi- og MQTT-bibliotekerne til `.ini` filen
    - Tilføj konfigurationsfilen og koden til at oprette forbindelse til WiFi
    - Tilføj koden til at oprette forbindelse til MQTT-brokeren
    - Tilføj koden til at udgive telemetridata

    > ⚠️ Se [vejledningen til at oprette forbindelse til MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) og [vejledningen til at sende telemetridata](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) fra lektion 4, hvis det er nødvendigt.

1. Sørg for, at `CLIENT_NAME` i `config.h` -headerfilen afspejler dette projekt:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. For telemetridataene skal du i stedet for at sende en lysværdi sende temperaturværdien, der er aflæst fra DHT-sensoren, i en egenskab i JSON-dokumentet kaldet `temperature` ved at ændre `loop` funktionen i `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Temperaturværdien behøver ikke at blive aflæst særlig ofte – den ændrer sig ikke meget på kort tid, så indstil `delay` i `loop` funktionen til 10 minutter:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` funktionen tager tiden i millisekunder, så for at gøre værdien lettere at læse angives den som resultatet af en beregning. Der er 1.000 ms på et sekund og 60 s på et minut, så 10 x (60 s på et minut) x (1.000 ms på et sekund) giver en forsinkelse på 10 minutter.

1. Upload dette til din Wio Terminal, og brug den serielle monitor til at se temperaturen blive sendt til MQTT-brokeren.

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

> 💁 Du kan finde denne kode i [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) mappen.

😀 Du har nu udgivet temperaturen som telemetridata fra din enhed.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->