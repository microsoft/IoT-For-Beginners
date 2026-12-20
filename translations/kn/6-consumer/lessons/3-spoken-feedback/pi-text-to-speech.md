# ಪಠ್ಯದಿಂದ ಮಾತಿಗೆ - Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸುವ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸಿ

ನಿಮ್ಮ IoT ಸಾಧನದಲ್ಲಿ ಪ್ಲೇ ಮಾಡಬಹುದಾದ ಆಡಿಯೊ ಫೈಲ್‌ನಂತೆ ಮಾತನ್ನು ಪಡೆಯಲು, REST API ಬಳಸಿ ಪಠ್ಯವನ್ನು ಸ್ಪೀಚ್ ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ಮಾತನ್ನು ಪಡೆಯಲು ವಿನಂತಿಸುವಾಗ, ಬಳಸಬೇಕಾದ ಧ್ವನಿಯನ್ನು ಒದಗಿಸಬೇಕು; ಏಕೆಂದರೆ ಹಲವು ವಿಭಿನ್ನ ಧ್ವನಿಗಳಲ್ಲಿ ಮಾತನ್ನು ರಚಿಸಬಹುದು.

ಪ್ರತಿಯೊಂದು ಭಾಷೆಗೆ ಹಲವು ವಿಭಿನ್ನ ಧ್ವನಿಗಳ ಆಯ್ಕೆ ಇರುತ್ತದೆ. ಪ್ರತಿಯೊಂದು ಭಾಷೆಗೆ ಬೆಂಬಲಿತ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಲು, ಸ್ಪೀಚ್ ಸೇವೆಗೆ REST ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಬಹುದು.

### ಕಾರ್ಯ - ಧ್ವನಿಯನ್ನು ಪಡೆಯುವುದು

1. ಇದನ್ನು ತೆರೆಯಿರಿ `smart-timer` VS Code‌ನಲ್ಲಿರುವ ಪ್ರಾಜೆಕ್ಟ್.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದಕ್ಕಿಂತ ಮೊದಲು ಸೇರಿಸಿ `say` ಭಾಷೆಯ ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ವಿನಂತಿಸುವ ಕಾರ್ಯ:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    ಈ ಕೋಡ್ ಎಂಬ ಕಾರ್ಯವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ `get_voice` ಇದು ಧ್ವನಿಗಳ ಪಟ್ಟಿಯನ್ನು ಪಡೆಯಲು ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ. ನಂತರ, ಬಳಸಲಾಗುತ್ತಿರುವ ಭಾಷೆಗೆ ಹೊಂದುವ ಮೊದಲ ಧ್ವನಿಯನ್ನು ಇದು ಹುಡುಕುತ್ತದೆ.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸುವುದು

