# Translate speech - Virtual IoT Device

For dis part of di lesson, you go write code to translate speech wen you dey change am to text wit di speech service, then translate di text wit di Translator service before you generate spoken response.

## Use di speech service to translate speech

Di speech service fit take speech and no be only convert am to text for di same language, e fit still translate di output to other languages.

### Task - use di speech service to translate speech

1. Open di `smart-timer` project for VS Code, and make sure say di virtual environment don load for di terminal.

1. Add dis import statements under di imports wey dey already:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Dis one imports classes wey dem dey use to translate speech, and one `requests` library wey dem go use make call to di Translator service later for dis lesson.

1. Your smart timer go get 2 languages set - di language of di server wey dem use train LUIS (dem dey use di same language build di messages wey dem go talk to di user), and di language wey di user dey speak. Update di `language` variable make e be di language wey di user go speak, and add new variable wey dem call `server_language` for di language wey dem use train LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Replace `<user language>` wit di locale name for di language wey you go dey speak, for example `fr-FR` for French, or `zn-HK` for Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pcm/bing-translate.348aa796d6efe2a9.webp)

1. Replace di `recognizer_config` and `recognizer` declarations wit dis one:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Dis one create translation config to recognize speech for di user language, and create translations for di user and server language. E come use dis config create translation recognizer - speech recognizer wey fit translate di output of speech recognition to plenty languages.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Update di `recognized` function, replace di whole content of di function wit dis one:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Dis code check whether dem fire di recognized event because dem translate di speech (dis event fit happen for other times too, like when dem recognize di speech but dem no translate am). If dem translate di speech, e go find di translation for di `args.result.translations` dictionary wey match di server language.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Run dis code make you test di translations. Make sure say your function app dey run, and request timer for di user language, either by speaking di language yourself or using translation app.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translate text wit di translator service

Di speech service no support translation of text back to speech; instead, you fit use di Translator service translate di text. Dis service get REST API wey you fit use translate di text.

### Task - use di translator resource to translate text

1. Add di translator API key under di `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Replace `<key>` wit di API key for your translator service resource.

1. Above di `say` function, define one `translate_text` function wey go translate text from di server language to di user language:

    ```python
    def translate_text(text):
    ```

1. Inside dis function, define di URL and headers for di REST API call:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Dis API URL no depend on location; instead, dem dey pass di location as header. Dem dey use di API key directly, so unlike di speech service, you no need get access token from di token issuer API.

1. Under dis one, define di parameters and body for di call:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Di `params` dey define di parameters wey dem go pass to di API call, passing di from and to languages. Dis call go translate text for di `from` language enter di `to` language.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Make di REST API call, and get di response:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Di response wey come back na JSON array, wit one item wey get di translations. Dis item get array for translations of all di items wey dem pass for di body.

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

1. Return di `test` property from di first translation for di first item inside di array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Update di `say` function make e translate di text wey e go talk before dem generate di SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Dis code still print di original and translated versions of di text for di console.

1. Run your code. Make sure say your function app dey run, and request timer for di user language, either by speaking di language yourself or using translation app.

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

    > 💁 Because people dey talk things in different ways for different languages, di translations wey you get fit small different from di examples wey you give LUIS. If na so, add more examples to LUIS, train am again, then publish di model again.

> You fit find dis code inside di [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) folder.

😀 Your multilingual timer program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->