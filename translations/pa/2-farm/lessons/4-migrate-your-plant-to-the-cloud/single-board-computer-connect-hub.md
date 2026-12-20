# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਨੂੰ ਕਲਾਉਡ ਨਾਲ ਕਨੈਕਟ ਕਰੋ - ਵਰਚੁਅਲ IoT ਹਾਰਡਵੇਅਰ ਅਤੇ Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਟੈਲੀਮੈਟਰੀ ਭੇਜਣ ਅਤੇ ਕਮਾਂਡਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਜਾਂ Raspberry Pi ਨੂੰ ਆਪਣੇ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋਗੇ।

## ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋ

ਅਗਲਾ ਕਦਮ ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨਾ ਹੈ।

### ਕੰਮ - IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋ

1. VS Code ਵਿੱਚ `soil-moisture-sensor` ਫੋਲਡਰ ਖੋਲ੍ਹੋ। ਜੇ ਤੁਸੀਂ ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ ਵਰਤ ਰਹੇ ਹੋ, ਤਾਂ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਚੱਲ ਰਿਹਾ ਹੈ।

1. ਕੁਝ ਹੋਰ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ਤੁਹਾਡੇ IoT Hub ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ ਇੱਕ ਲਾਇਬ੍ਰੇਰੀ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟਸ ਨੂੰ `app.py` ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ, ਮੌਜੂਦਾ ਇੰਪੋਰਟਸ ਤੋਂ ਹੇਠਾਂ ਜੋੜੋ:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    ਇਹ ਕੋਡ ਤੁਹਾਡੇ IoT Hub ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ SDK ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

1. ਹਟਾਓ `import paho.mqtt.client as mqtt` ਲਾਈਨ, ਕਿਉਂਕਿ ਹੁਣ ਇਸ ਲਾਇਬ੍ਰੇਰੀ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਸਾਰੇ MQTT ਕੋਡ ਹਟਾਓ, ਜਿਸ ਵਿੱਚ ਟਾਪਿਕ ਦੇ ਨਾਮ ਅਤੇ ਉਹ ਸਾਰਾ ਕੋਡ ਸ਼ਾਮਲ ਹੈ ਜੋ ਵਰਤਦਾ ਹੈ `mqtt_client` ਅਤੇ `handle_command`। `while True:` ਲੂਪ ਨੂੰ ਜਿਉਂ ਦਾ ਤਿਉਂ ਰੱਖੋ, ਸਿਰਫ਼ `mqtt_client.publish` ਲਾਈਨ ਨੂੰ ਇਸ ਲੂਪ ਵਿੱਚੋਂ ਹਟਾਓ।

1. ਇੰਪੋਰਟ ਸਟੇਟਮੈਂਟਾਂ ਤੋਂ ਹੇਠਾਂ ਇਹ ਕੋਡ ਜੋੜੋ:

    ```python
    connection_string = "<connection string>"
    ```

    ਬਦਲੋ `<connection string>` ਉਸ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਨਾਲ ਜੋ ਤੁਸੀਂ ਇਸ ਪਾਠ ਵਿੱਚ ਪਹਿਲਾਂ ਡਿਵਾਈਸ ਲਈ ਪ੍ਰਾਪਤ ਕੀਤੀ ਸੀ।

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. ਇਸ ਕੋਡ ਦੇ ਹੇਠਾਂ, ਇੱਕ ਡਿਵਾਈਸ ਕਲਾਇੰਟ ਆਬਜੈਕਟ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ, ਜੋ IoT Hub ਨਾਲ ਸੰਚਾਰ ਕਰ ਸਕੇ, ਅਤੇ ਇਸਨੂੰ ਕਨੈਕਟ ਕਰੋ:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ਇਹ ਕੋਡ ਚਲਾਓ। ਤੁਸੀਂ ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ ਕਨੈਕਟ ਹੁੰਦਾ ਦੇਖੋਗੇ।

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ਟੈਲੀਮੈਟਰੀ ਭੇਜੋ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡਾ ਡਿਵਾਈਸ ਕਨੈਕਟ ਹੋ ਗਿਆ ਹੈ, ਤਾਂ ਤੁਸੀਂ MQTT ਬ੍ਰੋਕਰ ਦੀ ਬਜਾਏ IoT Hub ਨੂੰ ਟੈਲੀਮੈਟਰੀ ਭੇਜ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਟੈਲੀਮੈਟਰੀ ਭੇਜੋ

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `while True` ਲੂਪ ਦੇ ਅੰਦਰ, sleep ਤੋਂ ਠੀਕ ਪਹਿਲਾਂ ਜੋੜੋ:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    ਇਹ ਕੋਡ ਇੱਕ IoT Hub `Message` ਬਣਾਉਂਦਾ ਹੈ ਜਿਸ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਰੀਡਿੰਗ JSON ਸਟ੍ਰਿੰਗ ਵਜੋਂ ਹੁੰਦੀ ਹੈ, ਫਿਰ ਇਸਨੂੰ ਡਿਵਾਈਸ ਤੋਂ ਕਲਾਉਡ ਸੁਨੇਹੇ ਵਜੋਂ IoT Hub ਨੂੰ ਭੇਜਦਾ ਹੈ।

