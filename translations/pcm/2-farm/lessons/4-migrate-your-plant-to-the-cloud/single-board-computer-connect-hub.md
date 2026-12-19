# Connect your IoT device to di cloud - Virtual IoT Hardware and Raspberry Pi

For dis part of di lesson, you go connect your virtual IoT device or Raspberry Pi to your IoT Hub, to send telemetry and receive commands.

## Connect your device to IoT Hub

Di next step na to connect your device to IoT Hub.

### Task - connect to IoT Hub

1. Open di `soil-moisture-sensor` folder for inside VS Code. Make sure say di virtual environment dey run for di terminal if you dey use virtual IoT device.

1. Install some extra Pip packages:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` na library wey you fit use communicate with your IoT Hub.

1. Add dis imports for di top of di `app.py` file, under di imports wey dey there already:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Dis code import di SDK wey you go use communicate with your IoT Hub.

1. Comot di `import paho.mqtt.client as mqtt` line because you no need dis library again. Comot all di MQTT code, including di topic names, and all code wey dey use `mqtt_client` and di `handle_command`. Keep di `while True:` loop; just delete di `mqtt_client.publish` line from dis loop.

1. Add dis code under di import statements:

    ```python
    connection_string = "<connection string>"
    ```

    Replace `<connection string>` with di connection string wey you collect for di device earlier for dis lesson.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Under dis code, add dis one to create device client object wey fit communicate with IoT Hub, and connect am:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Run dis code. You go see say your device don connect.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Send telemetry

Now wey your device don connect, you fit send telemetry to di IoT Hub instead of di MQTT broker.

### Task - send telemetry

1. Add dis code inside di `while True` loop, just before di sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Dis code dey create IoT Hub `Message` wey get di soil moisture reading as JSON string, then e send am to di IoT Hub as device-to-cloud message.

## Handle commands

Your device need handle command from di server code to control di relay. Dem dey send dis one as direct method request.

## Task - handle direct method request

1. Add dis code before di `while True` loop:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Dis one dey define method, `handle_method_request`, wey IoT Hub go call when e call direct method. Each direct method get name, and dis code dey expect method wey dem call `relay_on` to turn di relay on, and `relay_off` to turn di relay off.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direct methods need response wey go tell di calling code say dem don handle am. Add dis code for di end of di `handle_method_request` function to create response to di request:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Dis code dey send response to di direct method request with HTTP status code 200, and e send am back to di IoT Hub.

1. Add dis code under dis function definition:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Dis code dey tell di IoT Hub client to call di `handle_method_request` function when dem call direct method.

> 💁 You fit find dis code for di [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) or [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folder.

😀 Your soil moisture sensor program don connect to your IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->