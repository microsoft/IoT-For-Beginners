# 근접 감지 - Raspberry Pi

이 수업에서는 Raspberry Pi에 근접 센서를 추가하고 센서에서 거리를 읽어 봅니다.

## 하드웨어

Raspberry Pi에는 근접 센서가 필요합니다.

사용할 센서는 [Grove 비행 시간 거리 센서](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)입니다. 이 센서는 레이저 거리 측정 모듈을 사용해 거리를 감지합니다. 이 센서의 측정 범위는 10mm~2000mm입니다 (1cm~2m). 이 범위의 값을 상당히 정확하게 보고하며, 1000mm를 초과하는 거리는 8109mm로 보고됩니다.

레이저 거리 측정기는 센서 뒷면, Grove 소켓의 반대쪽에 있습니다.

이것은 I<sup>2</sup>C 센서입니다.

### 비행 시간 센서 연결하기

Grove 비행 시간 센서는 Raspberry Pi에 연결할 수 있습니다.

#### 작업 - 비행 시간 센서 연결하기

비행 시간 센서를 연결합니다.

![Grove 비행 시간 센서](../../../../../translated_images/ko/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove 케이블 한쪽 끝을 비행 시간 센서의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원을 끈 상태에서 Grove 케이블의 다른 쪽 끝을 다음 중 하나에 연결합니다. I<sup>2</sup>C라고 표시된 **I<sup>2</sup>C** 소켓은 Pi에 부착된 Grove Base hat에 있습니다. 이 소켓은 아래쪽 줄에 있으며, GPI 핀의 반대편이자 카메라 케이블 슬롯 옆에 있습니다.

![I²C 소켓에 연결된 Grove 비행 시간 센서](../../../../../translated_images/ko/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## 비행 시간 센서 프로그래밍하기

이제 Raspberry Pi에서 연결된 비행 시간 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - 비행 시간 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. 다음을 엽니다 `fruit-quality-detector` VS Code에서 코드를 엽니다. Pi에서 직접 열거나 Remote SSH 확장 프로그램을 통해 연결할 수 있습니다.

1. VL53L0X 비행 시간 거리 센서와 상호 작용하는 Python 패키지인 rpi-vl53l0x Pip 패키지를 설치합니다. 다음 pip 명령을 사용해 설치합니다

    ```sh
    pip install rpi-vl53l0x
    ```

1. 이 프로젝트에 새 파일을 만들고 이름을 `distance-sensor.py`.

    > 💁 여러 IoT 장치를 쉽게 시뮬레이션하려면 장치마다 서로 다른 Python 파일에서 실행한 다음 동시에 실행하면 됩니다.

1. 이 파일에 다음 코드를 추가합니다:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    이 코드는 Grove I<sup>2</sup>C 버스 라이브러리와 Grove 비행 시간 센서에 내장된 핵심 센서 하드웨어용 센서 라이브러리를 가져옵니다.

1. 그 아래에 센서에 액세스하는 다음 코드를 추가합니다:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    이 코드는 Grove I<sup>2</sup>C 버스를 사용해 거리 센서를 선언한 다음 센서를 시작합니다.

1. 마지막으로 거리를 읽는 무한 루프를 추가합니다:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    이 코드는 센서에서 값을 읽을 수 있을 때까지 기다린 다음 콘솔에 값을 출력합니다.

1. 이 코드를 실행합니다.

    > 💁 이 파일의 이름은 `distance-sensor.py`! 입니다. Python으로 실행하고, `app.py`.

1. 콘솔에 거리 측정값이 표시됩니다. 센서 가까이에 물체를 놓으면 거리 측정값을 확인할 수 있습니다:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    거리 측정기는 센서 뒷면에 있으므로 거리를 측정할 때 올바른 면을 사용해야 합니다.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ko/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 이 코드는 다음 [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) 폴더에서 찾을 수 있습니다.

😀 근접 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->