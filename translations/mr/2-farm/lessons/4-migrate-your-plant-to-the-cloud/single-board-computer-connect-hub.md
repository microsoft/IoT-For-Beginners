# तुमचे IoT डिव्हाइस क्लाउडशी कनेक्ट करा - आभासी IoT हार्डवेअर आणि Raspberry Pi

या धड्याच्या भागात, तुम्ही तुमचे आभासी IoT डिव्हाइस किंवा Raspberry Pi तुमच्या IoT Hub शी कनेक्ट कराल, जेणेकरून टेलिमेट्री पाठवता येईल आणि कमांड प्राप्त करता येतील.

## तुमचे डिव्हाइस IoT Hub शी कनेक्ट करा

पुढील पायरी म्हणजे तुमचे डिव्हाइस IoT Hub शी कनेक्ट करणे.

### कार्य - IoT Hub शी कनेक्ट करा

1. उघडा `soil-moisture-sensor` VS Code मधील फोल्डर. तुम्ही आभासी IoT डिव्हाइस वापरत असल्यास, टर्मिनलमध्ये व्हर्च्युअल एन्व्हायर्नमेंट चालू असल्याची खात्री करा.

1. काही अतिरिक्त Pip पॅकेजेस इन्स्टॉल करा:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` ही तुमच्या IoT Hub शी संवाद साधण्यासाठीची लायब्ररी आहे.

1. खालील imports च्या सुरुवातीला जोडा `app.py` फाइल, विद्यमान imports च्या खाली:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    हा कोड तुमच्या IoT Hub शी संवाद साधण्यासाठी SDK इम्पोर्ट करतो.

1. काढून टाका `import paho.mqtt.client as mqtt` ही लायब्ररी आता आवश्यक नसल्यामुळे ही ओळ काढून टाका. विषयांची नावे आणि वापरणारा सर्व कोड यांसह MQTT चा सर्व कोड काढून टाका `mqtt_client` आणि `handle_command`. ठेवा `while True:` लूप; फक्त या लूपमधील `mqtt_client.publish` ओळ काढून टाका.

1. import स्टेटमेंट्सच्या खाली पुढील कोड जोडा:

    ```python
    connection_string = "<connection string>"
    ```

    याच्या जागी `<connection string>` या धड्यात यापूर्वी डिव्हाइससाठी मिळवलेली कनेक्शन स्ट्रिंग वापरा.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. या कोडच्या खाली, IoT Hub शी संवाद साधू शकणारा डिव्हाइस क्लायंट ऑब्जेक्ट तयार करण्यासाठी आणि तो कनेक्ट करण्यासाठी पुढील कोड जोडा:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. हा कोड चालवा. तुमचे डिव्हाइस कनेक्ट झाल्याचे तुम्हाला दिसेल.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## टेलिमेट्री पाठवा

आता तुमचे डिव्हाइस कनेक्ट झाले आहे, त्यामुळे तुम्ही MQTT ब्रोकरऐवजी IoT Hub ला टेलिमेट्री पाठवू शकता.

### कार्य - टेलिमेट्री पाठवा

1. खालील कोड याच्या आत जोडा `while True` लूपमध्ये, sleep च्या अगदी आधी:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    हा कोड IoT Hub `Message` तयार करतो, ज्यामध्ये मातीतील ओलाव्याचे वाचन JSON स्ट्रिंग म्हणून असते; त्यानंतर हे डिव्हाइस-टू-क्लाउड संदेश म्हणून IoT Hub ला पाठवतो.

## कमांड हाताळा

रिले नियंत्रित करण्यासाठी तुमच्या डिव्हाइसला सर्व्हर कोडकडून आलेली कमांड हाताळावी लागेल. ही कमांड थेट पद्धतीच्या विनंतीद्वारे पाठवली जाते.

## कार्य - थेट पद्धतीची विनंती हाताळा

1. खालील कोड याच्या आधी जोडा `while True` लूप:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    हे एक पद्धत परिभाषित करते, `handle_method_request`, जी IoT Hub कडून थेट पद्धत कॉल केल्यावर चालवली जाईल. प्रत्येक थेट पद्धतीचे एक नाव असते आणि हा कोड नावाची पद्धत अपेक्षित करतो `relay_on` रिले चालू करण्यासाठी, आणि `relay_off` रिले बंद करण्यासाठी.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. थेट पद्धती हाताळल्या गेल्या आहेत हे कॉल करणाऱ्या कोडला कळवण्यासाठी प्रतिसाद आवश्यक असतो. विनंतीला प्रतिसाद तयार करण्यासाठी या `handle_method_request` फंक्शनच्या शेवटी पुढील कोड जोडा:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    हा कोड HTTP स्थिती कोड 200 सह थेट पद्धतीच्या विनंतीला प्रतिसाद पाठवतो आणि तो IoT Hub कडे परत पाठवतो.

1. या फंक्शनच्या व्याख्येच्या खाली पुढील कोड जोडा:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    हा कोड IoT Hub क्लायंटला थेट पद्धत कॉल झाल्यावर `handle_method_request` फंक्शन कॉल करण्यास सांगतो.

> 💁 तुम्हाला हा कोड येथे मिळेल [कोड/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) किंवा [कोड/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) फोल्डरमध्ये.

😀 तुमचा मातीतील ओलावा मोजणारा सेन्सर प्रोग्राम तुमच्या IoT Hub शी कनेक्ट झाला आहे!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->