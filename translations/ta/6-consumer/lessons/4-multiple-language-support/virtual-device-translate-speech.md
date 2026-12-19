# பேச்சை மொழிபெயர்த்தல் - மெய்நிகர் IoT சாதனம்

இந்தப் பாடத்தின் இந்தப் பகுதியில், பேச்சுச் சேவையைப் பயன்படுத்தி பேச்சை உரையாக மாற்றும்போது அதை மொழிபெயர்ப்பதற்கான குறியீட்டை எழுதுவீர்கள். பின்னர், பேச்சுப் பதிலை உருவாக்குவதற்கு முன் Translator சேவையைப் பயன்படுத்தி உரையை மொழிபெயர்ப்பீர்கள்.

## பேச்சை மொழிபெயர்க்க பேச்சுச் சேவையைப் பயன்படுத்துதல்

பேச்சுச் சேவையானது பேச்சை எடுத்து, அதே மொழியில் உரையாக மாற்றுவது மட்டுமல்லாமல், வெளியீட்டை மற்ற மொழிகளுக்கும் மொழிபெயர்க்கும்.

### பணி - பேச்சை மொழிபெயர்க்க பேச்சுச் சேவையைப் பயன்படுத்துதல்

1. திறக்கவும் `smart-timer` VS Code-இல் உள்ள திட்டத்தைத் திறந்து, முனையத்தில் மெய்நிகர் சூழல் ஏற்றப்பட்டுள்ளதை உறுதிப்படுத்தவும்.

1. ஏற்கனவே உள்ள இறக்குமதி அறிக்கைகளுக்குக் கீழே பின்வரும் இறக்குமதி அறிக்கைகளைச் சேர்க்கவும்:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    இது பேச்சை மொழிபெயர்க்கப் பயன்படும் வகுப்புகளையும், `requests` இந்தப் பாடத்தின் பிற்பகுதியில் Translator சேவையை அழைக்கப் பயன்படும் நூலகத்தையும் இறக்குமதி செய்கிறது.

1. உங்கள் ஸ்மார்ட் டைமரில் 2 மொழிகள் அமைக்கப்படும் - LUIS-க்குப் பயிற்சியளிக்கப் பயன்படுத்தப்பட்ட சேவையகத்தின் மொழி (பயனரிடம் பேசுவதற்கான செய்திகளை உருவாக்கவும் இதே மொழியே பயன்படுத்தப்படும்), மேலும் பயனர் பேசும் மொழியும் இருக்கும். பயனர் பேசும் மொழியாக இருக்கும்படி `language` மாறியைப் புதுப்பித்து, LUIS-க்குப் பயிற்சியளிக்கப் பயன்படுத்திய மொழிக்காகப் புதிய மாறியை `server_language` என்ற பெயரில் சேர்க்கவும்:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    இதற்குப் பதிலாக `<user language>` நீங்கள் பேசப்போகும் மொழிக்கான வட்டாரப் பெயரை இடவும். எடுத்துக்காட்டாக, `fr-FR` பிரெஞ்சு மொழிக்கு, அல்லது `zn-HK` காண்டோனீஸ் மொழிக்கு.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ta/bing-translate.348aa796d6efe2a9.webp)

1. இந்த `recognizer_config` மற்றும் `recognizer` அறிவிப்புகளைப் பின்வருவனவாக மாற்றவும்:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    இது பயனர் மொழியில் பேச்சை அடையாளம் காணவும், பயனர் மற்றும் சேவையக மொழிகளில் மொழிபெயர்ப்புகளை உருவாக்கவும் ஒரு மொழிபெயர்ப்பு உள்ளமைவை உருவாக்குகிறது. பின்னர், இந்த உள்ளமைவைப் பயன்படுத்தி மொழிபெயர்ப்பு அடையாளங்காட்டியை உருவாக்குகிறது - இது பேச்சு அடையாளத்தின் வெளியீட்டை பல மொழிகளுக்கு மொழிபெயர்க்கக்கூடிய பேச்சு அடையாளங்காட்டியாகும்.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. இந்த `recognized` செயல்பாட்டைப் புதுப்பித்து, அதன் உள்ளடக்கம் முழுவதையும் பின்வருவனவாக மாற்றவும்:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    அடையாளம் காணப்பட்ட நிகழ்வு பேச்சு மொழிபெயர்க்கப்பட்டதால் ஏற்பட்டதா என்பதை இந்தக் குறியீடு சரிபார்க்கிறது (பேச்சு அடையாளம் காணப்பட்டும் மொழிபெயர்க்கப்படாதது போன்ற பிற நேரங்களிலும் இந்த நிகழ்வு ஏற்படலாம்). பேச்சு மொழிபெயர்க்கப்பட்டிருந்தால், சேவையக மொழிக்குப் பொருந்தும் மொழிபெயர்ப்பை `args.result.translations` அகராதியில் தேடிக் கண்டறிகிறது.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. மொழிபெயர்ப்புகளைச் சோதிக்க இந்தக் குறியீட்டை இயக்கவும். உங்கள் செயல்பாட்டு பயன்பாடு இயங்குவதை உறுதிப்படுத்தி, பயனர் மொழியில் டைமரைக் கோரவும். அந்த மொழியை நீங்களே பேசலாம் அல்லது மொழிபெயர்ப்பு பயன்பாட்டைப் பயன்படுத்தலாம்.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## மொழிபெயர்ப்புச் சேவையைப் பயன்படுத்தி உரையை மொழிபெயர்த்தல்

