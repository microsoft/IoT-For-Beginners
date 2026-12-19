# इन्टरनेटमार्फत आफ्नो नाइटलाइट नियन्त्रण गर्नुहोस् - भर्चुअल IoT हार्डवेयर र Raspberry Pi

यस पाठको यस भागमा, तपाईं आफ्नो Raspberry Pi वा भर्चुअल IoT उपकरणमा MQTT ब्रोकरबाट पठाइएका आदेशहरूको सदस्यता लिनुहुनेछ।

## आदेशहरूको सदस्यता लिनुहोस्

अर्को चरण भनेको MQTT ब्रोकरबाट पठाइएका आदेशहरूको सदस्यता लिएर तिनमा प्रतिक्रिया जनाउनु हो।

### कार्य

आदेशहरूको सदस्यता लिनुहोस्।

1. VS Code मा नाइटलाइट परियोजना खोल्नुहोस्।

1. यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, टर्मिनलमा भर्चुअल वातावरण चलिरहेको छ भनी सुनिश्चित गर्नुहोस्। यदि तपाईं Raspberry Pi प्रयोग गर्दै हुनुहुन्छ भने, तपाईंले भर्चुअल वातावरण प्रयोग गर्नुहुने छैन।

1. को परिभाषापछि निम्न कोड थप्नुहोस् `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    यो `server_command_topic` उपकरणले LED आदेशहरू प्राप्त गर्न सदस्यता लिने MQTT विषय हो।

1. मुख्य लूपको ठीक माथि, `mqtt_client.loop_start()` लाइनपछि:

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

    यो कोडले एउटा प्रकार्य परिभाषित गर्छ, `handle_command`, जसले सन्देशलाई JSON कागजातका रूपमा पढ्छ र `led_on` गुणको मान खोज्छ। यदि यसको मान `True` भए LED बल्छ, अन्यथा निभ्छ।

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. अघिल्लो कार्यको भागबाट कोड चलाउनुभएको जस्तै गरी यो कोड चलाउनुहोस्। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, CounterFit एप चलिरहेको छ र सही पिनहरूमा प्रकाश सेन्सर तथा LED बनाइएका छन् भनी सुनिश्चित गर्नुहोस्।

1. आफ्नो भौतिक वा भर्चुअल उपकरणले पत्ता लगाउने प्रकाशको स्तर मिलाउनुहोस्। प्राप्त भएका सन्देशहरू र पठाइएका आदेशहरू टर्मिनलमा लेखिनेछन्। प्रकाशको स्तरअनुसार LED पनि बल्ने र निभ्नेछ।

> 💁 तपाईंले यो कोड [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) फोल्डरमा वा [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंले MQTT ब्रोकरबाट आएका आदेशहरूमा प्रतिक्रिया जनाउने गरी आफ्नो उपकरण सफलतापूर्वक कोड गर्नुभएको छ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->