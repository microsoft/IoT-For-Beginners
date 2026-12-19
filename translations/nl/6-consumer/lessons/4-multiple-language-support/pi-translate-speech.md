# Spraak vertalen - Raspberry Pi

In dit deel van de les schrijf je code om tekst te vertalen met de vertaalservice.

## Tekst omzetten naar spraak met de vertaalservice

De REST API voor spraak ondersteunt geen rechtstreekse vertalingen. In plaats daarvan kun je de Translator-service gebruiken om de tekst te vertalen die is gegenereerd door de service voor spraak-naar-tekst, en de tekst van het gesproken antwoord. Deze service heeft een REST API die je kunt gebruiken om de tekst te vertalen.

### Opdracht - gebruik de Translator-resource om tekst te vertalen

1. Je slimme timer gebruikt twee talen: de taal van de server die is gebruikt om LUIS te trainen (dezelfde taal wordt ook gebruikt om de berichten op te stellen die tegen de gebruiker worden uitgesproken), en de taal die de gebruiker spreekt. Werk de `language` variabele bij zodat deze de taal bevat die de gebruiker spreekt, en voeg een nieuwe variabele toe met de naam `server_language` voor de taal die is gebruikt om LUIS te trainen:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Vervang `<user language>` door de landinstellingsnaam voor de taal waarin je gaat spreken, bijvoorbeeld `fr-FR` voor Frans, of `zn-HK` voor Kantonees.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/nl/bing-translate.348aa796d6efe2a9.webp)

1. Voeg de API-sleutel van de Translator toe onder de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Vervang `<key>` door de API-sleutel voor je Translator-service-resource.

1. Definieer boven de `say` functie een `translate_text` functie die tekst vertaalt van de servertaal naar de gebruikertaal:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    De talen voor Van en Naar worden aan deze functie doorgegeven. Je app moet van de gebruikertaal naar de servertaal omzetten wanneer spraak wordt herkend, en van de servertaal naar de gebruikertaal wanneer gesproken feedback wordt gegeven.

1. Definieer binnen deze functie de URL en headers voor de REST API-aanroep:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    De URL voor deze API is niet locatiegebonden; in plaats daarvan wordt de locatie als header meegegeven. De API-sleutel wordt rechtstreeks gebruikt, dus anders dan bij de spraakservice hoef je geen toegangstoken op te halen bij de token issuer API.

1. Definieer hieronder de parameters en de body voor de aanroep:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    De `params` definieert de parameters die aan de API-aanroep moeten worden doorgegeven, namelijk de talen voor Van en Naar. Deze aanroep vertaalt tekst in de `from` taal naar de `to` taal.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Voer de REST API-aanroep uit en haal het antwoord op:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Het antwoord dat wordt teruggestuurd, is een JSON-array met één item dat de vertalingen bevat. Dit item heeft een array met vertalingen voor alle items die in de body zijn meegegeven.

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

1. Geef de eigenschap `test` van de eerste vertaling van het eerste item in de array terug:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Werk de `while True` lus bij om de tekst uit de aanroep te vertalen naar `convert_speech_to_text` van de gebruikertaal naar de servertaal:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Deze code drukt ook de oorspronkelijke en vertaalde versies van de tekst af in de console.

1. Werk de `say` functie bij om de tekst die moet worden uitgesproken te vertalen van de servertaal naar de gebruikertaal:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Deze code drukt ook de oorspronkelijke en vertaalde versies van de tekst af in de console.

1. Voer je code uit. Controleer of je functie-app actief is en vraag om een timer in de gebruikertaal, door die taal zelf te spreken of een vertaalapp te gebruiken.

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

    > 💁 Omdat je iets op verschillende manieren kunt zeggen in verschillende talen, kunnen de vertalingen enigszins afwijken van de voorbeelden die je aan LUIS hebt gegeven. Voeg in dat geval meer voorbeelden toe aan LUIS, train het model opnieuw en publiceer het vervolgens opnieuw.

> Je vindt deze code in de map [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Je meertalige timerprogramma werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->