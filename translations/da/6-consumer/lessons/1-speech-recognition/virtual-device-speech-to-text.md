# Tale til tekst – virtuel IoT-enhed

I denne del af lektionen skriver du kode, der konverterer tale optaget fra din mikrofon til tekst ved hjælp af taletjenesten.

## Konvertér tale til tekst

På Windows, Linux og macOS kan Python-SDK'et til taletjenester bruges til at lytte til din mikrofon og konvertere registreret tale til tekst. Det lytter kontinuerligt, registrerer lydniveauerne og sender talen til konvertering til tekst, når lydniveauet falder, f.eks. ved afslutningen af en taleblok.

### Opgave – konvertér tale til tekst

1. Opret en ny Python-app på din computer i en mappe med navnet `smart-timer` med en enkelt fil med navnet `app.py` og et virtuelt Python-miljø.

1. Installér Pip-pakken til taletjenester. Sørg for, at du installerer den fra en terminal, hvor det virtuelle miljø er aktiveret.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Hvis du får følgende fejl:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > skal du opdatere Pip. Gør det med følgende kommando, og prøv derefter at installere pakken igen
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Tilføj følgende imports til `app.py` filen:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Dette importerer nogle klasser, der bruges til at genkende tale.

1. Tilføj følgende kode for at angive nogle konfigurationsværdier:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Erstat `<key>` med API-nøglen til din taletjeneste. Erstat `<location>` med den placering, du brugte, da du oprettede taletjenesteressourcen.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Tilføj følgende kode for at oprette en talegenkender:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Talegenkenderen kører i en baggrundstråd, lytter efter lyd og konverterer tale i lyden til tekst. Du kan hente teksten ved hjælp af en callback-funktion – en funktion, du definerer og giver til genkenderen. Callback-funktionen kaldes, hver gang der registreres tale. Tilføj følgende kode for at definere en callback-funktion og give den til genkenderen. Definér også en funktion, der behandler teksten og skriver den til konsollen:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Genkenderen begynder først at lytte, når du starter den eksplicit. Tilføj følgende kode for at starte genkendelsen. Den kører i baggrunden, så din applikation skal også have en uendelig løkke, der sover, for at holde applikationen kørende.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Kør denne app. Tal ind i din mikrofon, så vises den konverterede tale som tekst i konsollen.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prøv forskellige typer sætninger, herunder sætninger med ord, der lyder ens, men har forskellige betydninger. Hvis du f.eks. taler engelsk, kan du sige 'I want to buy two bananas and an apple too' og lægge mærke til, hvordan den vælger det korrekte to, two og too ud fra ordenes kontekst og ikke kun deres lyd.

> 💁 Du kan finde denne kode i mappen [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Dit tale-til-tekst-program virkede!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->