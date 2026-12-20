# ಮಾತನ್ನು ಅನುವಾದಿಸಿ - Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ನೀವು ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಮಾತಾಗಿ ಪರಿವರ್ತಿಸಿ

ಮಾತು ಸೇವೆಯ REST API ನೇರ ಅನುವಾದಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಬದಲಿಗೆ, ಮಾತಿನಿಂದ ಪಠ್ಯಕ್ಕೆ ಸೇವೆಯಿಂದ ಸೃಷ್ಟಿಸಲಾದ ಪಠ್ಯ ಮತ್ತು ಮಾತನಾಡಿದ ಪ್ರತಿಕ್ರಿಯೆಯ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ನೀವು ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಬಹುದು. ಈ ಸೇವೆಯು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಬಳಸಬಹುದಾದ REST API ಅನ್ನು ಹೊಂದಿದೆ.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಅನುವಾದಕ ಸಂಪನ್ಮೂಲವನ್ನು ಬಳಸಿ

1. ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಟೈಮರ್‌ನಲ್ಲಿ 2 ಭಾಷೆಗಳನ್ನು ಹೊಂದಿರುತ್ತೀರಿ - LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಸರ್ವರ್‌ನ ಭಾಷೆ (ಬಳಕೆದಾರರೊಂದಿಗೆ ಮಾತನಾಡುವ ಸಂದೇಶಗಳನ್ನು ರೂಪಿಸಲು ಕೂಡ ಇದೇ ಭಾಷೆಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ), ಮತ್ತು ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆ. ಇದನ್ನು ನವೀಕರಿಸಿ `language` ವೇರಿಯೇಬಲ್ ಅನ್ನು ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆಯಾಗಿ ಹೊಂದಿಸಿ, ಹಾಗೆಯೇ LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಭಾಷೆಗಾಗಿ `server_language` ಎಂಬ ಹೊಸ ವೇರಿಯೇಬಲ್ ಸೇರಿಸಿ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ಬದಲಾಯಿಸಿ `<user language>` ನೀವು ಮಾತನಾಡುವ ಭಾಷೆಯ ಲೊಕೇಲ್ ಹೆಸರಿನಿಂದ; ಉದಾಹರಣೆಗೆ `fr-FR` ಫ್ರೆಂಚ್‌ಗಾಗಿ, ಅಥವಾ `zn-HK` ಕ್ಯಾಂಟನೀಸ್‌ಗಾಗಿ.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/kn/bing-translate.348aa796d6efe2a9.webp)

1. ಅನುವಾದಕ API ಕೀ ಅನ್ನು ಕೆಳಗೆ ಸೇರಿಸಿ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ಬದಲಾಯಿಸಿ `<key>` ನಿಮ್ಮ ಅನುವಾದಕ ಸೇವೆಯ ಸಂಪನ್ಮೂಲದ API ಕೀಲಿಯಿಂದ.

1. ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `say` ಫಂಕ್ಷನ್, ಪಠ್ಯವನ್ನು ಸರ್ವರ್ ಭಾಷೆಯಿಂದ ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಅನುವಾದಿಸುವ `translate_text` ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ಮೂಲ ಮತ್ತು ಗಮ್ಯ ಭಾಷೆಗಳನ್ನು ಈ ಫಂಕ್ಷನ್‌ಗೆ ಒದಗಿಸಲಾಗುತ್ತದೆ - ಮಾತನ್ನು ಗುರುತಿಸುವಾಗ ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಬಳಕೆದಾರರ ಭಾಷೆಯಿಂದ ಸರ್ವರ್ ಭಾಷೆಗೆ ಪರಿವರ್ತಿಸಬೇಕು ಮತ್ತು ಮಾತನಾಡಿದ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೀಡುವಾಗ ಸರ್ವರ್ ಭಾಷೆಯಿಂದ ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಪರಿವರ್ತಿಸಬೇಕು.

1. ಈ ಫಂಕ್ಷನ್‌ನ ಒಳಗೆ, REST API ಕರೆಯ URL ಮತ್ತು ಹೆಡರ್‌ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ಈ API ಗಾಗಿ URL ಸ್ಥಳವನ್ನು ಅವಲಂಬಿಸಿರುವುದಿಲ್ಲ; ಬದಲಿಗೆ, ಸ್ಥಳವನ್ನು ಹೆಡರ್ ಆಗಿ ಒದಗಿಸಲಾಗುತ್ತದೆ. API ಕೀಯನ್ನು ನೇರವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಮಾತು ಸೇವೆಯಂತಲ್ಲದೆ, ಟೋಕನ್ ವಿತರಕ API ಯಿಂದ ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯುವ ಅಗತ್ಯವಿಲ್ಲ.

