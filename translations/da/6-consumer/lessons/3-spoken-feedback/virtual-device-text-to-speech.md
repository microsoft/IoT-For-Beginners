# Tekst til tale – virtuel IoT-enhed

I denne del af lektionen skriver du kode til at konvertere tekst til tale ved hjælp af taletjenesten.

## Konvertér tekst til tale

SDK'et til taletjenester, som du brugte i den forrige lektion til at konvertere tale til tekst, kan bruges til at konvertere tekst tilbage til tale. Når du anmoder om tale, skal du angive, hvilken stemme der skal bruges, da tale kan genereres med en række forskellige stemmer.

Hvert sprog understøtter en række forskellige stemmer, og du kan hente en liste over de understøttede stemmer for hvert sprog fra SDK'et til taletjenester.

### Opgave – konvertér tekst til tale

1. Åbn `smart-timer` projektet i VS Code, og sørg for, at det virtuelle miljø er indlæst i terminalen.

1. Importér `SpeechSynthesizer` fra `azure.cognitiveservices.speech` pakken ved at føje den til de eksisterende importer:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Over `say` -funktionen skal du oprette en talekonfiguration, der skal bruges sammen med talesyntesen:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Dette bruger den samme API-nøgle, placering og det samme sprog, som blev brugt af genkenderen.

1. Tilføj nedenstående kode for at hente en stemme og angive den i talekonfigurationen:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Dette henter en liste over alle tilgængelige stemmer og finder derefter den første stemme, der passer til det sprog, der bruges.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Opdatér indholdet af `say` -funktionen, så den genererer SSML for svaret:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Stop talegenkendelsen nedenfor, afspil SSML'en, og start derefter genkendelsen igen:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Genkendelsen stoppes, mens teksten afspilles, for at undgå, at meddelelsen om, at timeren starter, bliver registreret, sendt til LUIS og muligvis fortolket som en anmodning om at indstille en ny timer.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Kør appen, og sørg for, at funktionsappen også kører. Indstil nogle timere, så hører du et talt svar, der fortæller, at timeren er blevet indstillet, og derefter endnu et talt svar, når timeren er færdig.

> 💁 Du kan finde denne kode i mappen [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mappen.

😀 Dit timerprogram var en succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->