# Publicera temperatur – virtuell IoT-maskinvara och Raspberry Pi

I den här delen av lektionen publicerar du temperaturvärdena som identifieras av Raspberry Pi eller den virtuella IoT-enheten via MQTT, så att de kan användas senare för att beräkna GDD.

## Publicera temperaturen

När temperaturen har lästs av kan den publiceras via MQTT till viss ”serverkod” som läser av värdena och lagrar dem så att de kan användas för en GDD-beräkning.

### Uppgift – publicera temperaturen

Programmera enheten så att den publicerar temperaturdata.

1. Öppna `temperature-sensor` app-projektet om det inte redan är öppet

1. Upprepa stegen från lektion 4 för att ansluta till MQTT och skicka telemetri. Du använder samma offentliga Mosquitto-broker.

    Stegen är följande:

    - Lägg till pip-paketet för MQTT
    - Lägg till koden för att ansluta till MQTT-brokern
    - Lägg till koden för att publicera telemetri

    > ⚠️ Se [anvisningarna för att ansluta till MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) och [anvisningarna för att skicka telemetri](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) från lektion 4 om det behövs.

1. Se till att `client_name` återspeglar namnet på det här projektet:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. För telemetrin ska du i stället för att skicka ett ljusvärde skicka temperaturvärdet från DHT-sensorn i en egenskap i JSON-dokumentet med namnet `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperaturvärdet behöver inte läsas av särskilt ofta – det ändras inte mycket under en kort tidsperiod, så ställ in `time.sleep` på 10 minuter:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` funktionen tar tiden i sekunder, så för att göra värdet lättare att läsa skickas det som resultatet av en beräkning. Det går 60 s på en minut, så 10 × (60 s på en minut) ger en fördröjning på 10 minuter.

1. Kör koden på samma sätt som du körde koden från föregående del av uppgiften. Om du använder en virtuell IoT-enhet ska du se till att CounterFit-appen körs och att fuktighets- och temperatursensorerna har skapats på rätt stift.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 Du hittar den här koden i mappen [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) eller i mappen [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 Du har publicerat temperaturen som telemetri från enheten.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->