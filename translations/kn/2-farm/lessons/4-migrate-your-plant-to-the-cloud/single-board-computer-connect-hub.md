# ನಿಮ್ಮ IoT ಸಾಧನವನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ - ವರ್ಚುವಲ್ IoT ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು Raspberry Pi

ಈ ಪಾಠದ ಈ ಭಾಗದಲ್ಲಿ, ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಲು ಮತ್ತು ಆಜ್ಞೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮ ವರ್ಚುವಲ್ IoT ಸಾಧನ ಅಥವಾ Raspberry Pi ಅನ್ನು ನಿಮ್ಮ IoT Hub‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತೀರಿ.

## ನಿಮ್ಮ ಸಾಧನವನ್ನು IoT Hub‌ಗೆ ಸಂಪರ್ಕಿಸಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ ನಿಮ್ಮ ಸಾಧನವನ್ನು IoT Hub‌ಗೆ ಸಂಪರ್ಕಿಸುವುದು.

### ಕಾರ್ಯ - IoT Hub‌ಗೆ ಸಂಪರ್ಕಿಸಿ

1. ತೆರೆಯಿರಿ `soil-moisture-sensor` ಅನ್ನು VS Code ನಲ್ಲಿ. ನೀವು ವರ್ಚುವಲ್ IoT ಸಾಧನವನ್ನು ಬಳಸುತ್ತಿದ್ದರೆ, ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ವರ್ಚುವಲ್ ಪರಿಸರ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಕೆಲವು ಹೆಚ್ಚುವರಿ Pip ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಸ್ಥಾಪಿಸಿ:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ಇದು ನಿಮ್ಮ IoT Hub‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ಬಳಸುವ ಲೈಬ್ರರಿ.

1. ಕೆಳಗಿನ ಆಮದುಗಳನ್ನು `app.py` ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ, ಈಗಿರುವ ಆಮದುಗಳ ಕೆಳಗೆ ಸೇರಿಸಿ:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    ಈ ಕೋಡ್ ನಿಮ್ಮ IoT Hub‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು SDK ಅನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ.

1. ತೆಗೆದುಹಾಕಿ `import paho.mqtt.client as mqtt` ಸಾಲನ್ನು, ಏಕೆಂದರೆ ಈ ಲೈಬ್ರರಿ ಇನ್ನು ಮುಂದೆ ಅಗತ್ಯವಿಲ್ಲ. MQTT ಕೋಡ್‌ನಲ್ಲಿನ ವಿಷಯದ ಹೆಸರುಗಳು ಸೇರಿದಂತೆ, `mqtt_client` ಬಳಸುವ ಎಲ್ಲಾ ಕೋಡ್ ಮತ್ತು `handle_command`. `while True:` ಲೂಪ್ ಅನ್ನು ಹಾಗೆಯೇ ಇರಿಸಿ; ಈ ಲೂಪ್‌ನಿಂದ `mqtt_client.publish` ಸಾಲನ್ನು ಮಾತ್ರ ಅಳಿಸಿ.

