# Tal till text – virtuell IoT-enhet

I den här delen av lektionen skriver du kod för att omvandla tal som spelas in med mikrofonen till text med hjälp av tal-tjänsten.

## Omvandla tal till text

I Windows, Linux och macOS kan Python-SDK:t för tal-tjänster användas för att lyssna på mikrofonen och omvandla upptäckt tal till text. SDK:t lyssnar kontinuerligt, känner av ljudnivåerna och skickar talet för omvandling till text när ljudnivån sjunker, till exempel i slutet av ett talat stycke.

### Uppgift – omvandla tal till text

1. Skapa en ny Python-app på datorn i en mapp som heter `smart-timer` med en enda fil som heter `app.py` och en virtuell Python-miljö.

1. Installera Pip-paketet för tal-tjänsterna. Se till att du installerar det från en terminal där den virtuella miljön är aktiverad.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Om du får följande fel:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Du måste uppdatera Pip. Gör det med följande kommando och försök sedan installera paketet igen
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Lägg till följande importer i `app.py` -filen:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Detta importerar några klasser som används för att känna igen tal.

1. Lägg till följande kod för att deklarera konfigurationen:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Ersätt `<key>` med API-nyckeln för tal-tjänsten. Ersätt `<location>` med den plats du valde när du skapade tal-tjänstens resurs.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Lägg till följande kod för att skapa en taligenkännare:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Taligenkännaren körs i en bakgrundstråd, lyssnar efter ljud och omvandlar eventuellt tal till text. Du kan hämta texten med en återanropsfunktion – en funktion som du definierar och skickar till igenkännaren. Varje gång tal upptäcks anropas återanropsfunktionen. Lägg till följande kod för att definiera en återanropsfunktion och skicka den till igenkännaren. Definiera även en funktion som bearbetar texten och skriver ut den i konsolen:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Igenkännaren börjar bara lyssna när du uttryckligen startar den. Lägg till följande kod för att starta igenkänningen. Den körs i bakgrunden, så appen behöver också en oändlig loop som väntar för att hålla appen igång.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Kör den här appen. Tala i mikrofonen så skrivs ljudet som omvandlats till text ut i konsolen.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Prova olika typer av meningar, även meningar där ord låter likadant men har olika betydelser. Om du till exempel talar engelska kan du säga ”I want to buy two bananas and an apple too” och lägga märke till hur den väljer rätt mellan to, two och too utifrån ordets sammanhang, inte bara ljudet.

> 💁 Du hittar den här koden i mappen [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Ditt tal-till-text-program fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->