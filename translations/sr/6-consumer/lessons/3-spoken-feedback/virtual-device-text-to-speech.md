# Претварање текста у говор — виртуелни IoT уређај

У овом делу лекције написаћете код за претварање текста у говор помоћу услуге за говор.

## Претварање текста у говор

SDK за услуге говора који сте користили у претходној лекцији за претварање говора у текст може да се користи и за претварање текста у говор. Када затражите синтезу говора, морате да наведете глас који ће се користити, јер се говор може генерисати различитим гласовима.

Сваки језик подржава низ различитих гласова, а списак подржаних гласова за сваки језик можете да добијете помоћу SDK-а за услуге говора.

### Задатак — претварање текста у говор

1. Отворите пројекат `smart-timer` у VS Code-у и уверите се да је виртуелно окружење учитано у терминалу.

1. Увезите `SpeechSynthesizer` из `azure.cognitiveservices.speech` пакета тако што ћете га додати постојећим увозима:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Изнад функције `say` направите конфигурацију за говор која ће се користити са синтетизатором говора:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Овде се користе исти API кључ, локација и језик као и код препознавача.

1. Испод овога додајте следећи код да бисте преузели глас и поставили га у конфигурацији говора:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Овим се преузима списак свих доступних гласова, а затим се проналази први глас који одговара језику који се користи.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Ажурирајте садржај функције `say` тако да генерише SSML за одговор:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Испод овога зауставите препознавање говора, изговорите SSML, а затим поново покрените препознавање:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Препознавање се зауставља док се текст изговара како би се избегло да најава покретања тајмера буде детектована, послата услузи LUIS и евентуално протумачена као захтев за подешавање новог тајмера.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Покрените апликацију и уверите се да је покренута и апликација функција. Подесите неколико тајмера и чућете изговорен одговор да је тајмер подешен, а затим још један изговорен одговор када тајмер истекне.

> 💁 Овај код можете пронаћи у фасцикли [код-изговореног-одговора/виртуелни-iot-уређај](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) фасцикли.

😀 Успешно сте направили програм за тајмер!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->