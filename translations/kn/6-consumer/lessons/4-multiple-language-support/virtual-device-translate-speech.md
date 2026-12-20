# ಮಾತನ್ನು ಅನುವಾದಿಸಿ - ವರ್ಚುವಲ್ IoT ಸಾಧನ

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಭಾಷಣ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುವಾಗ ಅದನ್ನು ಅನುವಾದಿಸಲು ನೀವು ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ; ನಂತರ ಮಾತನಾಡುವ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ರಚಿಸುವ ಮೊದಲು Translator ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸುತ್ತೀರಿ.

## ಮಾತನ್ನು ಅನುವಾದಿಸಲು ಭಾಷಣ ಸೇವೆಯನ್ನು ಬಳಸಿ

ಭಾಷಣ ಸೇವೆಯು ಮಾತನ್ನು ಸ್ವೀಕರಿಸಿ, ಅದನ್ನು ಅದೇ ಭಾಷೆಯಲ್ಲಿ ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುವುದಷ್ಟೇ ಅಲ್ಲದೆ, ಫಲಿತಾಂಶವನ್ನು ಇತರ ಭಾಷೆಗಳಿಗೂ ಅನುವಾದಿಸಬಹುದು.

### ಕಾರ್ಯ - ಮಾತನ್ನು ಅನುವಾದಿಸಲು ಭಾಷಣ ಸೇವೆಯನ್ನು ಬಳಸಿ

1. ತೆರೆಯಿರಿ `smart-timer` VS Code ನಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ ಮತ್ತು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ವರ್ಚುವಲ್ ಪರಿಸರ ಲೋಡ್ ಆಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಈ ಕೆಳಗಿನ ಆಮದು ಹೇಳಿಕೆಗಳನ್ನು ಈಗಿರುವ ಆಮದುಗಳ ಕೆಳಗೆ ಸೇರಿಸಿ:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    ಇದು ಮಾತನ್ನು ಅನುವಾದಿಸಲು ಬಳಸುವ ಕ್ಲಾಸ್‌ಗಳನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ ಮತ್ತು `requests` ಈ ಪಾಠದ ನಂತರ Translator ಸೇವೆಗೆ ಕರೆ ಮಾಡಲು ಬಳಸಲಾಗುವ ಲೈಬ್ರರಿಯನ್ನೂ ಆಮದು ಮಾಡುತ್ತದೆ.

1. ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಟೈಮರ್‌ನಲ್ಲಿ 2 ಭಾಷೆಗಳನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತದೆ - LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಸರ್ವರ್‌ನ ಭಾಷೆ (ಬಳಕೆದಾರರೊಂದಿಗೆ ಮಾತನಾಡಲು ಸಂದೇಶಗಳನ್ನು ರಚಿಸುವಾಗಲೂ ಇದೇ ಭಾಷೆಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ), ಮತ್ತು ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆ. ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆಯಾಗಿರುವಂತೆ `language` ವೇರಿಯೇಬಲ್ ಅನ್ನು ನವೀಕರಿಸಿ, ಮತ್ತು LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಭಾಷೆಗಾಗಿ `server_language` ಎಂಬ ಹೊಸ ವೇರಿಯೇಬಲ್ ಸೇರಿಸಿ:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ಬದಲಾಯಿಸಿ `<user language>` ನೀವು ಮಾತನಾಡುವ ಭಾಷೆಯ ಸ್ಥಳೀಯ ಸೆಟ್ಟಿಂಗ್ ಹೆಸರಿನಿಂದ; ಉದಾಹರಣೆಗೆ `fr-FR` ಫ್ರೆಂಚ್‌ಗಾಗಿ, ಅಥವಾ `zn-HK` ಕ್ಯಾಂಟನೀಸ್‌ಗಾಗಿ.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/kn/bing-translate.348aa796d6efe2a9.webp)

