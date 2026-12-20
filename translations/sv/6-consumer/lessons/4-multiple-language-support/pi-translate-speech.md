# Översätt tal – Raspberry Pi

I den här delen av lektionen skriver du kod för att översätta text med hjälp av översättningstjänsten.

## Omvandla text till tal med hjälp av översättningstjänsten

REST API:et för taltjänsten har inte stöd för direkta översättningar. I stället kan du använda översättningstjänsten för att översätta texten som genereras av tjänsten för tal-till-text och texten i det talade svaret. Tjänsten har ett REST API som du kan använda för att översätta texten.

### Uppgift – använd översättningsresursen för att översätta text

1. Din smarta timer kommer att ha två språk inställda – språket på servern som användes för att träna LUIS (samma språk används också för att skapa meddelandena som ska läsas upp för användaren), och språket som användaren talar. Uppdatera `language` variabeln så att den anger språket som användaren kommer att tala, och lägg till en ny variabel som heter `server_language` för språket som används för att träna LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Ersätt `<user language>` med språkkoden för språket du kommer att tala, till exempel `fr-FR` för franska eller `zn-HK` för kantonesiska.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sv/bing-translate.348aa796d6efe2a9.webp)

1. Lägg till API-nyckeln för översättningstjänsten nedanför `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Ersätt `<key>` med API-nyckeln för din översättningstjänstresurs.

1. Ovanför `say` funktionen definierar du en `translate_text` funktion som översätter text från serverspråket till användarens språk:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Språken som anges som källspråk och målspråk skickas till den här funktionen – appen måste översätta från användarens språk till serverspråket när den känner igen tal, och från serverspråket till användarens språk när den ger talad återkoppling.

1. Definiera URL:en och rubrikerna för REST API-anropet i den här funktionen:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL:en för det här API:et är inte specifik för någon plats. Platsen anges i stället i en rubrik. API-nyckeln används direkt, så till skillnad från taltjänsten behöver du inte hämta en åtkomsttoken från tokenutfärdarens API.

1. Definiera parametrarna och innehållet för anropet nedanför:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Parametern `params` anger parametrarna som ska skickas med API-anropet och anger käll- och målspråken. Anropet översätter text på `from` språket till `to` språket.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Gör anropet till REST API:et och hämta svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret som returneras är en JSON-array med ett objekt som innehåller översättningarna. Objektet innehåller en array med översättningar av alla objekt som skickades med i anropets innehåll.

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

1. Returnera egenskapen `test` från den första översättningen i det första objektet i arrayen:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Uppdatera `while True` loopen så att den översätter texten från anropet till `convert_speech_to_text` från användarens språk till serverspråket:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Den här koden skriver också ut den ursprungliga och den översatta texten i konsolen.

1. Uppdatera `say` funktionen så att den översätter texten som ska sägas från serverspråket till användarens språk:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Den här koden skriver också ut den ursprungliga och den översatta texten i konsolen.

1. Kör koden. Se till att funktionsappen körs och begär en timer på användarens språk, antingen genom att själv tala språket eller genom att använda en översättningsapp.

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

    > 💁 Eftersom man kan uttrycka sig på olika sätt på olika språk kan översättningarna bli lite annorlunda än exemplen du gav till LUIS. Lägg i så fall till fler exempel i LUIS, träna om modellen och publicera den igen.

> 💁 Du hittar den här koden i mappen [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Ditt flerspråkiga timerprogram fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->