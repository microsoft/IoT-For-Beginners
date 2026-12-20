# 인터넷으로 야간 조명 제어하기 - 가상 IoT 하드웨어 및 Raspberry Pi

이 단원에서는 Raspberry Pi 또는 가상 IoT 장치에서 조도 텔레메트리를 MQTT 브로커로 전송합니다.

## 텔레메트리 게시

다음 단계는 텔레메트리를 포함한 JSON 문서를 만들고 이를 MQTT 브로커로 전송하는 것입니다.

### 작업

텔레메트리를 MQTT 브로커에 게시합니다.

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 실행 중인지 확인합니다. Raspberry Pi를 사용하는 경우에는 가상 환경을 사용하지 않습니다.

1. 다음 import 문을 `app.py` 파일 맨 위에 추가합니다:

    ```python
    import json
    ```

    이 `json` 라이브러리는 텔레메트리를 JSON 문서로 인코딩하는 데 사용됩니다.

1. 다음을 `client_name` 선언 뒤에 추가합니다:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    은 `client_telemetry_topic` 장치가 조도를 게시할 MQTT 토픽입니다.

1. 파일 끝의 `while True:` 루프 내용을 다음으로 바꿉니다:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    이 코드는 조도를 JSON 문서로 묶어 MQTT 브로커에 게시합니다. 그런 다음 메시지 전송 빈도를 줄이기 위해 잠시 대기합니다.

1. 과제의 이전 부분에서 코드를 실행한 것과 같은 방법으로 코드를 실행합니다. 가상 IoT 장치를 사용하는 경우 CounterFit 앱이 실행 중이고 조도 센서와 LED가 올바른 핀에 생성되어 있는지 확인합니다.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 이 코드는 [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) 폴더 또는 [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) 폴더에서 찾을 수 있습니다.

😀 장치에서 텔레메트리를 성공적으로 전송했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->