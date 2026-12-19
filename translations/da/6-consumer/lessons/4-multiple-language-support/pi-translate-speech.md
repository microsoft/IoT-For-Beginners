# Oversæt tale – Raspberry Pi

I denne del af lektionen skriver du kode til at oversætte tekst ved hjælp af oversættelsestjenesten.

## Konvertér tekst til tale ved hjælp af oversættelsestjenesten

REST API'et til taletjenesten understøtter ikke direkte oversættelser. I stedet kan du bruge Translator-tjenesten til at oversætte teksten, der genereres af tjenesten til talegenkendelse, samt teksten i det talte svar. Denne tjeneste har et REST API, som du kan bruge til at oversætte teksten.

### Opgave – brug Translator-ressourcen til at oversætte tekst

1. Din smarte timer har to sprog angivet – sproget på serveren, der blev brugt til at træne LUIS (det samme sprog bruges også til at opbygge de meddelelser, der skal siges til brugeren), og sproget, som brugeren taler. Opdater `language` -variablen, så den angiver det sprog, som brugeren taler, og tilføj en ny variabel kaldet `server_language` for sproget, der bruges til at træne LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Erstat `<user language>` med lokalitetsnavnet for det sprog, du vil tale på, f.eks. `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/da/bing-translate.348aa796d6efe2a9.webp)

1. Tilføj Translator API-nøglen under `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Erstat `<key>` med API-nøglen til din Translator-tjenesteressource.

1. Over `say` funktionen skal du definere en `translate_text` funktion, der oversætter tekst fra serversproget til brugersproget:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Fra- og til-sprogene sendes til denne funktion – din app skal konvertere fra brugersproget til serversproget, når den genkender tale, og fra serversproget til brugersproget, når den giver talte tilbagemeldinger.

1. Definér URL-adressen og overskrifterne til REST API-kaldet i denne funktion:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-adressen til dette API afhænger ikke af placeringen. I stedet angives placeringen i en overskrift. API-nøglen bruges direkte, så i modsætning til taletjenesten er der ikke behov for at hente et adgangstoken fra tokenudstederens API.

1. Definér parametrene og brødteksten til kaldet nedenunder:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    De `params` definerer de parametre, der skal sendes til API-kaldet, herunder fra- og til-sprogene. Dette kald oversætter tekst på `from` sproget til `to` sproget.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Kald REST API'et, og hent svaret:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Svaret er et JSON-array med ét element, der indeholder oversættelserne. Dette element har et array med oversættelser af alle de elementer, der blev sendt i brødteksten.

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

1. Returnér egenskaben `test` fra den første oversættelse i det første element i arrayet:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Opdatér `while True` løkken, så den oversætter teksten fra kaldet til `convert_speech_to_text` fra brugersproget til serversproget:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Denne kode udskriver også de oprindelige og oversatte versioner af teksten i konsollen.

1. Opdatér `say` funktionen, så den oversætter teksten, der skal siges, fra serversproget til brugersproget:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Denne kode udskriver også de oprindelige og oversatte versioner af teksten i konsollen.

1. Kør din kode. Sørg for, at din funktionsapp kører, og bed om en timer på brugersproget – enten ved selv at tale sproget eller ved at bruge en oversættelsesapp.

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

    > 💁 Da man udtrykker sig på forskellige måder på forskellige sprog, kan du få oversættelser, der afviger lidt fra eksemplerne, du gav LUIS. Hvis det er tilfældet, skal du tilføje flere eksempler til LUIS, træne modellen igen og derefter publicere den igen.

> Du kan finde denne kode i mappen [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) mappen.

😀 Dit flersprogede timerprogram fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->