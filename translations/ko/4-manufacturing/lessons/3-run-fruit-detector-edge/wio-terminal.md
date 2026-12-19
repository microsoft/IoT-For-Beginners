# IoT Edge 기반 이미지 분류기를 사용하여 이미지 분류하기 - Wio Terminal

이 단원에서는 IoT Edge 장치에서 실행되는 이미지 분류기를 사용합니다.

## IoT Edge 분류기 사용하기

IoT 장치가 IoT Edge 이미지 분류기를 사용하도록 다시 지정할 수 있습니다. 이미지 분류기의 URL은 `http://<IP address or name>/image`이며, `<IP address or name>` IoT Edge를 실행하는 컴퓨터의 IP 주소 또는 호스트 이름으로 바꾸면 됩니다.

### 작업 - IoT Edge 분류기 사용하기

1. 다음을 엽니다 `fruit-quality-detector` 앱 프로젝트가 아직 열려 있지 않다면 엽니다.

1. 이미지 분류기는 HTTPS가 아닌 HTTP를 사용하는 REST API로 실행되므로, HTTP 호출만 지원하는 WiFi 클라이언트를 사용해야 합니다. 따라서 인증서는 필요하지 않습니다. 다음 항목을 삭제합니다 `CERTIFICATE` 에서 `config.h` 파일.

1. 파일의 예측 URL을 새 URL로 업데이트해야 합니다. 필요하지 않으므로 다음 항목도 삭제할 수 있습니다 `config.h` 항목도 삭제할 수 있습니다 `PREDICTION_KEY` 항목은 필요하지 않습니다.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    바꿉니다 `<URL>` 분류기의 URL로 바꿉니다.

1. 에서 `main.cpp`WiFi Client Secure의 include 지시문을 변경하여 표준 HTTP 버전을 가져옵니다:

    ```cpp
    #include <WiFiClient.h>
    ```

1. 의 선언을 `WiFiClient` HTTP 버전으로 변경합니다:

    ```cpp
    WiFiClient client;
    ```

1. WiFi 클라이언트에 인증서를 설정하는 줄을 선택합니다. 다음 줄을 삭제합니다 `client.setCACert(CERTIFICATE);` 의 `connectWiFi` 함수에서.

1. 의 `classifyImage` 함수에서 `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` 헤더에 예측 키를 설정하는 줄을 삭제합니다.

1. 코드를 업로드하고 실행합니다. 카메라를 과일 쪽으로 향하게 하고 C 버튼을 누릅니다. 직렬 모니터에 출력이 표시됩니다:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다 [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) 폴더.

😀 과일 품질 분류기 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->