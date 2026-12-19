# ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰੋ - ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਦੇ ਸਮੇਂ ਉਸਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕੋਡ ਲਿਖੋਗੇ, ਫਿਰ ਬੋਲਿਆ ਜਵਾਬ ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ Translator ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰੋਗੇ।

## ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

ਸਪੀਚ ਸੇਵਾ ਬੋਲੀ ਨੂੰ ਲੈ ਕੇ ਨਾ ਸਿਰਫ਼ ਉਸੇ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਤ ਵਿੱਚ ਬਦਲ ਸਕਦੀ ਹੈ, ਸਗੋਂ ਨਤੀਜੇ ਦਾ ਹੋਰ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਅਨੁਵਾਦ ਵੀ ਕਰ ਸਕਦੀ ਹੈ।

### ਕੰਮ - ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ ਖੋਲ੍ਹੋ ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟਰਮੀਨਲ ਵਿੱਚ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਲੋਡ ਕੀਤਾ ਹੋਇਆ ਹੈ।

1. ਮੌਜੂਦਾ ਇੰਪੋਰਟਾਂ ਦੇ ਹੇਠਾਂ ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟ ਸਟੇਟਮੈਂਟ ਜੋੜੋ:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    ਇਹ ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਵਰਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਕਲਾਸਾਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ, ਅਤੇ ਇੱਕ `requests` ਲਾਇਬ੍ਰੇਰੀ ਜੋ ਇਸ ਪਾਠ ਵਿੱਚ ਬਾਅਦ ਵਿੱਚ Translator ਸੇਵਾ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਵਰਤੀ ਜਾਵੇਗੀ।

1. ਤੁਹਾਡੇ ਸਮਾਰਟ ਟਾਈਮਰ ਵਿੱਚ 2 ਭਾਸ਼ਾਵਾਂ ਸੈੱਟ ਹੋਣਗੀਆਂ - ਉਹ ਭਾਸ਼ਾ ਜੋ LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਵਰਤੇ ਗਏ ਸਰਵਰ ਦੀ ਹੈ (ਇਹੀ ਭਾਸ਼ਾ ਵਰਤੋਂਕਾਰ ਨਾਲ ਬੋਲੇ ਜਾਣ ਵਾਲੇ ਸੁਨੇਹੇ ਬਣਾਉਣ ਲਈ ਵੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ), ਅਤੇ ਵਰਤੋਂਕਾਰ ਵੱਲੋਂ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ। `language` ਵੇਰੀਏਬਲ ਨੂੰ ਵਰਤੋਂਕਾਰ ਵੱਲੋਂ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ ਬਣਾਓ, ਅਤੇ LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਵਰਤੀ ਗਈ ਭਾਸ਼ਾ ਲਈ ਇੱਕ ਨਵਾਂ ਵੇਰੀਏਬਲ ਜੋੜੋ ਜਿਸਦਾ ਨਾਮ `server_language` ਹੋਵੇ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ਬਦਲੋ `<user language>` ਉਸ ਭਾਸ਼ਾ ਦੇ ਲੋਕੇਲ ਨਾਮ ਨਾਲ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ ਬੋਲੋਗੇ, ਉਦਾਹਰਨ ਲਈ `fr-FR` ਫ਼ਰਾਂਸੀਸੀ ਲਈ, ਜਾਂ `zn-HK` ਕੈਂਟੋਨੀਜ਼ ਲਈ।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pa/bing-translate.348aa796d6efe2a9.webp)

