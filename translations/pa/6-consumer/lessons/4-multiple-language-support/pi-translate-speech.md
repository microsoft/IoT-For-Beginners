# ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰੋ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਅਨੁਵਾਦਕ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਅਨੁਵਾਦਕ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋ

ਬੋਲੀ ਸੇਵਾ ਦਾ REST API ਸਿੱਧੇ ਅਨੁਵਾਦਾਂ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ। ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਬੋਲੀ ਤੋਂ ਟੈਕਸਟ ਸੇਵਾ ਵੱਲੋਂ ਬਣਾਏ ਟੈਕਸਟ ਅਤੇ ਬੋਲੇ ਗਏ ਜਵਾਬ ਦੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਸੇਵਾ ਵਰਤ ਸਕਦੇ ਹੋ। ਇਸ ਸੇਵਾ ਦਾ REST API ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਸਰੋਤ ਦੀ ਵਰਤੋਂ ਕਰੋ

1. ਤੁਹਾਡੇ ਸਮਾਰਟ ਟਾਈਮਰ ਵਿੱਚ 2 ਭਾਸ਼ਾਵਾਂ ਸੈੱਟ ਹੋਣਗੀਆਂ - ਸਰਵਰ ਦੀ ਉਹ ਭਾਸ਼ਾ ਜਿਸਦੀ ਵਰਤੋਂ LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਕੀਤੀ ਗਈ ਸੀ (ਉਹੀ ਭਾਸ਼ਾ ਵਰਤੋਂਕਾਰ ਨੂੰ ਬੋਲੇ ਜਾਣ ਵਾਲੇ ਸੁਨੇਹੇ ਬਣਾਉਣ ਲਈ ਵੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ), ਅਤੇ ਵਰਤੋਂਕਾਰ ਵੱਲੋਂ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ। ਅੱਪਡੇਟ ਕਰੋ `language` ਵੇਰੀਏਬਲ ਨੂੰ ਵਰਤੋਂਕਾਰ ਵੱਲੋਂ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ ਬਣਾਓ, ਅਤੇ ਇੱਕ ਨਵਾਂ ਵੇਰੀਏਬਲ ਸ਼ਾਮਲ ਕਰੋ ਜਿਸਦਾ ਨਾਮ ਹੋਵੇ `server_language` LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਵਰਤੀ ਗਈ ਭਾਸ਼ਾ ਲਈ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ਬਦਲੋ `<user language>` ਉਸ ਭਾਸ਼ਾ ਦੇ ਲੋਕੇਲ ਨਾਮ ਨਾਲ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ ਬੋਲੋਗੇ, ਉਦਾਹਰਨ ਲਈ `fr-FR` ਫ਼ਰਾਂਸੀਸੀ ਲਈ, ਜਾਂ `zn-HK` ਕੈਂਟੋਨੀਜ਼ ਲਈ।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pa/bing-translate.348aa796d6efe2a9.webp)

1. ਦੇ ਹੇਠਾਂ Translator API ਕੁੰਜੀ ਸ਼ਾਮਲ ਕਰੋ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ਬਦਲੋ `<key>` ਆਪਣੇ Translator ਸੇਵਾ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ।

1. ਤੋਂ ਉੱਪਰ `say` ਫੰਕਸ਼ਨ, ਇੱਕ `translate_text` ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ ਜੋ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰੇ:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ from ਅਤੇ to ਭਾਸ਼ਾਵਾਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ - ਬੋਲੀ ਪਛਾਣਦੇ ਸਮੇਂ ਤੁਹਾਡੀ ਐਪ ਨੂੰ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ, ਅਤੇ ਬੋਲੀ ਰਾਹੀਂ ਜਵਾਬ ਦਿੰਦੇ ਸਮੇਂ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬਦਲਣਾ ਪਵੇਗਾ।

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰ, REST API ਕਾਲ ਲਈ URL ਅਤੇ ਹੈਡਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ਇਸ API ਦਾ URL ਕਿਸੇ ਖਾਸ ਥਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਨਹੀਂ ਹੈ; ਇਸ ਦੀ ਬਜਾਏ, ਥਾਂ ਨੂੰ ਹੈਡਰ ਵਜੋਂ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। API ਕੁੰਜੀ ਸਿੱਧੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਬੋਲੀ ਸੇਵਾ ਵਾਂਗ ਟੋਕਨ ਜਾਰੀ ਕਰਨ ਵਾਲੇ API ਤੋਂ ਐਕਸੈੱਸ ਟੋਕਨ ਲੈਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

