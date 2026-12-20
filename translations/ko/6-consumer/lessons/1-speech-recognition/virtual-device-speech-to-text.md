# 음성-텍스트 변환 - 가상 IoT 장치

이 단원에서는 음성 서비스를 사용해 마이크에서 캡처한 음성을 텍스트로 변환하는 코드를 작성합니다.

## 음성을 텍스트로 변환

Windows, Linux 및 macOS에서는 음성 서비스 Python SDK를 사용하여 마이크의 소리를 듣고 감지된 음성을 텍스트로 변환할 수 있습니다. SDK는 계속해서 소리를 듣고 오디오 수준을 감지하다가, 음성 구간이 끝나는 것처럼 오디오 수준이 낮아지면 해당 음성을 텍스트로 변환하도록 전송합니다.

### 작업 - 음성을 텍스트로 변환

1. 컴퓨터에서 새 Python 앱을 만들고, 다음 폴더에 `smart-timer` 단일 파일 `app.py` 과 Python 가상 환경을 만듭니다.

1. 음성 서비스용 Pip 패키지를 설치합니다. 가상 환경을 활성화한 터미널에서 설치해야 합니다.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ 다음 오류가 발생하면:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pip를 업데이트해야 합니다. 다음 명령을 실행한 다음 패키지를 다시 설치해 보세요
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 다음 import 문을 `app.py` 파일에 추가합니다:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    이 코드는 음성을 인식하는 데 사용되는 몇 가지 클래스를 가져옵니다.

1. 다음 코드를 추가하여 몇 가지 설정을 선언합니다:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    다음으로 바꿉니다 `<key>` 음성 서비스의 API 키. 다음을 바꿉니다 `<location>` 음성 서비스 리소스를 만들 때 사용한 위치로 바꿉니다.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. 다음 코드를 추가하여 음성 인식기를 만듭니다:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. 음성 인식기는 백그라운드 스레드에서 실행되며 오디오를 듣고 그 안의 음성을 텍스트로 변환합니다. 콜백 함수를 사용해 텍스트를 가져올 수 있습니다. 콜백 함수는 직접 정의하여 인식기에 전달하는 함수입니다. 음성이 감지될 때마다 콜백이 호출됩니다. 다음 코드를 추가하여 콜백을 정의하고 인식기에 전달한 다음, 텍스트를 처리해 콘솔에 출력하는 함수를 정의합니다:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. 인식기는 명시적으로 시작해야만 듣기 시작합니다. 다음 코드를 추가하여 음성 인식을 시작합니다. 이 작업은 백그라운드에서 실행되므로 애플리케이션이 계속 실행되도록 무한 루프에서 대기해야 합니다.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. 이 앱을 실행합니다. 마이크에 대고 말하면 텍스트로 변환된 음성이 콘솔에 출력됩니다.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    다양한 유형의 문장을 말해 보고, 소리는 같지만 의미가 다른 단어가 포함된 문장도 말해 보세요. 예를 들어 영어로 말한다면 'I want to buy two bananas and an apple too'라고 말해 보세요. 단어의 소리만이 아니라 문맥에 따라 올바른 to, two, too가 사용되는 것을 확인할 수 있습니다.

> 💁 이 코드는 다음에서 찾을 수 있습니다: [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) 폴더.

😀 음성을 텍스트로 변환하는 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->