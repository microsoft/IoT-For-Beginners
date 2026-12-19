# भाषणाचे भाषांतर - Virtual IoT Device

या धड्याच्या भागात, स्पीच सेवेद्वारे भाषणाचे मजकुरात रूपांतर करताना त्याचे भाषांतर करण्यासाठी तुम्ही कोड लिहाल. त्यानंतर बोलून प्रतिसाद तयार करण्यापूर्वी Translator सेवा वापरून मजकुराचे भाषांतर कराल.

## भाषणाचे भाषांतर करण्यासाठी स्पीच सेवा वापरा

स्पीच सेवा भाषण घेऊन केवळ त्याच भाषेतील मजकुरात रूपांतर करू शकत नाही, तर त्याचे आउटपुट इतर भाषांमध्ये भाषांतरितही करू शकते.

### कार्य - भाषणाचे भाषांतर करण्यासाठी स्पीच सेवा वापरा

1. उघडा `smart-timer` VS Code मधील प्रकल्प, आणि टर्मिनलमध्ये व्हर्च्युअल एन्व्हायर्नमेंट लोड झाले आहे याची खात्री करा.

1. विद्यमान import स्टेटमेंट्सच्या खाली पुढील import स्टेटमेंट्स जोडा:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    यामुळे भाषणाचे भाषांतर करण्यासाठी वापरले जाणारे क्लासेस आणि `requests` या धड्यात पुढे Translator सेवेला कॉल करण्यासाठी वापरली जाणारी लायब्ररी इंपोर्ट होते.

1. तुमच्या स्मार्ट टाइमरमध्ये 2 भाषा सेट असतील - LUIS ला प्रशिक्षित करण्यासाठी वापरलेल्या सर्व्हरची भाषा (वापरकर्त्याशी बोलण्यासाठीचे संदेश तयार करतानाही हीच भाषा वापरली जाते), आणि वापरकर्ता बोलत असलेली भाषा. वापरकर्त्याद्वारे बोलली जाणारी भाषा म्हणून `language` व्हेरिएबल अपडेट करा, आणि LUIS ला प्रशिक्षित करण्यासाठी वापरल्या जाणाऱ्या भाषेसाठी `server_language` नावाचे नवीन व्हेरिएबल जोडा:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदला `<user language>` तुम्ही ज्या भाषेत बोलणार आहात तिच्या locale नावाने, उदाहरणार्थ `fr-FR` फ्रेंचसाठी, किंवा `zn-HK` कँटोनीजसाठी.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/mr/bing-translate.348aa796d6efe2a9.webp)

1. बदला `recognizer_config` आणि `recognizer` घोषणा पुढीलप्रमाणे करा:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    यामुळे वापरकर्त्याच्या भाषेतील भाषण ओळखण्यासाठी आणि वापरकर्ता तसेच सर्व्हर या दोन्ही भाषांमध्ये भाषांतरे तयार करण्यासाठी भाषांतर कॉन्फिगरेशन तयार होते. त्यानंतर हे कॉन्फिगरेशन वापरून भाषांतर ओळखकर्ता तयार केला जातो - म्हणजे भाषण ओळखण्याचे आउटपुट अनेक भाषांमध्ये भाषांतरित करू शकणारा स्पीच रिकग्नायझर.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. अपडेट करा `recognized` फंक्शन, आणि फंक्शनमधील संपूर्ण मजकूर काढून त्याऐवजी पुढील मजकूर लिहा:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    हा कोड तपासतो की ओळखलेला इव्हेंट भाषणाचे भाषांतर झाल्यामुळे सुरू झाला होता का (हा इव्हेंट इतर वेळीही सुरू होऊ शकतो, उदाहरणार्थ भाषण ओळखले गेले पण त्याचे भाषांतर झाले नाही तेव्हा). भाषणाचे भाषांतर झाले असल्यास, तो `args.result.translations` डिक्शनरीमध्ये सर्व्हर भाषेशी जुळणारे भाषांतर शोधतो.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. भाषांतरांची चाचणी घेण्यासाठी हा कोड चालवा. तुमचे function app सुरू आहे याची खात्री करा आणि वापरकर्त्याच्या भाषेत टाइमरची विनंती करा. त्यासाठी ती भाषा स्वतः बोला किंवा भाषांतर अॅप वापरा.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator सेवा वापरून मजकुराचे भाषांतर करा

