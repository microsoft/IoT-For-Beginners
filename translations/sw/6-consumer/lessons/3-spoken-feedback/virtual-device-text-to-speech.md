# Maandishi kuwa hotuba - kifaa pepe cha IoT

Katika sehemu hii ya somo, utaandika msimbo wa kubadilisha maandishi kuwa hotuba kwa kutumia huduma ya hotuba.

## Badilisha maandishi kuwa hotuba

SDK ya huduma za hotuba uliyotumia katika somo lililopita kubadilisha hotuba kuwa maandishi inaweza kutumika kubadilisha maandishi kuwa hotuba. Unapoomba hotuba, unahitaji kubainisha sauti ya kutumia, kwa kuwa hotuba inaweza kuzalishwa kwa sauti mbalimbali.

Kila lugha ina sauti mbalimbali, na unaweza kupata orodha ya sauti zinazotumika kwa kila lugha kupitia SDK ya huduma za hotuba.

### Kazi - badilisha maandishi kuwa hotuba

1. Fungua `smart-timer` mradi katika VS Code, na uhakikishe kuwa mazingira pepe yamewashwa kwenye terminal.

1. Ingiza `SpeechSynthesizer` kutoka kwenye kifurushi cha `azure.cognitiveservices.speech` kwa kukiongeza kwenye uingizaji uliopo:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Juu ya `say` function, unda usanidi wa hotuba utakaotumiwa na kisanisi cha hotuba:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Hii hutumia ufunguo sawa wa API, eneo na lugha zilizotumiwa na kitambua hotuba.

1. Chini ya hapa, ongeza msimbo ufuatao ili kupata sauti na kuiweka kwenye usanidi wa hotuba:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Hii hupata orodha ya sauti zote zinazopatikana, kisha hutafuta sauti ya kwanza inayolingana na lugha inayotumika.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Sasisha yaliyomo kwenye `say` function ili kuzalisha SSML ya jibu:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Chini ya hapa, simamisha utambuzi wa hotuba, zungumza SSML, kisha uanze tena utambuzi:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Utambuzi husimamishwa wakati maandishi yanapozungumzwa ili kuepuka tangazo la kuanza kwa kipima muda kutambuliwa, kutumwa kwa LUIS na pengine kufasiriwa kama ombi la kuweka kipima muda kipya.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Endesha programu, na uhakikishe kuwa programu ya kazi (function app) pia inaendeshwa. Weka vipima muda kadhaa, nawe utasikia jibu linalozungumzwa likisema kuwa kipima muda chako kimewekwa, kisha jibu jingine linalozungumzwa kipima muda kitakapokamilika.

> 💁 Unaweza kupata msimbo huu kwenye folda ya [jibu-la-kuzungumza-msimbo/kifaa-pepe-cha-iot](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) folder.

😀 Programu yako ya kipima muda imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->