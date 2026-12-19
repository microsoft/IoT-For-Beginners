# 타이머 설정 - Wio Terminal

이 강의에서는 서버리스 코드를 호출해 음성을 인식하고, 그 결과를 바탕으로 Wio Terminal에서 타이머를 설정합니다.

## 타이머 설정

음성을 텍스트로 변환하는 호출에서 반환된 텍스트를 서버리스 코드로 보내 LUIS로 처리하면 타이머에 사용할 초 단위 시간이 반환됩니다. 이 초 단위 시간을 사용해 타이머를 설정할 수 있습니다.

마이크로컨트롤러는 Arduino에서 기본적으로 여러 스레드를 지원하지 않으므로 Python이나 다른 고급 언어로 코딩할 때처럼 표준 타이머 클래스가 없습니다. 대신 경과 시간을 측정하는 `loop` 함수와 시간이 다 되면 함수를 호출하는 방식으로 작동하는 타이머 라이브러리를 사용할 수 있습니다.

### 작업 - 서버리스 함수로 텍스트 보내기

1. 다음 `smart-timer` 프로젝트가 아직 열려 있지 않다면 VS Code에서 엽니다.

1. 다음 `config.h` 헤더 파일을 열고 함수 앱의 URL을 추가합니다:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    다음을 `<URL>` 지난 강의의 마지막 단계에서 얻은 함수 앱 URL로 바꿉니다. URL은 함수 앱이 실행 중인 로컬 머신의 IP 주소를 가리켜야 합니다.

1. 다음 폴더에 새 파일을 만들고 이름을 `src` 로 지정합니다. `language_understanding.h`. 이 파일은 인식된 음성을 함수 앱으로 보내 LUIS를 사용해 초 단위 시간으로 변환하는 클래스를 정의하는 데 사용됩니다.

1. 이 파일 맨 위에 다음을 추가합니다:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    여기에는 필요한 헤더 파일이 포함됩니다.

1. 다음 클래스를 정의하고 `LanguageUnderstanding`이 클래스의 인스턴스를 선언합니다:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. 함수 앱을 호출하려면 WiFi 클라이언트를 선언해야 합니다. 클래스의 다음 `private` 섹션에 다음을 추가합니다:

    ```cpp
    WiFiClient _client;
    ```

1. 다음 `public` 섹션에서 `GetTimerDuration` 함수 앱을 호출하는 메서드를 선언합니다:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. 다음 `GetTimerDuration` 메서드에 다음 코드를 추가해 함수 앱으로 보낼 JSON을 구성합니다:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    이 코드는 `GetTimerDuration` 메서드에 전달된 텍스트를 다음 JSON으로 변환합니다:

    ```json
    {
        "text" : "<text>"
    }
    ```

    여기서 `<text>` 은 함수에 전달된 텍스트입니다.

1. 아래에 다음 코드를 추가해 함수 앱을 호출합니다:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    이 코드는 JSON 본문을 전달해 함수 앱에 POST 요청을 보내고 응답 코드를 받습니다.

1. 아래에 다음 코드를 추가합니다:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    이 코드는 응답 코드를 확인합니다. 응답 코드가 200 (성공)이면 응답 본문에서 타이머에 사용할 초 단위 시간을 가져옵니다. 그렇지 않으면 시리얼 모니터에 오류를 보내고 초 단위 시간을 0으로 설정합니다.

1. 이 메서드 끝에 다음 코드를 추가해 HTTP 연결을 닫고 초 단위 시간을 반환합니다:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. 다음 `main.cpp` 파일에 새 헤더를 포함합니다:

    ```cpp
    #include "speech_to_text.h"
    ```

1. 다음 `processAudio` 함수의 마지막에 `GetTimerDuration` 메서드를 호출해 타이머 시간을 가져옵니다:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    이 코드는 `SpeechToText` 클래스를 호출해 받은 텍스트를 타이머에 사용할 초 단위 시간으로 변환합니다.

### 작업 - 타이머 설정

초 단위 시간을 사용해 타이머를 설정할 수 있습니다.

1. 다음 라이브러리 종속성을 `platformio.ini` 파일에 추가해 타이머 설정용 라이브러리를 추가합니다:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. 이 라이브러리의 include 지시문을 `main.cpp` 파일에 추가합니다:

    ```cpp
    #include <arduino-timer.h>
    ```

1. 다음 `processAudio` 함수 위에 다음 코드를 추가합니다:

    ```cpp
    auto timer = timer_create_default();
    ```

    이 코드는 `timer`.

1. 이라는 타이머를 선언합니다.

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    아래에 다음 코드를 추가합니다: `say` 이

1. 함수는 나중에 텍스트를 음성으로 변환하지만, 지금은 전달된 텍스트를 시리얼 모니터에 출력하기만 합니다. `say` 함수 아래에 다음 코드를 추가합니다:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    이것은 타이머가 만료될 때 호출되는 콜백 함수입니다. 타이머가 만료될 때 알릴 메시지가 전달됩니다. 타이머는 반복될 수 있으며, 이는 이 콜백의 반환값으로 제어할 수 있습니다. 이 함수는 `false`을 반환해 타이머가 다시 실행되지 않도록 합니다.

1. 다음 코드를 `processAudio` 함수 끝에 추가합니다:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    이 코드는 총 초 수를 확인하고, 0이면 함수 호출을 반환해 타이머를 설정하지 않습니다. 그런 다음 총 초 수를 분과 초로 변환합니다.

1. 이 코드 아래에 타이머가 시작될 때 알릴 메시지를 만들기 위한 다음 코드를 추가합니다:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. 그 아래에 타이머가 만료될 때 알릴 메시지를 만드는 비슷한 코드를 추가합니다:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. 그런 다음 타이머 시작 메시지를 출력합니다:

    ```cpp
    say(begin_message);
    ```

1. 이 함수의 끝에서 타이머를 시작합니다:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    이 코드는 타이머를 작동시킵니다. 타이머는 밀리초 단위로 설정되므로 총 초 수에 1,000을 곱해 밀리초로 변환합니다. `timerExpired` 함수는 콜백으로 전달되고, `end_message` 은 콜백에 전달할 인수로 지정됩니다. 이 콜백은 인수를 하나만 받으므로 문자열이 이에 맞게 변환됩니다. `void *` 개의 인수만 받으므로 문자열이 적절한 형식으로 변환됩니다.

1. 마지막으로 타이머가 *작동하도록 해야 하며, 이는*, 함수에서 수행됩니다. 다음 코드를 `loop` 함수 끝에 추가합니다: `loop` 함수 끝에 추가합니다:

    ```cpp
    timer.tick();
    ```

1. 이 코드를 빌드하고 Wio Terminal에 업로드한 다음 시리얼 모니터에서 테스트합니다. 시리얼 모니터에 `Ready` 가 표시되면 C 버튼을 누릅니다. (전원 스위치에서 가장 가까운 왼쪽 버튼)을 누르고 말합니다. 4초 동안 오디오를 캡처해 텍스트로 변환한 다음 함수 앱으로 보내고 타이머를 설정합니다. 함수 앱이 로컬에서 실행 중인지 확인하세요.

    타이머가 시작될 때와 끝날 때 표시되는 내용을 볼 수 있습니다.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 이 코드는 [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 타이머 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->