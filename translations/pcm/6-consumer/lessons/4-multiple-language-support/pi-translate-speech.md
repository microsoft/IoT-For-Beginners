# Translate wetin person talk - Raspberry Pi

For dis part of di lesson, you go write code to translate text wit di translator service.

## Turn text to speech wit di translator service

Di speech service REST API no support direct translation. Instead, you fit use di Translator service to translate di text wey di speech-to-text service generate, and di text of di spoken response. Dis service get REST API wey you fit use to translate di text.

### Task - use di translator resource to translate text

1. Your smart timer go get 2 languages set - di language of di server wey dem use train LUIS (dem also use di same language to build di messages wey dem go talk to di user), and di language wey di user dey speak. Update di `language` variable make e be di language wey di user go speak, and add new variable wey dem call `server_language` for di language wey dem use train LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Replace `<user language>` wit di locale name for di language wey you go dey speak, for example `fr-FR` for French, or `zn-HK` for Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pcm/bing-translate.348aa796d6efe2a9.webp)

1. Add di translator API key under di `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Replace `<key>` wit di API key for your translator service resource.

1. Above di `say` function, define `translate_text` function wey go translate text from di server language to di user language:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Dem pass di from and to languages enter dis function - your app need change from user language to server language wen e dey recognize speech, and from server language to user language wen e dey give spoken feedback.

1. Inside dis function, define di URL and headers for di REST API call:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    Di URL for dis API no depend on location; instead, dem pass di location as header. Dem use di API key directly, so unlike di speech service, you no need get access token from di token issuer API.

1. Under dis one, define di parameters and body for di call:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Di `params` dey define di parameters to pass to di API call, including di from and to languages. Dis call go translate text from di `from` language enter di `to` language.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Make di REST API call, and get di response:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Di response wey come back na JSON array, wit one item wey contain di translations. Dis item get array wey hold translations for all di items wey dem pass inside di body.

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

1. Return di `test` property from di first translation inside di first item for di array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Update di `while True` loop make e translate di text from di call to `convert_speech_to_text` from di user language enter di server language:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Dis code still dey print di original and translated versions of di text for di console.

1. Update di `say` function make e translate di text to talk from di server language enter di user language:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Dis code still dey print di original and translated versions of di text for di console.

1. Run your code. Make sure say your function app dey run, then request timer for di user language, either by speaking di language yourself or by using translation app.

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

    > 💁 Because different languages get different ways to talk about something, di translations fit small differ from di examples wey you give LUIS. If na so e be, add more examples to LUIS, train am again, then publish di model again.

> 💁 You fit find dis code inside di [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) folder.

😀 Your multilingual timer program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->