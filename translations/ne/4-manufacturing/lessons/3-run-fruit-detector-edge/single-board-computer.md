# IoT Edge-आधारित छवि वर्गीकरणकर्ता प्रयोग गरेर छवि वर्गीकरण गर्नुहोस् - भर्चुअल IoT हार्डवेयर र Raspberry Pi

यस पाठको यस भागमा, तपाईं IoT Edge उपकरणमा चलिरहेको छवि वर्गीकरणकर्ता प्रयोग गर्नुहुनेछ।

## IoT Edge वर्गीकरणकर्ता प्रयोग गर्नुहोस्

IoT उपकरणलाई IoT Edge छवि वर्गीकरणकर्ता प्रयोग गर्ने गरी पुनर्निर्देशित गर्न सकिन्छ। छवि वर्गीकरणकर्ताको URL `http://<IP address or name>/image`, र `<IP address or name>` लाई IoT Edge चलिरहेको कम्प्युटरको IP ठेगाना वा होस्टनामले प्रतिस्थापन गर्नुहोस्।

Custom Vision को Python लाइब्रेरीले क्लाउडमा होस्ट गरिएका मोडेलहरूसँग मात्र काम गर्छ, IoT Edge मा होस्ट गरिएका मोडेलहरूसँग होइन। यसको अर्थ वर्गीकरणकर्तालाई कल गर्न तपाईंले REST API प्रयोग गर्नुपर्नेछ।

### कार्य - IoT Edge वर्गीकरणकर्ता प्रयोग गर्नुहोस्

1. खोल्नुहोस् `fruit-quality-detector` प्रोजेक्ट VS Code मा पहिले नै खोलिएको छैन भने खोल्नुहोस्। यदि तपाईं भर्चुअल IoT उपकरण प्रयोग गर्दै हुनुहुन्छ भने, भर्चुअल वातावरण सक्रिय भएको सुनिश्चित गर्नुहोस्।

1. खोल्नुहोस् `app.py` फाइल, र `azure.cognitiveservices.vision.customvision.prediction` र `msrest.authentication`.

1. फाइलको माथि निम्न आयात कथन थप्नुहोस्:

    ```python
    import requests
    ```

1. छवि फाइलमा सुरक्षित भएपछि, `image_file.write(image.read())` देखि फाइलको अन्त्यसम्मको सबै कोड मेटाउनुहोस्।

1. फाइलको अन्त्यमा निम्न कोड थप्नुहोस्:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    प्रतिस्थापन गर्नुहोस् `<URL>` लाई आफ्नो वर्गीकरणकर्ताको URL ले।

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. क्यामेरालाई केही फलफूल वा उपयुक्त छवि समूह, अथवा भर्चुअल IoT हार्डवेयर प्रयोग गर्दै हुनुहुन्छ भने वेबक्याममा देखिने फलफूलतर्फ फर्काएर आफ्नो कोड चलाउनुहोस्। तपाईंले कन्सोलमा नतिजा देख्नुहुनेछ:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 तपाईंले यो कोड [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) वा [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको फलफूलको गुणस्तर वर्गीकरण गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->