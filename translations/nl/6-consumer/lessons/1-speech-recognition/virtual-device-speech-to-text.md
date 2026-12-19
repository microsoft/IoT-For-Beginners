# Spraak naar tekst - virtueel IoT-apparaat

In dit deel van de les schrijf je code om spraak die met je microfoon is opgenomen, met de spraakservice om te zetten naar tekst.

## Spraak naar tekst omzetten

Op Windows, Linux en macOS kun je de Python-SDK voor spraakservices gebruiken om naar je microfoon te luisteren en gedetecteerde spraak om te zetten naar tekst. De SDK luistert continu, detecteert het geluidsniveau en stuurt de spraak ter omzetting naar tekst wanneer het geluidsniveau daalt, bijvoorbeeld aan het einde van een spraakfragment.

### Taak - spraak naar tekst omzetten

1. Maak op je computer een nieuwe Python-app in een map met de naam `smart-timer` met één bestand met de naam `app.py` en een Python-virtuele omgeving.

1. Installeer het Pip-pakket voor de spraakservices. Zorg ervoor dat je dit installeert vanuit een terminal waarin de virtuele omgeving is geactiveerd.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Als je de volgende fout krijgt:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Dan moet je Pip bijwerken. Doe dit met de volgende opdracht en probeer vervolgens het pakket opnieuw te installeren
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Voeg de volgende imports toe aan het `app.py` -bestand:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Hiermee importeer je enkele klassen die worden gebruikt om spraak te herkennen.

1. Voeg de volgende code toe om configuratie te declareren:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Vervang `<key>` door de API-sleutel voor je spraakservice. Vervang `<location>` door de locatie die je hebt gebruikt toen je de spraakserviceresource hebt gemaakt.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Voeg de volgende code toe om een spraakherkenner te maken:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. De spraakherkenner wordt uitgevoerd in een achtergrondthread, luistert naar audio en zet alle spraak daarin om naar tekst. Je kunt de tekst ophalen met een callbackfunctie: een functie die je definieert en aan de herkenner doorgeeft. Elke keer dat spraak wordt gedetecteerd, wordt de callback aangeroepen. Voeg de volgende code toe om een callback te definiëren en deze aan de herkenner door te geven. Definieer ook een functie die de tekst verwerkt en naar de console schrijft:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. De herkenner begint pas met luisteren wanneer je deze expliciet start. Voeg de volgende code toe om de herkenning te starten. Dit wordt op de achtergrond uitgevoerd, dus je toepassing heeft ook een oneindige lus nodig die wacht om de toepassing actief te houden.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Voer deze app uit. Spreek in je microfoon; de naar tekst omgezette audio wordt weergegeven in de console.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Probeer verschillende soorten zinnen, waaronder zinnen met woorden die hetzelfde klinken maar verschillende betekenissen hebben. Als je bijvoorbeeld Engels spreekt, zeg dan 'I want to buy two bananas and an apple too' en merk op hoe de context van de woorden bepaalt of 'to', 'two' of 'too' wordt gebruikt, en niet alleen hoe ze klinken.

> 💁 Je vindt deze code in de [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) -map.

😀 Je programma voor spraak naar tekst werkt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->