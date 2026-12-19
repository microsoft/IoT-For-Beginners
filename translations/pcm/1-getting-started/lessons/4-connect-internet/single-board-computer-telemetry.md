# Control your nightlight through the Internet - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go send telemetry wey get light levels from your Raspberry Pi or virtual IoT device go an MQTT broker.

## Publish telemetry

Di next step na to create JSON document wey get telemetry and send am go di MQTT broker.

### Task

Publish telemetry go di MQTT broker.

1. Open di nightlight project for VS Code.

1. If you dey use virtual IoT device, make sure say di terminal dey run di virtual environment. If you dey use Raspberry Pi, you no go use virtual environment.

1. Add dis import for di top of di `app.py` file:

    ```python
    import json
    ```

    Di `json` library dey encode di telemetry as JSON document.

1. Add dis one after di `client_name` declaration:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    Di `client_telemetry_topic` na MQTT topic wey di device go publish light levels to.

1. Replace wetin dey inside di `while True:` loop for di end of di file wit dis:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    Dis code package di light level inside JSON document and publish am go di MQTT broker. E come sleep so e go reduce how often e dey send messages.

1. Run di code di same way wey you run di code from di previous part of di assignment. If you dey use virtual IoT device, make sure say di CounterFit app dey run and dem don create di light sensor and LED for di correct pins.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 You fit find dis code for di [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) folder or di [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) folder.

😀 You don successfully send telemetry from your device.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->