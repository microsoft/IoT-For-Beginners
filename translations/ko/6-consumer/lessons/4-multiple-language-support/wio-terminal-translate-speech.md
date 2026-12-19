# 음성 번역 - Wio Terminal

이 단원에서는 Translator 서비스를 사용해 텍스트를 번역하는 코드를 작성합니다.

## Translator 서비스를 사용해 텍스트를 음성으로 변환하기

음성 서비스 REST API는 직접 번역을 지원하지 않습니다. 대신 Translator 서비스를 사용해 음성-텍스트 변환 서비스에서 생성된 텍스트와 음성 응답의 텍스트를 번역할 수 있습니다. 이 서비스에는 텍스트를 번역하는 데 사용할 수 있는 REST API가 있지만, 더 쉽게 사용할 수 있도록 함수 앱에 또 다른 HTTP 트리거를 만들어 이 API를 래핑합니다.

### 작업 - 텍스트를 번역하는 서버리스 함수 만들기

1. 다음 `smart-timer-trigger` 프로젝트를 VS Code에서 열고 가상 환경이 활성화된 터미널을 여세요. 활성화되어 있지 않다면 터미널을 종료한 후 다시 만드세요.

1. 파일을 `local.settings.json` 열고 Translator API 키와 위치 설정을 추가하세요:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    을 `<key>` Translator 서비스 리소스의 API 키로 바꾸세요. 을 `<location>` Translator 서비스 리소스를 만들 때 사용한 위치로 바꾸세요.

1. 라는 새 HTTP 트리거를 이 앱에 추가하세요 `translate-text` 함수 앱 프로젝트의 루트 폴더에서 VS Code 터미널을 열고 다음 명령을 실행하세요:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    라는 HTTP 트리거가 생성됩니다 `translate-text`.

1. 다음 파일의 내용을 `__init__.py` 가 있는 `translate-text` 폴더에서 다음 코드로 바꾸세요:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    이 코드는 HTTP 요청에서 텍스트와 언어를 추출합니다. 그런 다음 언어를 URL 매개변수로, 번역할 텍스트를 본문으로 전달해 Translator REST API에 요청을 보냅니다. 마지막으로 번역 결과를 반환합니다.

1. 함수 앱을 로컬에서 실행하세요. 그런 다음 curl 같은 도구를 사용해 이전에 테스트한 `text-to-timer` HTTP 트리거와 같은 방식으로 호출할 수 있습니다. 번역할 텍스트와 언어를 JSON 본문으로 전달해야 합니다:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    이 예제에서는 *30초 타이머 설정* 을 프랑스어에서 미국 영어로 번역합니다. 그러면 다음을 반환합니다: *30초 타이머 설정*.

> 💁 이 코드는 [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) 폴더에서 찾을 수 있습니다.

### 작업 - Translator 함수를 사용해 텍스트 번역하기

1. 다음 `smart-timer` 프로젝트가 아직 열려 있지 않다면 VS Code에서 여세요.

1. 스마트 타이머에는 두 가지 언어가 설정됩니다. 하나는 LUIS를 학습시키는 데 사용된 서버의 언어이고 (같은 언어가 사용자에게 말할 메시지를 만드는 데에도 사용됩니다)다른 하나는 사용자가 사용하는 언어입니다. 다음을 업데이트하세요 `LANGUAGE` 상수를 `config.h` 헤더 파일에서 사용자가 말할 언어로 설정하고, LUIS를 학습시키는 데 사용된 언어를 위한 새 상수 `SERVER_LANGUAGE` 를 추가하세요:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    을 `<user language>` 사용자가 말할 언어의 로캘 이름으로 바꾸세요. 예를 들면 `fr-FR` 은 프랑스어, `zn-HK` 은 광둥어입니다.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ko/bing-translate.348aa796d6efe2a9.webp)

1. 아래에 Translator API 키와 위치를 추가하세요 `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    을 `<KEY>` Translator 서비스 리소스의 API 키로 바꾸세요. 을 `<LOCATION>` Translator 서비스 리소스를 만들 때 사용한 위치로 바꾸세요.

1. 아래에 Translator 트리거 URL을 추가하세요 `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    을 `<URL>` 함수 앱의 `translate-text` HTTP 트리거 URL로 바꾸세요. 이 URL은 `TEXT_TO_TIMER_FUNCTION_URL`의 값과 같지만 함수 이름이 `translate-text` 대신 `text-to-timer`.

1. 폴더에 새 파일을 추가하고 파일 이름을 `src` 로 지정하세요 `text_translator.h`.

1. 새 `text_translator.h` 헤더 파일에는 텍스트를 번역하는 클래스가 들어갑니다. 이 파일에 다음 내용을 추가해 클래스를 선언하세요:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    다음을 선언합니다: `TextTranslator` 클래스와 이 클래스의 인스턴스를 선언합니다. 이 클래스에는 WiFi 클라이언트를 위한 필드 하나가 있습니다.

1. 이 클래스의 `public` 섹션에 텍스트를 번역하는 메서드를 추가하세요:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    이 메서드는 번역할 원본 언어와 대상 언어를 받습니다. 음성을 처리할 때는 사용자 언어에서 LUIS 서버 언어로 번역하고, 응답을 전달할 때는 LUIS 서버 언어에서 사용자 언어로 번역합니다.

1. 이 메서드에 번역할 텍스트와 언어가 포함된 JSON 본문을 만드는 코드를 추가하세요:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. 그 아래에 본문을 서버리스 함수 앱으로 보내는 다음 코드를 추가하세요:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 그다음 응답을 가져오는 코드를 추가하세요:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. 마지막으로 연결을 닫고 번역된 텍스트를 반환하는 코드를 추가하세요:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### 작업 - 인식된 음성과 응답 번역하기

1. 파일을 `main.cpp` 여세요.

1. 파일 맨 위에 `TextTranslator` 클래스 헤더 파일을 위한 include 지시문을 추가하세요:

    ```cpp
    #include "text_translator.h"
    ```

1. 타이머가 설정되거나 만료될 때 안내하는 텍스트를 번역해야 합니다. 이렇게 하려면 `say` 함수의 첫 번째 줄에 다음 내용을 추가하세요:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    이 코드는 텍스트를 사용자의 언어로 번역합니다.

1. 함수에서 `processAudio` 캡처된 오디오의 텍스트는 `String text = speechToText.convertSpeechToText();` 호출을 통해 가져옵니다. 이 호출 다음에 텍스트를 번역하세요:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    이 코드는 텍스트를 사용자의 언어에서 서버에서 사용되는 언어로 번역합니다.

1. 이 코드를 빌드해 Wio Terminal에 업로드한 다음 시리얼 모니터에서 테스트하세요. 시리얼 모니터에 `Ready` 가 표시되면 C 버튼을 누르세요 (전원 스위치에 가장 가까운 왼쪽 버튼)을 누르고 말하세요. 함수 앱이 실행 중인지 확인한 다음, 직접 해당 언어로 말하거나 번역 앱을 사용해 사용자 언어로 타이머를 요청하세요.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 이 코드는 [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 다국어 타이머 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->