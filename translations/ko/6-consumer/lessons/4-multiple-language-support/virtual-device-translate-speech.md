# 음성 번역 - 가상 IoT 장치

이 단원에서는 음성 서비스를 사용해 음성을 텍스트로 변환한 다음 음성을 번역하는 코드를 작성하고, 이어서 Translator 서비스를 사용해 텍스트를 번역한 후 음성 응답을 생성합니다.

## 음성 서비스를 사용하여 음성 번역하기

음성 서비스는 음성을 받아 같은 언어의 텍스트로 변환할 뿐만 아니라, 결과를 다른 언어로 번역할 수도 있습니다.

### 작업 - 음성 서비스를 사용하여 음성 번역하기

1. 다음을 엽니다 `smart-timer` VS Code에서 프로젝트를 열고, 터미널에 가상 환경이 로드되어 있는지 확인합니다.

1. 기존 import 문 아래에 다음 import 문을 추가합니다.

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    이 코드는 음성 번역에 사용되는 클래스를 가져오고, `requests` 이 단원 뒷부분에서 Translator 서비스를 호출하는 데 사용할 라이브러리를 가져옵니다.

1. 스마트 타이머에는 2개의 언어가 설정됩니다. 하나는 LUIS를 학습시키는 데 사용한 서버의 언어이며, (이 언어는 사용자에게 말할 메시지를 만드는 데도 사용됩니다), 다른 하나는 사용자가 말하는 언어입니다. 다음을 업데이트하여 `language` 변수가 사용자가 말할 언어를 나타내도록 하고, LUIS를 학습시키는 데 사용한 언어를 나타내는 새 변수를 `server_language` 추가합니다.

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    다음을 바꿉니다 `<user language>` 말할 언어의 로캘 이름으로 바꿉니다. 예를 들어 `fr-FR` 프랑스어의 경우 `zn-HK` 또는 광둥어의 경우입니다.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ko/bing-translate.348aa796d6efe2a9.webp)

1. 다음 항목을 `recognizer_config` 과 `recognizer` 다음 선언으로 바꿉니다.

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    이 코드는 사용자 언어의 음성을 인식하고 사용자 및 서버 언어로 번역을 생성하도록 번역 구성을 만듭니다. 그런 다음 이 구성을 사용해 번역 인식기를 만듭니다. 번역 인식기는 음성 인식 결과를 여러 언어로 번역할 수 있는 음성 인식기입니다.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. 다음을 업데이트하여 `recognized` 함수의 전체 내용을 다음 코드로 바꿉니다.

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    이 코드는 인식된 이벤트가 음성 번역으로 인해 발생했는지 확인합니다 (음성이 인식되었지만 번역되지 않은 경우처럼 다른 상황에서도 이 이벤트가 발생할 수 있습니다). 음성이 번역되었다면 `args.result.translations` 서버 언어와 일치하는 번역이 있는 사전 항목을 찾습니다.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. 이 코드를 실행하여 번역을 테스트합니다. 함수 앱이 실행 중인지 확인하고, 직접 해당 언어로 말하거나 번역 앱을 사용하여 사용자 언어로 타이머를 요청합니다.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Translator 서비스를 사용하여 텍스트 번역하기

음성 서비스는 텍스트를 다시 음성으로 번역하는 기능을 지원하지 않으므로 Translator 서비스를 사용하여 텍스트를 번역할 수 있습니다. 이 서비스에는 텍스트 번역에 사용할 수 있는 REST API가 있습니다.

### 작업 - Translator 리소스를 사용하여 텍스트 번역하기

1. 다음 아래에 Translator API 키를 추가합니다 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    다음을 바꿉니다 `<key>` Translator 서비스 리소스의 API 키로 바꿉니다.

1. 다음 위에 `say` 함수에서 서버 언어의 텍스트를 사용자 언어로 번역하는 `translate_text` 함수를 정의합니다.

    ```python
    def translate_text(text):
    ```

1. 이 함수 안에서 REST API 호출에 사용할 URL과 헤더를 정의합니다.

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    이 API의 URL은 위치에 따라 달라지지 않습니다. 대신 위치를 헤더에 전달합니다. API 키를 직접 사용하므로 음성 서비스와 달리 토큰 발급 API에서 액세스 토큰을 가져올 필요가 없습니다.

1. 그 아래에 호출에 필요한 매개변수와 본문을 정의합니다.

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    다음은 `params` API 호출에 전달할 매개변수를 정의하며, 원본 언어와 대상 언어를 전달합니다. 이 호출은 `from` 언어의 텍스트를 `to` 언어로 번역합니다.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API를 호출하고 응답을 가져옵니다.

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    응답은 JSON 배열이며, 번역이 포함된 항목 하나가 들어 있습니다. 이 항목에는 본문에서 전달한 모든 항목의 번역이 배열로 들어 있습니다.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. 다음을 반환합니다 `test` 배열의 첫 번째 항목에서 첫 번째 번역의 속성입니다.

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 다음을 업데이트하여 `say` SSML을 생성하기 전에 말할 텍스트를 번역하도록 합니다.

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    이 코드는 텍스트의 원본과 번역본도 콘솔에 출력합니다.

1. 코드를 실행합니다. 함수 앱이 실행 중인지 확인하고, 직접 해당 언어로 말하거나 번역 앱을 사용하여 사용자 언어로 타이머를 요청합니다.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 언어마다 표현 방식이 다르기 때문에 LUIS에 제공한 예제와 약간 다른 번역이 생성될 수 있습니다. 이 경우 LUIS에 예제를 더 추가하고 모델을 다시 학습시킨 다음 다시 게시합니다.

> 💁 이 코드는 다음 위치에서 확인할 수 있습니다 [코드/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) 폴더입니다.

😀 다국어 타이머 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->