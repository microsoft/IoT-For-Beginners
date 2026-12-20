# Ikonekta ang iyong IoT device sa cloud - Virtual IoT Hardware at Raspberry Pi

Sa bahaging ito ng aralin, ikokonekta mo ang iyong virtual na IoT device o Raspberry Pi sa iyong IoT Hub upang magpadala ng telemetry at tumanggap ng mga command.

## Ikonekta ang iyong device sa IoT Hub

Ang susunod na hakbang ay ikonekta ang iyong device sa IoT Hub.

### Gawain - kumonekta sa IoT Hub

1. Buksan ang `soil-moisture-sensor` folder sa VS Code. Tiyaking tumatakbo ang virtual environment sa terminal kung gumagamit ka ng virtual na IoT device.

1. Mag-install ng ilang karagdagang Pip package:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ay isang library para makipag-ugnayan sa iyong IoT Hub.

1. Idagdag ang mga sumusunod na import sa itaas ng `app.py` file, sa ibaba ng mga kasalukuyang import:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Ini-import ng code na ito ang SDK para makipag-ugnayan sa iyong IoT Hub.

1. Alisin ang `import paho.mqtt.client as mqtt` linya dahil hindi na kailangan ang library na ito. Alisin ang lahat ng MQTT code, kasama ang mga pangalan ng topic, at lahat ng code na gumagamit ng `mqtt_client` at ng `handle_command`. Panatilihin ang `while True:` loop, at burahin lang ang `mqtt_client.publish` linya mula sa loop na ito.

1. Idagdag ang sumusunod na code sa ibaba ng mga import statement:

    ```python
    connection_string = "<connection string>"
    ```

    Palitan ang `<connection string>` ng connection string na nakuha mo para sa device kanina sa araling ito.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Sa ibaba ng code na ito, idagdag ang sumusunod para gumawa ng device client object na maaaring makipag-ugnayan sa IoT Hub, at ikonekta ito:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Patakbuhin ang code na ito. Makikita mong kumokonekta ang iyong device.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Magpadala ng telemetry

Ngayong nakakonekta na ang iyong device, maaari kang magpadala ng telemetry sa IoT Hub sa halip na sa MQTT broker.

### Gawain - magpadala ng telemetry

1. Idagdag ang sumusunod na code sa loob ng `while True` loop, bago mismo ang sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Gumagawa ang code na ito ng IoT Hub `Message` na naglalaman ng reading ng moisture ng lupa bilang JSON string, pagkatapos ay ipinapadala ito sa IoT Hub bilang mensaheng mula sa device papunta sa cloud.

## Pangasiwaan ang mga command

Kailangang pangasiwaan ng iyong device ang isang command mula sa server code para kontrolin ang relay. Ipinapadala ito bilang kahilingan ng direct method.

## Gawain - pangasiwaan ang kahilingan ng direct method

1. Idagdag ang sumusunod na code bago ang `while True` loop:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Tinutukoy nito ang isang method, `handle_method_request`, na tatawagin kapag may direct method na tinawag ng IoT Hub. May pangalan ang bawat direct method, at inaasahan ng code na ito ang isang method na tinatawag na `relay_on` para i-on ang relay, at `relay_off` para i-off ang relay.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Nangangailangan ang mga direct method ng tugon para ipaalam sa tumatawag na code na napangasiwaan ang mga ito. Idagdag ang sumusunod na code sa dulo ng `handle_method_request` function para gumawa ng tugon sa kahilingan:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Nagpapadala ang code na ito ng tugon sa kahilingan ng direct method na may HTTP status code na 200, at ipinapadala ito pabalik sa IoT Hub.

1. Idagdag ang sumusunod na code sa ibaba ng depinisyon ng function na ito:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Inuutusan ng code na ito ang IoT Hub client na tawagin ang `handle_method_request` function kapag may direct method na tinawag.

> 💁 Makikita mo ang code na ito sa [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) o [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) folder.

😀 Nakakonekta na ang programa ng iyong soil moisture sensor sa iyong IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->