1. ಇದರ ಕೆಳಗೆ, ಸ್ಪೀಚ್ ಸೇವೆಗಳಿಂದ ಪಡೆಯಬೇಕಾದ ಆಡಿಯೊ ಸ್ವರೂಪಕ್ಕಾಗಿ ಒಂದು ಸ್ಥಿರಾಂಕವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ. ಆಡಿಯೊವನ್ನು ವಿನಂತಿಸುವಾಗ, ಹಲವು ವಿಭಿನ್ನ ಸ್ವರೂಪಗಳಲ್ಲಿ ಪಡೆಯಬಹುದು.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    ನೀವು ಬಳಸಬಹುದಾದ ಸ್ವರೂಪವು ನಿಮ್ಮ ಹಾರ್ಡ್‌ವೇರ್ ಅನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಆಡಿಯೊವನ್ನು ಪ್ಲೇ ಮಾಡುವಾಗ `Invalid sample rate` ದೋಷಗಳು ಕಂಡುಬಂದರೆ, ಇದನ್ನು ಬೇರೆ ಮೌಲ್ಯಕ್ಕೆ ಬದಲಾಯಿಸಿ. ಬೆಂಬಲಿತ ಮೌಲ್ಯಗಳ ಪಟ್ಟಿಯನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು: [Microsoft Docs‌ನಲ್ಲಿರುವ Text to speech REST API ದಸ್ತಾವೇಜು](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)ನಲ್ಲಿ. ನೀವು ಬಳಸಬೇಕಾದದ್ದು `riff` ಸ್ವರೂಪದ ಆಡಿಯೊ; ಪ್ರಯತ್ನಿಸಬೇಕಾದ ಮೌಲ್ಯಗಳು `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ಮತ್ತು `riff-48khz-16bit-mono-pcm`.

1. ಇದರ ಕೆಳಗೆ, ಎಂಬ ಕಾರ್ಯವನ್ನು ಘೋಷಿಸಿ `get_speech` ಇದು ಸ್ಪೀಚ್ ಸೇವೆಯ REST API ಬಳಸಿ ಪಠ್ಯವನ್ನು ಮಾತಿಗೆ ಪರಿವರ್ತಿಸುತ್ತದೆ:

    ```python
    def get_speech(text):
    ```

1. ಕಾರ್ಯದಲ್ಲಿ `get_speech` ಕರೆ ಮಾಡಬೇಕಾದ URL ಮತ್ತು ಕಳುಹಿಸಬೇಕಾದ ಹೆಡರ್‌ಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ಇದು ರಚಿಸಿದ ಪ್ರವೇಶ ಟೋಕನ್ ಬಳಸುವಂತೆ ಹೆಡರ್‌ಗಳನ್ನು ಹೊಂದಿಸುತ್ತದೆ, ವಿಷಯವನ್ನು SSML ಆಗಿ ಹೊಂದಿಸುತ್ತದೆ ಮತ್ತು ಅಗತ್ಯವಿರುವ ಆಡಿಯೊ ಸ್ವರೂಪವನ್ನು ನಿರ್ದಿಷ್ಟಪಡಿಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, REST API ಗೆ ಕಳುಹಿಸಬೇಕಾದ SSML ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ಈ SSML, ಪರಿವರ್ತಿಸಬೇಕಾದ ಪಠ್ಯದ ಜೊತೆಗೆ ಬಳಸಬೇಕಾದ ಭಾಷೆ ಮತ್ತು ಧ್ವನಿಯನ್ನು ಹೊಂದಿಸುತ್ತದೆ.

1. ಕೊನೆಗೆ, REST ವಿನಂತಿಯನ್ನು ಮಾಡಿ ಬೈನರಿ ಆಡಿಯೊ ಡೇಟಾವನ್ನು ಹಿಂತಿರುಗಿಸಲು ಈ ಕಾರ್ಯದಲ್ಲಿ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### ಕಾರ್ಯ - ಆಡಿಯೊವನ್ನು ಪ್ಲೇ ಮಾಡುವುದು

1. ಇದರ ಕೆಳಗೆ `get_speech` ಕಾರ್ಯ, REST API ಕರೆಯಿಂದ ಹಿಂತಿರುಗಿದ ಆಡಿಯೊವನ್ನು ಪ್ಲೇ ಮಾಡಲು ಹೊಸ ಕಾರ್ಯವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```python
    def play_speech(speech):
    ```

1. ಈ ಕಾರ್ಯಕ್ಕೆ ಕಳುಹಿಸಲಾಗುವ `speech` ಡೇಟಾವು REST API ಯಿಂದ ಹಿಂತಿರುಗಿಸಲಾದ ಬೈನರಿ ಆಡಿಯೊ ಡೇಟಾ ಆಗಿರುತ್ತದೆ. ಇದನ್ನು ವೇವ್ ಫೈಲ್ ಆಗಿ ತೆರೆಯಲು ಮತ್ತು ಆಡಿಯೊವನ್ನು ಪ್ಲೇ ಮಾಡಲು PyAudio ಗೆ ಕಳುಹಿಸಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಬಳಸಿ:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    ಈ ಕೋಡ್, ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯುವಾಗ ಬಳಸುವಂತೆಯೇ PyAudio ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಬಳಸುತ್ತದೆ. ಇಲ್ಲಿ ವ್ಯತ್ಯಾಸವೆಂದರೆ, ಸ್ಟ್ರೀಮ್ ಅನ್ನು ಔಟ್‌ಪುಟ್ ಸ್ಟ್ರೀಮ್ ಆಗಿ ಹೊಂದಿಸಲಾಗಿದೆ; ಆಡಿಯೊ ಡೇಟಾದಿಂದ ಡೇಟಾವನ್ನು ಓದಿ ಸ್ಟ್ರೀಮ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. ಇದರಲ್ಲಿರುವ ವಿಷಯವನ್ನು ಬದಲಾಯಿಸಿ `say` ಕಾರ್ಯವನ್ನು ಈ ಕೆಳಗಿನಂತೆ:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    ಈ ಕೋಡ್ ಪಠ್ಯವನ್ನು ಬೈನರಿ ಆಡಿಯೊ ಡೇಟೆಯಾಗಿ ಪರಿವರ್ತಿಸಿ, ಆಡಿಯೊವನ್ನು ಪ್ಲೇ ಮಾಡುತ್ತದೆ.

1. ಆ್ಯಪ್ ಅನ್ನು ರನ್ ಮಾಡಿ ಮತ್ತು ಫಂಕ್ಷನ್ ಆ್ಯಪ್ ಕೂಡ ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಕೆಲವು ಟೈಮರ್‌ಗಳನ್ನು ಹೊಂದಿಸಿ. ನಿಮ್ಮ ಟೈಮರ್ ಹೊಂದಿಸಲಾಗಿದೆ ಎಂದು ಹೇಳುವ ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಕೇಳುತ್ತೀರಿ; ಟೈಮರ್ ಮುಗಿದಾಗ ಮತ್ತೊಂದು ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆ ಕೇಳಿಸುತ್ತದೆ.

    ನಿಮಗೆ `Invalid sample rate` ದೋಷಗಳು ಕಂಡುಬಂದರೆ, ಮೇಲೆ ವಿವರಿಸಿದಂತೆ `playback_format` ಅನ್ನು ಬದಲಾಯಿಸಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು: [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ಫೋಲ್ಡರ್.

😀 ನಿಮ್ಮ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಯಿತು!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->