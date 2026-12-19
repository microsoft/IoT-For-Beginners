# Publish di temperature - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go publish di temperature values wey Raspberry Pi or Virtual IoT Device detect through MQTT, so dem fit use am later to calculate GDD.

## Publish di temperature

Once dem don read di temperature, dem fit publish am through MQTT to some 'server' code wey go read di values and store dem, ready to use for GDD calculation.

### Task - publish di temperature

Program di device to publish di temperature data.

1. Open di `temperature-sensor` app project if e never open

1. Repeat di steps wey you do for lesson 4 to connect to MQTT and send telemetry. You go use di same public Mosquitto broker.

    Di steps na:

    - Add di MQTT pip package
    - Add di code to connect to di MQTT broker
    - Add di code to publish telemetry

    > ⚠️ Refer to di [instructions for connecting to MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) and di [instructions for sending telemetry](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) from lesson 4 if you need am.

1. Make sure di `client_name` show di name of dis project:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. For telemetry, instead of sending light value, send di temperature value wey dem read from di DHT sensor inside one property for di JSON document wey dem call `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Dem no need to read di temperature value often - e no go change much within short time, so set di `time.sleep` to 10 minutes:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Di `sleep` function dey take time for seconds, so to make am easier to read, dem pass di value as result of one calculation. 60s dey one minute, so 10 x (60s dey one minute) go give 10-minute delay.

1. Run di code di same way wey you run di code from di previous part of di assignment. If you dey use virtual IoT device, make sure say di CounterFit app dey run and say dem don create di humidity and temperature sensors for di correct pins.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 You fit find dis code for di [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) folder or di [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) folder.

😀 You don successfully publish di temperature as telemetry from your device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->