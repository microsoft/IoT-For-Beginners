# अपने IoT डिवाइस को क्लाउड से कनेक्ट करें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

इस पाठ के इस भाग में, आप अपने वर्चुअल IoT डिवाइस या Raspberry Pi को अपने IoT Hub से कनेक्ट करेंगे, ताकि टेलीमेट्री भेज सकें और कमांड प्राप्त कर सकें।

## अपने डिवाइस को IoT Hub से कनेक्ट करें

अगला चरण अपने डिवाइस को IoT Hub से कनेक्ट करना है।

### कार्य - IoT Hub से कनेक्ट करें

1. खोलें `soil-moisture-sensor` VS Code में फ़ोल्डर। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि टर्मिनल में वर्चुअल एनवायरनमेंट चल रहा हो।

1. कुछ अतिरिक्त Pip पैकेज इंस्टॉल करें:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` आपके IoT Hub से संचार करने वाली एक लाइब्रेरी है।

1. मौजूदा इम्पोर्ट के नीचे, निम्नलिखित इम्पोर्ट को `app.py` फ़ाइल के सबसे ऊपर जोड़ें:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    यह कोड आपके IoT Hub से संचार करने के लिए SDK इम्पोर्ट करता है।

1. हटाएँ `import paho.mqtt.client as mqtt` लाइन, क्योंकि अब इस लाइब्रेरी की आवश्यकता नहीं है। सभी MQTT कोड हटाएँ, जिनमें विषय के नाम, इसका उपयोग करने वाला सारा कोड `mqtt_client` और `handle_command`शामिल हैं। `while True:` लूप को रहने दें, बस इस लूप से `mqtt_client.publish` लाइन हटाएँ।

1. इम्पोर्ट स्टेटमेंट के नीचे निम्नलिखित कोड जोड़ें:

    ```python
    connection_string = "<connection string>"
    ```

    को बदलें `<connection string>` उस कनेक्शन स्ट्रिंग से जिसे आपने इस पाठ में पहले डिवाइस के लिए प्राप्त किया था।

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. इस कोड के नीचे, ऐसा डिवाइस क्लाइंट ऑब्जेक्ट बनाने के लिए निम्नलिखित जोड़ें जो IoT Hub से संचार कर सके, और उसे कनेक्ट करें:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. यह कोड चलाएँ। आप अपने डिवाइस को कनेक्ट होते हुए देखेंगे।

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## टेलीमेट्री भेजें

अब जब आपका डिवाइस कनेक्ट हो गया है, तो आप MQTT ब्रोकर के बजाय IoT Hub को टेलीमेट्री भेज सकते हैं।

### कार्य - टेलीमेट्री भेजें

1. स्लीप से ठीक पहले, निम्नलिखित कोड `while True` लूप के अंदर जोड़ें:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    यह कोड एक IoT Hub `Message` बनाता है, जिसमें मिट्टी की नमी की रीडिंग JSON स्ट्रिंग के रूप में होती है, फिर इसे डिवाइस-से-क्लाउड संदेश के रूप में IoT Hub को भेजता है।

## कमांड संभालें

आपके डिवाइस को रिले नियंत्रित करने के लिए सर्वर कोड से आने वाली कमांड संभालनी होगी। यह डायरेक्ट मेथड अनुरोध के रूप में भेजी जाती है।

## कार्य - डायरेक्ट मेथड अनुरोध संभालें

1. निम्नलिखित कोड `while True` लूप से पहले जोड़ें:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    यह एक मेथड परिभाषित करता है, `handle_method_request`, जिसे तब कॉल किया जाएगा जब IoT Hub कोई डायरेक्ट मेथड कॉल करेगा। हर डायरेक्ट मेथड का एक नाम होता है, और यह कोड रिले चालू करने के लिए `relay_on` नामक मेथड की अपेक्षा करता है, और `relay_off` रिले बंद करने के लिए।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. डायरेक्ट मेथड के लिए यह बताने हेतु प्रतिक्रिया आवश्यक होती है कि उन्हें संभाल लिया गया है। अनुरोध के लिए प्रतिक्रिया बनाने हेतु निम्नलिखित कोड `handle_method_request` फ़ंक्शन के अंत में जोड़ें:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    यह कोड डायरेक्ट मेथड अनुरोध के जवाब में HTTP स्थिति कोड 200 के साथ प्रतिक्रिया भेजता है, और इसे IoT Hub को वापस भेजता है।

1. इस फ़ंक्शन परिभाषा के नीचे निम्नलिखित कोड जोड़ें:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    यह कोड IoT Hub क्लाइंट को डायरेक्ट मेथड कॉल किए जाने पर `handle_method_request` फ़ंक्शन कॉल करने के लिए कहता है।

> 💁 आप यह कोड [कोड/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) या [कोड/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) फ़ोल्डर में पा सकते हैं।

😀 आपका मिट्टी की नमी सेंसर प्रोग्राम आपके IoT Hub से कनेक्ट हो गया है!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->