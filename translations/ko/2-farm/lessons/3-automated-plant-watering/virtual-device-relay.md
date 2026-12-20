# 릴레이 제어 - 가상 IoT 하드웨어

이번 강의에서는 토양 수분 센서에 더해 가상 IoT 장치에 릴레이를 추가하고, 토양 수분 수준에 따라 릴레이를 제어합니다.

## 가상 하드웨어

가상 IoT 장치에서는 시뮬레이션된 Grove 릴레이를 사용합니다. 따라서 이 실습은 실제 Grove 릴레이를 Raspberry Pi에 연결해 사용하는 경우와 동일하게 진행할 수 있습니다.

실제 IoT 장치에서는 릴레이가 평상시 열림 상태인 릴레이입니다 (즉 릴레이에 신호가 전송되지 않으면 출력 회로가 열려 있거나 연결이 끊긴 상태입니다). 이러한 릴레이는 최대 250V 및 10A의 출력 회로를 처리할 수 있습니다.

### CounterFit에 릴레이 추가

가상 릴레이를 사용하려면 CounterFit 앱에 릴레이를 추가해야 합니다

#### 작업

CounterFit 앱에 릴레이를 추가합니다.

1. 지난 수업에서 사용한 `soil-moisture-sensor` 프로젝트가 아직 열려 있지 않다면 VS Code에서 여세요. 이 프로젝트에 코드를 추가합니다.

1. CounterFit 웹 앱이 실행 중인지 확인합니다

1. 릴레이를 만듭니다:

    1. 의 *액추에이터 만들기* 상자에서 <em>액추에이터</em> 창의 *액추에이터 유형* 상자를 펼치고 <em>릴레이</em>.

    1. 을(를) <em>핀</em> 으로 설정합니다 *5*

    1. 을(를) 선택해 <strong>추가</strong> 버튼을 눌러 핀 5에 릴레이를 만듭니다

    ![릴레이 설정](../../../../../translated_images/ko/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    릴레이가 만들어져 액추에이터 목록에 표시됩니다.

    ![만들어진 릴레이](../../../../../translated_images/ko/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## 릴레이 프로그래밍

이제 토양 수분 센서 앱을 프로그래밍해 가상 릴레이를 사용할 수 있습니다.

### 작업

가상 장치를 프로그래밍합니다.

1. 지난 수업에서 사용한 `soil-moisture-sensor` 프로젝트가 아직 열려 있지 않다면 VS Code에서 여세요. 이 프로젝트에 코드를 추가합니다.

1. 다음 코드를 `app.py` 파일의 기존 import 문 아래에 추가합니다:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    이 문은 `GroveRelay` 가상 Grove 릴레이와 상호 작용하기 위해 Grove Python shim 라이브러리에서 가져옵니다.

1. 다음 코드를 `ADC` 클래스 선언 아래에 추가하여 `GroveRelay` 인스턴스를 만듭니다:

    ```python
    relay = GroveRelay(5)
    ```

    이 코드는 핀 **5**, 을 사용해 릴레이를 만듭니다. 릴레이를 연결한 핀입니다.

1. 릴레이가 작동하는지 테스트하려면 다음 코드를 `while True:` 루프에 추가합니다:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    이 코드는 릴레이를 켜고 0.5초 기다린 다음 릴레이를 끕니다.

1. Python 앱을 실행합니다. 릴레이는 10초마다 켜졌다 꺼지며, 켜진 뒤 꺼지기까지 0.5초가 걸립니다. 릴레이가 켜지고 꺼질 때 CounterFit 앱에서 가상 릴레이가 닫히고 열리는 것을 볼 수 있습니다.

    ![켜지고 꺼지는 가상 릴레이](../../../../../images/virtual-relay-turn-on-off.gif)

## 토양 수분에 따라 릴레이 제어

이제 릴레이가 작동하므로 토양 수분 측정값에 따라 릴레이를 제어할 수 있습니다.

### 작업

릴레이를 제어합니다.

1. 릴레이를 테스트하기 위해 추가한 코드 3줄을 삭제합니다. 그 자리에 다음 코드를 추가합니다:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    이 코드는 토양 수분 센서에서 토양 수분 수준을 확인합니다. 값이 450보다 크면 릴레이를 켜고, 450보다 낮아지면 릴레이를 끕니다.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Python 앱을 실행합니다. 토양 수분 수준에 따라 릴레이가 켜지거나 꺼지는 것을 볼 수 있습니다. 토양 수분 센서의 <em>값</em> 또는 <em>무작위</em> 설정을 변경해 값의 변화를 확인합니다.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 이 코드는 [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) 폴더에서 찾을 수 있습니다.

😀 릴레이를 제어하는 가상 토양 수분 센서 프로그램을 성공적으로 만들었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->