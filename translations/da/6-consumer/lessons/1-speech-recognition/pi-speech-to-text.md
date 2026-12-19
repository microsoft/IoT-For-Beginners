# Tale til tekst – Raspberry Pi

I denne del af lektionen skriver du kode til at konvertere tale i den optagede lyd til tekst ved hjælp af taletjenesten.

## Send lyden til taletjenesten

Lyden kan sendes til taletjenesten ved hjælp af REST API'et. For at bruge taletjenesten skal du først anmode om et adgangstoken og derefter bruge tokenet til at få adgang til REST API'et. Disse adgangstokens udløber efter 10 minutter, så din kode bør anmode om nye tokens regelmæssigt for at sikre, at de altid er opdaterede.

### Opgave – Hent et adgangstoken

1. Åbn `smart-timer` projektet på din Pi.

1. Fjern `play_audio` funktionen. Den er ikke længere nødvendig, da du ikke ønsker, at en smart timer skal gentage det, du sagde.

1. Tilføj følgende import øverst i `app.py` filen:

    ```python
    import requests
    ```

1. Tilføj følgende kode oven over `while True` løkken for at erklære nogle indstillinger for taletjenesten:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Erstat `<key>` med API-nøglen til din taletjenesteressource. Erstat `<location>` med den placering, du brugte, da du oprettede taletjenesteressourcen.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Tilføj derefter følgende funktion for at hente et adgangstoken:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Dette kalder et tokenudstedelsesendepunkt og sender API-nøglen som et headerfelt. Kaldet returnerer et adgangstoken, der kan bruges til at kalde taletjenesterne.

1. Erklær derefter en funktion, der konverterer tale i den optagede lyd til tekst ved hjælp af REST API'et:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Konfigurer URL-adressen og headerfelterne for REST API'et i denne funktion:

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

    Dette opbygger en URL ved hjælp af placeringen af taletjenesteressourcen. Derefter udfyldes headerfelterne med adgangstokenet fra `get_access_token` funktionen samt den samplingsfrekvens, der blev brugt til at optage lyden. Til sidst defineres nogle parametre, der skal sendes med URL-adressen, og som indeholder sproget i lyden.

1. Tilføj derefter følgende kode for at kalde REST API'et og hente teksten:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Dette kalder URL-adressen og afkoder JSON-værdien, der kommer med svaret. Værdien `RecognitionStatus` i svaret angiver, om kaldet kunne udtrække tale til tekst, og hvis dette er `Success` tilfældet, returneres teksten fra funktionen; ellers returneres en tom streng.

1. Oven over `while True:` løkken skal du definere en funktion, der behandler den tekst, som returneres fra tale-til-tekst-tjenesten. Foreløbig skal denne funktion blot udskrive teksten i konsollen.

    ```python
    def process_text(text):
        print(text)
    ```

1. Til sidst skal du erstatte kaldet til `play_audio` i `while True` løkken med et kald til `convert_speech_to_text` funktionen og sende teksten til `process_text` funktionen:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Kør koden. Tryk på knappen, og tal ind i mikrofonen. Slip knappen, når du er færdig, så konverteres lyden til tekst, som udskrives i konsollen.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prøv forskellige typer sætninger, herunder sætninger med ord, der lyder ens, men har forskellige betydninger. Hvis du for eksempel taler engelsk, kan du sige 'I want to buy two bananas and an apple too' og lægge mærke til, hvordan den vælger det korrekte to, two eller too ud fra ordets sammenhæng og ikke kun dets lyd.

> 💁 Du kan finde denne kode i mappen [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Dit tale-til-tekst-program fungerede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->