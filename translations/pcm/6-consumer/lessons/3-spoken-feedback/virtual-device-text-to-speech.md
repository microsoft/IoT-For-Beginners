# Text to speech - Virtual IoT device

For dis part of di lesson, you go write code wey go change text to speech using di speech service.

## Change text to speech

Di speech services SDK wey you use for di last lesson to change speech to text fit also change text back to speech. When you request speech, you need provide di voice wey dem go use, because dem fit generate speech with different voices.

Each language get different voices, and you fit get list of di voices wey each language support from di speech services SDK.

### Task - change text to speech

1. Open di `smart-timer` project for VS Code, and make sure say di virtual environment don load for di terminal.

1. Import di `SpeechSynthesizer` from di `azure.cognitiveservices.speech` package by adding am to di imports wey don already dey:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Above di `say` function, create speech configuration wey di speech synthesizer go use:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Dis one dey use di same API key, location and language wey di recognizer use.

1. Under dis one, add dis code to get one voice and set am for di speech config:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Dis one dey collect list of all di voices wey dey available, then e find di first voice wey match di language wey dem dey use.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Update di contents of di `say` function to generate SSML for di response:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Under dis one, stop di speech recognition, speak di SSML, then start di recognition again:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Dem dey stop di recognition while dem dey speak di text so e no go detect di timer-start announcement, send am to LUIS and maybe understand am as request to set new timer.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Run di app, and make sure say di function app dey run too. Set some timers, and you go hear spoken response wey talk say dem don set your timer, then another spoken response when di timer don finish.

> 💁 You fit find dis code for di [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) folder.

😀 Your timer program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->