பேச்சுச் சேவையால் உரையைப் பேச்சாகத் திரும்ப மொழிபெயர்க்க முடியாது. அதற்குப் பதிலாக, உரையை மொழிபெயர்க்க Translator சேவையைப் பயன்படுத்தலாம். இந்தச் சேவையில் உரையை மொழிபெயர்க்கப் பயன்படுத்தக்கூடிய REST API உள்ளது.

### பணி - உரையை மொழிபெயர்க்க மொழிபெயர்ப்பி வளத்தைப் பயன்படுத்துதல்

1. இதற்குக் கீழே Translator API விசையைச் சேர்க்கவும் `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    இதற்குப் பதிலாக `<key>` உங்கள் மொழிபெயர்ப்பி சேவை வளத்திற்கான API விசையை இடவும்.

1. இதற்கு மேலே `say` செயல்பாட்டை, உரையைச் சேவையக மொழியிலிருந்து பயனர் மொழிக்கு மொழிபெயர்க்கும் `translate_text` செயல்பாட்டை வரையறுக்கவும்:

    ```python
    def translate_text(text):
    ```

1. இந்தச் செயல்பாட்டிற்குள், REST API அழைப்புக்கான URL மற்றும் தலைப்புகளை வரையறுக்கவும்:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    இந்த API-க்கான URL இருப்பிடத்தைச் சார்ந்ததல்ல; அதற்குப் பதிலாக, இருப்பிடம் தலைப்பாக அனுப்பப்படுகிறது. API விசை நேரடியாகப் பயன்படுத்தப்படுவதால், பேச்சுச் சேவையைப் போல டோக்கன் வழங்குநர் API-யிலிருந்து அணுகல் டோக்கனைப் பெற வேண்டியதில்லை.

1. இதற்குக் கீழே, அழைப்புக்கான அளவுருக்களையும் உடலையும் வரையறுக்கவும்:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    இந்த `params` API அழைப்புக்கு அனுப்ப வேண்டிய அளவுருக்களை வரையறுக்கிறது; தொடக்க மற்றும் இலக்கு மொழிகளையும் அனுப்புகிறது. இந்த அழைப்பு, `from` மொழியில் உள்ள உரையை `to` மொழிக்கு மொழிபெயர்க்கும்.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API-க்கு அழைப்பு செய்து, பதிலைப் பெறவும்:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    திரும்ப வரும் பதில் ஒரு JSON வரிசையாகும்; அதில் மொழிபெயர்ப்புகளைக் கொண்ட ஒரு உருப்படி இருக்கும். இந்த உருப்படியில், உடலில் அனுப்பப்பட்ட எல்லா உருப்படிகளுக்குமான மொழிபெயர்ப்புகளைக் கொண்ட ஒரு வரிசை இருக்கும்.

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

1. முதல் உருப்படியிலுள்ள முதல் மொழிபெயர்ப்பிலிருந்து `test` பண்பைத் திருப்பி வழங்கவும்:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. இந்த `say` செயல்பாட்டைப் புதுப்பித்து, SSML உருவாக்கப்படுவதற்கு முன் சொல்ல வேண்டிய உரையை மொழிபெயர்க்கவும்:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    இந்தக் குறியீடு உரையின் அசல் மற்றும் மொழிபெயர்க்கப்பட்ட பதிப்புகளையும் கன்சோலில் அச்சிடுகிறது.

1. உங்கள் குறியீட்டை இயக்கவும். உங்கள் செயல்பாட்டு பயன்பாடு இயங்குவதை உறுதிப்படுத்தி, பயனர் மொழியில் டைமரைக் கோரவும். அந்த மொழியை நீங்களே பேசலாம் அல்லது மொழிபெயர்ப்பு பயன்பாட்டைப் பயன்படுத்தலாம்.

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

    > 💁 வெவ்வேறு மொழிகளில் கருத்தைச் சொல்லும் விதங்கள் மாறுபடுவதால், LUIS-க்கு நீங்கள் வழங்கிய எடுத்துக்காட்டுகளிலிருந்து சற்று வேறுபட்ட மொழிபெயர்ப்புகள் கிடைக்கக்கூடும். அப்படியானால், LUIS-இல் மேலும் எடுத்துக்காட்டுகளைச் சேர்த்து, மீண்டும் பயிற்சியளித்து, மாதிரியை மறுபதிப்பிடவும்.

> 💁 இந்தக் குறியீட்டை [குறியீடு/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) கோப்புறையில் காணலாம்.

😀 உங்கள் பன்மொழி டைமர் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->