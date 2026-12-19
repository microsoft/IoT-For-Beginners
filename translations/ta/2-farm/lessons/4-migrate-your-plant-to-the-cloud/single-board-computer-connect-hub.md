# உங்கள் IoT சாதனத்தை மேகத்துடன் இணைக்கவும் - மெய்நிகர் IoT வன்பொருள் மற்றும் Raspberry Pi

இந்தப் பாடத்தின் இந்தப் பகுதியில், உங்கள் மெய்நிகர் IoT சாதனம் அல்லது Raspberry Pi-ஐ உங்கள் IoT Hub-உடன் இணைத்து, டெலிமெட்ரியை அனுப்பவும் கட்டளைகளைப் பெறவும் செய்வீர்கள்.

## உங்கள் சாதனத்தை IoT Hub-உடன் இணைக்கவும்

அடுத்த படியாக உங்கள் சாதனத்தை IoT Hub-உடன் இணைக்க வேண்டும்.

### பணி - IoT Hub-உடன் இணைத்தல்

1. திறக்கவும் `soil-moisture-sensor` VS Code-இல் உள்ள கோப்புறை. மெய்நிகர் IoT சாதனத்தைப் பயன்படுத்தினால், முனையத்தில் மெய்நிகர் சூழல் இயங்குவதை உறுதிப்படுத்தவும்.

1. கூடுதல் Pip தொகுப்புகளை நிறுவவும்:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` என்பது உங்கள் IoT Hub-உடன் தொடர்புகொள்வதற்கான ஒரு நூலகமாகும்.

1. பின்வரும் இறக்குமதிகளை `app.py` கோப்பின் மேலே, ஏற்கெனவே உள்ள இறக்குமதிகளுக்குக் கீழே சேர்க்கவும்:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    இந்தக் குறியீடு உங்கள் IoT Hub-உடன் தொடர்புகொள்வதற்கான SDK-ஐ இறக்குமதி செய்கிறது.

1. நீக்கவும் `import paho.mqtt.client as mqtt` வரியை, ஏனெனில் இந்த நூலகம் இனி தேவையில்லை. தலைப்புப் பெயர்கள் உட்பட அனைத்து MQTT குறியீட்டையும், `mqtt_client` ஐப் பயன்படுத்தும் எல்லாக் குறியீட்டையும், `handle_command`ஐயும் நீக்கவும். `while True:` சுழற்சியை வைத்துக்கொள்ளுங்கள்; `mqtt_client.publish` இந்தச் சுழற்சியிலிருந்து வரியை மட்டும் நீக்கவும்.

1. இறக்குமதி அறிக்கைகளுக்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    connection_string = "<connection string>"
    ```

    மாற்றவும் `<connection string>` இந்தப் பாடத்தில் முன்பு சாதனத்திற்காகப் பெற்ற இணைப்புச் சரத்துடன்.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. இந்தக் குறியீட்டிற்குக் கீழே, IoT Hub-உடன் தொடர்புகொண்டு அதனுடன் இணைக்கக்கூடிய சாதனக் கிளையன்ட் பொருளை உருவாக்க, பின்வருவனவற்றைச் சேர்க்கவும்:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. இந்தக் குறியீட்டை இயக்கவும். உங்கள் சாதனம் இணைவதைக் காண்பீர்கள்.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## டெலிமெட்ரியை அனுப்புதல்

இப்போது உங்கள் சாதனம் இணைக்கப்பட்டுள்ளதால், MQTT தரகருக்குப் பதிலாக IoT Hub-க்கு டெலிமெட்ரியை அனுப்பலாம்.

### பணி - டெலிமெட்ரியை அனுப்புதல்

1. பின்வரும் குறியீட்டை `while True` சுழற்சிக்குள், உறக்கத்திற்குச் செல்லும் முன் சேர்க்கவும்:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    இந்தக் குறியீடு IoT Hub `Message` ஐ உருவாக்குகிறது. இதில் மண்ணின் ஈரப்பத அளவு JSON சரமாக இருக்கும்; பின்னர் இதைச் சாதனத்திலிருந்து மேகத்திற்கான செய்தியாக IoT Hub-க்கு அனுப்புகிறது.

## கட்டளைகளைக் கையாளுதல்

ரிலேவைக் கட்டுப்படுத்த, சேவையகக் குறியீட்டிலிருந்து வரும் கட்டளையை உங்கள் சாதனம் கையாள வேண்டும். இது நேரடி முறைமை கோரிக்கையாக அனுப்பப்படுகிறது.

## பணி - நேரடி முறைமை கோரிக்கையைக் கையாளுதல்

1. பின்வரும் குறியீட்டை `while True` சுழற்சிக்கு முன் சேர்க்கவும்:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    இது ஒரு முறையை வரையறுக்கிறது; `handle_method_request`இது, IoT Hub மூலம் நேரடி முறை அழைக்கப்படும்போது அழைக்கப்படும். ஒவ்வொரு நேரடி முறைக்கும் ஒரு பெயர் உண்டு; இந்தக் குறியீடு பின்வரும் பெயருள்ள முறையை எதிர்பார்க்கிறது: `relay_on` ரிலேவை இயக்க, மேலும் `relay_off` ரிலேவை அணைக்க.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. நேரடி முறைகள் கையாளப்பட்டுவிட்டன என்பதை அழைக்கும் குறியீட்டுக்குத் தெரிவிக்கப் பதிலை வழங்க வேண்டும். கோரிக்கைக்கான பதிலை உருவாக்க, `handle_method_request` செயல்பாட்டின் முடிவில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    இந்தக் குறியீடு, HTTP நிலைக் குறியீடு 200 உடன் நேரடி முறைமை கோரிக்கைக்குப் பதிலை அனுப்பி, அதை IoT Hub-க்கு மீண்டும் அனுப்புகிறது.

1. இந்தச் செயல்பாட்டு வரையறைக்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    நேரடி முறை அழைக்கப்படும்போது `handle_method_request` செயல்பாட்டை அழைக்குமாறு இந்தக் குறியீடு IoT Hub கிளையன்ட்டிடம் கூறுகிறது.

> இந்தக் குறியீட்டை [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) அல்லது [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) கோப்புறையில் காணலாம்.

😀 உங்கள் மண்ணின் ஈரப்பத உணர்வி நிரல் உங்கள் IoT Hub-உடன் இணைக்கப்பட்டுள்ளது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->