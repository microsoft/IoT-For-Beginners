# 텍스트 음성 변환 - 가상 IoT 장치

이번 강의에서는 Speech 서비스로 텍스트를 음성으로 변환하는 코드를 작성합니다.

## 텍스트를 음성으로 변환하기

지난 강의에서 음성을 텍스트로 변환하는 데 사용한 Speech Services SDK는 텍스트를 다시 음성으로 변환하는 데에도 사용할 수 있습니다. 음성을 요청할 때는 사용할 음성을 지정해야 합니다. 다양한 음성으로 음성을 생성할 수 있기 때문입니다.

각 언어는 여러 음성을 지원하며, Speech Services SDK에서 언어별 지원 음성 목록을 확인할 수 있습니다.

### 과제 - 텍스트를 음성으로 변환하기

1. 다음 `smart-timer` 프로젝트를 VS Code에서 열고 터미널에 가상 환경이 로드되어 있는지 확인합니다.

1. 다음 `SpeechSynthesizer` 를 `azure.cognitiveservices.speech` 패키지에서 가져와 기존 import에 추가합니다:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. 다음 `say` 함수 위에 음성 합성기와 함께 사용할 음성 구성을 만듭니다:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    이 구성은 인식기에서 사용한 것과 동일한 API 키, 위치 및 언어를 사용합니다.

1. 그 아래에 다음 코드를 추가하여 음성을 가져오고 음성 구성에 설정합니다:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    이 코드는 사용 가능한 모든 음성 목록을 가져온 다음, 사용 중인 언어와 일치하는 첫 번째 음성을 찾습니다.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. 다음 `say` 함수의 내용을 업데이트하여 응답용 SSML을 생성합니다:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. 그 아래에서 음성 인식을 중지하고 SSML을 음성으로 출력한 다음, 음성 인식을 다시 시작합니다:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    타이머 시작 알림이 감지되어 LUIS로 전송되고 새 타이머를 설정하라는 요청으로 해석될 가능성을 방지하기 위해, 텍스트가 음성으로 출력되는 동안 인식을 중지합니다.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. 앱을 실행하고 함수 앱도 실행 중인지 확인합니다. 타이머를 몇 개 설정하면 타이머가 설정되었다는 음성 응답을 들을 수 있으며, 타이머가 완료되면 또 다른 음성 응답을 들을 수 있습니다.

> 💁 이 코드는 [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) 폴더에서 확인할 수 있습니다.

😀 타이머 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->