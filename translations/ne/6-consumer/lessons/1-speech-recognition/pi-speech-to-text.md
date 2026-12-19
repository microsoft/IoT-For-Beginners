# वाणीबाट पाठमा - Raspberry Pi

यस पाठको यस भागमा, तपाईंले speech service प्रयोग गरेर रेकर्ड गरिएको अडियोमा रहेको वाणीलाई पाठमा रूपान्तरण गर्ने कोड लेख्नुहुनेछ।

## अडियो speech service मा पठाउनुहोस्

REST API प्रयोग गरेर अडियो speech service मा पठाउन सकिन्छ। speech service प्रयोग गर्नुअघि, तपाईंले पहिले पहुँच टोकन अनुरोध गर्नुपर्छ, त्यसपछि REST API पहुँच गर्न त्यो टोकन प्रयोग गर्नुपर्छ। यी पहुँच टोकनहरू १० मिनेटपछि म्याद सकिन्छन्, त्यसैले सधैँ अद्यावधिक रहून् भनेर तपाईंको कोडले नियमित रूपमा नयाँ टोकन अनुरोध गर्नुपर्छ।

### कार्य - पहुँच टोकन प्राप्त गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्टलाई आफ्नो Pi मा।

1. हटाउनुहोस् `play_audio` फङ्सन। अब यसको आवश्यकता छैन, किनकि तपाईंले भनेको कुरा स्मार्ट टाइमरले तपाईंलाई दोहोर्‍याएर सुनाएको चाहनुहुन्न।

1. को माथिल्लो भागमा निम्न import थप्नुहोस् `app.py` फाइलमा:

    ```python
    import requests
    ```

1. निम्न कोड थप्नुहोस् `while True` लूपभन्दा माथि, speech service का केही सेटिङहरू घोषणा गर्न:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    प्रतिस्थापन गर्नुहोस् `<key>` लाई आफ्नो speech service स्रोतको API key ले। प्रतिस्थापन गर्नुहोस् `<location>` लाई speech service स्रोत सिर्जना गर्दा प्रयोग गरेको स्थानले।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. यसको तल, पहुँच टोकन प्राप्त गर्न निम्न फङ्सन थप्नुहोस्:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    यसले API key लाई हेडरका रूपमा पठाउँदै टोकन जारी गर्ने endpoint मा अनुरोध गर्छ। यस अनुरोधले पहुँच टोकन फर्काउँछ, जसलाई speech services मा अनुरोध गर्न प्रयोग गर्न सकिन्छ।

1. यसको तल, REST API प्रयोग गरेर रेकर्ड गरिएको अडियोमा रहेको वाणीलाई पाठमा रूपान्तरण गर्ने फङ्सन घोषणा गर्नुहोस्:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. यो फङ्सनभित्र, REST API URL र हेडरहरू सेटअप गर्नुहोस्:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    यसले speech services स्रोतको स्थान प्रयोग गरेर URL बनाउँछ। त्यसपछि यसले हेडरहरूमा `get_access_token` फङ्सनबाट प्राप्त पहुँच टोकन, साथै अडियो रेकर्ड गर्न प्रयोग गरिएको नमुना दर राख्छ। अन्तमा, अडियोमा रहेको भाषा समावेश गर्ने URL सँग पठाइने केही प्यारामिटरहरू परिभाषित गर्छ।

1. यसको तल, REST API अनुरोध गरेर पाठ प्राप्त गर्न निम्न कोड थप्नुहोस्:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    यसले URL मा अनुरोध गर्छ र प्रतिक्रियामा आउने JSON मानलाई डिकोड गर्छ। प्रतिक्रियामा रहेको `RecognitionStatus` मानले अनुरोधले वाणीलाई पाठमा सफलतापूर्वक रूपान्तरण गर्न सकेको छ कि छैन भन्ने जनाउँछ, र यदि यो `Success` भएमा फङ्सनले पाठ फर्काउँछ, अन्यथा खाली स्ट्रिङ फर्काउँछ।

1. को `while True:` माथि, speech-to-text सेवाबाट फर्काइएको पाठ प्रशोधन गर्न एउटा फङ्सन परिभाषित गर्नुहोस्। अहिलेका लागि यो फङ्सनले पाठलाई कन्सोलमा मात्र प्रिन्ट गर्नेछ।

    ```python
    def process_text(text):
        print(text)
    ```

1. अन्तमा `play_audio` लाई `while True` मा `convert_speech_to_text` फङ्सनमा कल गरेर, पाठ `process_text` फङ्सनमा पठाउने गरी, त्यसलाई प्रतिस्थापन गर्नुहोस्:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. कोड चलाउनुहोस्। बटन थिचेर माइक्रोफोनमा बोल्नुहोस्। बोलिसकेपछि बटन छोड्नुहोस्, अनि अडियो पाठमा रूपान्तरण भएर कन्सोलमा प्रिन्ट हुनेछ।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    विभिन्न प्रकारका वाक्यहरू प्रयास गर्नुहोस्, साथै शब्दहरूको उच्चारण उस्तै भए पनि अर्थ फरक हुने वाक्यहरू पनि प्रयास गर्नुहोस्। उदाहरणका लागि, यदि तपाईं अंग्रेजीमा बोल्दै हुनुहुन्छ भने, 'I want to buy two bananas and an apple too' भन्नुहोस् र शब्दहरूको आवाज मात्र नभई प्रसङ्गका आधारमा यसले सही to, two र too प्रयोग गरेको याद गर्नुहोस्।

> 💁 तपाईंले यो कोड [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको वाणीबाट पाठमा रूपान्तरण गर्ने प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->