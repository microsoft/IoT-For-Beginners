# 온도 게시 - Wio Terminal

이 단원에서는 Wio Terminal에서 감지한 온도 값을 MQTT를 통해 게시합니다. 그러면 나중에 이 값을 사용해 GDD를 계산할 수 있습니다.

## 온도 게시

온도를 읽은 후에는 MQTT를 통해 값을 읽고 GDD 계산에 사용할 수 있도록 저장하는 일부 '서버' 코드에 게시할 수 있습니다. 마이크로컨트롤러는 기본적으로 인터넷에서 시간을 읽거나 실시간 시계로 시간을 추적하지 않습니다. 필요한 하드웨어가 있다고 가정하더라도, 이를 수행하도록 장치를 프로그래밍해야 합니다.

이 단원에서는 내용을 간단히 하기 위해 센서 데이터와 함께 시간을 보내지 않습니다. 대신 서버 코드가 메시지를 받았을 때 시간을 추가할 수 있습니다.

### 과제

온도 데이터를 게시하도록 장치를 프로그래밍합니다.

1. 엽니다 `temperature-sensor` Wio Terminal 프로젝트

1. 4단원에서 MQTT에 연결하고 원격 분석 데이터를 보내기 위해 수행한 단계를 반복합니다. 동일한 공개 Mosquitto 브로커를 사용합니다.

    수행할 단계는 다음과 같습니다.

    - Seeed WiFi 및 MQTT 라이브러리를 추가합니다 `.ini` 파일에
    - WiFi에 연결하기 위한 구성 파일과 코드를 추가합니다
    - MQTT 브로커에 연결하는 코드를 추가합니다
    - 원격 분석 데이터를 게시하는 코드를 추가합니다

    > ⚠️ 필요한 경우 4단원의 [MQTT 연결 안내](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) 및 [원격 분석 데이터 전송 안내](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) 를 참조하세요.

1. 다음 `CLIENT_NAME` 의 `config.h` 헤더 파일이 이 프로젝트에 맞게 설정되어 있는지 확인하세요:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. 원격 분석 데이터의 경우, 조도 값 대신 DHT 센서에서 읽은 온도 값을 JSON 문서의 다음 속성에 넣어 보냅니다 `temperature` 의 `loop` 함수를 변경하여 `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. 온도 값은 자주 읽을 필요가 없습니다. 짧은 시간 동안에는 크게 변하지 않으므로, 다음 값을 `delay` 의 `loop` 함수에서 10분으로 설정합니다:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` 함수는 시간을 밀리초 단위로 받으므로, 값을 쉽게 읽을 수 있도록 계산 결과를 전달합니다. 1초는 1,000ms이고 1분은 60초이므로, 10 x (1분은 60초) x (1초는 1000ms) 를 계산하면 10분 지연이 됩니다.

1. 이 코드를 Wio Terminal에 업로드하고 시리얼 모니터를 사용해 MQTT 브로커로 전송되는 온도를 확인합니다.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 이 코드는 다음 위치에서 찾을 수 있습니다: [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) 폴더.

😀 장치에서 온도를 원격 분석 데이터로 성공적으로 게시했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->