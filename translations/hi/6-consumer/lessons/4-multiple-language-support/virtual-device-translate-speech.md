# वाणी का अनुवाद करें - Virtual IoT Device

इस पाठ के इस भाग में, आप स्पीच सेवा का उपयोग करके वाणी को टेक्स्ट में बदलते समय उसका अनुवाद करने के लिए कोड लिखेंगे। फिर, बोला गया जवाब तैयार करने से पहले Translator सेवा का उपयोग करके टेक्स्ट का अनुवाद करेंगे।

## वाणी का अनुवाद करने के लिए स्पीच सेवा का उपयोग करें

स्पीच सेवा वाणी को लेकर उसे न केवल उसी भाषा में टेक्स्ट में बदल सकती है, बल्कि आउटपुट का दूसरी भाषाओं में अनुवाद भी कर सकती है।

### कार्य - वाणी का अनुवाद करने के लिए स्पीच सेवा का उपयोग करें

1. खोलें `smart-timer` प्रोजेक्ट को VS Code में खोलें और सुनिश्चित करें कि टर्मिनल में वर्चुअल एनवायरनमेंट लोड हो गया है।

1. मौजूदा import स्टेटमेंट के नीचे निम्नलिखित import स्टेटमेंट जोड़ें:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    इससे वाणी का अनुवाद करने के लिए उपयोग की जाने वाली क्लासें import होती हैं, और एक `requests` लाइब्रेरी भी import होती है, जिसका उपयोग इस पाठ में आगे Translator सेवा को कॉल करने के लिए किया जाएगा।

1. आपके स्मार्ट टाइमर में 2 भाषाएँ सेट होंगी - वह भाषा जिसमें LUIS को प्रशिक्षित करने के लिए सर्वर का उपयोग किया गया था (उपयोगकर्ता से बोलने के लिए संदेश बनाने में भी इसी भाषा का उपयोग किया जाता है)और वह भाषा जिसमें उपयोगकर्ता बोलता है। `language` वेरिएबल को उस भाषा के रूप में सेट करें जिसमें उपयोगकर्ता बोलेगा, और एक नया वेरिएबल जोड़ें जिसका नाम `server_language` हो और जो LUIS को प्रशिक्षित करने के लिए उपयोग की गई भाषा को दर्शाए:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदलें `<user language>` को उस भाषा के लोकेल नाम से जिसमें आप बोलेंगे, उदाहरण के लिए `fr-FR` फ़्रेंच के लिए `zn-HK` या कैंटोनीज़ के लिए।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hi/bing-translate.348aa796d6efe2a9.webp)

1. बदलें `recognizer_config` और `recognizer` घोषणाओं को निम्नलिखित से:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    इससे एक अनुवाद कॉन्फ़िगरेशन बनता है, जो उपयोगकर्ता की भाषा में वाणी को पहचानता है और उपयोगकर्ता तथा सर्वर की भाषाओं में अनुवाद तैयार करता है। फिर इस कॉन्फ़िगरेशन का उपयोग करके एक अनुवाद पहचानकर्ता बनाया जाता है - यानी ऐसा स्पीच पहचानकर्ता जो स्पीच पहचान के आउटपुट का कई भाषाओं में अनुवाद कर सकता है।

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. अपडेट करें `recognized` फ़ंक्शन को, और फ़ंक्शन की पूरी सामग्री को निम्नलिखित से बदलें:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    यह कोड जाँचता है कि पहचाना गया इवेंट इसलिए सक्रिय हुआ था या नहीं क्योंकि वाणी का अनुवाद किया गया था (यह इवेंट दूसरे समय पर भी सक्रिय हो सकता है, जैसे वाणी पहचानी गई हो लेकिन उसका अनुवाद न हुआ हो)। यदि वाणी का अनुवाद हुआ था, तो यह `args.result.translations` डिक्शनरी में सर्वर भाषा से मेल खाने वाला अनुवाद ढूँढ़ता है।

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. अनुवादों की जाँच करने के लिए यह कोड चलाएँ। सुनिश्चित करें कि आपका फ़ंक्शन ऐप चल रहा है, फिर उपयोगकर्ता की भाषा में टाइमर का अनुरोध करें। इसके लिए आप स्वयं उस भाषा में बोल सकते हैं या किसी अनुवाद ऐप का उपयोग कर सकते हैं।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator सेवा का उपयोग करके टेक्स्ट का अनुवाद करें

