# Översätt tal – virtuell IoT-enhet

I den här delen av lektionen skriver du kod för att översätta tal när det omvandlas till text med taltjänsten. Därefter översätter du text med Translator-tjänsten innan ett talat svar genereras.

## Använd taltjänsten för att översätta tal

Taltjänsten kan ta emot tal och inte bara omvandla det till text på samma språk, utan även översätta resultatet till andra språk.

### Uppgift – använd taltjänsten för att översätta tal

1. Öppna `smart-timer` projektet i VS Code och se till att den virtuella miljön är aktiverad i terminalen.

1. Lägg till följande importinstruktioner efter de befintliga importinstruktionerna:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Detta importerar klasser som används för att översätta tal samt ett `requests` bibliotek som kommer att användas för att anropa Translator-tjänsten senare i den här lektionen.

1. Din smarta timer kommer att ha två inställda språk – språket för servern som användes för att träna LUIS (samma språk används också för att skapa meddelandena som ska läsas upp för användaren), och språket som användaren talar. Uppdatera `language` variabeln så att den anger språket som användaren kommer att tala, och lägg till en ny variabel som heter `server_language` för språket som användes för att träna LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ersätt `<user language>` med språkets lokalnamn för språket du kommer att tala, till exempel `fr-FR` för franska eller `zn-HK` för kantonesiska.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sv/bing-translate.348aa796d6efe2a9.webp)

1. Ersätt `recognizer_config` och `recognizer` deklarationerna med följande:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Detta skapar en översättningskonfiguration för att känna igen tal på användarens språk och skapa översättningar till användarens och serverns språk. Sedan används konfigurationen för att skapa en översättningsigenkännare – en taligenkännare som kan översätta resultatet av taligenkänningen till flera språk.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Uppdatera `recognized` funktionen genom att ersätta hela dess innehåll med följande:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Den här koden kontrollerar om den igenkända händelsen utlöstes eftersom talet översattes (den här händelsen kan utlösas vid andra tillfällen, till exempel när talet känns igen men inte översätts). Om talet översattes letar den upp översättningen i `args.result.translations` ordboken som motsvarar serverspråket.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Kör koden för att testa översättningarna. Se till att funktionsappen körs och begär en timer på användarens språk, antingen genom att själv tala språket eller genom att använda en översättningsapp.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Översätt text med Translator-tjänsten

Taltjänsten stöder inte översättning av text tillbaka till tal. I stället kan du använda Translator-tjänsten för att översätta texten. Tjänsten har ett REST-API som du kan använda för att översätta texten.

### Uppgift – använd Translator-resursen för att översätta text

1. Lägg till Translator-API-nyckeln under `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ersätt `<key>` med API-nyckeln för Translator-tjänstresursen.

1. Ovanför `say` funktionen definierar du en `translate_text` funktion som översätter text från serverspråket till användarens språk:

    ```python
    def translate_text(text):
    ```

1. Definiera URL:en och rubrikerna för REST API-anropet i den här funktionen:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL:en för det här API:et är inte platsspecifik; platsen anges i stället i en rubrik. API-nyckeln används direkt, så till skillnad från taltjänsten behöver du inte hämta en åtkomsttoken från tokenutfärdarens API.

1. Definiera parametrarna och brödtexten för anropet nedanför:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Den `params` anger parametrarna som ska skickas med API-anropet och anger från- och till-språken. Anropet översätter text på `from` språket till `to` språket.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Anropa REST-API:et och hämta svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret som returneras är en JSON-array med ett objekt som innehåller översättningarna. Objektet innehåller en array med översättningar för alla objekt som skickades i brödtexten.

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

1. Returnera `test` egenskapen från den första översättningen i det första objektet i arrayen:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Uppdatera `say` funktionen så att texten översätts innan SSML genereras:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Den här koden skriver också ut den ursprungliga och den översatta texten i konsolen.

1. Kör koden. Se till att funktionsappen körs och begär en timer på användarens språk, antingen genom att själv tala språket eller genom att använda en översättningsapp.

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

    > 💁 Eftersom man uttrycker sig på olika sätt på olika språk kan översättningarna skilja sig något från exemplen du gav LUIS. Lägg i så fall till fler exempel i LUIS, träna modellen igen och publicera den sedan på nytt.

> 💁 Du hittar den här koden i mappen [kod/virtuell-iot-enhet](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Ditt flerspråkiga timerprogram fungerade!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->