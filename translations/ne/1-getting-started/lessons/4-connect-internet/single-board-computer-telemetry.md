# इन्टरनेटमा आफ्नो नाइटलाइट नियन्त्रण गर्नुहोस् - भर्चुअल IoT हार्डवेयर र Raspberry Pi

यस पाठको यस भागमा, तपाईं आफ्नो Raspberry Pi वा भर्चुअल IoT उपकरणबाट प्रकाशको स्तरसम्बन्धी टेलिमेट्री MQTT ब्रोकरमा पठाउनुहुनेछ।

## टेलिमेट्री प्रकाशित गर्नुहोस्

अर्को चरण भनेको टेलिमेट्रीसहितको JSON कागजात सिर्जना गरेर MQTT ब्रोकरमा पठाउनु हो।

### कार्य

MQTT ब्रोकरमा टेलिमेट्री प्रकाशित गर्नुहोस्।

1. VS Code मा नाइटलाइट परियोजना खोल्नुहोस्।

1. यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, टर्मिनलमा भर्चुअल वातावरण चलिरहेको छ भनी सुनिश्चित गर्नुहोस्। यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, तपाईंले भर्चुअल वातावरण प्रयोग गर्नुहुने छैन।

1. निम्न import थप्नुहोस् `app.py` फाइलको माथिल्लो भागमा:

    ```python
    import json
    ```

    यो `json` लाइब्रेरी टेलिमेट्रीलाई JSON कागजातका रूपमा encode गर्न प्रयोग गरिन्छ।

1. निम्न कुरा थप्नुहोस् `client_name` घोषणापछि:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    यो `client_telemetry_topic` MQTT topic हो, जहाँ उपकरणले प्रकाशको स्तर प्रकाशित गर्नेछ।

1. फाइलको अन्त्यमा रहेको `while True:` लूपको सामग्रीलाई निम्नसँग बदल्नुहोस्:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    यो कोडले प्रकाशको स्तरलाई JSON कागजातमा समेटेर MQTT ब्रोकरमा प्रकाशित गर्छ। त्यसपछि सन्देशहरू पठाउने आवृत्ति घटाउन यसले केही समय पर्खन्छ।

1. असाइनमेन्टको अघिल्लो भागमा कोड चलाएझैँ यसलाई चलाउनुहोस्। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, CounterFit एप चलिरहेको छ र प्रकाश सेन्सर तथा LED सही पिनहरूमा सिर्जना गरिएका छन् भनी सुनिश्चित गर्नुहोस्।

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> यो कोड तपाईंले [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) फोल्डरमा वा [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंले आफ्नो उपकरणबाट सफलतापूर्वक टेलिमेट्री पठाउनुभयो।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->