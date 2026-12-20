# 온도 게시 - 가상 IoT 하드웨어 및 Raspberry Pi

이 단원에서는 Raspberry Pi 또는 가상 IoT 장치가 감지한 온도 값을 MQTT를 통해 게시합니다. 그러면 나중에 이 값을 사용해 GDD를 계산할 수 있습니다.

## 온도 게시

온도를 읽은 후에는 MQTT를 통해 일부 '서버' 코드에 게시할 수 있습니다. 이 코드는 값을 읽고 GDD 계산에 사용할 수 있도록 저장합니다.

### 작업 - 온도 게시

온도 데이터를 게시하도록 장치를 프로그래밍합니다.

1. 다음 `temperature-sensor` 앱 프로젝트를 아직 열지 않았다면 여세요

1. 4단원에서 MQTT에 연결하고 원격 분석 데이터를 전송할 때 수행한 단계를 반복합니다. 동일한 공개 Mosquitto 브로커를 사용합니다.

    단계는 다음과 같습니다.

    - MQTT pip 패키지 추가
    - MQTT 브로커에 연결하는 코드 추가
    - 원격 분석 데이터를 게시하는 코드 추가

    > ⚠️ 필요한 경우 4단원의 [MQTT 연결 지침](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) 및 [원격 분석 데이터 전송 지침](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) 을 참조하세요.

1. 다음 항목에 `client_name` 이 프로젝트의 이름이 반영되어 있는지 확인하세요:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. 원격 분석 데이터에는 조도 값을 보내는 대신, JSON 문서에서 `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 온도 값은 자주 읽을 필요가 없습니다. 짧은 시간 동안에는 거의 변하지 않으므로 `time.sleep` 을 10분으로 설정합니다:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` 함수는 시간을 초 단위로 받으므로 값을 더 쉽게 읽을 수 있도록 계산 결과를 전달합니다. 1분은 60초이므로 10 × ((1분은 60초)) 이면 10분 지연이 됩니다.

1. 과제의 이전 부분에서 코드를 실행한 것과 같은 방식으로 코드를 실행합니다. 가상 IoT 장치를 사용하는 경우 CounterFit 앱이 실행 중인지, 그리고 올바른 핀에 습도 센서와 온도 센서가 생성되어 있는지 확인합니다.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 이 코드는 다음에서 찾을 수 있습니다: [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) 폴더 또는 [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) 폴더입니다.

😀 장치의 온도를 원격 분석 데이터로 성공적으로 게시했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->