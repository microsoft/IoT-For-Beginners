# 인터넷으로 야간 조명 제어하기 - 가상 IoT 하드웨어 및 Raspberry Pi

IoT 장치는 다음과 통신하도록 코딩해야 합니다 *test.mosquitto.org* MQTT를 사용해 조도 센서 측정값을 원격 분석 데이터로 보내고, LED를 제어하는 명령을 받아야 합니다.

이 단원에서는 Raspberry Pi 또는 가상 IoT 장치를 MQTT 브로커에 연결합니다.

## MQTT 클라이언트 패키지 설치

MQTT 브로커와 통신하려면 Pi에, 또는 가상 장치를 사용하는 경우 가상 환경에 MQTT 라이브러리 pip 패키지를 설치해야 합니다.

### 작업

pip 패키지 설치

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 가상 IoT 장치를 사용하는 경우 터미널에서 가상 환경이 실행 중인지 확인합니다. Raspberry Pi를 사용하는 경우에는 가상 환경을 사용하지 않습니다.

1. 다음 명령을 실행해 MQTT pip 패키지를 설치합니다:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## 장치 코드 작성

이제 장치 코드를 작성할 준비가 되었습니다.

### 작업

장치 코드를 작성합니다.

1. 다음 import 문을 `app.py` 파일 맨 위에 추가합니다:

    ```python
    import paho.mqtt.client as mqtt
    ```

    이 `paho.mqtt.client` 라이브러리를 사용하면 앱이 MQTT를 통해 통신할 수 있습니다.

1. 조도 센서 및 LED 정의 다음에 아래 코드를 추가합니다:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    다음의 `<ID>` 을 이 장치 클라이언트의 이름으로 사용할 고유 ID로 바꾸고, 나중에 이 장치가 게시하고 구독하는 토픽에도 사용합니다. test.mosquitto.org *test.mosquitto.org* 브로커는 공개되어 있으며 이 과제를 수행 중인 다른 학생을 비롯해 많은 사람이 사용합니다. 고유한 MQTT 클라이언트 이름과 토픽 이름을 사용하면 다른 사람의 코드와 충돌하지 않습니다. 이 과제의 뒷부분에서 서버 코드를 작성할 때도 이 ID가 필요합니다.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. 새 코드 아래에 다음 코드를 추가해 MQTT 클라이언트 객체를 만들고 MQTT 브로커에 연결합니다:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    이 코드는 Paho의 버전 2 콜백 API를 사용해 클라이언트 객체를 만들고, `client_id` 을 고유한 클라이언트 이름으로 설정합니다. 공개 MQTT 브로커에 연결하고 백그라운드 스레드에서 처리 루프를 시작해 구독 중인 토픽의 메시지를 수신합니다. Paho 2를 사용하려면 Python 3.7 이상이 필요합니다. 현재 지원되는 Python 버전을 사용하세요.

1. 과제의 이전 부분에서 실행했던 것과 같은 방식으로 코드를 실행합니다. 가상 IoT 장치를 사용하는 경우 CounterFit 앱이 실행 중이고 조도 센서와 LED가 올바른 핀에 생성되어 있는지 확인합니다.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 이 코드는 [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) 폴더 또는 [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) 폴더에서 찾을 수 있습니다.

😀 장치를 MQTT 브로커에 성공적으로 연결했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->