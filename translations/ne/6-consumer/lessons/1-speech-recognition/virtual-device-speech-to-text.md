# वाणीबाट पाठमा रूपान्तरण - भर्चुअल IoT उपकरण

यस पाठको यस भागमा, तपाईंले माइक्रोफोनबाट रेकर्ड गरिएको वाणीलाई वाणी सेवाको प्रयोग गरेर पाठमा रूपान्तरण गर्ने कोड लेख्नुहुनेछ।

## वाणीलाई पाठमा रूपान्तरण गर्नुहोस्

Windows, Linux र macOS मा, वाणी सेवा Python SDK प्रयोग गरेर तपाईंको माइक्रोफोनबाट सुन्न र पत्ता लागेको वाणीलाई पाठमा रूपान्तरण गर्न सकिन्छ। यसले निरन्तर सुन्छ, ध्वनिको स्तर पत्ता लगाउँछ र ध्वनिको स्तर घटेपछि, जस्तै वाणीको कुनै अंश सकिएपछि, वाणीलाई पाठमा रूपान्तरण गर्न पठाउँछ।

### कार्य - वाणीलाई पाठमा रूपान्तरण गर्नुहोस्

1. आफ्नो कम्प्युटरमा नयाँ Python एप सिर्जना गर्नुहोस्, `smart-timer` नामको फोल्डरमा, जसमा `app.py` नामको एउटै फाइल र Python भर्चुअल वातावरण होस्।

1. वाणी सेवाको Pip प्याकेज स्थापना गर्नुहोस्। भर्चुअल वातावरण सक्रिय भएको टर्मिनलबाट यो स्थापना गरिरहनुभएको छ भनी पक्का गर्नुहोस्।

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ यदि तपाईंलाई निम्न त्रुटि देखियो भने:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > तपाईंले Pip अद्यावधिक गर्नुपर्नेछ। तलको आदेश चलाएर यो गर्नुहोस्, त्यसपछि प्याकेज फेरि स्थापना गर्ने प्रयास गर्नुहोस्
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. निम्न आयातहरू `app.py` फाइलमा थप्नुहोस्:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    यसले वाणी पहिचान गर्न प्रयोग हुने केही क्लासहरू आयात गर्छ।

1. केही कन्फिगरेसन घोषणा गर्न निम्न कोड थप्नुहोस्:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    बदल्नुहोस् `<key>` लाई तपाईंको वाणी सेवाको API कुञ्जीले। त्यसपछि बदल्नुहोस् `<location>` लाई वाणी सेवा स्रोत सिर्जना गर्दा प्रयोग गर्नुभएको स्थानले।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. वाणी पहिचानकर्ता सिर्जना गर्न निम्न कोड थप्नुहोस्:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. वाणी पहिचानकर्ता पृष्ठभूमिको थ्रेडमा चल्छ, अडियो सुन्छ र त्यसमा भएको वाणीलाई पाठमा रूपान्तरण गर्छ। कलब्याक प्रकार्य प्रयोग गरेर तपाईं पाठ प्राप्त गर्न सक्नुहुन्छ—यो तपाईंले परिभाषित गरेर पहिचानकर्तालाई दिने प्रकार्य हो। वाणी पत्ता लाग्नेबित्तिकै कलब्याक बोलाइन्छ। कलब्याक परिभाषित गरी पहिचानकर्तालाई दिने कोड, साथै पाठलाई प्रशोधन गरेर कन्सोलमा लेख्ने प्रकार्य परिभाषित गर्न निम्न कोड थप्नुहोस्:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. तपाईंले स्पष्ट रूपमा सुरु गरेपछि मात्र पहिचानकर्ताले सुन्न थाल्छ। पहिचान सुरु गर्न निम्न कोड थप्नुहोस्। यो पृष्ठभूमिमा चल्छ, त्यसैले एप्लिकेसन चलिराख्न तपाईंको एप्लिकेसनलाई निदाउने अनन्त लुप पनि आवश्यक हुनेछ।

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. यो एप चलाउनुहोस्। आफ्नो माइक्रोफोनमा बोल्नुहोस् र पाठमा रूपान्तरण गरिएको अडियो कन्सोलमा देखिनेछ।

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    विभिन्न प्रकारका वाक्यहरू बोल्ने प्रयास गर्नुहोस्, साथै सुनिँदा उस्तै तर अर्थ फरक भएका शब्दहरू भएका वाक्यहरू पनि बोल्नुहोस्। उदाहरणका लागि, यदि तपाईं अंग्रेजीमा बोल्दै हुनुहुन्छ भने, 'I want to buy two bananas and an apple too' भन्नुहोस् र शब्दहरूको ध्वनि मात्र नभई सन्दर्भका आधारमा यसले कसरी सही to, two र too प्रयोग गर्छ भन्ने कुरा ध्यान दिनुहोस्।

> 💁 तपाईंले यो कोड [code-speech-to-text/भर्चुअल-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) फोल्डरमा पाउन सक्नुहुन्छ।

😀 तपाईंको वाणीलाई पाठमा रूपान्तरण गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->