स्पीच सेवा टेक्स्ट को वापस वाणी में अनुवाद करने का समर्थन नहीं करती। इसके बजाय, टेक्स्ट का अनुवाद करने के लिए आप Translator सेवा का उपयोग कर सकते हैं। इस सेवा में एक REST API है, जिसका उपयोग टेक्स्ट का अनुवाद करने के लिए किया जा सकता है।

### कार्य - टेक्स्ट का अनुवाद करने के लिए Translator संसाधन का उपयोग करें

1. Translator API key को इसके नीचे जोड़ें `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदलें `<key>` को अपने Translator सेवा संसाधन की API key से।

1. इसके ऊपर `say` फ़ंक्शन, एक `translate_text` फ़ंक्शन परिभाषित करें जो सर्वर भाषा से उपयोगकर्ता की भाषा में टेक्स्ट का अनुवाद करेगा:

    ```python
    def translate_text(text):
    ```

1. इस फ़ंक्शन के अंदर, REST API कॉल के लिए URL और हेडर परिभाषित करें:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    इस API का URL किसी विशेष स्थान से संबंधित नहीं है; इसके बजाय, स्थान को हेडर के रूप में पास किया जाता है। API key का सीधे उपयोग होता है, इसलिए स्पीच सेवा की तरह टोकन जारी करने वाली API से एक्सेस टोकन प्राप्त करने की आवश्यकता नहीं है।

1. इसके नीचे, कॉल के पैरामीटर और बॉडी परिभाषित करें:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    यह `params` API कॉल में पास किए जाने वाले पैरामीटर परिभाषित करता है, और स्रोत तथा लक्ष्य भाषाएँ पास करता है। यह कॉल `from` भाषा के टेक्स्ट का अनुवाद करके उसे `to` भाषा में बदलेगा।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API को कॉल करें और प्रतिक्रिया प्राप्त करें:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    प्रतिक्रिया JSON ऐरे के रूप में आती है, जिसमें अनुवादों वाला एक आइटम होता है। इस आइटम में बॉडी में पास किए गए सभी आइटम के अनुवादों के लिए एक ऐरे होता है।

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

1. लौटाएँ `test` ऐरे के पहले आइटम के पहले अनुवाद से प्रॉपर्टी:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अपडेट करें `say` फ़ंक्शन को, ताकि SSML जनरेट करने से पहले बोले जाने वाले टेक्स्ट का अनुवाद किया जा सके:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    यह कोड टेक्स्ट के मूल और अनुवादित रूपों को कंसोल पर भी प्रिंट करता है।

1. अपना कोड चलाएँ। सुनिश्चित करें कि आपका फ़ंक्शन ऐप चल रहा है, फिर उपयोगकर्ता की भाषा में टाइमर का अनुरोध करें। इसके लिए आप स्वयं उस भाषा में बोल सकते हैं या किसी अनुवाद ऐप का उपयोग कर सकते हैं।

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

    > 💁 अलग-अलग भाषाओं में कुछ कहने के तरीकों में अंतर होने के कारण, आपको ऐसे अनुवाद मिल सकते हैं जो LUIS को दिए गए उदाहरणों से थोड़े अलग हों। ऐसा होने पर, LUIS में और उदाहरण जोड़ें, फिर मॉडल को दोबारा प्रशिक्षित करके फिर से प्रकाशित करें।

> 💁 यह कोड आपको यहाँ मिल सकता है [कोड/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) फ़ोल्डर में।

😀 आपका बहुभाषी टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->