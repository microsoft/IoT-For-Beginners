# 릴레이 제어 - Wio Terminal

이번 단원에서는 토양 수분 센서에 더해 Wio Terminal에 릴레이를 추가하고, 토양 수분 수준에 따라 릴레이를 제어합니다.

## 하드웨어

Wio Terminal에는 릴레이가 필요합니다.

사용할 릴레이는 [Grove 릴레이](https://www.seeedstudio.com/Grove-Relay.html)이며, 평상시 열림 상태의 릴레이입니다 (즉, 릴레이에 신호가 전송되지 않으면 출력 회로가 열리거나 연결이 끊긴 상태입니다) . 최대 250V 및 10A의 출력 회로를 처리할 수 있습니다.

이것은 디지털 액추에이터이므로 Wio Terminal의 디지털 핀에 연결합니다. 아날로그/디지털 결합 포트는 이미 토양 수분 센서가 사용 중이므로 다른 포트에 연결합니다. 이 포트는 결합 I<sub>2</sub>C 및 디지털 포트입니다.

### 릴레이 연결하기

Grove 릴레이는 Wio Terminal의 디지털 포트에 연결할 수 있습니다.

#### 작업

릴레이를 연결합니다.

![Grove 릴레이](../../../../../translated_images/ko/grove-relay.d426958ca210fbd0.webp)

1. Grove 케이블의 한쪽 끝을 릴레이의 소켓에 꽂습니다. 케이블은 한 방향으로만 꽂을 수 있습니다.

1. Wio Terminal을 컴퓨터나 다른 전원 공급 장치에서 분리한 상태로, Grove 케이블의 다른 쪽 끝을 화면을 정면으로 보았을 때 Wio Terminal 왼쪽에 있는 Grove 소켓에 연결합니다. 토양 수분 센서는 오른쪽 소켓에 연결된 상태로 둡니다.

![왼쪽 소켓에는 Grove 릴레이가 연결되어 있고, 오른쪽 소켓에는 토양 수분 센서가 연결되어 있습니다](../../../../../translated_images/ko/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 이전 단원에서 아직 꽂지 않았다면 토양 수분 센서를 흙에 꽂습니다.

## 릴레이 프로그래밍하기

이제 Wio Terminal에 연결된 릴레이를 사용하도록 프로그래밍할 수 있습니다.

### 작업

장치를 프로그래밍합니다.

1. 엽니다 `soil-moisture-sensor` VS Code에서 이전 단원의 프로젝트를 엽니다. 이미 열려 있지 않다면 말입니다. 이 프로젝트에 코드를 추가합니다.

2. 이 액추에이터에는 라이브러리가 없습니다. 높은 신호 또는 낮은 신호로 제어하는 디지털 액추에이터입니다. 켜려면 핀에 높은 신호를 보냅니다 (3.3V), 끄려면 낮은 신호를 보냅니다 (0V). 내장된 Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 함수를 사용하면 됩니다. 먼저 다음 코드를 `setup` 함수의 맨 아래에 추가하여 결합 I<sub>2</sub>C/디지털 포트를 릴레이에 전압을 보내는 출력 핀으로 설정합니다:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` 은 결합 I<sub>2</sub>C/디지털 포트의 포트 번호입니다.

1. 릴레이가 작동하는지 테스트하려면 다음 코드를 `loop` 함수의 마지막 `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    아래에 추가합니다. 이 코드는 릴레이가 연결된 핀에 높은 신호를 써서 릴레이를 켜고, 500ms 동안 기다린 다음 (0.5초)후 낮은 신호를 써서 릴레이를 끕니다.

1. 코드를 빌드하고 Wio Terminal에 업로드합니다.

1. 업로드하면 릴레이가 10초마다 켜졌다 꺼지며, 켜짐과 꺼짐 사이에는 0.5초의 지연이 있습니다. 릴레이가 켜질 때 딸깍 소리가 나고 꺼질 때도 딸깍 소리가 납니다. 릴레이가 켜져 있으면 Grove 보드의 LED가 켜지고, 꺼지면 LED도 꺼집니다.

    ![릴레이가 켜졌다 꺼지는 모습](../../../../../images/relay-turn-on-off.gif)

## 토양 수분에 따라 릴레이 제어하기

이제 릴레이가 작동하므로 토양 수분 측정값에 따라 제어할 수 있습니다.

### 작업

릴레이를 제어합니다.

1. 릴레이를 테스트하기 위해 추가했던 코드 3줄을 삭제합니다. 다음 코드로 바꿉니다:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    이 코드는 토양 수분 센서의 토양 수분 수준을 확인합니다. 값이 450을 넘으면 릴레이를 켜고, 450 아래로 내려가면 릴레이를 끕니다.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 코드를 빌드하고 Wio Terminal에 업로드합니다.

1. 시리얼 모니터를 통해 장치를 모니터링합니다. 토양 수분 수준에 따라 릴레이가 켜지거나 꺼지는 것을 볼 수 있습니다. 마른 흙에서 시험한 다음 물을 더해 보세요.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 이 코드는 [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서로 릴레이를 제어하는 프로그램을 성공적으로 완성했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->