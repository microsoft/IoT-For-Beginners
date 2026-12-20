# 센서 추가 - Wio Terminal

이 수업에서는 Wio Terminal의 조도 센서를 사용합니다.

## 하드웨어

이 수업에서 사용할 센서는 **조도 센서** 이며, [포토다이오드](https://wikipedia.org/wiki/Photodiode) 를 사용해 빛을 전기 신호로 변환합니다. 이 아날로그 센서는 럭스와 같이 표준 측정 단위로 표현되지 않는 상대적인 빛의 양을 나타내는 0에서 1,023 사이의 정수 값을 전송합니다. 예를 들어 [럭스](https://wikipedia.org/wiki/Lux).

조도 센서는 Wio Terminal에 내장되어 있으며, 뒷면의 투명한 플라스틱 창을 통해 볼 수 있습니다.

![Wio Terminal 뒷면의 조도 센서](../../../../../translated_images/ko/wio-light-sensor.b1f529f3c95f5165.webp)

## 조도 센서 프로그래밍

이제 내장 조도 센서를 사용할 수 있도록 장치를 프로그래밍할 수 있습니다.

### 작업

장치를 프로그래밍합니다.

1. 이 과제의 이전 부분에서 만든 nightlight 프로젝트를 VS Code에서 엽니다

1. 다음 줄을 `setup` 함수의 맨 아래에 추가합니다:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    이 줄은 센서 하드웨어와 통신하는 데 사용하는 핀을 설정합니다.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. 함수의 내용을 삭제합니다 `loop` 함수.

1. 이제 비어 있는 `loop` 함수에 다음 코드를 추가합니다.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    이 코드는 `WIO_LIGHT` 핀에서 아날로그 값을 읽습니다. 이 코드는 내장 조도 센서에서 0~1,023 사이의 값을 읽습니다. 그런 다음 이 값을 직렬 포트로 전송하므로 코드가 실행 중일 때 Serial Monitor에서 확인할 수 있습니다. `Serial.print` 는 끝에 줄바꿈을 추가하지 않고 텍스트를 출력하므로 각 줄은 `Light value:` 로 시작하고 실제 조도 값으로 끝납니다.

1. 끝에 1초의 짧은 지연을 추가합니다 (1,000ms) 를 `loop` 의 마지막에 추가합니다. 조도를 계속 확인할 필요는 없기 때문입니다. 지연을 두면 장치의 전력 소비를 줄일 수 있습니다.

    ```cpp
    delay(1000);
    ```

1. Wio Terminal을 컴퓨터에 다시 연결하고 이전과 같은 방법으로 새 코드를 업로드합니다.

1. Serial Monitor를 연결합니다. 조도 값이 터미널에 출력됩니다. Wio Terminal 뒷면의 조도 센서를 가렸다가 드러내면 값이 변합니다.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) 폴더.

😀 야간 조명 프로그램에 센서를 성공적으로 추가했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->