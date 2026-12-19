# 음성을 텍스트로 변환 - Raspberry Pi

이 단원에서는 음성 서비스를 사용하여 캡처한 오디오의 음성을 텍스트로 변환하는 코드를 작성합니다.

## 음성을 음성 서비스로 보내기

REST API를 사용하여 음성을 음성 서비스로 보낼 수 있습니다. 음성 서비스를 사용하려면 먼저 액세스 토큰을 요청한 다음, 해당 토큰을 사용하여 REST API에 액세스해야 합니다. 이 액세스 토큰은 10분 후에 만료되므로, 코드에서 토큰이 항상 최신 상태로 유지되도록 정기적으로 요청해야 합니다.

### 작업 - 액세스 토큰 가져오기

1. 다음 `smart-timer` 프로젝트를 Raspberry Pi에서 여세요.

1. 다음 `play_audio` 함수를 삭제하세요. 말한 내용을 다시 들려주는 스마트 타이머가 필요하지 않으므로 이제 이 함수는 필요하지 않습니다.

1. 다음 import 문을 `app.py` 파일의 맨 위에 추가하세요:

    ```python
    import requests
    ```

1. 다음 코드를 `while True` 루프 위에 추가하여 음성 서비스에 대한 몇 가지 설정을 선언하세요:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    를 `<key>` 음성 서비스 리소스의 API 키로 바꾸세요. `<location>` 는 음성 서비스 리소스를 만들 때 사용한 위치로 바꾸세요.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. 그 아래에 다음 함수를 추가하여 액세스 토큰을 가져오세요:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    이 함수는 토큰 발급 엔드포인트를 호출하고 API 키를 헤더로 전달합니다. 이 호출은 음성 서비스 API를 호출하는 데 사용할 수 있는 액세스 토큰을 반환합니다.

1. 그 아래에 REST API를 사용하여 캡처한 오디오의 음성을 텍스트로 변환하는 함수를 선언하세요:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. 이 함수 안에서 REST API URL과 헤더를 설정하세요:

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

    이 코드는 음성 서비스 리소스의 위치를 사용해 URL을 구성합니다. 그런 다음 헤더에 `get_access_token` 함수에서 가져온 액세스 토큰과 오디오 캡처에 사용된 샘플링 레이트를 채웁니다. 마지막으로 오디오의 언어가 포함된 URL과 함께 전달할 몇 가지 매개변수를 정의합니다.

1. 그 아래에 다음 코드를 추가하여 REST API를 호출하고 텍스트를 가져오세요:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    이 코드는 URL을 호출하고 응답으로 받은 JSON 값을 디코딩합니다. 응답의 `RecognitionStatus` 값은 호출을 통해 음성을 텍스트로 성공적으로 추출했는지를 나타냅니다. 이 값이 `Success` 이면 함수에서 텍스트를 반환하고, 그렇지 않으면 빈 문자열을 반환합니다.

1. 루프 `while True:` 위에, 음성-텍스트 변환 서비스에서 반환된 텍스트를 처리하는 함수를 정의하세요. 지금은 이 함수에서 텍스트를 콘솔에 출력하기만 합니다.

    ```python
    def process_text(text):
        print(text)
    ```

1. 마지막으로 `play_audio` 루프 안의 호출을 `while True` 함수를 호출하도록 바꾸고, 텍스트를 `convert_speech_to_text` 함수에 전달하세요: `process_text` 함수를 호출하도록 바꾸세요:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. 코드를 실행하세요. 버튼을 누르고 마이크에 대고 말하세요. 말을 마치면 버튼에서 손을 떼세요. 그러면 오디오가 텍스트로 변환되어 콘솔에 출력됩니다.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    다양한 문장을 말해 보세요. 발음은 같지만 뜻이 다른 단어가 포함된 문장도 말해 보세요. 예를 들어 영어로 말하는 경우, 'I want to buy two bananas and an apple too'라고 말하고, 단어의 소리만이 아니라 문맥을 바탕으로 올바른 to, two, too를 선택하는지 확인하세요.

> 💁 이 코드는 [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) 폴더에서 찾을 수 있습니다.

😀 음성을 텍스트로 변환하는 프로그램이 성공적으로 실행되었습니다!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->