# आफ्नो IoT उपकरणलाई क्लाउडमा जोड्नुहोस् - भर्चुअल IoT हार्डवेयर र Raspberry Pi

यस पाठको यस भागमा, तपाईं आफ्नो भर्चुअल IoT उपकरण वा Raspberry Pi लाई आफ्नो IoT Hub मा जोड्नुहुनेछ, ताकि टेलिमेट्री पठाउन र आदेशहरू प्राप्त गर्न सकियोस्।

## आफ्नो उपकरणलाई IoT Hub मा जोड्नुहोस्

अर्को चरण भनेको आफ्नो उपकरणलाई IoT Hub मा जोड्नु हो।

### कार्य - IoT Hub मा जडान गर्नुहोस्

1. खोल्नुहोस् `soil-moisture-sensor` VS Code मा रहेको फोल्डर। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, टर्मिनलमा भर्चुअल वातावरण चलिरहेको छ भनी सुनिश्चित गर्नुहोस्।

1. केही थप Pip प्याकेजहरू स्थापना गर्नुहोस्:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` आफ्नो IoT Hub सँग सञ्चार गर्न प्रयोग गरिने एउटा लाइब्रेरी हो।

1. तलका import हरू `app.py` फाइलको सुरुमा, पहिलेका import हरूको तल थप्नुहोस्:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    यो कोडले तपाईंको IoT Hub सँग सञ्चार गर्न SDK आयात गर्छ।

1. हटाउनुहोस् `import paho.mqtt.client as mqtt` लाइन, किनकि अब यो लाइब्रेरी आवश्यक छैन। सबै MQTT कोड, विषयका नामहरू, प्रयोग गर्ने सबै कोड `mqtt_client` र `handle_command`हटाउनुहोस्। `while True:` लुप `mqtt_client.publish` लाई यस लुपबाट हटाउनुहोस्।

1. import कथनहरूको तल निम्न कोड थप्नुहोस्:

    ```python
    connection_string = "<connection string>"
    ```

    यसलाई प्रतिस्थापन गर्नुहोस् `<connection string>` यस पाठमा यसअघि उपकरणका लागि प्राप्त गर्नुभएको कनेक्सन स्ट्रिङले।

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. यो कोडको तल, IoT Hub सँग सञ्चार गर्न सक्ने उपकरण क्लाइन्ट वस्तु सिर्जना गरी त्यसलाई जडान गर्न निम्न कोड थप्नुहोस्:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. यो कोड चलाउनुहोस्। तपाईंले आफ्नो उपकरण जडान भएको देख्नुहुनेछ।

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## टेलिमेट्री पठाउनुहोस्

अब तपाईंको उपकरण जडान भइसकेकाले, MQTT ब्रोकरको सट्टा IoT Hub मा टेलिमेट्री पठाउन सक्नुहुन्छ।

### कार्य - टेलिमेट्री पठाउनुहोस्

1. निम्न कोड `while True` लुपभित्र, sleep अघि थप्नुहोस्:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    यो कोडले माटोको ओसिलोपनको रिडिङ JSON स्ट्रिङका रूपमा समावेश भएको IoT Hub `Message` सिर्जना गर्छ, अनि यसलाई उपकरणबाट क्लाउडमा पठाइने सन्देशका रूपमा IoT Hub मा पठाउँछ।

## आदेशहरू सम्हाल्नुहोस्

रिले नियन्त्रण गर्न तपाईंको उपकरणले सर्भर कोडबाट आउने आदेश सम्हाल्नुपर्छ। यो प्रत्यक्ष मेथड अनुरोधका रूपमा पठाइन्छ।

## कार्य - प्रत्यक्ष मेथड अनुरोध सम्हाल्नुहोस्

1. निम्न कोड `while True` लुप अघि थप्नुहोस्:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    यसले एउटा मेथड परिभाषित गर्छ, `handle_method_request`, जसलाई IoT Hub बाट प्रत्यक्ष मेथड बोलाइँदा चलाइनेछ। प्रत्येक प्रत्यक्ष मेथडको एउटा नाम हुन्छ, र यो कोडले रिले खोल्न `relay_on` नामको मेथड रिले खोल्ने अपेक्षा गर्छ, र `relay_off` नामको मेथडले रिले बन्द गर्छ।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. प्रत्यक्ष मेथडहरूलाई, ती सम्हालिएको जानकारी बोलाउने कोडलाई दिन एउटा प्रतिक्रिया आवश्यक हुन्छ। अनुरोधको प्रतिक्रिया सिर्जना गर्न `handle_method_request` प्रकार्यको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    यो कोडले HTTP स्थिति कोड 200 सहित प्रत्यक्ष मेथड अनुरोधको प्रतिक्रिया पठाउँछ र त्यसलाई IoT Hub मा फिर्ता पठाउँछ।

1. यस प्रकार्य परिभाषनको तल निम्न कोड थप्नुहोस्:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    यो कोडले प्रत्यक्ष मेथड बोलाइँदा IoT Hub क्लाइन्टलाई `handle_method_request` प्रकार्य बोलाउन भन्छ।

> यो कोड तपाईंले [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) वा [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) फोल्डरमा भेट्टाउन सक्नुहुन्छ।

😀 तपाईंको माटोको ओसिलोपन मापन गर्ने सेन्सरको प्रोग्राम IoT Hub मा जडान भएको छ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->