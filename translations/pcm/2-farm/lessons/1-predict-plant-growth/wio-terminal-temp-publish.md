# Publish temperature - Wio Terminal

For dis part of di lesson, you go publish di temperature values wey Wio Terminal detect ova MQTT so dem fit use am later to calculate GDD.

## Publish di temperature

Once dem don read di temperature, dem fit publish am ova MQTT go some 'server' code wey go read di values, store dem and get dem ready to use for GDD calculation. Microcontrollers no dey read time from di Internet or track time with real-time clock straight out of di box. Dem need program di device to do dis, if e get di hardware wey e need.

To make tins simple for dis lesson, dem no go send time together with di sensor data. Instead, di server code fit add am later when e receive di messages.

### Task

Program di device to publish di temperature data.

1. Open di `temperature-sensor` Wio Terminal project

1. Repeat di steps wey you do for lesson 4 to connect to MQTT and send telemetry. You go use di same public Mosquitto broker.

    Di steps na dese:

    - Add di Seeed WiFi and MQTT libraries to di `.ini` file
    - Add di config file and code to connect to WiFi
    - Add di code to connect to di MQTT broker
    - Add di code to publish telemetry

    > ⚠️ Check di [instructions for connecting to MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) and di [instructions for sending telemetry](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) from lesson 4 if you need am.

1. Make sure say di `CLIENT_NAME` wey dey inside di `config.h` header file match dis project:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. For di telemetry, no send light value; send di temperature value wey you read from di DHT sensor for one property inside di JSON document wey dem call `temperature` by changing di `loop` function inside `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Dem no need read di temperature value often—e no go change much within short time, so set di `delay` wey dey inside di `loop` function to 10 minutes:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Di `delay` function dey take time for milliseconds, so to make am easier to read, dem pass di value as di result of one calculation. 1,000ms dey inside one second, and 60s dey inside one minute, so 10 x (60s dey inside one minute) x (1000ms dey inside one second) gives delay of 10 minutes.

1. Upload dis go your Wio Terminal, then use di serial monitor to see di temperature wey dem dey send go di MQTT broker.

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

> 💁 You fit find dis code inside di [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) folder.

😀 You don successfully publish di temperature as telemetry from your device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->