1. ਬਦਲੋ `recognizer_config` ਅਤੇ `recognizer` ਘੋਸ਼ਣਾਵਾਂ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਘੋਸ਼ਣਾਵਾਂ ਨਾਲ:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ਇਹ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੀ ਪਛਾਣਨ ਅਤੇ ਵਰਤੋਂਕਾਰ ਤੇ ਸਰਵਰ ਦੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਅਨੁਵਾਦ ਬਣਾਉਣ ਲਈ ਇੱਕ ਅਨੁਵਾਦ ਕੌਂਫਿਗਰੇਸ਼ਨ ਤਿਆਰ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਸ ਕੌਂਫਿਗਰੇਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਅਨੁਵਾਦ ਪਛਾਣਕ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ - ਇੱਕ ਸਪੀਚ ਪਛਾਣਕ ਜੋ ਸਪੀਚ ਪਛਾਣ ਦੇ ਨਤੀਜੇ ਦਾ ਕਈ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰ ਸਕਦਾ ਹੈ।

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. ਅੱਪਡੇਟ ਕਰੋ `recognized` ਫੰਕਸ਼ਨ ਨੂੰ ਅੱਪਡੇਟ ਕਰੋ ਅਤੇ ਫੰਕਸ਼ਨ ਦੀ ਪੂਰੀ ਸਮੱਗਰੀ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੀ ਸਮੱਗਰੀ ਨਾਲ ਬਦਲੋ:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    ਇਹ ਕੋਡ ਜਾਂਚਦਾ ਹੈ ਕਿ ਕੀ ਪਛਾਣਿਆ ਗਿਆ ਇਵੈਂਟ ਇਸ ਲਈ ਚਾਲੂ ਹੋਇਆ ਸੀ ਕਿਉਂਕਿ ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕੀਤਾ ਗਿਆ ਸੀ (ਇਹ ਇਵੈਂਟ ਹੋਰ ਸਮਿਆਂ 'ਤੇ ਵੀ ਚਾਲੂ ਹੋ ਸਕਦਾ ਹੈ, ਜਿਵੇਂ ਕਿ ਜਦੋਂ ਬੋਲੀ ਪਛਾਣੀ ਜਾਂਦੀ ਹੈ ਪਰ ਉਸਦਾ ਅਨੁਵਾਦ ਨਹੀਂ ਕੀਤਾ ਜਾਂਦਾ)। ਜੇ ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕੀਤਾ ਗਿਆ ਸੀ, ਤਾਂ ਇਹ `args.result.translations` ਡਿਕਸ਼ਨਰੀ ਵਿੱਚੋਂ ਉਹ ਅਨੁਵਾਦ ਲੱਭਦਾ ਹੈ ਜੋ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਹੈ।

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. ਅਨੁਵਾਦਾਂ ਦੀ ਜਾਂਚ ਕਰਨ ਲਈ ਇਹ ਕੋਡ ਚਲਾਓ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਚੱਲ ਰਹੀ ਹੈ, ਅਤੇ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਮਰ ਮੰਗੋ—ਜਾਂ ਤਾਂ ਖੁਦ ਉਹ ਭਾਸ਼ਾ ਬੋਲ ਕੇ ਜਾਂ ਅਨੁਵਾਦ ਐਪ ਦੀ ਵਰਤੋਂ ਕਰਕੇ।

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰੋ

ਸਪੀਚ ਸੇਵਾ ਲਿਖਤ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਵਾਪਸ ਅਨੁਵਾਦ ਕਰਨ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦੀ। ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਸੇਵਾ ਵਿੱਚ ਇੱਕ REST API ਹੈ ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਸਰੋਤ ਦੀ ਵਰਤੋਂ ਕਰੋ

1. Translator API ਕੁੰਜੀ ਨੂੰ ਹੇਠਾਂ ਜੋੜੋ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ਬਦਲੋ `<key>` ਆਪਣੇ Translator ਸੇਵਾ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ।

1. ਉੱਪਰ `say` ਫੰਕਸ਼ਨ ਦੇ, ਇੱਕ `translate_text` ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ ਜੋ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰੇਗਾ:

    ```python
    def translate_text(text):
    ```

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰ, REST API ਕਾਲ ਲਈ URL ਅਤੇ ਹੈਡਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ਇਸ API ਦਾ URL ਕਿਸੇ ਖ਼ਾਸ ਸਥਾਨ ਨਾਲ ਸੰਬੰਧਿਤ ਨਹੀਂ ਹੈ; ਇਸ ਦੀ ਬਜਾਏ, ਸਥਾਨ ਹੈਡਰ ਵਜੋਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। API ਕੁੰਜੀ ਸਿੱਧੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਸਪੀਚ ਸੇਵਾ ਦੇ ਉਲਟ, ਟੋਕਨ ਜਾਰੀਕਰਤਾ API ਤੋਂ ਐਕਸੈੱਸ ਟੋਕਨ ਲੈਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

1. ਇਸ ਦੇ ਹੇਠਾਂ ਕਾਲ ਲਈ ਪੈਰਾਮੀਟਰ ਅਤੇ ਬਾਡੀ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ਇਹ `params` API ਕਾਲ ਨੂੰ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਪੈਰਾਮੀਟਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਅਤੇ ਸਰੋਤ ਤੇ ਟੀਚਾ ਭਾਸ਼ਾਵਾਂ ਦਿੰਦਾ ਹੈ। ਇਹ ਕਾਲ `from` ਭਾਸ਼ਾ ਦੀ ਲਿਖਤ ਦਾ `to` ਭਾਸ਼ਾ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੇਗੀ।

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ਨੂੰ ਕਾਲ ਕਰੋ ਅਤੇ ਜਵਾਬ ਪ੍ਰਾਪਤ ਕਰੋ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ਵਾਪਸ ਆਉਣ ਵਾਲਾ ਜਵਾਬ ਇੱਕ JSON ਐਰੇ ਹੁੰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਅਨੁਵਾਦਾਂ ਵਾਲੀ ਇੱਕ ਆਈਟਮ ਹੁੰਦੀ ਹੈ। ਇਸ ਆਈਟਮ ਵਿੱਚ ਬਾਡੀ ਵਿੱਚ ਭੇਜੀਆਂ ਸਾਰੀਆਂ ਆਈਟਮਾਂ ਦੇ ਅਨੁਵਾਦਾਂ ਲਈ ਇੱਕ ਐਰੇ ਹੁੰਦਾ ਹੈ।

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

1. ਵਾਪਸ ਕਰੋ `test` ਐਰੇ ਦੀ ਪਹਿਲੀ ਆਈਟਮ ਦੇ ਪਹਿਲੇ ਅਨੁਵਾਦ ਵਿੱਚੋਂ ਪ੍ਰਾਪਰਟੀ:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ਅੱਪਡੇਟ ਕਰੋ `say` SSML ਬਣਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਲਿਖਤ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਫੰਕਸ਼ਨ ਨੂੰ ਅੱਪਡੇਟ ਕਰੋ:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    ਇਹ ਕੋਡ ਲਿਖਤ ਦੇ ਮੂਲ ਅਤੇ ਅਨੁਵਾਦ ਕੀਤੇ ਰੂਪਾਂ ਨੂੰ ਕਨਸੋਲ ਵਿੱਚ ਵੀ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ।

1. ਆਪਣਾ ਕੋਡ ਚਲਾਓ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ ਫੰਕਸ਼ਨ ਐਪ ਚੱਲ ਰਹੀ ਹੈ, ਅਤੇ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਮਰ ਮੰਗੋ—ਜਾਂ ਤਾਂ ਖੁਦ ਉਹ ਭਾਸ਼ਾ ਬੋਲ ਕੇ ਜਾਂ ਅਨੁਵਾਦ ਐਪ ਦੀ ਵਰਤੋਂ ਕਰਕੇ।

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

    > 💁 ਵੱਖ-ਵੱਖ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਕੋਈ ਗੱਲ ਕਹਿਣ ਦੇ ਢੰਗ ਵੱਖਰੇ ਹੋਣ ਕਰਕੇ, ਤੁਹਾਨੂੰ ਅਜਿਹੇ ਅਨੁਵਾਦ ਮਿਲ ਸਕਦੇ ਹਨ ਜੋ ਤੁਹਾਡੇ ਵੱਲੋਂ LUIS ਨੂੰ ਦਿੱਤੀਆਂ ਉਦਾਹਰਨਾਂ ਨਾਲ ਥੋੜ੍ਹੇ ਵੱਖਰੇ ਹੋਣ। ਜੇ ਅਜਿਹਾ ਹੋਵੇ, ਤਾਂ LUIS ਵਿੱਚ ਹੋਰ ਉਦਾਹਰਨਾਂ ਜੋੜੋ, ਮੁੜ ਸਿਖਲਾਈ ਦਿਓ ਅਤੇ ਫਿਰ ਮਾਡਲ ਨੂੰ ਮੁੜ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ: [ਕੋਡ/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ਫੋਲਡਰ।

😀 ਤੁਹਾਡਾ ਬਹੁਭਾਸ਼ੀ ਟਾਈਮਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->