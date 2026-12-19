# भाषणाचे भाषांतर करा - Raspberry Pi

या धड्याच्या भागात, ट्रान्सलेटर सेवेचा वापर करून मजकुराचे भाषांतर करण्यासाठी तुम्ही कोड लिहाल.

## ट्रान्सलेटर सेवा वापरून मजकुराचे भाषणात रूपांतर करा

स्पीच सेवेचा REST API थेट भाषांतरांना समर्थन देत नाही. त्याऐवजी, स्पीच-टू-टेक्स्ट सेवेद्वारे तयार केलेल्या मजकुराचे आणि बोलून दिलेल्या प्रतिसादाच्या मजकुराचे भाषांतर करण्यासाठी तुम्ही ट्रान्सलेटर सेवा वापरू शकता. या सेवेमध्ये मजकुराचे भाषांतर करण्यासाठी वापरता येणारा REST API आहे.

### कार्य - मजकुराचे भाषांतर करण्यासाठी ट्रान्सलेटर संसाधन वापरा

1. तुमच्या स्मार्ट टाइमरसाठी 2 भाषा सेट असतील - LUIS प्रशिक्षित करण्यासाठी वापरलेल्या सर्व्हरची भाषा (वापरकर्त्याशी बोलण्यासाठी संदेश तयार करतानाही हीच भाषा वापरली जाते), आणि वापरकर्त्याद्वारे बोलली जाणारी भाषा. अद्ययावत करा `language` चल वापरकर्त्याद्वारे बोलली जाणारी भाषा म्हणून सेट करा, आणि LUIS प्रशिक्षित करण्यासाठी वापरल्या जाणाऱ्या भाषेसाठी `server_language` नावाचा नवीन चल जोडा:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदला `<user language>` तुम्ही ज्या भाषेत बोलणार आहात तिच्या लोकेल नावाने, उदाहरणार्थ `fr-FR` फ्रेंचसाठी, किंवा `zn-HK` कँटोनीजसाठी.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/mr/bing-translate.348aa796d6efe2a9.webp)

1. ट्रान्सलेटर API की खाली जोडा `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदला `<key>` तुमच्या ट्रान्सलेटर सेवा संसाधनाच्या API कीने.

1. च्या वर `say` फंक्शन, सर्व्हर भाषेतील मजकुराचे वापरकर्त्याच्या भाषेत भाषांतर करणारे `translate_text` फंक्शन परिभाषित करा:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    या फंक्शनला from आणि to भाषा दिल्या जातात - भाषण ओळखताना तुमच्या अॅपला वापरकर्त्याच्या भाषेतून सर्व्हर भाषेत रूपांतर करावे लागते आणि बोलून प्रतिसाद देताना सर्व्हर भाषेतून वापरकर्त्याच्या भाषेत रूपांतर करावे लागते.

1. या फंक्शनमध्ये, REST API कॉलसाठी URL आणि हेडर्स परिभाषित करा:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    या API ची URL विशिष्ट स्थानाशी संबंधित नाही; त्याऐवजी स्थान हेडरमध्ये दिले जाते. API की थेट वापरली जाते, त्यामुळे स्पीच सेवेप्रमाणे टोकन जारी करणाऱ्या API कडून प्रवेश टोकन मिळवण्याची गरज नाही.

1. याच्या खाली कॉलसाठी पॅरामीटर्स आणि बॉडी परिभाषित करा:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    हा `params` API कॉलला पाठवायचे पॅरामीटर्स परिभाषित करतो आणि from व to भाषा देतो. हा कॉल `from` भाषेतील मजकुराचे `to` भाषेत भाषांतर करेल.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ला कॉल करा आणि प्रतिसाद मिळवा:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    परत येणारा प्रतिसाद हा JSON अॅरे असतो, ज्यात भाषांतरे असलेली एक आयटम असते. या आयटममध्ये बॉडीमध्ये पाठवलेल्या सर्व आयटमच्या भाषांतरांसाठी एक अॅरे असतो.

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

1. परत करा `test` अॅरेमधील पहिल्या आयटमच्या पहिल्या भाषांतरातील प्रॉपर्टी:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अद्ययावत करा `while True` लूप, जेणेकरून कॉलमधील मजकुराचे भाषांतर `convert_speech_to_text` वापरकर्त्याच्या भाषेतून सर्व्हरच्या भाषेत होईल:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    हा कोड मजकुराच्या मूळ आणि भाषांतरित आवृत्त्याही कन्सोलवर दाखवतो.

1. अद्ययावत करा `say` फंक्शन, जेणेकरून सांगायच्या मजकुराचे सर्व्हरच्या भाषेतून वापरकर्त्याच्या भाषेत भाषांतर होईल:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    हा कोड मजकुराच्या मूळ आणि भाषांतरित आवृत्त्याही कन्सोलवर दाखवतो.

1. तुमचा कोड चालवा. तुमचे फंक्शन अॅप चालू आहे याची खात्री करा आणि वापरकर्त्याच्या भाषेत टाइमरची विनंती करा. ती भाषा तुम्ही स्वतः बोलू शकता किंवा भाषांतर अॅप वापरू शकता.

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

    > 💁 वेगवेगळ्या भाषांमध्ये एखादी गोष्ट सांगण्याच्या पद्धती वेगवेगळ्या असल्यामुळे, तुम्हाला LUIS मध्ये दिलेल्या उदाहरणांपेक्षा थोडी वेगळी भाषांतरे मिळू शकतात. असे झाल्यास, LUIS मध्ये आणखी उदाहरणे जोडा, मॉडेलला पुन्हा प्रशिक्षित करा आणि नंतर ते पुन्हा प्रकाशित करा.

> हा कोड तुम्हाला येथे सापडेल: [कोड/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) फोल्डरमध्ये.

😀 तुमचा बहुभाषिक टाइमर प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->