## ਕਮਾਂਡਾਂ ਸੰਭਾਲੋ

ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਨੂੰ ਰਿਲੇਅ ਕੰਟਰੋਲ ਕਰਨ ਲਈ ਸਰਵਰ ਕੋਡ ਤੋਂ ਆਈ ਕਮਾਂਡ ਸੰਭਾਲਣੀ ਪਵੇਗੀ। ਇਹ ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਵਜੋਂ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।

## ਕੰਮ - ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਸੰਭਾਲੋ

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `while True` ਲੂਪ ਤੋਂ ਪਹਿਲਾਂ ਜੋੜੋ:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    ਇਹ ਇੱਕ ਮੈਥਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, `handle_method_request`, ਜਿਸਨੂੰ IoT Hub ਵੱਲੋਂ ਸਿੱਧੀ ਮੈਥਡ ਕਾਲ ਕੀਤੇ ਜਾਣ 'ਤੇ ਚਲਾਇਆ ਜਾਵੇਗਾ। ਹਰ ਸਿੱਧੀ ਮੈਥਡ ਦਾ ਇੱਕ ਨਾਮ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਇਹ ਕੋਡ ਰਿਲੇਅ ਚਾਲੂ ਕਰਨ ਲਈ ਕਹੀ ਜਾਣ ਵਾਲੀ ਮੈਥਡ ਦੀ ਉਮੀਦ ਕਰਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ ਹੈ `relay_on` ਅਤੇ ਰਿਲੇਅ ਬੰਦ ਕਰਨ ਲਈ `relay_off` ।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. ਸਿੱਧੀਆਂ ਮੈਥਡਾਂ ਲਈ ਜਵਾਬ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਜੋ ਕਾਲ ਕਰਨ ਵਾਲੇ ਕੋਡ ਨੂੰ ਪਤਾ ਲੱਗੇ ਕਿ ਉਹਨਾਂ ਨੂੰ ਸੰਭਾਲ ਲਿਆ ਗਿਆ ਹੈ। ਬੇਨਤੀ ਦਾ ਜਵਾਬ ਬਣਾਉਣ ਲਈ `handle_method_request` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ਇਹ ਕੋਡ ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਦਾ ਜਵਾਬ HTTP ਸਥਿਤੀ ਕੋਡ 200 ਨਾਲ ਭੇਜਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ IoT Hub ਵਾਪਸ ਭੇਜਦਾ ਹੈ।

1. ਇਸ ਫੰਕਸ਼ਨ ਦੀ ਪਰਿਭਾਸ਼ਾ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    ਇਹ ਕੋਡ IoT Hub ਕਲਾਇੰਟ ਨੂੰ ਦੱਸਦਾ ਹੈ ਕਿ `handle_method_request` ਫੰਕਸ਼ਨ ਨੂੰ ਉਦੋਂ ਕਾਲ ਕਰਨਾ ਹੈ ਜਦੋਂ ਸਿੱਧੀ ਮੈਥਡ ਕਾਲ ਕੀਤੀ ਜਾਵੇ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [ਕੋਡ/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) ਜਾਂ [ਕੋਡ/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਮਿੱਟੀ ਦੀ ਨਮੀ ਵਾਲਾ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਤੁਹਾਡੇ IoT Hub ਨਾਲ ਕਨੈਕਟ ਹੋ ਗਿਆ ਹੈ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->