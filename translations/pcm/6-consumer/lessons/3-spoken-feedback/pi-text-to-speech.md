# Text go speech - Raspberry Pi

For dis part of lesson, you go write code wey go change text to speech using speech service.

## Change text to speech using speech service

You fit send di text go speech service using REST API make you get speech as audio file wey your IoT device fit play back. When you request speech, you need provide di voice wey you wan use, bikos dem fit generate speech with plenty different voices.

Each language get plenty different voices, and you fit make REST request to speech service make you get list of voices wey each language support.

### Task - get one voice

1. Open di `smart-timer` project for VS Code.

1. Add dis code above di `say` function to request list of voices for one language:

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

    Dis code define one function wey dem call `get_voice` wey dey use speech service to get list of voices. E come find di first voice wey match di language wey dem dey use.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Task - change text to speech

1. For under dis, define one constant for di audio format wey you wan get from speech services. When you request audio, you fit choose from plenty different formats.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Di format wey you fit use depend on your hardware. If you get `Invalid sample rate` errors when you dey play di audio, change am to another value. You fit find list of values wey dem support for di [Text to speech REST API documentation for Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). You go need use `riff` audio format, and di values wey you fit try na `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` and `riff-48khz-16bit-mono-pcm`.

1. For under dis, declare one function wey dem call `get_speech` wey go change text to speech using speech service REST API:

    ```python
    def get_speech(text):
    ```

1. For di `get_speech` function, define di URL wey you go call and di headers wey you go pass:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Dis one set di headers to use generated access token, set di content to SSML, and define di audio format wey you need.

1. For under dis, define di SSML wey you go send to REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Dis SSML set di language and voice wey you go use, together with di text wey you wan change.

1. Lastly, add code for dis function to make REST request and return di binary audio data:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Task - play di audio

1. Under di `get_speech` function, define one new function to play di audio wey REST API call return:

    ```python
    def play_speech(speech):
    ```

1. Di `speech` wey dem pass to dis function go be di binary audio data wey REST API return. Use dis code to open am as wave file and pass am to PyAudio to play di audio:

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

    Dis code dey use PyAudio stream, just like when you dey capture audio. Di difference na say dem set di stream as output stream, and dem dey read data from di audio data and push am go di stream.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Change di contents of di `say` function to dis one:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Dis code dey change di text to speech as binary audio data, and e dey play di audio.

1. Run di app, and make sure say di function app dey run too. Set some timers, and you go hear spoken reply wey talk say dem don set your timer, then another spoken reply when di timer don finish.

    If you get `Invalid sample rate` errors, change di `playback_format` as dem describe am above.

> 💁 You fit find dis code for di [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) folder.

😀 Your timer program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->