1. ಬದಲಾಯಿಸಿ `recognizer_config` ಮತ್ತು `recognizer` ಘೋಷಣೆಗಳನ್ನು ಈ ಕೆಳಗಿನವುಗಳಿಂದ:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    ಇದು ಬಳಕೆದಾರರ ಭಾಷೆಯಲ್ಲಿ ಮಾತನ್ನು ಗುರುತಿಸಲು ಮತ್ತು ಬಳಕೆದಾರರ ಹಾಗೂ ಸರ್ವರ್‌ನ ಭಾಷೆಗಳಲ್ಲಿ ಅನುವಾದಗಳನ್ನು ರಚಿಸಲು ಅನುವಾದ ಕಾನ್ಫಿಗರೇಶನ್ ಅನ್ನು ಸೃಷ್ಟಿಸುತ್ತದೆ. ನಂತರ ಈ ಕಾನ್ಫಿಗರೇಶನ್ ಬಳಸಿ ಅನುವಾದ ಗುರುತಿಸುವಿಕೆಯನ್ನು ರಚಿಸುತ್ತದೆ - ಇದು ಭಾಷಣ ಗುರುತಿಸುವಿಕೆಯ ಫಲಿತಾಂಶವನ್ನು ಹಲವು ಭಾಷೆಗಳಿಗೆ ಅನುವಾದಿಸಬಲ್ಲ ಭಾಷಣ ಗುರುತಿಸುವಿಕೆಯಾಗಿದೆ.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. ನವೀಕರಿಸಿ `recognized` ಫಂಕ್ಷನ್‌ನ ಸಂಪೂರ್ಣ ವಿಷಯವನ್ನು ಕೆಳಗಿನವುಗಳಿಂದ ಬದಲಾಯಿಸಿ:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    ಗುರುತಿಸಲಾದ ಈವೆಂಟ್ ಮಾತನ್ನು ಅನುವಾದಿಸಿದ ಕಾರಣಕ್ಕೆ ಚಾಲಿತವಾಗಿದೆಯೇ ಎಂದು ಈ ಕೋಡ್ ಪರಿಶೀಲಿಸುತ್ತದೆ (ಮಾತನ್ನು ಗುರುತಿಸಿದರೂ ಅನುವಾದಿಸದಿರುವಾಗ ಸೇರಿದಂತೆ, ಇತರ ಸಂದರ್ಭಗಳಲ್ಲಿಯೂ ಈ ಈವೆಂಟ್ ಚಾಲಿತವಾಗಬಹುದು). ಮಾತನ್ನು ಅನುವಾದಿಸಿದ್ದರೆ, ಅದು `args.result.translations` ಸರ್ವರ್‌ನ ಭಾಷೆಗೆ ಹೊಂದುವ ನಿಘಂಟಿನಲ್ಲಿನ ಅನುವಾದವನ್ನು ಹುಡುಕುತ್ತದೆ.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. ಅನುವಾದಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ಈ ಕೋಡ್ ಅನ್ನು ರನ್ ಮಾಡಿ. ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಬಳಕೆದಾರರ ಭಾಷೆಯಲ್ಲಿ ಟೈಮರ್ ಕೇಳಿ; ಆ ಭಾಷೆಯನ್ನು ನೀವೇ ಮಾತನಾಡಿ ಅಥವಾ ಅನುವಾದ ಆ್ಯಪ್ ಬಳಸಿ.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಿ

ಭಾಷಣ ಸೇವೆಯು ಪಠ್ಯವನ್ನು ಮತ್ತೆ ಭಾಷಣವಾಗಿ ಅನುವಾದಿಸುವುದನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಬದಲಿಗೆ, ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ನೀವು Translator ಸೇವೆಯನ್ನು ಬಳಸಬಹುದು. ಈ ಸೇವೆಯು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಬಳಸಬಹುದಾದ REST API ಅನ್ನು ಹೊಂದಿದೆ.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು Translator ಸಂಪನ್ಮೂಲವನ್ನು ಬಳಸಿ

1. ಅನುವಾದಕ API ಕೀಯನ್ನು ಕೆಳಗೆ ಸೇರಿಸಿ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ಬದಲಾಯಿಸಿ `<key>` ನಿಮ್ಮ Translator ಸೇವಾ ಸಂಪನ್ಮೂಲದ API ಕೀಯಿಂದ.

