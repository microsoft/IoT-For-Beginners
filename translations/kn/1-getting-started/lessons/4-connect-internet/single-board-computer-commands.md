# ನಿಮ್ಮ ರಾತ್ರಿ ದೀಪವನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ನಿಯಂತ್ರಿಸಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, MQTT ಬ್ರೋಕರ್‌ನಿಂದ ನಿಮ್ಮ Raspberry Pi ಅಥವಾ ವರ್ಚುವಲ್ IoT ಸಾಧನಕ್ಕೆ ಕಳುಹಿಸಲಾದ ಆಜ್ಞೆಗಳಿಗೆ ನೀವು ಚಂದಾದಾರರಾಗುತ್ತೀರಿ.

## ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ MQTT ಬ್ರೋಕರ್‌ನಿಂದ ಕಳುಹಿಸಲಾದ ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ, ಅವುಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವುದು.

### ಕಾರ್ಯ

ಆಜ್ಞೆಗಳಿಗೆ ಚಂದಾದಾರರಾಗಿ.

1. VS Code ನಲ್ಲಿ nightlight ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ವರ್ಚುವಲ್ ಪರಿಸರ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ನೀವು Raspberry Pi ಬಳಸುತ್ತಿದ್ದರೆ, ವರ್ಚುವಲ್ ಪರಿಸರವನ್ನು ಬಳಸುವುದಿಲ್ಲ.

1. ಇವುಗಳ ವ್ಯಾಖ್ಯಾನಗಳ ನಂತರ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    ಈ `server_command_topic` ಎಂಬುದು LED ಆಜ್ಞೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ಸಾಧನವು ಚಂದಾದಾರವಾಗುವ MQTT ವಿಷಯವಾಗಿದೆ.

1. ಮುಖ್ಯ ಲೂಪ್‌ನ ಸ್ವಲ್ಪ ಮೇಲ್ಭಾಗದಲ್ಲಿ, ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಈ `mqtt_client.loop_start()` ಸಾಲಿನ ನಂತರ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಒಂದು ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ, `handle_command`, ಇದು ಸಂದೇಶವನ್ನು JSON ಡಾಕ್ಯುಮೆಂಟ್ ಆಗಿ ಓದಿ, `led_on` ಗುಣಲಕ್ಷಣದ ಮೌಲ್ಯವನ್ನು ಹುಡುಕುತ್ತದೆ. ಇದನ್ನು `True` ಎಂದು ಹೊಂದಿಸಿದರೆ, LED ಆನ್ ಆಗುತ್ತದೆ; ಇಲ್ಲದಿದ್ದರೆ ಅದು ಆಫ್ ಆಗುತ್ತದೆ.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. ಹಿಂದಿನ ಕಾರ್ಯಭಾಗದ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿದ ರೀತಿಯಲ್ಲೇ ಈ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, CounterFit ಆ್ಯಪ್ ಚಾಲನೆಯಲ್ಲಿದೆ ಮತ್ತು ಬೆಳಕಿನ ಸಂವೇದಕ ಹಾಗೂ LED ಸರಿಯಾದ ಪಿನ್‌ಗಳಲ್ಲಿ ರಚಿಸಲ್ಪಟ್ಟಿವೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ನಿಮ್ಮ ಭೌತಿಕ ಅಥವಾ ವರ್ಚುವಲ್ ಸಾಧನ ಪತ್ತೆಹಚ್ಚುವ ಬೆಳಕಿನ ಮಟ್ಟಗಳನ್ನು ಹೊಂದಿಸಿ. ಸ್ವೀಕರಿಸಲಾಗುತ್ತಿರುವ ಸಂದೇಶಗಳು ಮತ್ತು ಕಳುಹಿಸಲಾಗುತ್ತಿರುವ ಆಜ್ಞೆಗಳು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ. ಬೆಳಕಿನ ಮಟ್ಟಕ್ಕೆ ಅನುಗುಣವಾಗಿ LED ಕೂಡ ಆನ್ ಮತ್ತು ಆಫ್ ಆಗುತ್ತದೆ.

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಅಥವಾ [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 MQTT ಬ್ರೋಕರ್‌ನಿಂದ ಬರುವ ಆಜ್ಞೆಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುವಂತೆ ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ಯಶಸ್ವಿಯಾಗಿ ಕೋಡ್ ಬರೆದಿದ್ದೀರಿ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->