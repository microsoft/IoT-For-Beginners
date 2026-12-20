# ಮಾತಿನಿಂದ ಪಠ್ಯಕ್ಕೆ - Raspberry Pi

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಧ್ವನಿ ಸೇವೆಯನ್ನು ಬಳಸಿ ಸೆರೆಹಿಡಿದ ಆಡಿಯೊದಲ್ಲಿನ ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುವ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಆಡಿಯೊವನ್ನು ಧ್ವನಿ ಸೇವೆಗೆ ಕಳುಹಿಸಿ

REST API ಬಳಸಿ ಆಡಿಯೊವನ್ನು ಧ್ವನಿ ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ಧ್ವನಿ ಸೇವೆಯನ್ನು ಬಳಸಲು, ಮೊದಲು ಪ್ರವೇಶ ಟೋಕನ್‌ಗಾಗಿ ವಿನಂತಿಸಬೇಕು; ನಂತರ REST API ಅನ್ನು ಪ್ರವೇಶಿಸಲು ಆ ಟೋಕನ್ ಬಳಸಿ. ಈ ಪ್ರವೇಶ ಟೋಕನ್‌ಗಳು 10 ನಿಮಿಷಗಳ ನಂತರ ಅವಧಿ ಮುಗಿಯುತ್ತವೆ. ಆದ್ದರಿಂದ ಅವು ಯಾವಾಗಲೂ ನವೀಕೃತವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಲು, ನಿಮ್ಮ ಕೋಡ್ ನಿಯಮಿತವಾಗಿ ಅವುಗಳಿಗಾಗಿ ವಿನಂತಿಸಬೇಕು.

### ಕಾರ್ಯ - ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯಿರಿ

1. ನಿಮ್ಮ Pi ಯಲ್ಲಿರುವ `smart-timer` ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ಇದನ್ನು ತೆಗೆದುಹಾಕಿ `play_audio` ಕಾರ್ಯ. ನೀವು ಹೇಳಿದ್ದನ್ನು ಸ್ಮಾರ್ಟ್ ಟೈಮರ್ ಮತ್ತೆ ಹೇಳುವ ಅಗತ್ಯವಿಲ್ಲದ ಕಾರಣ, ಇದು ಇನ್ನು ಮುಂದೆ ಬೇಕಾಗುವುದಿಲ್ಲ.

1. ಇದಕ್ಕೆ ಕೆಳಗಿನ ಆಮದು ಸಾಲನ್ನು ಸೇರಿಸಿ `app.py` ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ:

    ```python
    import requests
    ```

1. ಇದಕ್ಕಿಂತ ಮೇಲೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ `while True` ಧ್ವನಿ ಸೇವೆಗಾಗಿ ಕೆಲವು ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಘೋಷಿಸಲು ಲೂಪ್:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<key>` ನಿಮ್ಮ ಧ್ವನಿ ಸೇವೆಯ ಸಂಪನ್ಮೂಲದ API ಕೀ ಬಳಸಿ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<location>` ಧ್ವನಿ ಸೇವೆಯ ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸುವಾಗ ನೀವು ಬಳಸಿದ ಸ್ಥಳದ ಹೆಸರಿನಿಂದ.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. ಇದರ ಕೆಳಗೆ, ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯಲು ಕೆಳಗಿನ ಕಾರ್ಯವನ್ನು ಸೇರಿಸಿ:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ಇದು ಟೋಕನ್ ನೀಡುವ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗೆ API ಕೀಯನ್ನು ಹೆಡರ್ ಆಗಿ ಕಳುಹಿಸಿ ಕರೆ ಮಾಡುತ್ತದೆ. ಈ ಕರೆಯು ಧ್ವನಿ ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಲು ಬಳಸಬಹುದಾದ ಪ್ರವೇಶ ಟೋಕನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, REST API ಬಳಸಿ ಸೆರೆಹಿಡಿದ ಆಡಿಯೊದಲ್ಲಿನ ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸಲು ಒಂದು ಕಾರ್ಯವನ್ನು ಘೋಷಿಸಿ:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ಈ ಕಾರ್ಯದ ಒಳಗೆ, REST API URL ಮತ್ತು ಹೆಡರ್‌ಗಳನ್ನು ಹೊಂದಿಸಿ:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    ಇದು ಧ್ವನಿ ಸೇವೆಗಳ ಸಂಪನ್ಮೂಲದ ಸ್ಥಳವನ್ನು ಬಳಸಿ URL ಅನ್ನು ರಚಿಸುತ್ತದೆ. ನಂತರ, ಪ್ರವೇಶ ಟೋಕನ್‌ ಅನ್ನು ಬಳಸಿ ಹೆಡರ್‌ಗಳನ್ನು ತುಂಬುತ್ತದೆ `get_access_token` ಕಾರ್ಯದಿಂದ, ಹಾಗೆಯೇ ಆಡಿಯೊವನ್ನು ಸೆರೆಹಿಡಿಯಲು ಬಳಸಿದ ಮಾದರಿ ದರದಿಂದ. ಕೊನೆಗೆ, ಆಡಿಯೊದಲ್ಲಿನ ಭಾಷೆಯನ್ನು ಒಳಗೊಂಡಿರುವ URL ಜೊತೆಗೆ ಕಳುಹಿಸಬೇಕಾದ ಕೆಲವು ನಿಯತಾಂಕಗಳನ್ನು ಇದು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, REST API ಗೆ ಕರೆ ಮಾಡಿ ಪಠ್ಯವನ್ನು ಪಡೆಯಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ಇದು URL ಗೆ ಕರೆ ಮಾಡಿ, ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಬರುವ JSON ಮೌಲ್ಯವನ್ನು ಡಿಕೋಡ್ ಮಾಡುತ್ತದೆ. ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿನ `RecognitionStatus` ಮೌಲ್ಯವು, ಕರೆಯು ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಯಶಸ್ವಿಯಾಗಿ ಹೊರತೆಗೆಯಲು ಸಾಧ್ಯವಾಯಿತೇ ಎಂಬುದನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇದು `Success` ಆಗಿದ್ದರೆ, ಕಾರ್ಯದಿಂದ ಪಠ್ಯವನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ; ಇಲ್ಲದಿದ್ದರೆ, ಖಾಲಿ ಸ್ಟ್ರಿಂಗ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.