1. ಇದರ ಮೇಲೆ `say` ಫಂಕ್ಷನ್, ಒಂದು `translate_text` ಸರ್ವರ್‌ನ ಭಾಷೆಯಿಂದ ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸುವ ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    def translate_text(text):
    ```

1. ಈ ಫಂಕ್ಷನ್‌ನೊಳಗೆ, REST API ಕರೆಗೆ URL ಮತ್ತು ಹೆಡರ್‌ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    ಈ API ಗಾಗಿ URL ಸ್ಥಳವನ್ನು ಅವಲಂಬಿಸಿರುವುದಿಲ್ಲ; ಬದಲಿಗೆ, ಸ್ಥಳವನ್ನು ಹೆಡರ್ ಆಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. API ಕೀಯನ್ನು ನೇರವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ, ಭಾಷಣ ಸೇವೆಯಂತಲ್ಲದೆ, ಟೋಕನ್ ವಿತರಕ API ಯಿಂದ ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯುವ ಅಗತ್ಯವಿಲ್ಲ.

1. ಇದರ ಕೆಳಗೆ, ಕರೆಗೆ ಬೇಕಾದ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳು ಮತ್ತು ಬಾಡಿಯನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ದಿ `params` API ಕರೆಗೆ ಕಳುಹಿಸಬೇಕಾದ ಪ್ಯಾರಾಮೀಟರ್‌ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ; ಇದರಲ್ಲಿ ಮೂಲ ಮತ್ತು ಗುರಿ ಭಾಷೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಈ ಕರೆ `from` ಭಾಷೆಯಲ್ಲಿರುವ ಪಠ್ಯವನ್ನು `to` ಭಾಷೆಗೆ ಅನುವಾದಿಸುತ್ತದೆ.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API ಗೆ ಕರೆ ಮಾಡಿ, ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪಡೆಯಿರಿ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ಹಿಂತಿರುಗುವ ಪ್ರತಿಕ್ರಿಯೆಯು JSON ಅರೇ ಆಗಿದ್ದು, ಅನುವಾದಗಳನ್ನು ಹೊಂದಿರುವ ಒಂದು ಅಂಶವನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. ಈ ಅಂಶದಲ್ಲಿ, ಬಾಡಿಯಲ್ಲಿ ಕಳುಹಿಸಿದ ಎಲ್ಲಾ ಅಂಶಗಳ ಅನುವಾದಗಳಿಗಾಗಿ ಒಂದು ಅರೇ ಇರುತ್ತದೆ.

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

1. ಹಿಂತಿರುಗಿಸಿ `test` ಅರೇಯಲ್ಲಿನ ಮೊದಲ ಅಂಶದ ಮೊದಲ ಅನುವಾದದಲ್ಲಿರುವ ಪ್ರಾಪರ್ಟಿಯನ್ನು:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ನವೀಕರಿಸಿ `say` SSML ರಚಿಸುವ ಮೊದಲು ಹೇಳಬೇಕಾದ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸುವಂತೆ ಫಂಕ್ಷನ್ ಅನ್ನು:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    ಈ ಕೋಡ್ ಪಠ್ಯದ ಮೂಲ ಮತ್ತು ಅನುವಾದಿತ ಆವೃತ್ತಿಗಳನ್ನೂ ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ.

1. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ರನ್ ಮಾಡಿ. ನಿಮ್ಮ ಫಂಕ್ಷನ್ ಆ್ಯಪ್ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ಬಳಕೆದಾರರ ಭಾಷೆಯಲ್ಲಿ ಟೈಮರ್ ಕೇಳಿ; ಆ ಭಾಷೆಯನ್ನು ನೀವೇ ಮಾತನಾಡಿ ಅಥವಾ ಅನುವಾದ ಆ್ಯಪ್ ಬಳಸಿ.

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

    > 💁 ವಿಭಿನ್ನ ಭಾಷೆಗಳಲ್ಲಿ ಒಂದೇ ವಿಷಯವನ್ನು ಹೇಳುವ ವಿಧಾನಗಳು ಬೇರೆಬೇರೆಯಾಗಿರುವುದರಿಂದ, LUIS ಗೆ ನೀವು ನೀಡಿದ ಉದಾಹರಣೆಗಳಿಗಿಂತ ಸ್ವಲ್ಪ ಭಿನ್ನವಾದ ಅನುವಾದಗಳು ದೊರೆಯಬಹುದು. ಹೀಗಾದರೆ, LUIS ಗೆ ಇನ್ನಷ್ಟು ಉದಾಹರಣೆಗಳನ್ನು ಸೇರಿಸಿ, ಮತ್ತೆ ತರಬೇತಿ ನೀಡಿ, ನಂತರ ಮಾದರಿಯನ್ನು ಮರುಪ್ರಕಟಿಸಿ.

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [ಕೋಡ್/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಬಹುಭಾಷಾ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->