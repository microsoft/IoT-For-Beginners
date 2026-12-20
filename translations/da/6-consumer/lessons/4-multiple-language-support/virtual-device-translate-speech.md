# Oversæt tale – virtuel IoT-enhed

I denne del af lektionen skriver du kode til at oversætte tale, når du konverterer den til tekst ved hjælp af taletjenesten. Derefter oversætter du tekst ved hjælp af Translator-tjenesten, inden du genererer et talt svar.

## Brug taletjenesten til at oversætte tale

Taletjenesten kan modtage tale og ikke kun konvertere den til tekst på samme sprog, men også oversætte resultatet til andre sprog.

### Opgave – brug taletjenesten til at oversætte tale

1. Åbn `smart-timer` projektet i VS Code, og sørg for, at det virtuelle miljø er indlæst i terminalen.

1. Tilføj følgende import-sætninger under de eksisterende importer:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Dette importerer klasser, der bruges til at oversætte tale, og et `requests` bibliotek, der senere i denne lektion skal bruges til at foretage et kald til Translator-tjenesten.

1. Din smarte timer bruger 2 sprog – sproget på den server, der blev brugt til at træne LUIS (det samme sprog bruges også til at opbygge de meddelelser, der skal siges til brugeren), og det sprog, som brugeren taler. Opdater `language` variablen, så den angiver det sprog, brugeren taler, og tilføj en ny variabel kaldet `server_language` for det sprog, der blev brugt til at træne LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Erstat `<user language>` med landestandardnavnet for det sprog, du skal tale, for eksempel `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/da/bing-translate.348aa796d6efe2a9.webp)

1. Erstat erklæringerne for `recognizer_config` og `recognizer` med følgende:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Dette opretter en oversættelseskonfiguration, der genkender tale på brugerens sprog og opretter oversættelser på brugerens og serverens sprog. Derefter bruges konfigurationen til at oprette en oversættelsesgenkender – en talegenkender, der kan oversætte resultatet af talegenkendelsen til flere sprog.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Opdater `recognized` funktionen ved at erstatte hele funktionens indhold med følgende:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Denne kode kontrollerer, om hændelsen for genkendelse blev udløst, fordi talen blev oversat (denne hændelse kan udløses på andre tidspunkter, f.eks. når talen genkendes, men ikke oversættes). Hvis talen blev oversat, finder den oversættelsen i `args.result.translations` ordbogen, der svarer til serverens sprog.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Kør denne kode for at teste oversættelserne. Sørg for, at din funktionsapp kører, og anmod om en timer på brugerens sprog, enten ved selv at tale sproget eller ved at bruge en oversættelsesapp.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Oversæt tekst ved hjælp af Translator-tjenesten

Taletjenesten understøtter ikke oversættelse af tekst tilbage til tale. I stedet kan du bruge Translator-tjenesten til at oversætte teksten. Denne tjeneste har en REST API, som du kan bruge til at oversætte teksten.

### Opgave – brug Translator-ressourcen til at oversætte tekst

1. Tilføj Translator API-nøglen under `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Erstat `<key>` med API-nøglen til din Translator-tjenesteressource.

1. Over `say` funktionen skal du definere en `translate_text` funktion, der oversætter tekst fra serverens sprog til brugerens sprog:

    ```python
    def translate_text(text):
    ```

1. Inde i denne funktion skal du definere URL'en og headers for REST API-kaldet:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL'en til denne API er ikke specifik for en placering. I stedet angives placeringen i en header. API-nøglen bruges direkte, så i modsætning til taletjenesten er der ikke behov for at hente et adgangstoken fra tokenudsteder-API'en.

1. Definér parametrene og body'en til kaldet nedenunder:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Den `params` definerer de parametre, der skal sendes til API-kaldet, herunder fra- og til-sprogene. Dette kald oversætter tekst på `from` sproget til `to` sproget.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Foretag kaldet til REST API'en, og hent svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret er et JSON-array med ét element, der indeholder oversættelserne. Dette element har et array med oversættelser af alle de elementer, der blev sendt i body'en.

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

1. Returnér `test` egenskaben fra den første oversættelse i det første element i arrayet:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Opdater `say` funktionen, så den oversætter teksten, der skal siges, inden SSML genereres:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Denne kode udskriver også de oprindelige og oversatte versioner af teksten i konsollen.

1. Kør din kode. Sørg for, at din funktionsapp kører, og anmod om en timer på brugerens sprog, enten ved selv at tale sproget eller ved at bruge en oversættelsesapp.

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

    > 💁 Fordi man udtrykker sig på forskellige måder på forskellige sprog, kan oversættelserne afvige en smule fra de eksempler, du gav LUIS. Hvis det er tilfældet, skal du føje flere eksempler til LUIS, træne modellen igen og derefter udgive den igen.

> 💁 Du kan finde denne kode i mappen [kode/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Dit flersprogede timerprogram fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->