1. ಇದಕ್ಕಿಂತ ಮೇಲೆ `while True:` ಲೂಪ್, ಮಾತಿನಿಂದ ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ಸೇವೆಯಿಂದ ಹಿಂತಿರುಗಿಸಲಾದ ಪಠ್ಯವನ್ನು ಸಂಸ್ಕರಿಸಲು ಒಂದು ಕಾರ್ಯವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ. ಸದ್ಯಕ್ಕೆ ಈ ಕಾರ್ಯವು ಪಠ್ಯವನ್ನು ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ.

    ```python
    def process_text(text):
        print(text)
    ```

1. ಕೊನೆಗೆ, ಕರೆಯನ್ನು ಬದಲಾಯಿಸಿ `play_audio` ಇದರಲ್ಲಿರುವ `while True` ಲೂಪ್, ಇದಕ್ಕೆ ಕರೆ ಮಾಡಿ `convert_speech_to_text` ಕಾರ್ಯ, ಮತ್ತು ಪಠ್ಯವನ್ನು ಇದಕ್ಕೆ ಕಳುಹಿಸಿ `process_text` ಕಾರ್ಯ:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. ಕೋಡ್ ಚಲಾಯಿಸಿ. ಬಟನ್ ಒತ್ತಿ ಮೈಕ್ರೋಫೋನ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ. ಮಾತು ಮುಗಿದಾಗ ಬಟನ್ ಬಿಡಿ; ಆಡಿಯೊ ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತನೆಗೊಂಡು ಕನ್ಸೋಲ್‌ನಲ್ಲಿ ಮುದ್ರಣವಾಗುತ್ತದೆ.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    ವಿವಿಧ ರೀತಿಯ ವಾಕ್ಯಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ. ಒಂದೇ ರೀತಿ ಕೇಳಿಸಿದರೂ ಬೇರೆ ಅರ್ಥಗಳನ್ನು ಹೊಂದಿರುವ ಪದಗಳಿರುವ ವಾಕ್ಯಗಳನ್ನೂ ಪ್ರಯತ್ನಿಸಿ. ಉದಾಹರಣೆಗೆ, ನೀವು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡುತ್ತಿದ್ದರೆ, 'I want to buy two bananas and an apple too' ಎಂದು ಹೇಳಿ. ಪದಗಳ ಧ್ವನಿಯನ್ನು ಮಾತ್ರವಲ್ಲ, ಸಂದರ್ಭವನ್ನೂ ಆಧರಿಸಿ ಅದು ಸರಿಯಾದ to, two ಮತ್ತು too ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತದೆ ಎಂಬುದನ್ನು ಗಮನಿಸಿ.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ನೀವು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಮಾತಿನಿಂದ ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->