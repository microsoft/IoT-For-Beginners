# वाणी अनुवाद गर्नुहोस् - Raspberry Pi

यस पाठको यस भागमा, तपाईं अनुवादक सेवाको प्रयोग गरेर पाठ अनुवाद गर्ने कोड लेख्नुहुनेछ।

## अनुवादक सेवा प्रयोग गरेर पाठलाई वाणीमा रूपान्तरण गर्नुहोस्

वाणी सेवाको REST API ले प्रत्यक्ष अनुवादलाई समर्थन गर्दैन। यसको सट्टा, तपाईं वाणीबाट पाठ सेवाले उत्पन्न गरेको पाठ र बोलिएको प्रतिक्रियाको पाठ अनुवाद गर्न Translator सेवा प्रयोग गर्न सक्नुहुन्छ। यस सेवामा पाठ अनुवाद गर्न प्रयोग गर्न सकिने REST API छ।

### कार्य - पाठ अनुवाद गर्न Translator स्रोत प्रयोग गर्नुहोस्

1. तपाईंको स्मार्ट टाइमरमा २ वटा भाषा सेट हुनेछन् - LUIS लाई तालिम दिन प्रयोग गरिएको सर्भरको भाषा (प्रयोगकर्तासँग बोलिने सन्देशहरू बनाउन पनि यही भाषा प्रयोग गरिन्छ), र प्रयोगकर्ताले बोल्ने भाषा। यसलाई अद्यावधिक गर्नुहोस् `language` चरलाई प्रयोगकर्ताले बोल्ने भाषामा सेट गर्नुहोस्, र LUIS लाई तालिम दिन प्रयोग गरिएको भाषाका लागि नयाँ चर नाम दिइएको थप्नुहोस् `server_language` :

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदल्नुहोस् `<user language>` तपाईंले बोल्ने भाषाको लोकेल नामले बदल्नुहोस्, उदाहरणका लागि `fr-FR` फ्रेन्चका लागि, वा `zn-HK` क्यान्टोनीजका लागि।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ne/bing-translate.348aa796d6efe2a9.webp)

1. तल Translator API कुञ्जी थप्नुहोस् `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदल्नुहोस् `<key>` तपाईंको Translator सेवा स्रोतको API कुञ्जीले।

1. माथि `say` फङ्सनमा, एउटा `translate_text` फङ्सन परिभाषित गर्नुहोस्, जसले सर्भरको भाषाबाट प्रयोगकर्ताको भाषामा पाठ अनुवाद गर्नेछ:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    यस फङ्सनमा from र to भाषाहरू पास गरिन्छन् - वाणी पहिचान गर्दा तपाईंको एपले प्रयोगकर्ताको भाषाबाट सर्भरको भाषामा र बोलिएको प्रतिक्रिया दिँदा सर्भरको भाषाबाट प्रयोगकर्ताको भाषामा रूपान्तरण गर्नुपर्छ।

1. यस फङ्सनभित्र, REST API कलका लागि URL र हेडरहरू परिभाषित गर्नुहोस्:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    यस API को URL स्थानअनुसार फरक हुँदैन; यसको सट्टा, स्थानलाई हेडरका रूपमा पास गरिन्छ। API कुञ्जी सिधै प्रयोग गरिन्छ, त्यसैले वाणी सेवाजस्तो token issuer API बाट access token प्राप्त गर्नु आवश्यक छैन।

1. यसको तल कलका प्यारामिटरहरू र अनुरोधको मुख्य भाग परिभाषित गर्नुहोस्:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    यो `params` ले API कलमा पास गरिने प्यारामिटरहरू परिभाषित गर्छ र from तथा to भाषाहरू पास गर्छ। यो कलले पाठलाई `from` भाषाबाट `to` भाषामा अनुवाद गर्छ।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API मा कल गर्नुहोस् र प्रतिक्रिया प्राप्त गर्नुहोस्:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    प्राप्त हुने प्रतिक्रिया JSON array हो, जसमा अनुवादहरू समावेश गर्ने एउटा वस्तु हुन्छ। यस वस्तुमा, अनुरोधको मुख्य भागमा पठाइएका सबै वस्तुका अनुवादहरूको array हुन्छ।

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. फिर्ता गर्नुहोस् `test` array को पहिलो वस्तुको पहिलो अनुवादबाट प्राप्त property:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अद्यावधिक गर्नुहोस् `while True` लूपलाई, कलबाट प्राप्त पाठलाई `convert_speech_to_text` प्रयोगकर्ताको भाषाबाट सर्भरको भाषामा अनुवाद गर्न:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    यो कोडले पाठका मूल र अनुवादित संस्करणहरू पनि कन्सोलमा प्रिन्ट गर्छ।

1. अद्यावधिक गर्नुहोस् `say` फङ्सनलाई, भन्नुपर्ने पाठलाई सर्भरको भाषाबाट प्रयोगकर्ताको भाषामा अनुवाद गर्न:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    यो कोडले पाठका मूल र अनुवादित संस्करणहरू पनि कन्सोलमा प्रिन्ट गर्छ।

1. तपाईंको कोड चलाउनुहोस्। तपाईंको function app चलिरहेको छ भनी सुनिश्चित गर्नुहोस्, अनि प्रयोगकर्ताको भाषामा टाइमर अनुरोध गर्नुहोस्—त्यो भाषा आफैँ बोलेर वा अनुवाद एप प्रयोग गरेर।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 विभिन्न भाषामा कुरा भन्ने तरिका फरक हुने भएकाले, LUIS मा तपाईंले दिएका उदाहरणभन्दा केही फरक अनुवाद आउन सक्छन्। यस्तो भएमा, LUIS मा थप उदाहरणहरू थप्नुहोस्, फेरि तालिम दिनुहोस्, अनि मोडेल पुनः प्रकाशित गर्नुहोस्।

> तपाईंले यो कोड यहाँ फेला पार्न सक्नुहुन्छ: [कोड/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) फोल्डरमा।

😀 तपाईंको बहुभाषिक टाइमर प्रोग्राम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->