# वाक् का अनुवाद - Raspberry Pi

इस पाठ के इस भाग में, आप Translator सेवा का उपयोग करके पाठ का अनुवाद करने के लिए कोड लिखेंगे।

## Translator सेवा का उपयोग करके पाठ को वाक् में बदलें

Speech सेवा REST API सीधे अनुवाद का समर्थन नहीं करती। इसके बजाय, आप Speech-to-Text सेवा से प्राप्त पाठ और बोले गए जवाब के पाठ का अनुवाद करने के लिए Translator सेवा का उपयोग कर सकते हैं। इस सेवा में एक REST API है, जिसका उपयोग आप पाठ का अनुवाद करने के लिए कर सकते हैं।

### कार्य - पाठ का अनुवाद करने के लिए Translator संसाधन का उपयोग करें

1. आपके स्मार्ट टाइमर में 2 भाषाएँ सेट होंगी - LUIS को प्रशिक्षित करने के लिए उपयोग किए गए सर्वर की भाषा (उपयोगकर्ता से बात करने के लिए संदेश बनाने में भी इसी भाषा का उपयोग किया जाता है), और उपयोगकर्ता द्वारा बोली जाने वाली भाषा। इसे अपडेट करें `language` वेरिएबल को उपयोगकर्ता द्वारा बोली जाने वाली भाषा पर सेट करें, और एक नया वेरिएबल जोड़ें जिसका नाम हो `server_language` LUIS को प्रशिक्षित करने के लिए उपयोग की गई भाषा के लिए:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    बदलें `<user language>` उस भाषा के लिए locale नाम से जिसमें आप बोलेंगे, उदाहरण के लिए `fr-FR` फ़्रेंच के लिए, या `zn-HK` कैंटोनीज़ के लिए।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hi/bing-translate.348aa796d6efe2a9.webp)

1. Translator API कुंजी को नीचे जोड़ें `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    बदलें `<key>` अपने Translator सेवा संसाधन की API कुंजी से।

1. इसके ऊपर `say` फ़ंक्शन, एक `translate_text` फ़ंक्शन परिभाषित करें, जो सर्वर की भाषा से उपयोगकर्ता की भाषा में पाठ का अनुवाद करेगा:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    इस फ़ंक्शन में from और to भाषाएँ पास की जाती हैं - आपका ऐप वाक् पहचानते समय उपयोगकर्ता की भाषा से सर्वर की भाषा में, और बोले गए जवाब देते समय सर्वर की भाषा से उपयोगकर्ता की भाषा में रूपांतरण करेगा।

1. इस फ़ंक्शन के अंदर, REST API कॉल के लिए URL और हेडर परिभाषित करें:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    इस API का URL किसी खास स्थान पर निर्भर नहीं करता; इसके बजाय स्थान को हेडर के रूप में पास किया जाता है। API कुंजी का सीधे उपयोग होता है, इसलिए Speech सेवा के विपरीत, token issuer API से access token प्राप्त करने की आवश्यकता नहीं है।

1. इसके नीचे कॉल के पैरामीटर और बॉडी परिभाषित करें:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    यह `params` API कॉल में पास किए जाने वाले पैरामीटर परिभाषित करता है, जिसमें from और to भाषाएँ पास की जाती हैं। यह कॉल `from` भाषा के पाठ का अनुवाद `to` भाषा में करेगा।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API को कॉल करें और जवाब प्राप्त करें:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    लौटाया गया जवाब एक JSON array है, जिसमें अनुवादों वाला एक आइटम होता है। इस आइटम में बॉडी में पास किए गए सभी आइटम के अनुवादों के लिए एक array होता है।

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

1. लौटाएँ `test` array के पहले आइटम के पहले अनुवाद से property:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. अपडेट करें `while True` लूप को, ताकि कॉल से प्राप्त पाठ का अनुवाद `convert_speech_to_text` उपयोगकर्ता की भाषा से सर्वर की भाषा में हो:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    यह कोड पाठ के मूल और अनुवादित रूपों को कंसोल पर भी प्रिंट करता है।

1. अपडेट करें `say` फ़ंक्शन को, ताकि कहे जाने वाले पाठ का अनुवाद सर्वर की भाषा से उपयोगकर्ता की भाषा में हो:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    यह कोड पाठ के मूल और अनुवादित रूपों को कंसोल पर भी प्रिंट करता है।

1. अपना कोड चलाएँ। सुनिश्चित करें कि आपका function app चल रहा है, और उपयोगकर्ता की भाषा में टाइमर का अनुरोध करें—या तो स्वयं वह भाषा बोलकर, या किसी अनुवाद ऐप का उपयोग करके।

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

    > 💁 अलग-अलग भाषाओं में कुछ कहने के तरीके भिन्न होने के कारण, आपको ऐसे अनुवाद मिल सकते हैं जो LUIS को दिए गए उदाहरणों से थोड़े अलग हों। ऐसा होने पर, LUIS में और उदाहरण जोड़ें, फिर से प्रशिक्षित करें और मॉडल को फिर से प्रकाशित करें।

> 💁 यह कोड आपको यहाँ मिल सकता है [कोड/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) फ़ोल्डर।

😀 आपका बहुभाषी टाइमर प्रोग्राम सफल रहा!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->