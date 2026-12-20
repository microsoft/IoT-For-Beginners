# Publicera temperatur – Wio Terminal

I den här delen av lektionen publicerar du temperaturvärdena som registreras av Wio Terminal via MQTT, så att de kan användas senare för att beräkna GDD.

## Publicera temperaturen

När temperaturen har lästs av kan den publiceras via MQTT till viss ”serverkod” som läser av värdena och lagrar dem så att de är redo att användas för en GDD-beräkning. Mikrokontroller läser inte av tiden från internet eller håller reda på tiden med en realtidsklocka direkt ur lådan. Enheten måste programmeras för att göra detta, förutsatt att den har den nödvändiga maskinvaran.

För att förenkla den här lektionen skickas inte tiden tillsammans med sensordata. I stället kan serverkoden lägga till den senare när meddelandena tas emot.

### Uppgift

Programmera enheten så att den publicerar temperaturdata.

1. Öppna `temperature-sensor` Wio Terminal-projektet

1. Upprepa stegen från lektion 4 för att ansluta till MQTT och skicka telemetri. Du använder samma offentliga Mosquitto-mäklare.

    Stegen är:

    - Lägg till Seeed WiFi- och MQTT-biblioteken i `.ini` filen
    - Lägg till konfigurationsfilen och koden för att ansluta till WiFi
    - Lägg till koden för att ansluta till MQTT-mäklaren
    - Lägg till koden för att publicera telemetri

    > ⚠️ Se [anvisningarna för att ansluta till MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) och [anvisningarna för att skicka telemetri](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) från lektion 4 vid behov.

1. Se till att `CLIENT_NAME` i `config.h` huvudfilen återspeglar det här projektet:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. För telemetrin ska du i stället för att skicka ett ljusvärde skicka temperaturvärdet som lästs av DHT-sensorn i en egenskap i JSON-dokumentet som heter `temperature` genom att ändra `loop` funktionen i `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Temperaturvärdet behöver inte läsas av särskilt ofta – det förändras inte mycket under en kort tidsperiod. Ställ därför in `delay` i `loop` funktionen på 10 minuter:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funktionen `delay` tar tiden i millisekunder, så för att göra värdet lättare att läsa skickas det som resultatet av en beräkning. Det går 1 000 ms på en sekund och 60 s på en minut, så 10 x (60 s på en minut) x (1 000 ms på en sekund) ger en fördröjning på 10 minuter.

1. Ladda upp detta till din Wio Terminal och använd den seriella monitorn för att se temperaturen skickas till MQTT-mäklaren.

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

> 💁 Du hittar den här koden i mappen [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Du har publicerat temperaturen som telemetri från enheten.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->