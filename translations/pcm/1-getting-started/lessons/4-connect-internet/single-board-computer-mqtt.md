# Control your nightlight through the Internet - Virtual IoT Hardware and Raspberry Pi

Dem need code the IoT device to communicate with *test.mosquitto.org* using MQTT to send telemetry values wey get the light sensor reading, and receive commands to control the LED.

For this part of the lesson, you go connect your Raspberry Pi or virtual IoT device to an MQTT broker.

## Install the MQTT client package

To communicate with the MQTT broker, you need to install an MQTT library pip package for your Pi, or inside your virtual environment if na virtual device you dey use.

### Task

Install the pip package

1. Open the nightlight project for VS Code.

1. If na virtual IoT device you dey use, make sure say terminal dey run the virtual environment. If na Raspberry Pi you dey use, you no go use virtual environment.

1. Run this command to install the MQTT pip package:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Code the device

The device don ready for coding.

### Task

Write the device code.

1. Add this import for the top of the `app.py` file:

    ```python
    import paho.mqtt.client as mqtt
    ```

    The `paho.mqtt.client` library dey allow your app to communicate through MQTT.

1. Add this code after the definitions for the light sensor and LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Replace `<ID>` with one unique ID wey go serve as this device client name, and later for the topics wey this device dey publish and subscribe to. The *test.mosquitto.org* broker na public one wey plenty people dey use, including other students wey dey do this assignment. If your MQTT client name and topic names dey unique, e go make sure say your code no go clash with anybody else own. You go also need this ID when you dey create the server code later for this assignment.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Add this code under this new code to create an MQTT client object and connect to the MQTT broker:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    This code dey create the client object using Paho version 2 callback API, with `client_id` set to your unique client name. E dey connect to the public MQTT broker and start processing loop wey dey run for background thread, dey listen for messages on any topics wey e subscribe to. Paho 2 need Python 3.7 or newer; use Python version wey dem still dey support.

1. Run the code the same way wey you run the code for the previous part of the assignment. If na virtual IoT device you dey use, make sure say the CounterFit app dey run and dem don create the light sensor and LED for the correct pins.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 You fit find this code for the [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) folder or for the [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) folder.

😀 You don successfully connect your device to an MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->