1. ಇದರ ಕೆಳಗೆ, ಕರೆಯ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮತ್ತು ಬಾಡಿಯನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ಇದು `params` API ಕರೆಯ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ; ಮೂಲ ಮತ್ತು ಗಮ್ಯ ಭಾಷೆಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಈ ಕರೆ `from` ಭಾಷೆಯಲ್ಲಿರುವ ಪಠ್ಯವನ್ನು `to` ಭಾಷೆಗೆ ಅನುವಾದಿಸುತ್ತದೆ.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ಗೆ ಕರೆ ಮಾಡಿ, ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪಡೆಯಿರಿ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ಹಿಂತಿರುಗುವ ಪ್ರತಿಕ್ರಿಯೆಯು JSON ಅರೇ ಆಗಿದ್ದು, ಅನುವಾದಗಳನ್ನು ಹೊಂದಿರುವ ಒಂದು ಐಟಂ ಇರುತ್ತದೆ. ಈ ಐಟಂನಲ್ಲಿ, ಬಾಡಿಯಲ್ಲಿ ಒದಗಿಸಿದ ಎಲ್ಲ ಐಟಂಗಳ ಅನುವಾದಗಳಿಗಾಗಿ ಒಂದು ಅರೇ ಇರುತ್ತದೆ.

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

1. ಹಿಂತಿರುಗಿಸಿ `test` ಅರೇಯಲ್ಲಿನ ಮೊದಲ ಐಟಂನ ಮೊದಲ ಅನುವಾದದಿಂದ property:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ನವೀಕರಿಸಿ `while True` ಬಳಕೆದಾರರ ಭಾಷೆಯಿಂದ ಸರ್ವರ್ ಭಾಷೆಗೆ, ಕರೆಯಿಂದ ಬಂದ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಲೂಪ್ `convert_speech_to_text` ಅನ್ನು:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    ಈ ಕೋಡ್ ಪಠ್ಯದ ಮೂಲ ಮತ್ತು ಅನುವಾದಿತ ಆವೃತ್ತಿಗಳನ್ನೂ ಕನ್ಸೋಲ್‌ಗೆ ಮುದ್ರಿಸುತ್ತದೆ.

1. ನವೀಕರಿಸಿ `say` ಹೇಳಬೇಕಾದ ಪಠ್ಯವನ್ನು ಸರ್ವರ್ ಭಾಷೆಯಿಂದ ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಅನುವಾದಿಸಲು ಫಂಕ್ಷನ್:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    ಈ ಕೋಡ್ ಪಠ್ಯದ ಮೂಲ ಮತ್ತು ಅನುವಾದಿತ ಆವೃತ್ತಿಗಳನ್ನೂ ಕನ್ಸೋಲ್‌ಗೆ ಮುದ್ರಿಸುತ್ತದೆ.

1. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಚಲಾಯಿಸಿ. ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಅಪ್ಲಿಕೇಶನ್ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಬಳಕೆದಾರರ ಭಾಷೆಯಲ್ಲಿ ಟೈಮರ್ ಕೇಳಿ; ಆ ಭಾಷೆಯನ್ನು ನೀವೇ ಮಾತನಾಡಬಹುದು ಅಥವಾ ಅನುವಾದ ಅಪ್ಲಿಕೇಶನ್ ಬಳಸಬಹುದು.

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

    > 💁 ಬೇರೆ ಬೇರೆ ಭಾಷೆಗಳಲ್ಲಿ ಒಂದೇ ವಿಷಯವನ್ನು ಹೇಳುವ ವಿಧಾನಗಳು ವಿಭಿನ್ನವಾಗಿರುವುದರಿಂದ, ನೀವು LUIS ಗೆ ನೀಡಿದ ಉದಾಹರಣೆಗಳಿಗಿಂತ ಸ್ವಲ್ಪ ಭಿನ್ನವಾದ ಅನುವಾದಗಳು ದೊರೆಯಬಹುದು. ಹೀಗಾದರೆ, LUIS ಗೆ ಇನ್ನಷ್ಟು ಉದಾಹರಣೆಗಳನ್ನು ಸೇರಿಸಿ, ಮತ್ತೆ ತರಬೇತಿ ನೀಡಿ, ನಂತರ ಮಾದರಿಯನ್ನು ಮರುಪ್ರಕಟಿಸಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [ಕೋಡ್/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ಫೋಲ್ಡರ್.

😀 ನಿಮ್ಮ ಬಹುಭಾಷಾ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->