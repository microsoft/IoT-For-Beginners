# Teksto vertimas į kalbą – virtualus IoT įrenginys

Šioje pamokos dalyje parašysite kodą, kuris naudodamas kalbos paslaugą tekstą pavers kalba.

## Teksto vertimas į kalbą

Kalbos paslaugų SDK, kurį naudojote ankstesnėje pamokoje kalbai į tekstą konvertuoti, galima naudoti ir tekstui atgal į kalbą konvertuoti. Prašydami sugeneruoti kalbą, turite nurodyti naudojamą balsą, nes kalba gali būti generuojama įvairiais balsais.

Kiekviena kalba palaiko įvairius balsus, o palaikomų kiekvienos kalbos balsų sąrašą galite gauti iš kalbos paslaugų SDK.

### Užduotis – tekstą paversti kalba

1. Atidarykite `smart-timer` projektą programoje VS Code ir įsitikinkite, kad terminale įjungta virtualioji aplinka.

1. Importuokite `SpeechSynthesizer` iš `azure.cognitiveservices.speech` paketo, įtraukdami jį į esamų importų sąrašą:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Virš `say` funkcijos sukurkite kalbos konfigūraciją, kurią naudos kalbos sintezatorius:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Čia naudojamas tas pats API raktas, vieta ir kalba kaip ir atpažinimo priemonėje.

1. Po ja pridėkite šį kodą, kad gautumėte balsą ir nustatytumėte jį kalbos konfigūracijoje:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Taip gaunamas visų galimų balsų sąrašas, tada randamas pirmasis balsas, atitinkantis naudojamą kalbą.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Atnaujinkite `say` funkcijos turinį, kad būtų generuojamas atsakymo SSML:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Po ja sustabdykite kalbos atpažinimą, ištarkite SSML, tada vėl paleiskite atpažinimą:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Atpažinimas sustabdomas, kol tariamas tekstas, kad pranešimas apie laikmačio paleidimą nebūtų aptiktas, nusiųstas į LUIS ir galbūt palaikytas prašymu nustatyti naują laikmatį.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Paleiskite programą ir įsitikinkite, kad veikia ir funkcijų programa. Nustatykite kelis laikmačius – išgirsite ištariamą atsakymą, kad laikmatis nustatytas, o jam pasibaigus – dar vieną ištariamą atsakymą.

> 💁 Šį kodą rasite aplanke [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) aplanke.

😀 Jūsų laikmačio programa veikė sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->