स्पीच सेवा मजकुराचे पुन्हा भाषणात भाषांतर करण्यास समर्थन देत नाही. त्याऐवजी मजकुराचे भाषांतर करण्यासाठी तुम्ही Translator सेवा वापरू शकता. या सेवेमध्ये REST API आहे, ज्याचा वापर करून तुम्ही मजकुराचे भाषांतर करू शकता.

### कार्य - मजकुराचे भाषांतर करण्यासाठी Translator संसाधन वापरा

1. खाली Translator API की जोडा `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदला `<key>` तुमच्या Translator सेवा संसाधनाच्या API कीने.

1. च्या वर `say` फंक्शन, सर्व्हर भाषेतून वापरकर्त्याच्या भाषेत मजकुराचे भाषांतर करणारे `translate_text` फंक्शन परिभाषित करा:

    ```python
    def translate_text(text):
    ```

1. या फंक्शनमध्ये, REST API कॉलसाठी URL आणि हेडर्स परिभाषित करा:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    या API साठी URL स्थानावर अवलंबून नाही; त्याऐवजी स्थान हेडरमध्ये दिले जाते. API की थेट वापरली जाते, त्यामुळे स्पीच सेवेप्रमाणे टोकन इश्यूअर API कडून अॅक्सेस टोकन मिळवण्याची गरज नाही.

1. यानंतर कॉलसाठीचे पॅरामीटर्स आणि बॉडी परिभाषित करा:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    हे `params` API कॉलमध्ये पाठवायचे पॅरामीटर्स परिभाषित करते आणि from व to भाषा पाठवते. हा कॉल `from` भाषेतील मजकुराचे `to` भाषेत भाषांतर करेल.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API कॉल करा आणि प्रतिसाद मिळवा:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    परत येणारा प्रतिसाद हा JSON अॅरे असतो. त्यात एक आयटम असतो, ज्यामध्ये भाषांतरे असतात. या आयटममध्ये बॉडीमध्ये पाठवलेल्या सर्व आयटमच्या भाषांतरांसाठी एक अॅरे असतो.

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

1. परत करा `test` अॅरेमधील पहिल्या आयटमच्या पहिल्या भाषांतरातील प्रॉपर्टी:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अपडेट करा `say` SSML तयार करण्यापूर्वी सांगायच्या मजकुराचे भाषांतर करण्यासाठी फंक्शन:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    हा कोड मजकुराच्या मूळ आणि भाषांतरित आवृत्त्याही कन्सोलवर प्रिंट करतो.

1. तुमचा कोड चालवा. तुमचे function app सुरू आहे याची खात्री करा आणि वापरकर्त्याच्या भाषेत टाइमरची विनंती करा. त्यासाठी ती भाषा स्वतः बोला किंवा भाषांतर अॅप वापरा.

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

    > 💁 वेगवेगळ्या भाषांमध्ये एखादी गोष्ट सांगण्याच्या पद्धती वेगवेगळ्या असल्यामुळे, LUIS ला दिलेल्या उदाहरणांपेक्षा थोडी वेगळी भाषांतरे मिळू शकतात. असे झाल्यास, LUIS मध्ये आणखी उदाहरणे जोडा, मॉडेलला पुन्हा प्रशिक्षित करा आणि नंतर ते पुन्हा प्रकाशित करा.

> 💁 हा कोड तुम्हाला येथे मिळेल: [कोड/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) फोल्डर.

😀 तुमचा बहुभाषिक टाइमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->