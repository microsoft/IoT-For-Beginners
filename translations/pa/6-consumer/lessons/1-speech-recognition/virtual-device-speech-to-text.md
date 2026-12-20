# ਬੋਲੀ ਤੋਂ ਲਿਖਤ - ਵਰਚੁਅਲ IoT ਡਿਵਾਈਸ

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਤੋਂ ਕੈਪਚਰ ਕੀਤੀ ਬੋਲੀ ਨੂੰ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲੋ

Windows, Linux ਅਤੇ macOS 'ਤੇ, ਸਪੀਚ ਸੇਵਾਵਾਂ ਦਾ Python SDK ਤੁਹਾਡੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਨੂੰ ਸੁਣਨ ਅਤੇ ਪਛਾਣੀ ਗਈ ਕਿਸੇ ਵੀ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਵਰਤਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਹ ਲਗਾਤਾਰ ਸੁਣਦਾ ਰਹੇਗਾ, ਆਡੀਓ ਦੇ ਪੱਧਰਾਂ ਦੀ ਪਛਾਣ ਕਰੇਗਾ ਅਤੇ ਜਦੋਂ ਆਡੀਓ ਦਾ ਪੱਧਰ ਘਟੇਗਾ—ਜਿਵੇਂ ਬੋਲਣ ਦੇ ਇੱਕ ਹਿੱਸੇ ਦੇ ਅੰਤ 'ਤੇ—ਤਾਂ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਭੇਜੇਗਾ।

### ਕੰਮ - ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲੋ

1. ਆਪਣੇ ਕੰਪਿਊਟਰ 'ਤੇ ਇੱਕ ਫੋਲਡਰ ਵਿੱਚ ਨਵੀਂ Python ਐਪ ਬਣਾਓ, ਜਿਸਦਾ ਨਾਮ `smart-timer` ਹੋਵੇ ਅਤੇ ਜਿਸ ਵਿੱਚ ਇੱਕੋ ਫ਼ਾਈਲ ਹੋਵੇ, ਜਿਸਦਾ ਨਾਮ `app.py` ਹੋਵੇ, ਨਾਲ ਹੀ ਇੱਕ Python ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਵੀ ਬਣਾਓ।

1. ਸਪੀਚ ਸੇਵਾਵਾਂ ਲਈ Pip ਪੈਕੇਜ ਇੰਸਟਾਲ ਕਰੋ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਸੀਂ ਇਸਨੂੰ ਵਰਚੁਅਲ ਵਾਤਾਵਰਣ ਸਰਗਰਮ ਕਰਕੇ ਟਰਮੀਨਲ ਤੋਂ ਇੰਸਟਾਲ ਕਰ ਰਹੇ ਹੋ।

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ ਜੇ ਤੁਹਾਨੂੰ ਹੇਠ ਲਿਖੀ ਗ਼ਲਤੀ ਆਉਂਦੀ ਹੈ:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > ਤਾਂ ਤੁਹਾਨੂੰ Pip ਨੂੰ ਅੱਪਡੇਟ ਕਰਨਾ ਪਵੇਗਾ। ਇਹ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਕਰੋ, ਫਿਰ ਪੈਕੇਜ ਨੂੰ ਦੁਬਾਰਾ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. ਹੇਠਾਂ ਦਿੱਤੇ ਇੰਪੋਰਟ `app.py` ਫ਼ਾਈਲ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    ਇਹ ਬੋਲੀ ਦੀ ਪਛਾਣ ਕਰਨ ਲਈ ਵਰਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਕੁਝ ਕਲਾਸਾਂ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ।

