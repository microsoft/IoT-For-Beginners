# इंटरनेट पर अपनी नाइटलाइट नियंत्रित करें - वर्चुअल IoT हार्डवेयर और Raspberry Pi

पाठ के इस भाग में, आप अपने Raspberry Pi या वर्चुअल IoT डिवाइस से प्रकाश स्तर वाली टेलीमेट्री MQTT ब्रोकर को भेजेंगे।

## टेलीमेट्री प्रकाशित करें

अगला चरण टेलीमेट्री वाला JSON दस्तावेज़ बनाना और उसे MQTT ब्रोकर को भेजना है।

### कार्य

MQTT ब्रोकर को टेलीमेट्री प्रकाशित करें।

1. VS Code में नाइटलाइट प्रोजेक्ट खोलें।

1. यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि टर्मिनल में वर्चुअल एनवायरनमेंट चल रहा है। यदि आप Raspberry Pi का उपयोग कर रहे हैं, तो आप वर्चुअल एनवायरनमेंट का उपयोग नहीं करेंगे।

1. के शीर्ष पर निम्नलिखित import जोड़ें `app.py` फ़ाइल:

    ```python
    import json
    ```

    इस `json` लाइब्रेरी का उपयोग टेलीमेट्री को JSON दस्तावेज़ के रूप में एन्कोड करने के लिए किया जाता है।

1. निम्नलिखित जोड़ें `client_name` घोषणा के बाद:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    यह `client_telemetry_topic` MQTT विषय है जिस पर डिवाइस प्रकाश स्तर प्रकाशित करेगा।

1. फ़ाइल के अंत में मौजूद `while True:` लूप की सामग्री को निम्नलिखित से बदलें:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    यह कोड प्रकाश स्तर को JSON दस्तावेज़ में पैकेज करता है और उसे MQTT ब्रोकर को प्रकाशित करता है। फिर यह संदेश भेजने की आवृत्ति कम करने के लिए कुछ समय रुकता है।

1. कोड को उसी तरह चलाएँ जैसे आपने असाइनमेंट के पिछले भाग का कोड चलाया था। यदि आप वर्चुअल IoT डिवाइस का उपयोग कर रहे हैं, तो सुनिश्चित करें कि CounterFit ऐप चल रहा हो और प्रकाश सेंसर तथा LED सही पिनों पर बनाए गए हों।

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 यह कोड आपको [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) फ़ोल्डर में या [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) फ़ोल्डर में मिल जाएगा।

😀 आपने अपने डिवाइस से टेलीमेट्री सफलतापूर्वक भेज दी है।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->