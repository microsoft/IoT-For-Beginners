# 릴레이 제어 - Raspberry Pi

이 단원에서는 토양 수분 센서에 더해 Raspberry Pi에 릴레이를 추가하고, 토양 수분 수준에 따라 릴레이를 제어합니다.

## 하드웨어

Raspberry Pi에 릴레이가 필요합니다.

사용할 릴레이는 [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)이며, 평상시 열려 있는 릴레이입니다 (즉, 릴레이에 신호가 전송되지 않으면 출력 회로가 열리거나 연결이 끊겨 있습니다) 출력 회로를 최대 250V 및 10A까지 처리할 수 있습니다.

이것은 디지털 액추에이터이므로 Grove Base Hat의 디지털 핀에 연결합니다.

### 릴레이 연결하기

Grove 릴레이를 Raspberry Pi에 연결할 수 있습니다.

#### 작업

릴레이를 연결합니다.

![Grove 릴레이](../../../../../translated_images/ko/grove-relay.d426958ca210fbd0.webp)

1. Grove 케이블의 한쪽 끝을 릴레이의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원을 끈 상태에서 Grove 케이블의 다른 쪽 끝을 **D5** 이라고 표시된 Grove Base Hat의 디지털 소켓에 연결합니다. 이 소켓은 GPIO 핀 옆 소켓 열에서 왼쪽으로부터 두 번째입니다. 토양 수분 센서는 **A0** 소켓에 연결된 상태로 둡니다.

![D5 소켓에 연결된 Grove 릴레이와 A0 소켓에 연결된 토양 수분 센서](../../../../../translated_images/ko/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 이전 단원에서 아직 하지 않았다면 토양 수분 센서를 흙에 꽂습니다.

## 릴레이 프로그래밍하기

이제 Raspberry Pi에서 연결된 릴레이를 사용하도록 프로그래밍할 수 있습니다.

### 작업

장치를 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다

1. 아직 열려 있지 않다면 VS Code에서 지난 단원의 `soil-moisture-sensor` 프로젝트를 엽니다. 이 프로젝트에 코드를 추가합니다.

1. 다음 코드를 `app.py` 파일의 기존 import 문 아래에 추가합니다:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    이 문은 `GroveRelay` Grove 릴레이와 상호 작용하기 위해 Grove Python 라이브러리에서 가져옵니다.

1. 다음 코드를 `ADC` 클래스 선언 아래에 추가하여 `GroveRelay` 인스턴스를 만듭니다:

    ```python
    relay = GroveRelay(5)
    ```

    이 코드는 핀 **D5**, 을 사용해 릴레이를 생성합니다. 이 핀은 릴레이를 연결한 디지털 핀입니다.

1. 릴레이가 작동하는지 테스트하려면 다음 코드를 `while True:` 루프에 추가합니다:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    이 코드는 릴레이를 켜고 0.5초 기다린 다음 릴레이를 끕니다.

1. Python 앱을 실행합니다. 릴레이는 10초마다 켜졌다 꺼지며, 켜진 후 꺼질 때까지 0.5초가 걸립니다. 릴레이가 켜졌다가 꺼지는 딸깍 소리가 들립니다. Grove 보드의 LED는 릴레이가 켜져 있을 때 켜지고, 릴레이가 꺼지면 꺼집니다.

    ![켜졌다 꺼지는 릴레이](../../../../../images/relay-turn-on-off.gif)

## 토양 수분으로 릴레이 제어하기

이제 릴레이가 작동하므로 토양 수분 측정값에 따라 제어할 수 있습니다.

### 작업

릴레이를 제어합니다.

1. 릴레이 테스트를 위해 추가한 코드 3줄을 삭제합니다. 다음 코드로 바꿉니다:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    이 코드는 토양 수분 센서에서 토양 수분 수준을 확인합니다. 수분 수준이 450보다 높으면 릴레이를 켜고, 450 아래로 내려가면 릴레이를 끕니다.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Python 앱을 실행합니다. 토양 수분 수준에 따라 릴레이가 켜지거나 꺼지는 것을 볼 수 있습니다. 마른 흙에서 시험한 다음 물을 추가해 보세요.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 이 코드는 [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서로 릴레이를 제어하는 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->