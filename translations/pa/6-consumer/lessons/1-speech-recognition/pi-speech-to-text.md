# ਬੋਲੀ ਤੋਂ ਲਿਖਤ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਰਿਕਾਰਡ ਕੀਤੇ ਆਡੀਓ ਵਿੱਚਲੀ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਆਡੀਓ ਸਪੀਚ ਸੇਵਾ ਨੂੰ ਭੇਜੋ

ਆਡੀਓ ਨੂੰ REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸਪੀਚ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ, ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਇੱਕ ਐਕਸੈੱਸ ਟੋਕਨ ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਪਵੇਗੀ, ਫਿਰ REST API ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਉਸ ਟੋਕਨ ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪਵੇਗੀ। ਇਹ ਐਕਸੈੱਸ ਟੋਕਨ 10 ਮਿੰਟਾਂ ਬਾਅਦ ਮਿਆਦ ਪੁੱਗ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਇਨ੍ਹਾਂ ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ, ਤਾਂ ਜੋ ਇਹ ਹਮੇਸ਼ਾ ਨਵੇਂ ਹੋਣ।

### ਕੰਮ - ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਆਪਣੇ Pi ਉੱਤੇ ਪ੍ਰੋਜੈਕਟ।

1. ਹਟਾਓ `play_audio` ਫੰਕਸ਼ਨ। ਹੁਣ ਇਸ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ, ਕਿਉਂਕਿ ਤੁਸੀਂ ਨਹੀਂ ਚਾਹੁੰਦੇ ਕਿ ਸਮਾਰਟ ਟਾਈਮਰ ਤੁਹਾਡੀ ਕਹੀ ਗੱਲ ਤੁਹਾਨੂੰ ਦੁਬਾਰਾ ਸੁਣਾਵੇ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਇੰਪੋਰਟ ਸਭ ਤੋਂ ਉੱਪਰ ਸ਼ਾਮਲ ਕਰੋ `app.py` ਫ਼ਾਈਲ ਵਿੱਚ:

    ```python
    import requests
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਸ ਤੋਂ ਉੱਪਰ ਸ਼ਾਮਲ ਕਰੋ `while True` ਲੂਪ, ਤਾਂ ਜੋ ਸਪੀਚ ਸੇਵਾ ਲਈ ਕੁਝ ਸੈਟਿੰਗਾਂ ਘੋਸ਼ਿਤ ਕੀਤੀਆਂ ਜਾ ਸਕਣ:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    ਬਦਲੋ `<key>` ਆਪਣੇ ਸਪੀਚ ਸੇਵਾ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ। ਬਦਲੋ `<location>` ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਜੋ ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਸਰੋਤ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ਇਹ API ਕੁੰਜੀ ਨੂੰ ਹੈਡਰ ਵਜੋਂ ਭੇਜਦਿਆਂ, ਟੋਕਨ ਜਾਰੀ ਕਰਨ ਵਾਲੇ ਐਂਡਪੌਇੰਟ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ। ਇਹ ਕਾਲ ਇੱਕ ਐਕਸੈੱਸ ਟੋਕਨ ਵਾਪਸ ਕਰਦੀ ਹੈ, ਜਿਸ ਦੀ ਵਰਤੋਂ ਸਪੀਚ ਸੇਵਾਵਾਂ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਰਿਕਾਰਡ ਕੀਤੇ ਆਡੀਓ ਵਿੱਚਲੀ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਘੋਸ਼ਿਤ ਕਰੋ:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ਇਸ ਫੰਕਸ਼ਨ ਦੇ ਅੰਦਰ, REST API ਦਾ URL ਅਤੇ ਹੈਡਰ ਸੈੱਟ ਕਰੋ:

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

    ਇਹ ਸਪੀਚ ਸੇਵਾ ਸਰੋਤ ਦੇ ਟਿਕਾਣੇ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ URL ਬਣਾਉਂਦਾ ਹੈ। ਫਿਰ ਇਹ ਹੈਡਰਾਂ ਵਿੱਚ ਐਕਸੈੱਸ ਟੋਕਨ ਭਰਦਾ ਹੈ, ਜੋ ਇਸ ਤੋਂ ਪ੍ਰਾਪਤ ਹੁੰਦਾ ਹੈ `get_access_token` ਫੰਕਸ਼ਨ, ਅਤੇ ਨਾਲ ਹੀ ਆਡੀਓ ਰਿਕਾਰਡ ਕਰਨ ਲਈ ਵਰਤੀ ਗਈ ਸੈਂਪਲ ਦਰ ਵੀ। ਅੰਤ ਵਿੱਚ, ਇਹ URL ਨਾਲ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਕੁਝ ਪੈਰਾਮੀਟਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਆਡੀਓ ਦੀ ਭਾਸ਼ਾ ਸ਼ਾਮਲ ਹੁੰਦੀ ਹੈ।

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, REST API ਨੂੰ ਕਾਲ ਕਰਨ ਅਤੇ ਲਿਖਤ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ਇਹ URL ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ ਅਤੇ ਜਵਾਬ ਵਿੱਚ ਆਉਣ ਵਾਲੇ JSON ਮੁੱਲ ਨੂੰ ਡੀਕੋਡ ਕਰਦਾ ਹੈ। ਜਵਾਬ ਵਿੱਚਲਾ `RecognitionStatus` ਮੁੱਲ ਦੱਸਦਾ ਹੈ ਕਿ ਕਾਲ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਸਫਲਤਾਪੂਰਵਕ ਬਦਲ ਸਕੀ ਜਾਂ ਨਹੀਂ, ਅਤੇ ਜੇ ਇਹ `Success` ਹੈ, ਤਾਂ ਲਿਖਤ ਫੰਕਸ਼ਨ ਤੋਂ ਵਾਪਸ ਕੀਤੀ ਜਾਂਦੀ ਹੈ; ਨਹੀਂ ਤਾਂ ਇੱਕ ਖਾਲੀ ਸਤਰ ਵਾਪਸ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।

1. ਇਸ ਤੋਂ ਉੱਪਰ `while True:` ਲੂਪ, ਸਪੀਚ-ਟੂ-ਟੈਕਸਟ ਸੇਵਾ ਤੋਂ ਵਾਪਸ ਕੀਤੀ ਲਿਖਤ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ। ਫਿਲਹਾਲ ਇਹ ਫੰਕਸ਼ਨ ਸਿਰਫ਼ ਲਿਖਤ ਨੂੰ ਕੰਸੋਲ 'ਤੇ ਪ੍ਰਿੰਟ ਕਰੇਗਾ।

    ```python
    def process_text(text):
        print(text)
    ```

1. ਅੰਤ ਵਿੱਚ, ਇਸ ਨੂੰ ਕਾਲ ਕਰਨ ਵਾਲੀ ਲਾਈਨ ਬਦਲੋ `play_audio` ਵਿੱਚ `while True` ਲੂਪ ਨੂੰ ਇਸ ਦੀ ਕਾਲ ਨਾਲ ਬਦਲੋ `convert_speech_to_text` ਫੰਕਸ਼ਨ, ਅਤੇ ਲਿਖਤ ਨੂੰ ਇਸ ਨੂੰ ਭੇਜੋ `process_text` ਫੰਕਸ਼ਨ:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. ਕੋਡ ਚਲਾਓ। ਬਟਨ ਦਬਾਓ ਅਤੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਵਿੱਚ ਬੋਲੋ। ਜਦੋਂ ਤੁਸੀਂ ਬੋਲਣਾ ਪੂਰਾ ਕਰ ਲਵੋ ਤਾਂ ਬਟਨ ਛੱਡ ਦਿਓ; ਆਡੀਓ ਲਿਖਤ ਵਿੱਚ ਬਦਲਿਆ ਜਾਵੇਗਾ ਅਤੇ ਕੰਸੋਲ 'ਤੇ ਪ੍ਰਿੰਟ ਹੋਵੇਗਾ।

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਵਾਕ ਅਜ਼ਮਾਓ, ਨਾਲ ਹੀ ਅਜਿਹੇ ਵਾਕ ਵੀ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦੀ ਆਵਾਜ਼ ਇੱਕੋ ਜਿਹੀ ਹੋਵੇ ਪਰ ਅਰਥ ਵੱਖਰੇ ਹੋਣ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਸੀਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੋਲ ਰਹੇ ਹੋ, ਤਾਂ ਕਹੋ 'I want to buy two bananas and an apple too', ਅਤੇ ਧਿਆਨ ਦਿਓ ਕਿ ਸੰਦਰਭ ਦੇ ਆਧਾਰ 'ਤੇ ਇਹ to, two ਅਤੇ too ਵਿੱਚੋਂ ਸਹੀ ਸ਼ਬਦ ਵਰਤੇਗਾ, ਨਾ ਕਿ ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੀ ਆਵਾਜ਼ ਦੇ ਆਧਾਰ 'ਤੇ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਬੋਲੀ ਤੋਂ ਲਿਖਤ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->