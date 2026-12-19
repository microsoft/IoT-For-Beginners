# वाणी अनुवाद गर्नुहोस् - Virtual IoT Device

यस पाठको यस भागमा, तपाईंले स्पीच सेवामार्फत वाणीलाई पाठमा रूपान्तरण गर्दा वाणी अनुवाद गर्ने कोड लेख्नुहुनेछ, त्यसपछि बोलिएको प्रतिक्रिया सिर्जना गर्नुअघि Translator सेवामार्फत पाठ अनुवाद गर्नुहुनेछ।

## वाणी अनुवाद गर्न स्पीच सेवा प्रयोग गर्नुहोस्

स्पीच सेवाले वाणी लिएर त्यसलाई उही भाषामा पाठमा रूपान्तरण मात्र गर्दैन, आउटपुटलाई अन्य भाषाहरूमा पनि अनुवाद गर्न सक्छ।

### कार्य - वाणी अनुवाद गर्न स्पीच सेवा प्रयोग गर्नुहोस्

1. खोल्नुहोस् `smart-timer` प्रोजेक्टलाई VS Code मा खोल्नुहोस्, र टर्मिनलमा भर्चुअल वातावरण लोड भएको सुनिश्चित गर्नुहोस्।

1. अवस्थित import कथनहरू मुनि निम्न import कथनहरू थप्नुहोस्:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    यसले वाणी अनुवाद गर्न प्रयोग गरिने क्लासहरू र `requests` यो पाठमा पछि Translator सेवामा अनुरोध पठाउन प्रयोग गरिने लाइब्रेरी आयात गर्छ।

1. तपाईंको स्मार्ट टाइमरमा २ वटा भाषा सेट हुनेछन् - LUIS लाई तालिम दिन प्रयोग गरिएको सर्भरको भाषा (प्रयोगकर्तालाई बोलिने सन्देशहरू बनाउन पनि यही भाषा प्रयोग हुन्छ), र प्रयोगकर्ताले बोल्ने भाषा। `language` भेरिएबललाई प्रयोगकर्ताले बोल्ने भाषामा सेट गर्नुहोस्, र नयाँ भेरिएबल थप्नुहोस् जसलाई `server_language` LUIS लाई तालिम दिन प्रयोग गरिएको भाषाका लागि राखिनेछ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदल्नुहोस् `<user language>` तपाईंले बोल्ने भाषाको लोकेल नामले, उदाहरणका लागि `fr-FR` फ्रेन्चका लागि `zn-HK` वा क्यान्टोनीजका लागि।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ne/bing-translate.348aa796d6efe2a9.webp)

1. बदल्नुहोस् `recognizer_config` र `recognizer` घोषणाहरूलाई निम्नसँग:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    यसले प्रयोगकर्ताको भाषामा वाणी पहिचान गर्न र प्रयोगकर्ता तथा सर्भरको भाषामा अनुवाद सिर्जना गर्न अनुवाद कन्फिगरेसन बनाउँछ। त्यसपछि यसले यो कन्फिगरेसन प्रयोग गरेर अनुवाद पहिचानकर्ता सिर्जना गर्छ - यस्तो वाणी पहिचानकर्ता जसले वाणी पहिचानको आउटपुटलाई धेरै भाषाहरूमा अनुवाद गर्न सक्छ।

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. अपडेट गर्नुहोस् `recognized` फङ्सनलाई, त्यसको सम्पूर्ण सामग्री निम्नले प्रतिस्थापन गरेर:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    यो कोडले पहिचान गरिएको घटना वाणी अनुवाद भएकाले ट्रिगर भएको हो कि होइन जाँच्छ (यो घटना अन्य समयमा पनि ट्रिगर हुन सक्छ, जस्तै वाणी पहिचान हुँदा तर अनुवाद नहुँदा). वाणी अनुवाद भएको भए, यसले `args.result.translations` सर्भरको भाषासँग मेल खाने शब्दकोशको अनुवाद फेला पार्छ।

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. अनुवादहरू परीक्षण गर्न यो कोड चलाउनुहोस्। तपाईंको function app चलिरहेको सुनिश्चित गर्नुहोस्, र प्रयोगकर्ताको भाषामा टाइमर अनुरोध गर्नुहोस्; त्यो भाषा आफैँ बोलेर वा अनुवाद एप प्रयोग गरेर।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## अनुवादक सेवा प्रयोग गरेर पाठ अनुवाद गर्नुहोस्

