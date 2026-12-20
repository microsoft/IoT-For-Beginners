# ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ - Raspberry Pi

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋ

ਟੈਕਸਟ ਨੂੰ REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸਪੀਚ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਤਾਂ ਜੋ ਇੱਕ ਆਡੀਓ ਫ਼ਾਈਲ ਮਿਲੇ ਜਿਸ ਨੂੰ ਤੁਹਾਡੇ IoT ਡਿਵਾਈਸ 'ਤੇ ਚਲਾਇਆ ਜਾ ਸਕੇ। ਬੋਲੀ ਦੀ ਬੇਨਤੀ ਕਰਦੇ ਸਮੇਂ, ਤੁਹਾਨੂੰ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਆਵਾਜ਼ ਦੇਣੀ ਪਵੇਗੀ, ਕਿਉਂਕਿ ਬੋਲੀ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਵਿੱਚ ਬਣਾਈ ਜਾ ਸਕਦੀ ਹੈ।

ਹਰ ਭਾਸ਼ਾ ਵਿੱਚ ਕਈ ਵੱਖ-ਵੱਖ ਆਵਾਜ਼ਾਂ ਉਪਲਬਧ ਹੁੰਦੀਆਂ ਹਨ, ਅਤੇ ਤੁਸੀਂ ਹਰ ਭਾਸ਼ਾ ਲਈ ਸਮਰਥਿਤ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਲੈਣ ਵਾਸਤੇ ਸਪੀਚ ਸੇਵਾ ਨੂੰ REST ਬੇਨਤੀ ਭੇਜ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਇੱਕ ਆਵਾਜ਼ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ।

1. ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨੂੰ ਇਸ ਤੋਂ ਉੱਪਰ ਜੋੜੋ `say` ਕਿਸੇ ਭਾਸ਼ਾ ਲਈ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਦੀ ਬੇਨਤੀ ਕਰਨ ਵਾਲਾ ਫੰਕਸ਼ਨ:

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

    ਇਹ ਕੋਡ ਇੱਕ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ `get_voice` ਹੈ, ਜੋ ਆਵਾਜ਼ਾਂ ਦੀ ਸੂਚੀ ਲੈਣ ਲਈ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਵਰਤੀ ਜਾ ਰਹੀ ਭਾਸ਼ਾ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਪਹਿਲੀ ਆਵਾਜ਼ ਲੱਭਦਾ ਹੈ।

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### ਕੰਮ - ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋ

