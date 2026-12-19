# इंटरनेट पर अपनी नाइटलाइट नियंत्रित करें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

इस पाठ के इस भाग में, आप MQTT ब्रोकर से अपने Raspberry Pi या वर्चुअल IoT डिवाइस पर भेजे गए कमांड की सदस्यता लेंगे।

## कमांड की सदस्यता लें

अगला चरण MQTT ब्रोकर से भेजे गए कमांड की सदस्यता लेना और उन पर प्रतिक्रिया देना है।

### कार्य

कमांड की सदस्यता लें।

1. VS Code में नाइटलाइट प्रोजेक्ट खोलें।

1. यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि टर्मिनल में वर्चुअल वातावरण चल रहा है। यदि आप Raspberry Pi का उपयोग कर रहे हैं, तो आप वर्चुअल वातावरण का उपयोग नहीं करेंगे।

1. निम्नलिखित कोड को इनकी परिभाषाओं के बाद जोड़ें `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    यह `server_command_topic` वह MQTT topic है जिसकी डिवाइस LED कमांड प्राप्त करने के लिए सदस्यता लेगी।

1. निम्नलिखित कोड को मुख्य लूप के ठीक ऊपर, इस `mqtt_client.loop_start()` पंक्ति के बाद जोड़ें:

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

    यह कोड एक फ़ंक्शन परिभाषित करता है, `handle_command`, जो किसी संदेश को JSON दस्तावेज़ के रूप में पढ़ता है और `led_on` प्रॉपर्टी का मान ढूँढता है। यदि इसे `True` पर सेट किया गया है, तो LED जल जाती है; अन्यथा यह बुझ जाती है।

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. कोड को उसी तरह चलाएँ जैसे आपने असाइनमेंट के पिछले भाग का कोड चलाया था। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि CounterFit ऐप चल रहा है और सही पिनों पर लाइट सेंसर तथा LED बनाए गए हैं।

1. अपने भौतिक या वर्चुअल डिवाइस से पहचाने जाने वाले प्रकाश के स्तरों को समायोजित करें। प्राप्त हो रहे संदेश और भेजे जा रहे कमांड टर्मिनल में लिखे जाएँगे। प्रकाश के स्तर के अनुसार LED भी जलेगी और बुझेगी।

> 💁 आप यह कोड इस [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) फ़ोल्डर में या इस [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) फ़ोल्डर में पा सकते हैं।

😀 आपने अपने डिवाइस को MQTT ब्रोकर से कमांड मिलने पर प्रतिक्रिया देने के लिए सफलतापूर्वक कोड कर लिया है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->