स्पीच सेवाले पाठलाई वाणीमा अनुवाद गर्न समर्थन गर्दैन। यसको सट्टा, पाठ अनुवाद गर्न तपाईं Translator सेवा प्रयोग गर्न सक्नुहुन्छ। यस सेवामा पाठ अनुवाद गर्न प्रयोग गर्न सकिने REST API छ।

### कार्य - पाठ अनुवाद गर्न Translator स्रोत प्रयोग गर्नुहोस्

1. तल Translator API कुञ्जी थप्नुहोस् `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदल्नुहोस् `<key>` तपाईंको Translator सेवा स्रोतको API कुञ्जीले।

1. माथि `say` फङ्सन, एउटा `translate_text` सर्भरको भाषाबाट प्रयोगकर्ताको भाषामा पाठ अनुवाद गर्ने फङ्सन परिभाषित गर्नुहोस्:

    ```python
    def translate_text(text):
    ```

1. यस फङ्सनभित्र, REST API अनुरोधका लागि URL र हेडरहरू परिभाषित गर्नुहोस्:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    यस API को URL स्थानअनुसार फरक हुँदैन; यसको सट्टा स्थान हेडरमा पठाइन्छ। API कुञ्जी सिधै प्रयोग हुन्छ, त्यसैले स्पीच सेवामा जस्तो टोकन जारी गर्ने API बाट पहुँच टोकन लिनु पर्दैन।

1. यसको तल अनुरोधका प्यारामिटरहरू र मुख्य भाग परिभाषित गर्नुहोस्:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    यसले `params` API अनुरोधमा पठाइने प्यारामिटरहरू परिभाषित गर्छ, र स्रोत तथा लक्ष्य भाषाहरू पठाउँछ। यो अनुरोधले `from` भाषाको पाठलाई `to` भाषामा अनुवाद गर्नेछ।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API मा अनुरोध पठाउनुहोस् र प्रतिक्रिया प्राप्त गर्नुहोस्:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    फिर्ता आउने प्रतिक्रिया JSON एरे हो, जसमा अनुवादहरू समावेश गर्ने एउटा वस्तु हुन्छ। यस वस्तुमा मुख्य भागमा पठाइएका सबै वस्तुहरूको अनुवादका लागि एउटा एरे हुन्छ।

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. फिर्ता गर्नुहोस् `test` एरेको पहिलो वस्तुको पहिलो अनुवादबाटको प्रोपर्टी:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अपडेट गर्नुहोस् `say` SSML सिर्जना गर्नुअघि बोलिने पाठ अनुवाद गर्न फङ्सनलाई:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    यो कोडले पाठका मूल र अनुवादित संस्करणहरू पनि कन्सोलमा प्रिन्ट गर्छ।

1. तपाईंको कोड चलाउनुहोस्। तपाईंको function app चलिरहेको सुनिश्चित गर्नुहोस्, र प्रयोगकर्ताको भाषामा टाइमर अनुरोध गर्नुहोस्; त्यो भाषा आफैँ बोलेर वा अनुवाद एप प्रयोग गरेर।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 विभिन्न भाषामा कुरा भन्ने तरिका फरक हुने भएकाले, तपाईंले LUIS लाई दिएका उदाहरणभन्दा अनुवाद केही फरक हुन सक्छन्। यस्तो भए, LUIS मा थप उदाहरणहरू थप्नुहोस्, फेरि तालिम दिनुहोस् र त्यसपछि मोडेल पुनः प्रकाशित गर्नुहोस्।

> 💁 तपाईंले यो कोड [कोड/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको बहुभाषिक टाइमर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->