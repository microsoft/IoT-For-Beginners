# ಮಾತಿನಿಂದ ಪಠ್ಯಕ್ಕೆ - ವರ್ಚುವಲ್ IoT ಸಾಧನ

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಸೆರೆಹಿಡಿದ ಮಾತನ್ನು ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸಿ ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ

Windows, Linux ಮತ್ತು macOS ನಲ್ಲಿ, ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್‌ನಿಂದ ಕೇಳಿ ಪತ್ತೆಯಾದ ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲು ಸ್ಪೀಚ್ ಸೇವೆಗಳ Python SDK ಅನ್ನು ಬಳಸಬಹುದು. ಇದು ನಿರಂತರವಾಗಿ ಕೇಳುತ್ತಿರುತ್ತದೆ, ಆಡಿಯೊ ಮಟ್ಟಗಳನ್ನು ಪತ್ತೆಹಚ್ಚುತ್ತದೆ ಮತ್ತು ಆಡಿಯೊ ಮಟ್ಟ ಕಡಿಮೆಯಾದಾಗ, ಉದಾಹರಣೆಗೆ ಮಾತಿನ ಒಂದು ಭಾಗದ ಕೊನೆಯಲ್ಲಿ, ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲು ಕಳುಹಿಸುತ್ತದೆ.

### ಕಾರ್ಯ - ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ

1. ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಈ ಹೆಸರಿನ ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಹೊಸ Python ಅಪ್ಲಿಕೇಶನ್ ರಚಿಸಿ `smart-timer` ಈ ಹೆಸರಿನ ಒಂದೇ ಫೈಲ್‌ನೊಂದಿಗೆ `app.py` ಮತ್ತು Python ವರ್ಚುವಲ್ ಎನ್‌ವಿರಾನ್‌ಮೆಂಟ್‌ನೊಂದಿಗೆ.

1. ಸ್ಪೀಚ್ ಸೇವೆಗಳಿಗಾಗಿ Pip ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಸ್ಥಾಪಿಸಿ. ವರ್ಚುವಲ್ ಎನ್‌ವಿರಾನ್‌ಮೆಂಟ್ ಸಕ್ರಿಯವಾಗಿರುವ ಟರ್ಮಿನಲ್‌ನಿಂದಲೇ ಇದನ್ನು ಸ್ಥಾಪಿಸುತ್ತಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ ನಿಮಗೆ ಈ ಕೆಳಗಿನ ದೋಷ ಕಂಡುಬಂದರೆ:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > ನೀವು Pip ಅನ್ನು ನವೀಕರಿಸಬೇಕಾಗುತ್ತದೆ. ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ, ನಂತರ ಪ್ಯಾಕೇಜ್ ಅನ್ನು ಮತ್ತೆ ಸ್ಥಾಪಿಸಲು ಪ್ರಯತ್ನಿಸಿ
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. ಕೆಳಗಿನ ಇಂಪೋರ್ಟ್‌ಗಳನ್ನು `app.py` ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    ಇದು ಮಾತನ್ನು ಗುರುತಿಸಲು ಬಳಸುವ ಕೆಲವು ಕ್ಲಾಸ್‌ಗಳನ್ನು ಇಂಪೋರ್ಟ್ ಮಾಡುತ್ತದೆ.

1. ಕೆಲವು ಸಂರಚನೆಗಳನ್ನು ಘೋಷಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    ಇದರ ಬದಲಿಗೆ `<key>` ನಿಮ್ಮ ಸ್ಪೀಚ್ ಸೇವೆಯ API ಕೀಲಿಯನ್ನು ಬಳಸಿ. ಇದರ ಬದಲಿಗೆ `<location>` ನೀವು ಸ್ಪೀಚ್ ಸೇವೆಯ ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿದಾಗ ಬಳಸಿದ ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. ಸ್ಪೀಚ್ ರೆಕಗ್ನೈಸರ್ ರಚಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. ಸ್ಪೀಚ್ ರೆಕಗ್ನೈಸರ್ ಹಿನ್ನೆಲೆ ಥ್ರೆಡ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸಿ, ಆಡಿಯೊವನ್ನು ಆಲಿಸುತ್ತದೆ ಮತ್ತು ಅದರಲ್ಲಿರುವ ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುತ್ತದೆ. ಕಾಲ್‌ಬ್ಯಾಕ್ ಫಂಕ್ಷನ್ ಬಳಸಿ ಪಠ್ಯವನ್ನು ಪಡೆಯಬಹುದು - ಇದು ನೀವು ವ್ಯಾಖ್ಯಾನಿಸಿ ರೆಕಗ್ನೈಸರ್‌ಗೆ ಪಾಸ್ ಮಾಡುವ ಫಂಕ್ಷನ್. ಪ್ರತಿ ಬಾರಿ ಮಾತು ಪತ್ತೆಯಾದಾಗ ಕಾಲ್‌ಬ್ಯಾಕ್ ಅನ್ನು ಕರೆಯಲಾಗುತ್ತದೆ. ಕಾಲ್‌ಬ್ಯಾಕ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ ರೆಕಗ್ನೈಸರ್‌ಗೆ ಪಾಸ್ ಮಾಡಲು, ಹಾಗೆಯೇ ಪಠ್ಯವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಿ ಕನ್ಸೋಲ್‌ಗೆ ಬರೆಯುವ ಫಂಕ್ಷನ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. ನೀವು ಸ್ಪಷ್ಟವಾಗಿ ಪ್ರಾರಂಭಿಸಿದಾಗ ಮಾತ್ರ ರೆಕಗ್ನೈಸರ್ ಆಲಿಸಲು ಆರಂಭಿಸುತ್ತದೆ. ಗುರುತಿಸುವಿಕೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ. ಇದು ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದರಿಂದ, ಅಪ್ಲಿಕೇಶನ್ ಚಾಲನೆಯಲ್ಲಿರಲು ಅದನ್ನು ನಿದ್ರಾವಸ್ಥೆಯಲ್ಲಿಡುವ ಅನಂತ ಲೂಪ್ ಕೂಡ ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್‌ಗೆ ಅಗತ್ಯವಿದೆ.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ಈ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಚಲಾಯಿಸಿ. ನಿಮ್ಮ ಮೈಕ್ರೊಫೋನ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ; ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿದ ಆಡಿಯೊವನ್ನು ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತದೆ.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    ವಿಭಿನ್ನ ರೀತಿಯ ವಾಕ್ಯಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ. ಒಂದೇ ರೀತಿ ಕೇಳಿಸಿದರೂ ವಿಭಿನ್ನ ಅರ್ಥಗಳನ್ನು ಹೊಂದಿರುವ ಪದಗಳಿರುವ ವಾಕ್ಯಗಳನ್ನೂ ಪ್ರಯತ್ನಿಸಿ. ಉದಾಹರಣೆಗೆ, ನೀವು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡುತ್ತಿದ್ದರೆ, 'I want to buy two bananas and an apple too' ಎಂದು ಹೇಳಿ. ಪದಗಳ ಧ್ವನಿಯನ್ನು ಮಾತ್ರವಲ್ಲದೆ ಸಂದರ್ಭವನ್ನು ಆಧರಿಸಿ ಸರಿಯಾದ to, two ಮತ್ತು too ಅನ್ನು ಅದು ಹೇಗೆ ಬಳಸುತ್ತದೆ ಎಂಬುದನ್ನು ಗಮನಿಸಿ.

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->