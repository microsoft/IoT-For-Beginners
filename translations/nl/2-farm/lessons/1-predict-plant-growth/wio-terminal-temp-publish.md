# Temperatuur publiceren - Wio Terminal

In dit deel van de les publiceer je de temperatuurwaarden die door de Wio Terminal zijn gedetecteerd via MQTT, zodat je ze later kunt gebruiken om GDD te berekenen.

## De temperatuur publiceren

Zodra de temperatuur is uitgelezen, kan deze via MQTT worden gepubliceerd naar code op een 'server'. Die code leest de waarden en slaat ze op, zodat ze klaarstaan voor een GDD-berekening. Microcontrollers halen niet standaard de tijd van internet op en houden de tijd niet bij met een realtimeklok. Het apparaat moet hiervoor worden geprogrammeerd, ervan uitgaande dat het over de benodigde hardware beschikt.

Om het voor deze les eenvoudig te houden, wordt de tijd niet met de sensorgegevens meegestuurd. De servercode kan de tijd later toevoegen wanneer deze de berichten ontvangt.

### Opdracht

Programmeer het apparaat om de temperatuurgegevens te publiceren.

1. Open het `temperature-sensor` Wio Terminal-project

1. Herhaal de stappen uit les 4 om verbinding te maken met MQTT en telemetrie te verzenden. Je gebruikt dezelfde openbare Mosquitto-broker.

    De stappen hiervoor zijn:

    - Voeg de Seeed WiFi- en MQTT-bibliotheken toe aan het `.ini` bestand
    - Voeg het configuratiebestand en de code toe om verbinding te maken met WiFi
    - Voeg de code toe om verbinding te maken met de MQTT-broker
    - Voeg de code toe om telemetrie te publiceren

    > ⚠️ Raadpleeg indien nodig de [instructies voor verbinding maken met MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) en de [instructies voor het verzenden van telemetrie](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) uit les 4.

1. Zorg ervoor dat de `CLIENT_NAME` in het `config.h` headerbestand dit project weerspiegelt:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Verzend voor de telemetrie niet langer een lichtwaarde, maar verzend de temperatuurwaarde die van de DHT-sensor is uitgelezen in een eigenschap van het JSON-document met de naam `temperature` door de `loop` functie in `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. De temperatuur hoeft niet vaak te worden uitgelezen: in korte tijd verandert deze niet veel. Stel daarom de `delay` in de `loop` functie in op 10 minuten:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 De `delay` functie gebruikt tijd in milliseconden. Om de waarde gemakkelijker af te lezen, wordt deze daarom als resultaat van een berekening doorgegeven. Er zijn 1.000 ms in een seconde en 60 s in een minuut, dus 10 x (60 s in een minuut) x (1.000 ms in een seconde) geeft een vertraging van 10 minuten.

1. Upload dit naar je Wio Terminal en gebruik de seriële monitor om te zien hoe de temperatuur naar de MQTT-broker wordt verzonden.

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

> 💁 Je vindt deze code in de map [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Je hebt de temperatuur met succes als telemetrie vanaf je apparaat gepubliceerd.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->