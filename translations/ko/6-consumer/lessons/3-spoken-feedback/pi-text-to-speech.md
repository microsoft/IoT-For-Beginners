# 텍스트 음성 변환 - Raspberry Pi

이 단원에서는 음성 서비스를 사용해 텍스트를 음성으로 변환하는 코드를 작성합니다.

## 음성 서비스를 사용해 텍스트를 음성으로 변환하기

REST API를 사용해 텍스트를 음성 서비스로 보내면 IoT 장치에서 재생할 수 있는 오디오 파일을 받을 수 있습니다. 음성을 요청할 때는 사용할 음성을 지정해야 합니다. 다양한 음성으로 음성을 생성할 수 있기 때문입니다.

각 언어는 여러 음성을 지원하며, 음성 서비스에 REST 요청을 보내 각 언어에서 지원되는 음성 목록을 가져올 수 있습니다.

### 작업 - 음성 가져오기

1. 다음 `smart-timer` 프로젝트를 VS Code에서 엽니다.

1. 다음 코드를 `say` 함수 위에 추가하여 언어의 음성 목록을 요청합니다:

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

    이 코드는 `get_voice` 라는 함수를 정의합니다. 이 함수는 음성 서비스를 사용해 음성 목록을 가져온 다음, 사용 중인 언어와 일치하는 첫 번째 음성을 찾습니다.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### 작업 - 텍스트를 음성으로 변환하기

1. 그 아래에 음성 서비스에서 가져올 오디오 형식의 상수를 정의합니다. 오디오를 요청할 때는 다양한 형식을 선택할 수 있습니다.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    사용할 수 있는 형식은 하드웨어에 따라 다릅니다. 오디오 재생 중 `Invalid sample rate` 오류가 발생하면 다른 값으로 변경하세요. 지원되는 값의 목록은 [Microsoft Docs의 텍스트 음성 변환 REST API 설명서](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)에서 확인할 수 있습니다. 다음 `riff` 오디오 형식을 사용해야 하며, 시도해 볼 값은 `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` 및 `riff-48khz-16bit-mono-pcm`.

1. 그 아래에 `get_speech` 라는 함수를 선언합니다. 이 함수는 음성 서비스 REST API를 사용해 텍스트를 음성으로 변환합니다:

    ```python
    def get_speech(text):
    ```

1. 함수에서 `get_speech` 호출할 URL과 전달할 헤더를 정의합니다:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    이 코드는 생성된 액세스 토큰을 사용하도록 헤더를 설정하고, 콘텐츠 유형을 SSML로 지정하며, 필요한 오디오 형식을 정의합니다.

1. 그 아래에 REST API로 보낼 SSML을 정의합니다:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    이 SSML은 변환할 텍스트와 함께 사용할 언어 및 음성을 지정합니다.

1. 마지막으로 이 함수에 REST 요청을 수행하고 바이너리 오디오 데이터를 반환하는 코드를 추가합니다:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### 작업 - 오디오 재생하기

1. 아래에서 `get_speech` 함수를 정의하고, REST API 호출에서 반환된 오디오를 재생하는 새 함수를 추가합니다:

    ```python
    def play_speech(speech):
    ```

1. 이 `speech` 함수에 전달되는 값은 REST API에서 반환된 바이너리 오디오 데이터입니다. 다음 코드를 사용해 이 데이터를 웨이브 파일로 열고 PyAudio에 전달하여 오디오를 재생합니다:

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

    이 코드는 오디오를 캡처할 때와 마찬가지로 PyAudio 스트림을 사용합니다. 여기서는 스트림이 출력 스트림으로 설정되고, 오디오 데이터에서 읽은 데이터가 스트림으로 전송된다는 점이 다릅니다.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. 다음과 같이 `say` 함수의 내용을 바꿉니다:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    이 코드는 텍스트를 바이너리 오디오 데이터로 변환하고 오디오를 재생합니다.

1. 앱을 실행하고 함수 앱도 실행 중인지 확인합니다. 타이머를 몇 개 설정하면 타이머가 설정되었다는 음성 응답이 들리고, 타이머가 완료되면 또 다른 음성 응답이 들립니다.

    오류가 `Invalid sample rate` 발생하면 위에서 설명한 대로 `playback_format` 를 변경하세요.

> 이 코드는 [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) 폴더에서 찾을 수 있습니다.

😀 타이머 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->