1. ਇਸ ਦੇ ਹੇਠਾਂ, ਕਾਲ ਲਈ ਪੈਰਾਮੀਟਰ ਅਤੇ ਬਾਡੀ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ਇਹ `params` API ਕਾਲ ਵਿੱਚ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਪੈਰਾਮੀਟਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ from ਅਤੇ to ਭਾਸ਼ਾਵਾਂ ਭੇਜੀਆਂ ਜਾਂਦੀਆਂ ਹਨ। ਇਹ ਕਾਲ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰੇਗੀ `from` ਭਾਸ਼ਾ ਤੋਂ `to` ਭਾਸ਼ਾ ਵਿੱਚ।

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
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. ਵਾਪਸ ਕਰੋ `test` ਐਰੇ ਦੀ ਪਹਿਲੀ ਆਈਟਮ ਦੇ ਪਹਿਲੇ ਅਨੁਵਾਦ ਤੋਂ property:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ਅੱਪਡੇਟ ਕਰੋ `while True` ਲੂਪ ਤਾਂ ਜੋ ਕਾਲ ਤੋਂ ਮਿਲੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕੀਤਾ ਜਾਵੇ `convert_speech_to_text` ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    ਇਹ ਕੋਡ ਟੈਕਸਟ ਦੇ ਮੂਲ ਅਤੇ ਅਨੁਵਾਦ ਕੀਤੇ ਰੂਪਾਂ ਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਵੀ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ।

1. ਅੱਪਡੇਟ ਕਰੋ `say` ਫੰਕਸ਼ਨ ਤਾਂ ਜੋ ਕਹੇ ਜਾਣ ਵਾਲੇ ਟੈਕਸਟ ਦਾ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਅਨੁਵਾਦ ਹੋਵੇ:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    ਇਹ ਕੋਡ ਟੈਕਸਟ ਦੇ ਮੂਲ ਅਤੇ ਅਨੁਵਾਦ ਕੀਤੇ ਰੂਪਾਂ ਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਵੀ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ।

1. ਆਪਣਾ ਕੋਡ ਚਲਾਓ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡੀ function app ਚੱਲ ਰਹੀ ਹੈ, ਅਤੇ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਮਰ ਲਈ ਬੇਨਤੀ ਕਰੋ—ਜਾਂ ਤਾਂ ਉਹ ਭਾਸ਼ਾ ਖੁਦ ਬੋਲ ਕੇ ਜਾਂ ਅਨੁਵਾਦ ਐਪ ਦੀ ਵਰਤੋਂ ਕਰਕੇ।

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

    > 💁 ਵੱਖ-ਵੱਖ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਇੱਕੋ ਗੱਲ ਕਹਿਣ ਦੇ ਢੰਗ ਵੱਖਰੇ ਹੋਣ ਕਰਕੇ, ਤੁਹਾਨੂੰ ਅਜਿਹੇ ਅਨੁਵਾਦ ਮਿਲ ਸਕਦੇ ਹਨ ਜੋ LUIS ਵਿੱਚ ਦਿੱਤੀਆਂ ਉਦਾਹਰਨਾਂ ਤੋਂ ਥੋੜ੍ਹੇ ਵੱਖਰੇ ਹੋਣ। ਜੇ ਅਜਿਹਾ ਹੋਵੇ, ਤਾਂ LUIS ਵਿੱਚ ਹੋਰ ਉਦਾਹਰਨਾਂ ਸ਼ਾਮਲ ਕਰੋ, ਮੁੜ ਸਿਖਲਾਈ ਦਿਓ, ਫਿਰ ਮਾਡਲ ਨੂੰ ਦੁਬਾਰਾ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰੋ।

> ਤੁਸੀਂ ਇਹ ਕੋਡ [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਬਹੁ-ਭਾਸ਼ਾਈ ਟਾਈਮਰ ਪ੍ਰੋਗਰਾਮ ਸਫ਼ਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->