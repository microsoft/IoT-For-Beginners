# Kontrol your nightlight ova di Internet - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go subscribe to commands wey dem send from an MQTT broker go your Raspberry Pi or virtual IoT device.

## Subscribe to commands

Di next step na to subscribe to di commands wey dem send from di MQTT broker and respond to dem.

### Task

Subscribe to commands.

1. Open di nightlight project for VS Code.

1. If you dey use virtual IoT device, make sure say di terminal dey run di virtual environment. If you dey use Raspberry Pi, you no go use virtual environment.

1. Add dis code after di definitions of di `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    Di `server_command_topic` na di MQTT topic wey di device go subscribe to make e receive LED commands.

1. Add dis code just above di main loop, after di `mqtt_client.loop_start()` line:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    Dis code define one function, `handle_command`, wey read one message as JSON document and look for di value of di `led_on` property. If e set to `True` di LED go turn on; if not, e go turn off.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. Run di code di same way wey you run di code for di previous part of di assignment. If you dey use virtual IoT device, make sure say di CounterFit app dey run and say dem don create di light sensor and LED for di correct pins.

1. Change di light levels wey your physical or virtual device detect. Dem go write messages wey dem receive and commands wey dem send for di terminal. Di LED go still turn on and off depending on di light level.

> 💁 You fit find dis code for di [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) folder or di [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) folder.

😀 You don successfully code your device to respond to commands from an MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->