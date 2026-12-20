# Text to speech - Virtual IoT device

Sa bahaging ito ng aralin, magsusulat ka ng code para i-convert ang text sa speech gamit ang speech service.

## I-convert ang text sa speech

Magagamit ang SDK ng speech services na ginamit mo sa nakaraang aralin para i-convert ang speech sa text upang i-convert din ang text pabalik sa speech. Kapag humihiling ng speech, kailangan mong tukuyin kung aling boses ang gagamitin dahil maaaring bumuo ng speech gamit ang iba't ibang boses.

May iba't ibang boses na sinusuportahan ang bawat wika, at makukuha mo ang listahan ng mga sinusuportahang boses para sa bawat wika mula sa SDK ng speech services.

### Gawain - i-convert ang text sa speech

1. Buksan ang `smart-timer` proyekto sa VS Code, at tiyaking na-load ang virtual environment sa terminal.

1. I-import ang `SpeechSynthesizer` mula sa `azure.cognitiveservices.speech` package sa pamamagitan ng pagdaragdag nito sa mga kasalukuyang import:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Sa itaas ng `say` function, gumawa ng speech configuration na gagamitin kasama ng speech synthesizer:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Ginagamit nito ang parehong API key, lokasyon, at wika na ginamit ng recognizer.

1. Sa ibaba nito, idagdag ang sumusunod na code para kumuha ng boses at itakda ito sa speech config:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Kinukuha nito ang listahan ng lahat ng available na boses, pagkatapos ay hinahanap ang unang boses na tumutugma sa wikang ginagamit.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. I-update ang laman ng `say` function para bumuo ng SSML para sa tugon:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Sa ibaba nito, ihinto ang speech recognition, bigkasin ang SSML, at pagkatapos ay simulan muli ang recognition:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Ihihinto ang recognition habang binibigkas ang text upang maiwasang matukoy ang anunsyo tungkol sa pagsisimula ng timer, maipadala ito sa LUIS, at posibleng mabigyang-kahulugan bilang kahilingang magtakda ng bagong timer.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Patakbuhin ang app, at tiyaking tumatakbo rin ang function app. Magtakda ng ilang timer, at maririnig mo ang pasalitang tugon na nagsasabing naitakda na ang timer mo, at pagkatapos ay isa pang pasalitang tugon kapag natapos na ang timer.

> 💁 Makikita mo ang code na ito sa folder na [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) .

😀 Matagumpay ang programa mo para sa timer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->