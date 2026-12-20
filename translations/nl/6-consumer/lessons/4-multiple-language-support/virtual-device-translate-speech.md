# Spraak vertalen - Virtueel IoT-apparaat

In dit deel van de les schrijf je code om spraak te vertalen tijdens het omzetten naar tekst met de spraakservice. Vervolgens vertaal je tekst met de Translator-service voordat je een gesproken reactie genereert.

## De spraakservice gebruiken om spraak te vertalen

De spraakservice kan spraak niet alleen omzetten naar tekst in dezelfde taal, maar de uitvoer ook naar andere talen vertalen.

### Taak - de spraakservice gebruiken om spraak te vertalen

1. Open het `smart-timer` project in VS Code en zorg ervoor dat de virtuele omgeving is geladen in de terminal.

1. Voeg de volgende importinstructies toe onder de bestaande imports:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Hiermee importeer je klassen die worden gebruikt om spraak te vertalen, en een `requests` bibliotheek die later in deze les wordt gebruikt om een aanroep naar de Translator-service te doen.

1. Je slimme timer gebruikt 2 talen: de taal van de server die is gebruikt om LUIS te trainen (dezelfde taal wordt ook gebruikt om de berichten voor de gebruiker op te stellen), en de taal die de gebruiker spreekt. Werk de `language` variabele bij zodat deze de taal is die de gebruiker zal spreken, en voeg een nieuwe variabele toe met de naam `server_language` voor de taal die is gebruikt om LUIS te trainen:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Vervang `<user language>` door de landinstellingsnaam voor de taal waarin je gaat spreken, bijvoorbeeld `fr-FR` voor Frans, of `zn-HK` voor Kantonees.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/nl/bing-translate.348aa796d6efe2a9.webp)

1. Vervang de `recognizer_config` en `recognizer` declaraties door het volgende:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Hiermee maak je een vertaalconfiguratie om spraak in de taal van de gebruiker te herkennen en vertalingen te maken in de taal van de gebruiker en de server. Vervolgens wordt deze configuratie gebruikt om een vertaalherkenner te maken: een spraakherkenner die de uitvoer van de spraakherkenning naar meerdere talen kan vertalen.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Werk de `recognized` functie bij door de volledige inhoud van de functie te vervangen door het volgende:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Deze code controleert of de gebeurtenis voor herkende spraak is geactiveerd omdat spraak is vertaald (deze gebeurtenis kan ook op andere momenten worden geactiveerd, bijvoorbeeld wanneer spraak wel wordt herkend maar niet wordt vertaald). Als de spraak is vertaald, wordt de vertaling opgezocht in het `args.result.translations` woordenboek die overeenkomt met de servertaal.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Voer deze code uit om de vertalingen te testen. Zorg ervoor dat je functie-app actief is en vraag om een timer in de taal van de gebruiker, door die taal zelf te spreken of een vertaalapp te gebruiken.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Tekst vertalen met de Translator-service

De spraakservice ondersteunt geen vertaling van tekst terug naar spraak. In plaats daarvan kun je de Translator-service gebruiken om de tekst te vertalen. Deze service heeft een REST API waarmee je de tekst kunt vertalen.

### Taak - de Translator-resource gebruiken om tekst te vertalen

1. Voeg de API-sleutel van Translator toe onder de `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Vervang `<key>` door de API-sleutel van je Translator-serviceresource.

1. Boven de `say` functie definieer je een `translate_text` functie waarmee tekst van de servertaal naar de taal van de gebruiker wordt vertaald:

    ```python
    def translate_text(text):
    ```

1. Definieer binnen deze functie de URL en headers voor de REST API-aanroep:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    De URL voor deze API is niet locatiespecifiek; de locatie wordt in plaats daarvan als header meegegeven. De API-sleutel wordt rechtstreeks gebruikt, dus in tegenstelling tot bij de spraakservice hoef je geen toegangstoken op te halen bij de tokenissuer-API.

1. Definieer hieronder de parameters en de body voor de aanroep:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    De `params` definieert de parameters die aan de API-aanroep moeten worden doorgegeven, met de bron- en doeltaal. Met deze aanroep wordt tekst in de `from` taal vertaald naar de `to` taal.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Voer de REST API-aanroep uit en haal het antwoord op:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Het antwoord dat wordt teruggestuurd is een JSON-array met één item dat de vertalingen bevat. Dit item heeft een array met vertalingen van alle items die in de body zijn meegegeven.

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

1. Geef de `test` eigenschap terug van de eerste vertaling van het eerste item in de array:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Werk de `say` functie bij om de tekst die moet worden uitgesproken te vertalen voordat de SSML wordt gegenereerd:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Deze code drukt ook de oorspronkelijke en vertaalde versies van de tekst af in de console.

1. Voer je code uit. Zorg ervoor dat je functie-app actief is en vraag om een timer in de taal van de gebruiker, door die taal zelf te spreken of een vertaalapp te gebruiken.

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

    > 💁 Omdat je iets in verschillende talen op verschillende manieren kunt zeggen, kunnen de vertalingen enigszins afwijken van de voorbeelden die je aan LUIS hebt gegeven. Voeg in dat geval meer voorbeelden toe aan LUIS, train het model opnieuw en publiceer het vervolgens opnieuw.

> 💁 Je vindt deze code in de map [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Je meertalige timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->