1. ਕੁਝ ਸੰਰਚਨਾ ਘੋਸ਼ਿਤ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    ਨੂੰ ਬਦਲੋ `<key>` ਆਪਣੀ ਸਪੀਚ ਸੇਵਾ ਦੀ API ਕੁੰਜੀ ਨਾਲ। `<location>` ਨੂੰ ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਬਦਲੋ ਜੋ ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਸਰੋਤ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. ਸਪੀਚ ਰਿਕਗਨਾਈਜ਼ਰ ਬਣਾਉਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. ਸਪੀਚ ਰਿਕਗਨਾਈਜ਼ਰ ਪਿਛੋਕੜ ਵਿੱਚ ਚੱਲਦਾ ਹੈ, ਆਡੀਓ ਸੁਣਦਾ ਹੈ ਅਤੇ ਇਸ ਵਿੱਚ ਮੌਜੂਦ ਕਿਸੇ ਵੀ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਦਾ ਹੈ। ਤੁਸੀਂ ਕਾਲਬੈਕ ਫੰਕਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲਿਖਤ ਪ੍ਰਾਪਤ ਕਰ ਸਕਦੇ ਹੋ—ਇਹ ਉਹ ਫੰਕਸ਼ਨ ਹੁੰਦਾ ਹੈ ਜਿਸਨੂੰ ਤੁਸੀਂ ਪਰਿਭਾਸ਼ਿਤ ਕਰਕੇ ਰਿਕਗਨਾਈਜ਼ਰ ਨੂੰ ਦਿੰਦੇ ਹੋ। ਹਰ ਵਾਰ ਬੋਲੀ ਦੀ ਪਛਾਣ ਹੋਣ 'ਤੇ ਕਾਲਬੈਕ ਬੁਲਾਇਆ ਜਾਂਦਾ ਹੈ। ਕਾਲਬੈਕ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਅਤੇ ਇਸਨੂੰ ਰਿਕਗਨਾਈਜ਼ਰ ਨੂੰ ਦੇਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ, ਅਤੇ ਲਿਖਤ ਨੂੰ ਪ੍ਰੋਸੈਸ ਕਰਨ ਤੇ ਇਸਨੂੰ ਕੰਸੋਲ ਵਿੱਚ ਲਿਖਣ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਵੀ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. ਰਿਕਗਨਾਈਜ਼ਰ ਸਿਰਫ਼ ਉਦੋਂ ਸੁਣਨਾ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ ਜਦੋਂ ਤੁਸੀਂ ਇਸਨੂੰ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ ਸ਼ੁਰੂ ਕਰਦੇ ਹੋ। ਪਛਾਣ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ। ਇਹ ਪਿਛੋਕੜ ਵਿੱਚ ਚੱਲਦਾ ਹੈ, ਇਸ ਲਈ ਐਪਲੀਕੇਸ਼ਨ ਨੂੰ ਚਾਲੂ ਰੱਖਣ ਲਈ ਇਸ ਵਿੱਚ ਇੱਕ ਅਨੰਤ ਲੂਪ ਵੀ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ ਜੋ ਉਡੀਕ ਕਰਦਾ ਰਹੇ।

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ਇਹ ਐਪ ਚਲਾਓ। ਆਪਣੇ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਵਿੱਚ ਬੋਲੋ ਅਤੇ ਲਿਖਤ ਵਿੱਚ ਬਦਲਿਆ ਆਡੀਓ ਕੰਸੋਲ ਵਿੱਚ ਦਿਖਾਈ ਦੇਵੇਗਾ।

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    ਵੱਖ-ਵੱਖ ਕਿਸਮਾਂ ਦੇ ਵਾਕ ਅਜ਼ਮਾਓ, ਨਾਲ ਹੀ ਅਜਿਹੇ ਵਾਕ ਵੀ ਜਿਨ੍ਹਾਂ ਵਿੱਚ ਸ਼ਬਦਾਂ ਦੀ ਆਵਾਜ਼ ਇੱਕੋ ਜਿਹੀ ਹੁੰਦੀ ਹੈ ਪਰ ਅਰਥ ਵੱਖਰੇ ਹੁੰਦੇ ਹਨ। ਉਦਾਹਰਨ ਲਈ, ਜੇ ਤੁਸੀਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਬੋਲ ਰਹੇ ਹੋ, ਤਾਂ ਕਹੋ 'I want to buy two bananas and an apple too', ਅਤੇ ਧਿਆਨ ਦਿਓ ਕਿ ਇਹ ਸ਼ਬਦਾਂ ਦੇ ਸੰਦਰਭ ਦੇ ਆਧਾਰ 'ਤੇ ਸਹੀ to, two ਅਤੇ too ਦੀ ਵਰਤੋਂ ਕਰੇਗਾ, ਸਿਰਫ਼ ਉਨ੍ਹਾਂ ਦੀ ਆਵਾਜ਼ ਦੇ ਆਧਾਰ 'ਤੇ ਨਹੀਂ।

> ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ: [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਬੋਲੀ ਤੋਂ ਲਿਖਤ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲਤਾਪੂਰਵਕ ਚੱਲਿਆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->