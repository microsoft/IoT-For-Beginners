# ಪಠ್ಯದಿಂದ ಮಾತಿಗೆ - ವರ್ಚುವಲ್ IoT ಸಾಧನ

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸುವ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸಿ

ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸಲು ಕಳೆದ ಪಾಠದಲ್ಲಿ ನೀವು ಬಳಸಿದ ಸ್ಪೀಚ್ ಸೇವೆಗಳ SDK ಅನ್ನು, ಮಾತನ್ನು ಮತ್ತೆ ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲು ಸಹ ಬಳಸಬಹುದು. ಮಾತನ್ನು ಕೇಳುವಾಗ, ಬಳಸಬೇಕಾದ ಧ್ವನಿಯನ್ನು ಒದಗಿಸಬೇಕು; ಏಕೆಂದರೆ ವಿವಿಧ ಧ್ವನಿಗಳನ್ನು ಬಳಸಿ ಮಾತನ್ನು ರಚಿಸಬಹುದು.

ಪ್ರತಿ ಭಾಷೆಯಲ್ಲೂ ಹಲವು ವಿಭಿನ್ನ ಧ್ವನಿಗಳು ಲಭ್ಯವಿವೆ. ಸ್ಪೀಚ್ ಸೇವೆಗಳ SDK ಮೂಲಕ ಪ್ರತಿ ಭಾಷೆಗೆ ಬೆಂಬಲಿತ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಬಹುದು.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸಿ

1. ಆ `smart-timer` ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು VS Code ನಲ್ಲಿ ತೆರೆಯಿರಿ, ಮತ್ತು ಟರ್ಮಿನಲ್‌ನಲ್ಲಿ ವರ್ಚುವಲ್ ಎನ್ವಿರಾನ್‌ಮೆಂಟ್ ಲೋಡ್ ಆಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.

1. ಆಮದು ಮಾಡಲು `SpeechSynthesizer` ಅನ್ನು `azure.cognitiveservices.speech` ಪ್ಯಾಕೇಜ್‌ನಿಂದ, ಅದನ್ನು ಈಗಿರುವ ಆಮದುಗಳ ಪಟ್ಟಿಗೆ ಸೇರಿಸಿ:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. ಫಂಕ್ಷನ್‌ಗಿಂತ ಮೊದಲು, `say` ಸ್ಪೀಚ್ ಸಿಂಥಸೈಜರ್‌ನೊಂದಿಗೆ ಬಳಸಲು ಸ್ಪೀಚ್ ಕಾನ್ಫಿಗರೇಶನ್ ರಚಿಸಿ:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    ಇದು ರೆಕಗ್ನೈಸರ್‌ನಲ್ಲಿ ಬಳಸಿದ ಅದೇ API ಕೀ, ಸ್ಥಳ ಮತ್ತು ಭಾಷೆಯನ್ನು ಬಳಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, ಧ್ವನಿಯನ್ನು ಪಡೆಯಲು ಮತ್ತು ಅದನ್ನು ಸ್ಪೀಚ್ ಕಾನ್ಫಿಗ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    ಇದು ಲಭ್ಯವಿರುವ ಎಲ್ಲ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯುತ್ತದೆ, ನಂತರ ಬಳಸುತ್ತಿರುವ ಭಾಷೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಮೊದಲ ಧ್ವನಿಯನ್ನು ಹುಡುಕುತ್ತದೆ.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. ಇದರ ವಿಷಯವನ್ನು ನವೀಕರಿಸಿ `say` ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ SSML ರಚಿಸಲು ಫಂಕ್ಷನ್:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. ಇದರ ಕೆಳಗೆ, ಸ್ಪೀಚ್ ರೆಕಗ್ನಿಷನ್ ನಿಲ್ಲಿಸಿ, SSML ಅನ್ನು ಮಾತನಾಡಿಸಿ, ನಂತರ ರೆಕಗ್ನಿಷನ್ ಅನ್ನು ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    ಪಠ್ಯವನ್ನು ಮಾತನಾಡಿಸುವಾಗ ರೆಕಗ್ನಿಷನ್ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ. ಇದರಿಂದ ಟೈಮರ್ ಪ್ರಾರಂಭವಾಗುವ ಘೋಷಣೆಯನ್ನು ಗುರುತಿಸಿ, LUIS ಗೆ ಕಳುಹಿಸಿ, ಅದನ್ನು ಹೊಸ ಟೈಮರ್ ಹೊಂದಿಸುವ ವಿನಂತಿ ಎಂದು ಅರ್ಥೈಸುವುದನ್ನು ತಡೆಯಬಹುದು.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. ಆ್ಯಪ್ ಅನ್ನು ರನ್ ಮಾಡಿ, ಮತ್ತು ಫಂಕ್ಷನ್ ಆ್ಯಪ್ ಕೂಡ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಕೆಲವು ಟೈಮರ್‌ಗಳನ್ನು ಹೊಂದಿಸಿ. ನಿಮ್ಮ ಟೈಮರ್ ಹೊಂದಿಸಲಾಗಿದೆ ಎಂದು ಹೇಳುವ ಮಾತಿನ ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳುತ್ತದೆ; ಟೈಮರ್ ಪೂರ್ಣಗೊಂಡಾಗ ಮತ್ತೊಂದು ಮಾತಿನ ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳುತ್ತದೆ.

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->