# 음성 번역 - Raspberry Pi

이 단원에서는 번역 서비스를 사용해 텍스트를 번역하는 코드를 작성합니다.

## 번역 서비스를 사용해 텍스트를 음성으로 변환하기

음성 서비스 REST API는 직접 번역을 지원하지 않습니다. 대신 번역 서비스를 사용해 음성-텍스트 변환 서비스에서 생성된 텍스트와 음성 응답의 텍스트를 번역할 수 있습니다. 이 서비스에는 텍스트를 번역하는 데 사용할 수 있는 REST API가 있습니다.

### 작업 - 번역 리소스를 사용해 텍스트 번역하기

1. 스마트 타이머에는 두 가지 언어가 설정됩니다. LUIS를 학습하는 데 사용한 서버 언어 ((이 언어는 사용자에게 말할 메시지를 만드는 데도 사용됩니다))와 사용자가 사용하는 언어입니다. 다음 `language` 변수를 사용자가 사용할 언어로 업데이트하고, 다음이라는 새 변수를 추가하세요: `server_language` LUIS를 학습하는 데 사용한 언어

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    다음을 바꾸세요 `<user language>` 말할 언어의 로캘 이름으로 바꾸세요. 예를 들어 `fr-FR` 프랑스어의 경우 `zn-HK` 광둥어의 경우입니다.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ko/bing-translate.348aa796d6efe2a9.webp)

1. 번역기 API 키를 다음 항목 아래에 추가하세요 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    다음을 바꾸세요 `<key>` 번역 서비스 리소스의 API 키로 바꾸세요.

1. 다음 항목 위에서 `say` 함수에서 `translate_text` 서버 언어의 텍스트를 사용자 언어로 번역하는 함수를 정의하세요:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    원본 언어와 대상 언어가 이 함수에 전달됩니다. 음성을 인식할 때는 앱에서 사용자 언어를 서버 언어로 변환해야 하고, 음성 피드백을 제공할 때는 서버 언어를 사용자 언어로 변환해야 합니다.

1. 이 함수 안에서 REST API 호출에 사용할 URL과 헤더를 정의하세요:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    이 API의 URL은 위치에 따라 달라지지 않습니다. 대신 위치는 헤더로 전달됩니다. API 키를 직접 사용하므로 음성 서비스와 달리 토큰 발급 API에서 액세스 토큰을 가져올 필요가 없습니다.

1. 그 아래에서 호출에 사용할 매개변수와 본문을 정의하세요:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    다음은 `params` API 호출에 전달할 매개변수를 정의하며, 원본 언어와 대상 언어를 전달합니다. 이 호출은 `from` 언어의 텍스트를 `to` 언어로 번역합니다.

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. REST API를 호출하고 응답을 가져오세요:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    응답은 번역이 들어 있는 항목 하나를 포함하는 JSON 배열입니다. 이 항목에는 본문에 전달된 모든 항목의 번역이 배열로 들어 있습니다.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. 다음을 반환하세요 `test` 배열의 첫 번째 항목에 있는 첫 번째 번역의 속성:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 다음을 업데이트하세요 `while True` 사용자 언어에서 서버 언어로 호출에서 가져온 텍스트를 번역하도록 `convert_speech_to_text` 루프를 수정하세요:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    이 코드는 텍스트의 원문과 번역문도 콘솔에 출력합니다.

1. 다음을 업데이트하세요 `say` 서버 언어의 텍스트를 사용자 언어로 번역하도록

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    함수를 수정하세요: 이 코드는 텍스트의 원문과 번역문도 콘솔에 출력합니다.

1. 코드를 실행하세요. 함수 앱이 실행 중인지 확인한 다음, 직접 해당 언어로 말하거나 번역 앱을 사용해 사용자 언어로 타이머를 요청하세요.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 언어마다 표현 방식이 다르기 때문에 LUIS에 제공한 예시와 조금 다른 번역이 나올 수 있습니다. 이 경우 LUIS에 예시를 더 추가하고, 모델을 다시 학습한 다음 다시 게시하세요.

> 이 코드는 다음에서 찾을 수 있습니다 [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) 폴더.

😀 다국어 타이머 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->