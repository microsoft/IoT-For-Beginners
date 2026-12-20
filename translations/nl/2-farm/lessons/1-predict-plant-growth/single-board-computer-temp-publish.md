# Temperatuur publiceren - Virtuele IoT-hardware en Raspberry Pi

In dit deel van de les publiceer je de temperatuurwaarden die zijn gemeten door de Raspberry Pi of het virtuele IoT-apparaat via MQTT, zodat ze later kunnen worden gebruikt om GDD te berekenen.

## De temperatuur publiceren

Zodra de temperatuur is gemeten, kan deze via MQTT worden gepubliceerd naar code op een 'server'. Die code leest de waarden en slaat ze op, zodat ze klaar zijn voor gebruik bij een GDD-berekening.

### Opdracht - de temperatuur publiceren

Programmeer het apparaat om de temperatuurgegevens te publiceren.

1. Open het `temperature-sensor` app-project als het nog niet geopend is

1. Herhaal de stappen uit les 4 om verbinding te maken met MQTT en telemetrie te verzenden. Je gebruikt dezelfde openbare Mosquitto-broker.

    De stappen hiervoor zijn:

    - Voeg het MQTT-pip-pakket toe
    - Voeg de code toe om verbinding te maken met de MQTT-broker
    - Voeg de code toe om telemetrie te publiceren

    > ⚠️ Raadpleeg indien nodig [de instructies om verbinding te maken met MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) en [de instructies voor het verzenden van telemetrie](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) uit les 4.

1. Zorg ervoor dat de `client_name` de naam van dit project weerspiegelt:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Verzend voor de telemetrie geen lichtwaarde, maar de temperatuurwaarde die is gemeten door de DHT-sensor, in een eigenschap van het JSON-document met de naam `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. De temperatuur hoeft niet erg vaak te worden gemeten: deze verandert niet veel in korte tijd. Stel daarom de `time.sleep` in op 10 minuten:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 De `sleep` functie neemt de tijd in seconden. Om de waarde gemakkelijker af te lezen, wordt deze daarom doorgegeven als het resultaat van een berekening. Er zitten 60 seconden in een minuut, dus 10 x (60 seconden in een minuut) geeft een vertraging van 10 minuten.

1. Voer de code op dezelfde manier uit als de code uit het vorige deel van de opdracht. Als je een virtueel IoT-apparaat gebruikt, zorg er dan voor dat de CounterFit-app actief is en dat de vochtigheids- en temperatuursensoren op de juiste pinnen zijn aangemaakt.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Je vindt deze code in de map [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) of in de map [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Je hebt de temperatuur met succes als telemetrie vanaf je apparaat gepubliceerd.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->