1. ಆಮದು ಹೇಳಿಕೆಗಳ ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    connection_string = "<connection string>"
    ```

    ಬದಲಿಸಿ `<connection string>` ಇದನ್ನು ಈ ಪಾಠದಲ್ಲಿ ಮೊದಲು ಸಾಧನಕ್ಕಾಗಿ ಪಡೆದುಕೊಂಡ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ನಿಂದ ಬದಲಾಯಿಸಿ.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. ಈ ಕೋಡ್‌ನ ಕೆಳಗೆ, IoT Hub‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಿ ಅದಕ್ಕೆ ಸಂಪರ್ಕಿಸಬಲ್ಲ ಸಾಧನ ಕ್ಲೈಂಟ್ ಆಬ್ಜೆಕ್ಟ್ ರಚಿಸಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿ. ನಿಮ್ಮ ಸಾಧನ ಸಂಪರ್ಕಗೊಳ್ಳುವುದನ್ನು ಕಾಣುತ್ತೀರಿ.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಿ

ಈಗ ನಿಮ್ಮ ಸಾಧನ ಸಂಪರ್ಕಗೊಂಡಿರುವುದರಿಂದ, MQTT ಬ್ರೋಕರ್‌ಗೆ ಕಳುಹಿಸುವ ಬದಲು IoT Hub‌ಗೆ ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಬಹುದು.

### ಕಾರ್ಯ - ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಿ

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `while True` ಲೂಪ್‌ನ ಒಳಗೆ, sleep‌ಗೆ ಮುನ್ನ ಸೇರಿಸಿ:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    ಈ ಕೋಡ್ ಮಣ್ಣಿನ ತೇವಾಂಶದ ಓದುವಿಕೆಯನ್ನು JSON ಸ್ಟ್ರಿಂಗ್ ಆಗಿ ಒಳಗೊಂಡಿರುವ IoT Hub `Message` ಅನ್ನು ರಚಿಸುತ್ತದೆ; ನಂತರ ಇದನ್ನು ಸಾಧನದಿಂದ ಕ್ಲೌಡ್‌ಗೆ ಸಂದೇಶವಾಗಿ IoT Hub‌ಗೆ ಕಳುಹಿಸುತ್ತದೆ.

## ಆಜ್ಞೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ

ರಿಲೇಯನ್ನು ನಿಯಂತ್ರಿಸಲು ಸರ್ವರ್ ಕೋಡ್‌ನಿಂದ ಬರುವ ಆಜ್ಞೆಯನ್ನು ನಿಮ್ಮ ಸಾಧನ ನಿರ್ವಹಿಸಬೇಕು. ಇದನ್ನು ನೇರ ವಿಧಾನ ವಿನಂತಿಯಾಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

## ಕಾರ್ಯ - ನೇರ ವಿಧಾನ ವಿನಂತಿಯನ್ನು ನಿರ್ವಹಿಸಿ

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು `while True` ಲೂಪ್‌ಗೆ ಮೊದಲು ಸೇರಿಸಿ:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    ಇದು ಒಂದು ವಿಧಾನವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ; ಅದರ ಹೆಸರು `handle_method_request`. IoT Hub‌ನಿಂದ ನೇರ ವಿಧಾನವನ್ನು ಕರೆದಾಗ ಈ ವಿಧಾನವನ್ನು ಕರೆಯಲಾಗುತ್ತದೆ. ಪ್ರತಿಯೊಂದು ನೇರ ವಿಧಾನಕ್ಕೂ ಒಂದು ಹೆಸರು ಇರುತ್ತದೆ. ರಿಲೇಯನ್ನು ಆನ್ ಮಾಡಲು ಈ ಕೋಡ್ `relay_on` ಎಂಬ ಹೆಸರಿನ ವಿಧಾನವನ್ನು ನಿರೀಕ್ಷಿಸುತ್ತದೆ, ಮತ್ತು `relay_off` ರಿಲೇಯನ್ನು ಆಫ್ ಮಾಡಲು.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. ನೇರ ವಿಧಾನಗಳನ್ನು ನಿರ್ವಹಿಸಲಾಗಿದೆ ಎಂದು ಕರೆ ಮಾಡುವ ಕೋಡ್‌ಗೆ ತಿಳಿಸಲು ಪ್ರತಿಕ್ರಿಯೆಯ ಅಗತ್ಯವಿರುತ್ತದೆ. ವಿನಂತಿಗೆ ಪ್ರತಿಕ್ರಿಯೆ ರಚಿಸಲು, `handle_method_request` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ಈ ಕೋಡ್ HTTP ಸ್ಥಿತಿ ಕೋಡ್ 200 ಹೊಂದಿರುವ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೇರ ವಿಧಾನ ವಿನಂತಿಗೆ ಕಳುಹಿಸಿ, ಅದನ್ನು ಮತ್ತೆ IoT Hub‌ಗೆ ಕಳುಹಿಸುತ್ತದೆ.

1. ಈ ಫಂಕ್ಷನ್ ವ್ಯಾಖ್ಯಾನದ ಕೆಳಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    ನೇರ ವಿಧಾನವನ್ನು ಕರೆದಾಗ `handle_method_request` ಫಂಕ್ಷನ್ ಅನ್ನು ಕರೆಯುವಂತೆ ಈ ಕೋಡ್ IoT Hub ಕ್ಲೈಂಟ್‌ಗೆ ತಿಳಿಸುತ್ತದೆ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ಅಥವಾ [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಮಣ್ಣಿನ ತೇವಾಂಶ ಸಂವೇದಕ ಪ್ರೋಗ್ರಾಂ IoT Hub‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->