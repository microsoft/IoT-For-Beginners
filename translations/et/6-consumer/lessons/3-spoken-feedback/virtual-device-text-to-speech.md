# Kõneks teisendamine – virtuaalne IoT-seade

Selles õppetunni osas kirjutad koodi, mis teisendab teksti kõneteenuse abil kõneks.

## Teksti kõneks teisendamine

Eelmises õppetunnis kasutatud kõneteenuste SDK-d, millega teisendasid kõne tekstiks, saab kasutada ka teksti kõneks teisendamiseks. Kõne taotlemisel tuleb määrata kasutatav hääl, sest kõnet saab genereerida mitme erineva häälega.

Iga keel toetab mitut erinevat häält ning iga keele toetatud häälte loendi leiad kõneteenuste SDK-st.

### Ülesanne – teksti kõneks teisendamine

1. Ava `smart-timer` projekt VS Codes ning veendu, et terminalis on virtuaalkeskkond aktiveeritud.

1. Impordi `SpeechSynthesizer` paketist `azure.cognitiveservices.speech` lisades selle olemasolevate importide juurde:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Loo `say` funktsiooni kohale kõnesüntesaatoriga kasutamiseks mõeldud kõne konfiguratsioon:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    See kasutab sama API-võtit, asukohta ja keelt, mida kasutati kõnetuvastajas.

1. Lisa selle alla järgmine kood, et hankida hääl ja määrata see kõne konfiguratsioonis:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    See hangib kõigi saadaolevate häälte loendi ja leiab seejärel esimese hääle, mis vastab kasutatavale keelele.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Uuenda `say` funktsiooni sisu, et genereerida vastuse jaoks SSML:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Peata seejärel kõnetuvastus, esita SSML ja käivita tuvastus uuesti:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Tuvastus peatatakse teksti esitamise ajaks, et taimeri käivitumisest teatamist ei tuvastataks, LUIS-ile ei saadetaks ega tõlgendataks uue taimeri seadmise taotlusena.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Käivita rakendus ja veendu, et funktsioonirakendus samuti töötab. Sea mõned taimerid: kuuled suulist teadet, et taimer on seatud, ja teist teadet, kui taimer saab täis.

> 💁 Selle koodi leiad [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) kaustast.

😀 Sinu taimeriprogramm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->