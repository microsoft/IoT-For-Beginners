# Tale til tekst – Raspberry Pi

I denne delen av leksjonen skal du skrive kode som konverterer tale i det innspilte lydopptaket til tekst ved hjelp av taletjenesten.

## Send lyden til taletjenesten

Lyden kan sendes til taletjenesten ved hjelp av REST-API-et. For å bruke taletjenesten må du først be om et tilgangstoken, og deretter bruke tokenet for å få tilgang til REST-API-et. Disse tilgangstokenene utløper etter 10 minutter, så koden bør be om nye token med jevne mellomrom for å sikre at de alltid er oppdaterte.

### Oppgave – hent et tilgangstoken

1. Åpne `smart-timer` prosjektet på Pi-en din.

1. Fjern `play_audio` funksjonen. Den er ikke lenger nødvendig, siden du ikke vil at en smart timer skal gjenta det du sa.

1. Legg til følgende import øverst i `app.py` filen:

    ```python
    import requests
    ```

1. Legg til følgende kode over `while True` løkken for å deklarere noen innstillinger for taletjenesten:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Erstatt `<key>` med API-nøkkelen for taletjenesteressursen din. Erstatt `<location>` med plasseringen du brukte da du opprettet taletjenesteressursen.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Legg til følgende funksjon nedenfor for å hente et tilgangstoken:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Denne funksjonen kaller et endepunkt som utsteder token, og sender API-nøkkelen som en header. Kallet returnerer et tilgangstoken som kan brukes til å kalle taletjenestene.

1. Deklarer nedenfor en funksjon som konverterer tale i det innspilte lydopptaket til tekst ved hjelp av REST-API-et:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Konfigurer URL-en og headerne til REST-API-et inne i denne funksjonen:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Dette bygger en URL ved hjelp av plasseringen til taletjenesteressursen. Deretter fyller det ut headerne med tilgangstokenet fra `get_access_token` funksjonen, samt samplingsfrekvensen som ble brukt til å ta opp lyden. Til slutt definerer det noen parametere som skal sendes med URL-en, og som angir språket i lyden.

1. Legg til følgende kode nedenfor for å kalle REST-API-et og hente teksten:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Dette kaller URL-en og dekoder JSON-verdien som kommer i svaret. Verdien `RecognitionStatus` i svaret angir om kallet klarte å hente ut tale som tekst, og hvis dette er `Success` tilfellet, returneres teksten fra funksjonen. Ellers returneres en tom streng.

1. Over `while True:` løkken definerer du en funksjon som behandler teksten som returneres fra tale-til-tekst-tjenesten. Foreløpig skriver denne funksjonen bare ut teksten til konsollen.

    ```python
    def process_text(text):
        print(text)
    ```

1. Til slutt erstatter du kallet til `play_audio` i `while True` løkken med et kall til `convert_speech_to_text` funksjonen, og sender teksten til `process_text` funksjonen:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Kjør koden. Trykk på knappen og snakk inn i mikrofonen. Slipp knappen når du er ferdig, så konverteres lyden til tekst og skrives ut i konsollen.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prøv ulike typer setninger, også setninger der ord høres like ut, men har forskjellig betydning. Hvis du for eksempel snakker engelsk, kan du si «I want to buy two bananas and an apple too» og legge merke til at tjenesten velger riktig «to», «two» og «too» ut fra sammenhengen, ikke bare hvordan ordene høres ut.

> 💁 Du finner denne koden i mappen [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Tale-til-tekst-programmet ditt fungerte!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->