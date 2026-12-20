# इंटरनेटवरून तुमचा नाइटलाइट नियंत्रित करा - व्हर्च्युअल IoT हार्डवेअर आणि Raspberry Pi

या धड्याच्या भागात, तुम्ही MQTT ब्रोकरकडून तुमच्या Raspberry Pi किंवा व्हर्च्युअल IoT डिव्हाइसवर पाठवलेल्या कमांड्सची सदस्यता घ्याल.

## कमांड्सची सदस्यता घ्या

पुढील पायरी म्हणजे MQTT ब्रोकरकडून पाठवलेल्या कमांड्सची सदस्यता घेणे आणि त्यांना प्रतिसाद देणे.

### कार्य

कमांड्सची सदस्यता घ्या.

1. VS Code मध्ये नाइटलाइट प्रकल्प उघडा.

1. तुम्ही व्हर्च्युअल IoT डिव्हाइस वापरत असल्यास, टर्मिनलमध्ये व्हर्च्युअल एन्व्हायर्नमेंट सुरू आहे याची खात्री करा. तुम्ही Raspberry Pi वापरत असल्यास, तुम्ही व्हर्च्युअल एन्व्हायर्नमेंट वापरणार नाही.

1. च्या व्याख्यांनंतर खालील कोड जोडा `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    हा `server_command_topic` तो MQTT विषय आहे ज्याची LED कमांड्स मिळवण्यासाठी डिव्हाइस सदस्यता घेईल.

1. मुख्य लूपच्या अगदी वर, `mqtt_client.loop_start()` ओळीनंतर खालील कोड जोडा:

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

    हा कोड एक फंक्शन परिभाषित करतो, `handle_command`, जे संदेश JSON दस्तऐवज म्हणून वाचते आणि `led_on` गुणधर्माचे मूल्य शोधते. ते `True` असे सेट असल्यास, LED चालू केली जाते; अन्यथा ती बंद केली जाते.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. मागील असाइनमेंटच्या भागातील कोड ज्या प्रकारे चालवला, त्याच प्रकारे हा कोड चालवा. तुम्ही व्हर्च्युअल IoT डिव्हाइस वापरत असल्यास, CounterFit अॅप चालू आहे आणि योग्य पिनवर प्रकाश सेन्सर व LED तयार केले आहेत याची खात्री करा.

1. तुमच्या प्रत्यक्ष किंवा व्हर्च्युअल डिव्हाइसने ओळखलेल्या प्रकाशाची पातळी बदला. मिळालेले संदेश आणि पाठवलेल्या कमांड्स टर्मिनलमध्ये दाखवल्या जातील. प्रकाशाच्या पातळीनुसार LED देखील चालू आणि बंद होईल.

> 💁 हा कोड तुम्हाला [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) फोल्डरमध्ये किंवा [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) फोल्डरमध्ये मिळेल.

😀 MQTT ब्रोकरकडून आलेल्या कमांड्सना प्रतिसाद देण्यासाठी तुम्ही तुमच्या डिव्हाइसचा कोड यशस्वीरीत्या लिहिला आहे.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->