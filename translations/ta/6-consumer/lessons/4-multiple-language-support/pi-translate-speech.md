# பேச்சை மொழிபெயர்த்தல் - Raspberry Pi

இந்தப் பாடத்தின் பகுதியில், மொழிபெயர்ப்புச் சேவையைப் பயன்படுத்தி உரையை மொழிபெயர்க்கும் குறியீட்டை எழுதுவீர்கள்.

## மொழிபெயர்ப்புச் சேவையைப் பயன்படுத்தி உரையைப் பேச்சாக மாற்றுதல்

பேச்சுச் சேவை REST API நேரடி மொழிபெயர்ப்புகளை ஆதரிப்பதில்லை. அதற்குப் பதிலாக, பேச்சை உரையாக மாற்றும் சேவையால் உருவாக்கப்பட்ட உரையையும், பேசப்படும் பதிலின் உரையையும் மொழிபெயர்க்க Translator சேவையைப் பயன்படுத்தலாம். இந்தச் சேவையில் உரையை மொழிபெயர்க்க நீங்கள் பயன்படுத்தக்கூடிய REST API உள்ளது.

### பணி - உரையை மொழிபெயர்க்க Translator வளத்தைப் பயன்படுத்துதல்

1. உங்கள் திறன்மிகு டைமரில் 2 மொழிகள் அமைக்கப்படும் - LUIS-ஐப் பயிற்றுவிக்கப் பயன்படுத்தப்பட்ட சேவையகத்தின் மொழி (பயனரிடம் பேச வேண்டிய செய்திகளை உருவாக்கவும் இதே மொழி பயன்படுத்தப்படும்)மற்றும் பயனர் பேசும் மொழி. இதை `language` மாறியானது பயனர் பேசும் மொழியாகவும், LUIS-ஐப் பயிற்றுவிக்கப் பயன்படுத்திய மொழிக்காக `server_language` எனும் புதிய மாறியையும் சேர்க்கவும்:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    மாற்றவும் `<user language>` நீங்கள் பேசவிருக்கும் மொழிக்கான இடப்பெயருடன்; எடுத்துக்காட்டாக `fr-FR` பிரெஞ்சு மொழிக்கு, அல்லது `zn-HK` கான்டோனீஸ் மொழிக்கு.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ta/bing-translate.348aa796d6efe2a9.webp)

1. Translator API விசையை இதற்குக் கீழே சேர்க்கவும் `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    மாற்றவும் `<key>` உங்கள் Translator சேவை வளத்திற்கான API விசையுடன்.

1. இதற்கு மேலே `say` செயல்பாட்டை, ஒரு `translate_text` செயல்பாட்டை வரையறுக்கவும்; அது சேவையக மொழியிலிருந்து பயனர் மொழிக்கு உரையை மொழிபெயர்க்கும்:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    இந்தச் செயல்பாட்டிற்கு மூல மற்றும் இலக்கு மொழிகள் அனுப்பப்படுகின்றன - பேச்சை அடையாளம் காணும்போது உங்கள் செயலி பயனர் மொழியிலிருந்து சேவையக மொழிக்கு மாற்ற வேண்டும்; பேசப்பட்ட பின்னூட்டத்தை வழங்கும்போது சேவையக மொழியிலிருந்து பயனர் மொழிக்கு மாற்ற வேண்டும்.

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
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    இந்த `params` API அழைப்பிற்கு அனுப்ப வேண்டிய அளவுருக்களை வரையறுக்கிறது; அதில் மூல மற்றும் இலக்கு மொழிகள் அனுப்பப்படுகின்றன. இந்த அழைப்பு `from` மொழியிலுள்ள உரையை `to` மொழிக்கு மொழிபெயர்க்கும்.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API-க்கு அழைப்பு செய்து, பதிலைப் பெறவும்:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    திரும்ப வரும் பதில் ஒரு JSON வரிசையாகும்; அதில் மொழிபெயர்ப்புகளைக் கொண்ட ஒரு உருப்படி இருக்கும். உடலில் அனுப்பப்பட்ட அனைத்து உருப்படிகளின் மொழிபெயர்ப்புகளுக்கான ஒரு வரிசை இந்த உருப்படியில் இருக்கும்.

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

1. திருப்பி அனுப்பவும் `test` வரிசையின் முதல் உருப்படியிலுள்ள முதல் மொழிபெயர்ப்பிலிருந்து பண்பை:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. புதுப்பிக்கவும் `while True` சுழற்சியை; அழைப்பிலிருந்து வரும் உரையை `convert_speech_to_text` பயனர் மொழியிலிருந்து சேவையக மொழிக்கு மொழிபெயர்க்குமாறு:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    இந்தக் குறியீடு அசல் உரையையும் மொழிபெயர்க்கப்பட்ட உரையையும் கன்சோலில் அச்சிடுகிறது.

1. புதுப்பிக்கவும் `say` செயல்பாட்டை; சொல்ல வேண்டிய உரையைச் சேவையக மொழியிலிருந்து பயனர் மொழிக்கு மொழிபெயர்க்குமாறு:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    இந்தக் குறியீடு அசல் உரையையும் மொழிபெயர்க்கப்பட்ட உரையையும் கன்சோலில் அச்சிடுகிறது.

1. உங்கள் குறியீட்டை இயக்கவும். உங்கள் function app இயங்குவதை உறுதிசெய்து, நீங்களே அந்த மொழியில் பேசுவதன் மூலமாகவோ அல்லது மொழிபெயர்ப்பு செயலியைப் பயன்படுத்துவதன் மூலமாகவோ, பயனர் மொழியில் டைமரைக் கோரவும்.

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

    > 💁 வெவ்வேறு மொழிகளில் ஒன்றைச் சொல்வதற்கான வழிகள் மாறுபடுவதால், LUIS-க்கு நீங்கள் கொடுத்த எடுத்துக்காட்டுகளிலிருந்து சற்று மாறுபட்ட மொழிபெயர்ப்புகள் கிடைக்கலாம். அப்படியானால், LUIS-இல் மேலும் எடுத்துக்காட்டுகளைச் சேர்த்து, மீண்டும் பயிற்றுவித்து, பின்னர் மாதிரியை மீண்டும் வெளியிடவும்.

> இந்தக் குறியீட்டை நீங்கள் காணலாம் [குறியீடு/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) கோப்புறையில்.

😀 உங்கள் பன்மொழி டைமர் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->