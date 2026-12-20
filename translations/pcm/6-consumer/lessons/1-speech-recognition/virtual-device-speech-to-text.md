# Speech wey turn to text - Virtual IoT device

For dis part of di lesson, you go write code wey go turn speech wey your microphone capture into text, using di speech service.

## Turn speech to text

For Windows, Linux, and macOS, you fit use di speech services Python SDK to listen to your microphone and turn any speech wey e detect into text. E go dey listen continuously, detect di audio levels and send di speech make dem turn am into text when di audio level drop, like when one stretch of speech finish.

### Task - turn speech to text

1. Create one new Python app for your computer inside one folder wey dem call `smart-timer` wey get just one file wey dem call `app.py` and one Python virtual environment.

1. Install di Pip package for di speech services. Make sure say you dey install am from terminal wey get di virtual environment activated.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ If you get dis error:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > You go need update Pip. Run dis command, then try install di package again
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Add dese imports to di `app.py` file:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Dis imports some classes wey dem dey use to recognize speech.

1. Add dis code to set some configuration:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Replace `<key>` am with di API key for your speech service. Replace `<location>` am with di location wey you use when you create di speech service resource.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Add dis code to create one speech recognizer:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Di speech recognizer dey run for one background thread, dey listen for audio and dey turn any speech wey dey inside am into text. You fit get di text with one callback function—a function wey you define and pass give di recognizer. Every time e detect speech, e go call di callback. Add dis code to define one callback and pass am give di recognizer, plus define one function to process di text and write am to di console:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Di recognizer no go start listening until you start am yourself. Add dis code to start di recognition. E dey run for background, so your application go still need one endless loop wey dey sleep to keep di application running.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Run dis app. Talk into your microphone and di audio wey dem turn into text go show for di console.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Try different kinds of sentences, including sentences wey get words wey sound di same but get different meanings. For example, if you dey talk English, talk 'I want to buy two bananas and an apple too', then notice how e go use di correct to, two and too based on di context of di word, no be only how e sound.

> 💁 You fit find dis code inside di [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) folder.

😀 Your speech-to-text program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->