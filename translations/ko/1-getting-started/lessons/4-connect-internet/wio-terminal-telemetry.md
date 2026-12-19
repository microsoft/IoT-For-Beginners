# 인터넷을 통해 야간 조명을 제어하기 - Wio Terminal

이 강의에서는 Wio Terminal의 조명 밝기 수준을 텔레메트리로 MQTT 브로커에 전송합니다.

## JSON Arduino 라이브러리 설치

MQTT를 통해 메시지를 전송하는 일반적인 방법은 JSON을 사용하는 것입니다. JSON 문서를 더 쉽게 읽고 쓸 수 있도록 해 주는 Arduino용 JSON 라이브러리가 있습니다.

### 작업

Arduino JSON 라이브러리를 설치합니다.

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 다음을 추가 줄로 추가합니다 `lib_deps` 목록에 있는 `platformio.ini` 파일에:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    다음을 가져옵니다 [ArduinoJson](https://arduinojson.org)은 Arduino JSON 라이브러리입니다.

## 텔레메트리 게시

다음 단계는 텔레메트리가 포함된 JSON 문서를 만들고 MQTT 브로커로 전송하는 것입니다.

### 작업 - 텔레메트리 게시

텔레메트리를 MQTT 브로커에 게시합니다.

1. 다음 코드를 파일의 맨 아래에 추가하여 MQTT 브로커의 텔레메트리 토픽 이름을 정의합니다: `config.h` 파일에 추가합니다:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    다음 `CLIENT_TELEMETRY_TOPIC` 는 장치가 조명 밝기 수준을 게시할 토픽입니다.

1. 파일을 엽니다 `main.cpp` 파일

1. 다음을 추가합니다 `#include` 지시문을 파일 맨 위에 추가합니다:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 다음 코드를 `loop` 함수 안에서 다음 항목 바로 앞에 추가합니다 `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    이 코드는 조명 밝기 수준을 읽고, ArduinoJson을 사용해 이 수준이 포함된 JSON 문서를 만듭니다. 그런 다음 이를 문자열로 직렬화하고 MQTT 클라이언트를 통해 텔레메트리 MQTT 토픽에 게시합니다.

1. 코드를 Wio Terminal에 업로드하고 Serial Monitor를 사용해 MQTT 브로커로 전송되는 조명 밝기 수준을 확인합니다.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 이 코드는 [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 장치에서 텔레메트리를 성공적으로 전송했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->