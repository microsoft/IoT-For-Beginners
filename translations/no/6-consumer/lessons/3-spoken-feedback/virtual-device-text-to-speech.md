# Tekst til tale – virtuell IoT-enhet

I denne delen av leksjonen skriver du kode for å konvertere tekst til tale ved hjelp av taletjenesten.

## Konverter tekst til tale

SDK-et for taletjenester som du brukte i forrige leksjon til å konvertere tale til tekst, kan brukes til å konvertere tekst tilbake til tale. Når du ber om tale, må du angi hvilken stemme som skal brukes, siden tale kan genereres med en rekke ulike stemmer.

Hvert språk støtter en rekke ulike stemmer, og du kan hente listen over støttede stemmer for hvert språk fra SDK-et for taletjenester.

### Oppgave – konverter tekst til tale

1. Åpne `smart-timer` prosjektet i VS Code, og sørg for at det virtuelle miljøet er lastet inn i terminalen.

1. Importer `SpeechSynthesizer` fra `azure.cognitiveservices.speech` pakken ved å legge den til i de eksisterende importene:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Over `say` -funksjonen oppretter du en talekonfigurasjon som skal brukes med talesyntetisatoren:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Dette bruker den samme API-nøkkelen, plasseringen og språket som ble brukt av talegjenkjenneren.

1. Legg til følgende kode nedenfor for å hente en stemme og angi den i talekonfigurasjonen:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Dette henter en liste over alle tilgjengelige stemmer og finner deretter den første stemmen som samsvarer med språket som brukes.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Oppdater innholdet i `say` -funksjonen for å generere SSML for svaret:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Stopp talegjenkjenningen nedenfor, les opp SSML-en, og start deretter gjenkjenningen på nytt:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Gjenkjenningen stoppes mens teksten leses opp, for å unngå at kunngjøringen om at tidtakeren starter, blir registrert, sendt til LUIS og muligens tolket som en forespørsel om å stille inn en ny tidtaker.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Kjør appen, og kontroller at funksjonsappen også kjører. Still inn noen tidtakere. Du vil høre et muntlig svar som sier at tidtakeren er stilt inn, og deretter et nytt muntlig svar når tiden er ute.

> 💁 Du finner denne koden i [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) mappen.

😀 Timerprogrammet ditt var vellykket!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->