# 야간 조명 만들기 - Raspberry Pi

이 수업에서는 Raspberry Pi에 광 센서를 추가합니다.

## 하드웨어

이 수업에서 사용할 센서는 **광 센서** 이며, 다음을 사용해 [포토다이오드](https://wikipedia.org/wiki/Photodiode) 빛을 전기 신호로 변환합니다. 이 아날로그 센서는 빛의 상대적인 양을 나타내는 0~1,000 사이의 정수 값을 전송하며, 이 값은 [럭스](https://wikipedia.org/wiki/Lux).

와 같은 표준 측정 단위에 해당하지 않습니다. 광 센서는 외부 Grove 센서이므로 Raspberry Pi의 Grove Base Hat에 연결해야 합니다.

### 광 센서 연결하기

조도를 감지하는 데 사용할 Grove 광 센서를 Raspberry Pi에 연결해야 합니다.

#### 작업 - 광 센서 연결하기

광 센서를 연결하세요.

![Grove 광 센서](../../../../../translated_images/ko/grove-light-sensor.b8127b7c434e632d.webp)

1. Grove 케이블 한쪽 끝을 광 센서 모듈의 소켓에 꽂으세요. 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원이 꺼진 상태에서 Grove 케이블의 다른 쪽 끝을 다음 표시가 있는 아날로그 소켓에 연결하세요. **A0** Pi에 장착된 Grove Base Hat에 있습니다. 이 소켓은 GPIO 핀 옆에 있는 소켓 줄에서 오른쪽으로 두 번째입니다.

![A0 소켓에 연결된 Grove 광 센서](../../../../../translated_images/ko/pi-light-sensor.66cc1e31fa48cd7d.webp)

## 광 센서 프로그래밍하기

이제 Grove 광 센서를 사용하도록 장치를 프로그래밍할 수 있습니다.

### 작업 - 광 센서 프로그래밍하기

장치를 프로그래밍하세요.

1. Pi의 전원을 켜고 부팅될 때까지 기다리세요.

1. 이 과제의 이전 부분에서 만든 야간 조명 프로젝트를 VS Code에서 여세요. Pi에서 직접 실행 중이거나 Remote SSH 확장을 사용해 연결한 프로젝트를 열면 됩니다.

1. 다음 `app.py` 파일을 열고 모든 코드를 삭제하세요.

1. 필요한 라이브러리를 가져오려면 다음 코드를 `app.py` 파일에 추가하세요:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    이 `import time` 문은 `time` 이 과제의 뒷부분에서 사용할 모듈을 가져옵니다.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. 광 센서를 관리하는 클래스의 인스턴스를 만들려면 위 코드 다음에 다음 코드를 추가하세요:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    다음 줄은 `light_sensor = GroveLightSensor(0)` 다음 `GroveLightSensor` 핀에 연결된 클래스의 인스턴스를 만듭니다. **A0** 은 광 센서가 연결된 아날로그 Grove 핀입니다.

1. 광 센서 값을 반복해서 읽고 콘솔에 출력하려면 위 코드 다음에 무한 루프를 추가하세요:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    다음의 `light` 클래스 속성을 사용해 0~1,023 범위로 현재 조도를 읽습니다. 이 `GroveLightSensor` 속성은 핀에서 아날로그 값을 읽습니다. 그런 다음 이 값을 콘솔에 출력합니다.

1. 조도를 계속 확인할 필요는 없으므로 끝에 1초 동안 잠시 대기하는 코드를 추가하세요. `loop` 대기하면 장치의 전력 소비가 줄어듭니다.

    ```python
    time.sleep(1)
    ```

1. VS Code 터미널에서 다음 명령을 실행해 Python 앱을 실행하세요:

    ```sh
    python3 app.py
    ```

    조도 값이 콘솔에 출력됩니다. 광 센서를 가렸다가 다시 드러내면 값이 바뀝니다:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 이 코드는 [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) 폴더에서 찾을 수 있습니다.

😀 야간 조명 프로그램에 센서를 성공적으로 추가했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->