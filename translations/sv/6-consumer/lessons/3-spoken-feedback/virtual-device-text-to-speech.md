# Text till tal – virtuell IoT-enhet

I den här delen av lektionen skriver du kod för att omvandla text till tal med hjälp av taltjänsten.

## Omvandla text till tal

SDK:n för taltjänster som du använde i förra lektionen för att omvandla tal till text kan också användas för att omvandla text till tal. När du begär tal måste du ange vilken röst som ska användas, eftersom tal kan genereras med många olika röster.

Varje språk stöder flera olika röster, och du kan hämta en lista över de röster som stöds för varje språk från SDK:n för taltjänster.

### Uppgift – omvandla text till tal

1. Öppna `smart-timer` projektet i VS Code och kontrollera att den virtuella miljön är aktiverad i terminalen.

1. Importera `SpeechSynthesizer` från `azure.cognitiveservices.speech` paketet genom att lägga till det bland de befintliga importerade modulerna:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Ovanför `say` funktionen skapar du en talkonfiguration som ska användas med talsyntesen:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Detta använder samma API-nyckel, plats och språk som användes av igenkännaren.

1. Lägg till följande kod nedanför för att hämta en röst och ange den i talkonfigurationen:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Detta hämtar en lista över alla tillgängliga röster och letar sedan upp den första rösten som matchar språket som används.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Uppdatera innehållet i `say` funktionen så att den genererar SSML för svaret:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Stoppa taligenkänningen nedanför, läs upp SSML-koden och starta sedan igenkänningen igen:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Igenkänningen stoppas medan texten läses upp för att undvika att meddelandet om att timern startar upptäcks, skickas till LUIS och eventuellt tolkas som en begäran om att ställa in en ny timer.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Kör appen och kontrollera att funktionsappen också körs. Ställ in några timers. Du hör då ett talat svar som säger att timern har ställts in och sedan ett nytt talat svar när timern är klar.

> 💁 Du hittar den här koden i mappen [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mappen.

😀 Timerprogrammet lyckades!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->