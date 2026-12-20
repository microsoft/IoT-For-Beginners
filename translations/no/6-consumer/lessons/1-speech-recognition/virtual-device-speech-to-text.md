# Tale til tekst – virtuell IoT-enhet

I denne delen av leksjonen skriver du kode for å konvertere tale som fanges opp av mikrofonen, til tekst ved hjelp av taletjenesten.

## Konverter tale til tekst

På Windows, Linux og macOS kan Python-SDK-en for taletjenester brukes til å lytte til mikrofonen din og konvertere registrert tale til tekst. Den lytter kontinuerlig, registrerer lydnivåene og sender talen til konvertering til tekst når lydnivået synker, for eksempel på slutten av en taleblokk.

### Oppgave – konverter tale til tekst

1. Opprett en ny Python-app på datamaskinen din i en mappe kalt `smart-timer` med én enkelt fil kalt `app.py` og et virtuelt Python-miljø.

1. Installer Pip-pakken for taletjenestene. Pass på at du installerer den fra en terminal der det virtuelle miljøet er aktivert.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Hvis du får følgende feil:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Må du oppdatere Pip. Gjør dette med følgende kommando, og prøv deretter å installere pakken på nytt
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Legg til følgende importer i `app.py` filen:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Dette importerer noen klasser som brukes til å gjenkjenne tale.

1. Legg til følgende kode for å deklarere konfigurasjon:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Erstatt `<key>` med API-nøkkelen for taletjenesten din. Erstatt `<location>` med plasseringen du brukte da du opprettet taletjenesteressursen.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Legg til følgende kode for å opprette en talegjenkjenner:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Talegjenkjenneren kjører i en bakgrunnstråd, lytter etter lyd og konverterer eventuell tale i den til tekst. Du kan hente teksten ved hjelp av en tilbakekallsfunksjon – en funksjon du definerer og sender til gjenkjenneren. Hver gang tale registreres, kalles tilbakekallsfunksjonen. Legg til følgende kode for å definere en tilbakekallsfunksjon og sende den til gjenkjenneren, samt for å definere en funksjon som behandler teksten og skriver den til konsollen:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Gjenkjenneren begynner ikke å lytte før du starter den uttrykkelig. Legg til følgende kode for å starte gjenkjenningen. Den kjører i bakgrunnen, så appen må også ha en uendelig løkke som venter, slik at appen fortsetter å kjøre.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Kjør denne appen. Snakk inn i mikrofonen, så vises lyden som er konvertert til tekst, i konsollen.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prøv ulike typer setninger, inkludert setninger der ord høres like ut, men har ulik betydning. Hvis du for eksempel snakker engelsk, kan du si «I want to buy two bananas and an apple too» og legge merke til at den bruker riktig «to», «two» og «too» ut fra sammenhengen, ikke bare hvordan ordene høres ut.

> 💁 Du finner denne koden i [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) -mappen.

😀 Tale-til-tekst-programmet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->