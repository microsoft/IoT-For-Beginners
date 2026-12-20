# Oversett tale – virtuell IoT-enhet

I denne delen av leksjonen skal du skrive kode for å oversette tale når den konverteres til tekst ved hjelp av taletjenesten, og deretter oversette tekst ved hjelp av Translator-tjenesten før du genererer et muntlig svar.

## Bruk taletjenesten til å oversette tale

Taletjenesten kan ta imot tale og ikke bare konvertere den til tekst på samme språk, men også oversette resultatet til andre språk.

### Oppgave – bruk taletjenesten til å oversette tale

1. Åpne `smart-timer` prosjektet i VS Code, og kontroller at det virtuelle miljøet er lastet inn i terminalen.

1. Legg til følgende importsetninger under de eksisterende importene:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Dette importerer klasser som brukes til å oversette tale, og et `requests` bibliotek som skal brukes til å foreta et kall til Translator-tjenesten senere i denne leksjonen.

1. Den smarte tidtakeren din skal ha to språk angitt – språket til serveren som ble brukt til å lære opp LUIS (det samme språket brukes også til å lage meldingene som skal leses opp for brukeren), og språket brukeren snakker. Oppdater `language` variabelen slik at den angir språket som brukeren skal snakke, og legg til en ny variabel kalt `server_language` for språket som ble brukt til å lære opp LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Erstatt `<user language>` med lokalnavnet for språket du skal snakke, for eksempel `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/no/bing-translate.348aa796d6efe2a9.webp)

1. Erstatt `recognizer_config` og `recognizer` deklarasjonene med følgende:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Dette oppretter en oversettelseskonfigurasjon som gjenkjenner tale på brukerens språk og oppretter oversettelser på brukerens og serverens språk. Deretter bruker den denne konfigurasjonen til å opprette en oversettelsesgjenkjenner – en talegjenkjenner som kan oversette resultatet av talegjenkjenningen til flere språk.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Oppdater `recognized` funksjonen ved å erstatte hele innholdet i funksjonen med følgende:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Denne koden kontrollerer om den gjenkjente hendelsen ble utløst fordi talen ble oversatt (denne hendelsen kan utløses på andre tidspunkter, for eksempel når talen gjenkjennes, men ikke oversettes). Hvis talen ble oversatt, finner den oversettelsen i `args.result.translations` ordboken som samsvarer med serverspråket.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Kjør denne koden for å teste oversettelsene. Kontroller at funksjonsappen kjører, og be om en tidtaker på brukerspråket, enten ved å snakke språket selv eller ved å bruke en oversettelsesapp.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Oversett tekst ved hjelp av Translator-tjenesten

Taletjenesten støtter ikke oversettelse av tekst tilbake til tale. I stedet kan du bruke Translator-tjenesten til å oversette teksten. Denne tjenesten har et REST-API som du kan bruke til å oversette teksten.

### Oppgave – bruk Translator-ressursen til å oversette tekst

1. Legg til API-nøkkelen for Translator under `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Erstatt `<key>` med API-nøkkelen for Translator-tjenesteressursen din.

1. Over `say` funksjonen definerer du en `translate_text` funksjon som oversetter tekst fra serverspråket til brukerspråket:

    ```python
    def translate_text(text):
    ```

1. Inne i denne funksjonen definerer du URL-adressen og overskriftene for REST API-kallet:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-adressen for dette API-et er ikke knyttet til en bestemt plassering. I stedet sendes plasseringen med som en overskrift. API-nøkkelen brukes direkte, så i motsetning til med taletjenesten trenger du ikke å hente et tilgangstoken fra tokenutstederens API.

1. Under dette definerer du parameterne og brødteksten for kallet:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Dette `params` definerer parameterne som skal sendes til API-kallet, med fra- og til-språkene. Dette kallet oversetter tekst på `from` språket til `to` språket.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Foreta REST API-kallet, og hent svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret som returneres, er en JSON-matrise med ett element som inneholder oversettelsene. Dette elementet har en matrise med oversettelser for alle elementene som ble sendt i brødteksten.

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

1. Returner `test` egenskapen fra den første oversettelsen i det første elementet i matrisen:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Oppdater `say` funksjonen slik at teksten som skal sies, oversettes før SSML genereres:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Denne koden skriver også ut de opprinnelige og oversatte versjonene av teksten til konsollen.

1. Kjør koden. Kontroller at funksjonsappen kjører, og be om en tidtaker på brukerspråket, enten ved å snakke språket selv eller ved å bruke en oversettelsesapp.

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

    > 💁 Fordi man uttrykker seg på ulike måter på forskjellige språk, kan oversettelsene avvike litt fra eksemplene du ga LUIS. Hvis dette skjer, legger du til flere eksempler i LUIS, trener modellen på nytt og publiserer den på nytt.

> 💁 Du finner denne koden i [kode/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) mappen.

😀 Flerspråksprogrammet for tidtakeren var vellykket!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->