1. ਇਸ ਦੇ ਹੇਠਾਂ, ਸਪੀਚ ਸੇਵਾਵਾਂ ਤੋਂ ਪ੍ਰਾਪਤ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਆਡੀਓ ਫਾਰਮੈਟ ਲਈ ਇੱਕ constant ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ। ਆਡੀਓ ਦੀ ਬੇਨਤੀ ਕਰਦੇ ਸਮੇਂ, ਤੁਸੀਂ ਕਈ ਵੱਖ-ਵੱਖ ਫਾਰਮੈਟਾਂ ਵਿੱਚੋਂ ਚੋਣ ਕਰ ਸਕਦੇ ਹੋ।

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    ਤੁਸੀਂ ਕਿਹੜਾ ਫਾਰਮੈਟ ਵਰਤ ਸਕਦੇ ਹੋ, ਇਹ ਤੁਹਾਡੇ ਹਾਰਡਵੇਅਰ 'ਤੇ ਨਿਰਭਰ ਕਰਦਾ ਹੈ। ਜੇ ਆਡੀਓ ਚਲਾਉਣ ਵੇਲੇ ਤੁਹਾਨੂੰ `Invalid sample rate` ਗਲਤੀਆਂ ਮਿਲਣ, ਤਾਂ ਇਸਨੂੰ ਕਿਸੇ ਹੋਰ ਮੁੱਲ ਨਾਲ ਬਦਲੋ। ਸਮਰਥਿਤ ਮੁੱਲਾਂ ਦੀ ਸੂਚੀ ਤੁਸੀਂ [Microsoft Docs 'ਤੇ ਟੈਕਸਟ ਤੋਂ ਬੋਲੀ REST API ਦੇ ਦਸਤਾਵੇਜ਼ਾਂ](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ। ਤੁਹਾਨੂੰ `riff` ਫਾਰਮੈਟ ਵਾਲਾ ਆਡੀਓ ਵਰਤਣਾ ਪਵੇਗਾ, ਅਤੇ ਅਜ਼ਮਾਉਣ ਲਈ ਮੁੱਲ ਹਨ `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ਅਤੇ `riff-48khz-16bit-mono-pcm`.

1. ਇਸ ਦੇ ਹੇਠਾਂ, ਇੱਕ ਫੰਕਸ਼ਨ ਘੋਸ਼ਿਤ ਕਰੋ ਜਿਸਦਾ ਨਾਮ `get_speech` ਹੈ, ਜੋ ਸਪੀਚ ਸੇਵਾ REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੇਗਾ:

    ```python
    def get_speech(text):
    ```

1. ਵਿੱਚ `get_speech` ਫੰਕਸ਼ਨ, ਕਾਲ ਕਰਨ ਲਈ URL ਅਤੇ ਭੇਜਣ ਲਈ headers ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ਇਹ headers ਸੈੱਟ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਬਣਾਇਆ ਗਿਆ access token ਵਰਤਿਆ ਜਾਵੇ, ਸਮੱਗਰੀ ਨੂੰ SSML ਵਜੋਂ ਸੈੱਟ ਕਰਦਾ ਹੈ ਅਤੇ ਲੋੜੀਂਦਾ ਆਡੀਓ ਫਾਰਮੈਟ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ।

1. ਇਸ ਦੇ ਹੇਠਾਂ, REST API ਨੂੰ ਭੇਜਣ ਲਈ SSML ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ਇਹ SSML, ਬਦਲੇ ਜਾਣ ਵਾਲੇ ਟੈਕਸਟ ਦੇ ਨਾਲ ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ ਅਤੇ ਆਵਾਜ਼ ਸੈੱਟ ਕਰਦਾ ਹੈ।

1. ਅੰਤ ਵਿੱਚ, REST ਬੇਨਤੀ ਕਰਨ ਅਤੇ ਬਾਈਨਰੀ ਆਡੀਓ ਡੇਟਾ ਵਾਪਸ ਕਰਨ ਲਈ ਇਸ ਫੰਕਸ਼ਨ ਵਿੱਚ ਕੋਡ ਜੋੜੋ:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### ਕੰਮ - ਆਡੀਓ ਚਲਾਓ

1. ਇਸ ਦੇ ਹੇਠਾਂ `get_speech` ਫੰਕਸ਼ਨ, REST API ਕਾਲ ਤੋਂ ਵਾਪਸ ਮਿਲਿਆ ਆਡੀਓ ਚਲਾਉਣ ਲਈ ਇੱਕ ਨਵਾਂ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```python
    def play_speech(speech):
    ```

1. ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ ਦਿੱਤਾ ਗਿਆ `speech` REST API ਤੋਂ ਵਾਪਸ ਮਿਲਿਆ ਬਾਈਨਰੀ ਆਡੀਓ ਡੇਟਾ ਹੋਵੇਗਾ। ਇਸਨੂੰ wave ਫ਼ਾਈਲ ਵਜੋਂ ਖੋਲ੍ਹਣ ਅਤੇ ਆਡੀਓ ਚਲਾਉਣ ਲਈ PyAudio ਨੂੰ ਦੇਣ ਵਾਸਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਵਰਤੋ:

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

    ਇਹ ਕੋਡ PyAudio ਸਟ੍ਰੀਮ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ, ਬਿਲਕੁਲ ਆਡੀਓ ਕੈਪਚਰ ਕਰਨ ਵਾਂਗ। ਇੱਥੇ ਫ਼ਰਕ ਇਹ ਹੈ ਕਿ ਸਟ੍ਰੀਮ ਨੂੰ ਆਉਟਪੁੱਟ ਸਟ੍ਰੀਮ ਵਜੋਂ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਆਡੀਓ ਡੇਟਾ ਤੋਂ ਡੇਟਾ ਪੜ੍ਹ ਕੇ ਸਟ੍ਰੀਮ ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `say` ਫੰਕਸ਼ਨ ਨੂੰ ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    ਇਹ ਕੋਡ ਟੈਕਸਟ ਨੂੰ ਬਾਈਨਰੀ ਆਡੀਓ ਡੇਟਾ ਵਜੋਂ ਬੋਲੀ ਵਿੱਚ ਬਦਲਦਾ ਹੈ ਅਤੇ ਆਡੀਓ ਚਲਾਉਂਦਾ ਹੈ।

1. ਐਪ ਚਲਾਓ ਅਤੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਫੰਕਸ਼ਨ ਐਪ ਵੀ ਚੱਲ ਰਹੀ ਹੈ। ਕੁਝ ਟਾਈਮਰ ਸੈੱਟ ਕਰੋ; ਤੁਸੀਂ ਬੋਲੀ ਵਿੱਚ ਜਵਾਬ ਸੁਣੋਗੇ ਕਿ ਤੁਹਾਡਾ ਟਾਈਮਰ ਸੈੱਟ ਹੋ ਗਿਆ ਹੈ, ਅਤੇ ਫਿਰ ਟਾਈਮਰ ਪੂਰਾ ਹੋਣ 'ਤੇ ਇੱਕ ਹੋਰ ਬੋਲਿਆ ਹੋਇਆ ਜਵਾਬ ਸੁਣੋਗੇ।

    ਜੇ ਤੁਹਾਨੂੰ `Invalid sample rate` ਗਲਤੀਆਂ ਮਿਲਣ, ਤਾਂ `playback_format` ਨੂੰ ਉੱਪਰ ਦੱਸੇ ਅਨੁਸਾਰ ਬਦਲੋ।

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ਫੋਲਡਰ।

😀 ਤੁਹਾਡਾ ਟਾਈਮਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->