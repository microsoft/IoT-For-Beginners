# Tekst naar spraak - virtueel IoT-apparaat

In dit deel van de les schrijf je code om tekst met de spraakservice om te zetten in spraak.

## Tekst naar spraak omzetten

De SDK voor spraakservices die je in de vorige les hebt gebruikt om spraak om te zetten in tekst, kan ook worden gebruikt om tekst weer om te zetten in spraak. Wanneer je spraak aanvraagt, moet je de te gebruiken stem opgeven, omdat spraak met verschillende stemmen kan worden gegenereerd.

Elke taal ondersteunt verschillende stemmen. Je kunt de lijst met ondersteunde stemmen voor elke taal ophalen via de SDK voor spraakservices.

### Opdracht - tekst naar spraak omzetten

1. Open het `smart-timer` project in VS Code en zorg ervoor dat de virtuele omgeving in de terminal is geactiveerd.

1. Importeer de `SpeechSynthesizer` uit het `azure.cognitiveservices.speech` pakket door deze aan de bestaande imports toe te voegen:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Boven de `say` functie maak je een spraakconfiguratie die je met de spraaksynthesizer kunt gebruiken:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Hierbij worden dezelfde API-sleutel, locatie en taal gebruikt als voor de spraakherkenner.

1. Voeg hieronder de volgende code toe om een stem op te halen en deze in te stellen voor de spraakconfiguratie:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Hiermee wordt een lijst met alle beschikbare stemmen opgehaald, waarna de eerste stem wordt gezocht die overeenkomt met de gebruikte taal.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Werk de inhoud van de `say` functie bij om SSML voor het antwoord te genereren:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Stop hieronder de spraakherkenning, spreek de SSML uit en start de herkenning vervolgens opnieuw:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    De herkenning wordt gestopt terwijl de tekst wordt uitgesproken. Zo voorkom je dat de aankondiging dat de timer is gestart wordt gedetecteerd, naar LUIS wordt verzonden en mogelijk wordt geïnterpreteerd als een verzoek om een nieuwe timer in te stellen.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Voer de app uit en zorg ervoor dat de functie-app ook actief is. Stel een paar timers in. Je hoort dan een gesproken antwoord dat meldt dat je timer is ingesteld, gevolgd door een ander gesproken antwoord wanneer de timer afloopt.

> 💁 Je vindt deze code in de map [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Je timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->