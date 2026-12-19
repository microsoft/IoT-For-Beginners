# 근접 감지 - 가상 IoT 하드웨어

이번 강의에서는 가상 IoT 장치에 근접 센서를 추가하고, 센서에서 거리를 읽어옵니다.

## 하드웨어

가상 IoT 장치는 시뮬레이션된 거리 센서를 사용합니다.

실제 IoT 장치에서는 레이저 거리 측정 모듈이 포함된 센서를 사용해 거리를 감지합니다.

### CounterFit에 거리 센서 추가

가상 거리 센서를 사용하려면 CounterFit 앱에 센서를 추가해야 합니다.

#### 작업 - CounterFit에 거리 센서 추가

CounterFit 앱에 거리 센서를 추가합니다.

1. 다음을 엽니다 `fruit-quality-detector` VS Code에서 코드를 열고 가상 환경이 활성화되어 있는지 확인합니다.

1. 거리 센서를 시뮬레이션하여 통신할 수 있는 CounterFit shim을 설치하기 위해 추가 Pip 패키지를 설치합니다. 이 shim은 다음을 시뮬레이션합니다. [rpi-vl53l0x Pip 패키지](https://pypi.org/project/rpi-vl53l0x/)와 상호작용하는 Python 패키지인 [VL53L0X 비행 시간 거리 센서](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)입니다. 가상 환경이 활성화된 터미널에서 설치해야 합니다.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. CounterFit 웹 앱이 실행 중인지 확인합니다.

1. 거리 센서를 만듭니다.

    1. 다음 *센서 만들기* 상자에서 <em>센서</em> 창의 드롭다운에서 *센서 유형* 상자를 열고 <em>거리</em>.

    1. 다음 설정은 그대로 둡니다. <em>단위</em> 를 `Millimeter`

    1. 이 센서는 I<sup>2</sup>C 센서이므로 주소를 다음과 같이 설정합니다. `0x29`. 실제 VL53L0X 센서를 사용했다면 이 주소는 고정되어 있습니다.

    1. 다음을 선택합니다. <strong>추가</strong> 버튼을 눌러 거리 센서를 만듭니다.

    ![거리 센서 설정](../../../../../translated_images/ko/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    거리 센서가 만들어져 센서 목록에 표시됩니다.

    ![만들어진 거리 센서](../../../../../translated_images/ko/counterfit-distance-sensor.079eefeeea0b68af.webp)

## 거리 센서 프로그래밍

이제 가상 IoT 장치가 시뮬레이션된 거리 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - 비행 시간 센서 프로그래밍

1. 다음 위치에 새 파일을 만듭니다. `fruit-quality-detector` 프로젝트에서 `distance-sensor.py`.

    > 💁 여러 IoT 장치를 시뮬레이션하는 쉬운 방법은 각 장치를 별도의 Python 파일에 구현한 다음 동시에 실행하는 것입니다.

1. 다음 코드로 CounterFit에 연결합니다.

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 아래에 다음 코드를 추가합니다.

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    이 코드는 VL53L0X 비행 시간 센서용 센서 라이브러리 shim을 가져옵니다.

1. 그 아래에 센서에 접근하는 다음 코드를 추가합니다.

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    이 코드는 거리 센서를 선언한 다음 센서를 시작합니다.

1. 마지막으로 거리를 읽는 무한 루프를 추가합니다.

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    이 코드는 센서에서 읽을 값이 준비될 때까지 기다린 다음 콘솔에 값을 출력합니다.

1. 이 코드를 실행합니다.

    > 💁 이 파일의 이름은 다음과 같다는 점을 잊지 마세요. `distance-sensor.py`! Python으로 실행해야 합니다. 그렇지 말고 `app.py`.

1. 콘솔에 거리 측정값이 표시됩니다. CounterFit에서 값을 변경해 값이 바뀌는 것을 확인하거나 임의의 값을 사용하세요.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다. [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) 폴더.

😀 근접 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->