# Oversett tale – Raspberry Pi

I denne delen av leksjonen skal du skrive kode for å oversette tekst ved hjelp av oversettingstjenesten.

## Konverter tekst til tale ved hjelp av oversettingstjenesten

REST API-et for taletjenesten støtter ikke direkte oversettelser. I stedet kan du bruke oversettingstjenesten til å oversette teksten som genereres av tale-til-tekst-tjenesten, og teksten i det talte svaret. Denne tjenesten har et REST API som du kan bruke til å oversette teksten.

### Oppgave – bruk oversettingsressursen til å oversette tekst

1. Den smarte timeren din skal ha to angitte språk – språket til serveren som ble brukt til å trene LUIS (det samme språket brukes også til å lage meldingene som skal leses opp for brukeren), og språket som brukeren snakker. Oppdater `language` variabelen slik at den angir språket brukeren skal snakke, og legg til en ny variabel kalt `server_language` for språket som ble brukt til å trene LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Erstatt `<user language>` med lokalitetsnavnet for språket du skal snakke, for eksempel `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/no/bing-translate.348aa796d6efe2a9.webp)

1. Legg til API-nøkkelen for oversettingstjenesten nedenfor `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Erstatt `<key>` med API-nøkkelen for ressursen til oversettingstjenesten.

1. Over `say` funksjonen definerer du en `translate_text` funksjon som oversetter tekst fra serverspråket til brukerspråket:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Fra- og til-språkene sendes til denne funksjonen – appen må konvertere fra brukerspråket til serverspråket når den gjenkjenner tale, og fra serverspråket til brukerspråket når den gir talte tilbakemeldinger.

1. Definer URL-en og overskriftene for REST API-kallet inne i denne funksjonen:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-en for dette API-et er ikke knyttet til et bestemt område. Området sendes i stedet med som en overskrift. API-nøkkelen brukes direkte, så i motsetning til med taletjenesten er det ikke nødvendig å hente et tilgangstoken fra tokenutsteder-API-et.

1. Definer parameterne og forespørselsteksten nedenfor:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    « `params` definerer parameterne som skal sendes med API-kallet, inkludert fra- og til-språkene. Dette kallet oversetter tekst fra `from` språket til `to` språket.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Utfør REST API-kallet, og hent svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret som returneres, er en JSON-tabell med ett element som inneholder oversettelsene. Dette elementet har en tabell med oversettelser av alle elementene som ble sendt i forespørselsteksten.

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

1. Returner `test` egenskapen fra den første oversettelsen i det første elementet i tabellen:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Oppdater `while True` løkken slik at teksten fra kallet oversettes til `convert_speech_to_text` fra brukerspråket til serverspråket:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Denne koden skriver også ut originalversjonen og den oversatte versjonen av teksten i konsollen.

1. Oppdater `say` funksjonen slik at teksten som skal sies, oversettes fra serverspråket til brukerspråket:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Denne koden skriver også ut originalversjonen og den oversatte versjonen av teksten i konsollen.

1. Kjør koden. Kontroller at funksjonsappen kjører, og be om en timer på brukerspråket. Du kan enten snakke språket selv eller bruke en oversettelsesapp.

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

    > 💁 Fordi det finnes ulike måter å si ting på på forskjellige språk, kan oversettelsene bli litt annerledes enn eksemplene du ga LUIS. Hvis det skjer, kan du legge til flere eksempler i LUIS, trene modellen på nytt og deretter publisere den på nytt.

> 💁 Du finner denne koden i [kode/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) -mappen.

😀 Flerspråksprogrammet for timeren din fungerer!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->