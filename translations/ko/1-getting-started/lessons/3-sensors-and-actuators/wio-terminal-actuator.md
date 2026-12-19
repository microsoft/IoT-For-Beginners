# 야간 조명 만들기 - Wio Terminal

이 수업의 이 부분에서는 Wio Terminal에 LED를 추가하고 이를 사용해 야간 조명을 만듭니다.

## 하드웨어

이제 야간 조명에 액추에이터가 필요합니다.

액추에이터는 **LED**, 인 [발광 다이오드](https://wikipedia.org/wiki/Light-emitting_diode) 로, 전류가 흐르면 빛을 냅니다. 이는 켜짐과 꺼짐, 두 가지 상태를 갖는 디지털 액추에이터입니다. 값 1을 보내면 LED가 켜지고, 0을 보내면 꺼집니다. 이는 외부 Grove 액추에이터이므로 Wio Terminal에 연결해야 합니다.

의사 코드로 나타낸 야간 조명 로직은 다음과 같습니다.

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED 연결하기

Grove LED는 여러 LED를 선택할 수 있는 모듈로 제공되므로 원하는 색상을 고를 수 있습니다.

#### 과제 - LED 연결하기

LED를 연결합니다.

![Grove LED](../../../../../translated_images/ko/grove-led.6c853be93f473cf2.webp)

1. 마음에 드는 LED를 골라 다리를 LED 모듈의 구멍 두 개에 끼웁니다.

    LED는 발광 다이오드이며, 다이오드는 한 방향으로만 전류가 흐를 수 있는 전자 부품입니다. 따라서 LED를 올바른 방향으로 연결해야 합니다. 그렇지 않으면 작동하지 않습니다.

    LED의 한쪽 다리는 양극 핀이고 다른 쪽 다리는 음극 핀입니다. LED는 완전히 둥글지 않고 한쪽이 약간 더 평평합니다. 약간 더 평평한 쪽이 음극 핀입니다. LED를 모듈에 연결할 때 둥근 쪽의 핀이 모듈 바깥쪽의 **+** 표시가 있는 소켓에 연결되고, 평평한 쪽은 모듈 중앙에 더 가까운 소켓에 연결되었는지 확인합니다.

1. LED 모듈에는 밝기를 조절할 수 있는 회전식 버튼이 있습니다. 작은 십자 드라이버를 사용해 시계 반대 방향으로 끝까지 돌려 먼저 밝기를 최대로 설정합니다.

1. Grove 케이블 한쪽 끝을 LED 모듈의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Wio Terminal을 컴퓨터나 다른 전원에서 분리한 상태에서, 화면을 바라봤을 때 Grove 케이블의 다른 쪽 끝을 Wio Terminal 오른쪽의 Grove 소켓에 연결합니다. 이 소켓은 전원 버튼에서 가장 멀리 있습니다.

    > 💁 오른쪽 Grove 소켓은 아날로그 또는 디지털 센서와 액추에이터에 사용할 수 있습니다. 왼쪽 소켓은 I<sup>2</sup>C 및 디지털 센서와 액추에이터만 사용할 수 있습니다. I<sup>2</sup>C는 이후 수업에서 다룹니다.

![오른쪽 소켓에 연결된 Grove LED](../../../../../translated_images/ko/wio-led.265a1897e72d7f21.webp)

## 야간 조명 프로그래밍하기

이제 내장 조도 센서와 Grove LED를 사용해 야간 조명을 프로그래밍할 수 있습니다.

### 과제 - 야간 조명 프로그래밍하기

야간 조명을 프로그래밍합니다.

1. 이 과제의 이전 부분에서 만든 야간 조명 프로젝트를 VS Code에서 엽니다.

1. 다음 줄을 `setup` 함수의 맨 아래에 추가합니다:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    이 줄은 Grove 포트를 통해 LED와 통신하는 데 사용할 핀을 설정합니다.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. 다음 코드를 루프 함수의 `delay` 바로 앞에 추가합니다:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    이 코드는 `light` 값을 확인합니다. 값이 300보다 작으면 `HIGH` 값을 `D0` 디지털 핀에 씁니다. 이 `HIGH` 값은 1이므로 LED가 켜집니다. 조도가 300 이상이면 `LOW` 값 0을 핀에 보내 LED를 끕니다.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Wio Terminal을 컴퓨터에 다시 연결하고, 이전과 같은 방법으로 새 코드를 업로드합니다.

1. 시리얼 모니터를 연결합니다. 조도 값이 터미널에 출력됩니다.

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

1. 조도 센서를 가렸다가 다시 노출합니다. 조도가 300 이하이면 LED가 켜지고, 300보다 높으면 꺼지는 것을 확인합니다.

![조도 변화에 따라 켜지고 꺼지는 WIO 연결 LED](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 이 코드는 다음 [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 야간 조명 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->