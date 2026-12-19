# 온도 측정 - Raspberry Pi

이번 강의에서는 Raspberry Pi에 온도 센서를 추가합니다.

## 하드웨어

사용할 센서는 [DHT11 습도 및 온도 센서](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)로, 센서 두 개가 하나의 패키지에 들어 있습니다. 온도, 습도, 때로는 대기압까지 측정하는 여러 상용 센서가 있을 만큼 꽤 널리 사용됩니다. 온도 센서 구성 요소는 음의 온도 계수를 가진 (NTC) 서미스터입니다. 온도가 올라갈수록 저항이 감소하는 서미스터입니다.

디지털 센서이므로, 온도 및 습도 데이터가 포함된 디지털 신호를 생성하는 ADC가 내장되어 있어 마이크로컨트롤러가 읽을 수 있습니다.

### 온도 센서 연결하기

Grove 온도 센서를 Raspberry Pi에 연결할 수 있습니다.

#### 과제

온도 센서 연결하기

![Grove 온도 센서](../../../../../translated_images/ko/grove-dht11.07f8eafceee17004.webp)

1. Grove 케이블 한쪽 끝을 습도 및 온도 센서의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원이 꺼진 상태에서 Grove 케이블의 다른 쪽 끝을 **D5** 라고 표시된 Grove Base hat의 디지털 소켓에 연결합니다. 이 소켓은 GPIO 핀 옆 소켓 열에서 왼쪽으로 두 번째입니다.

![A0 소켓에 연결된 Grove 온도 센서](../../../../../translated_images/ko/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 온도 센서 프로그래밍하기

이제 연결된 온도 센서를 사용하도록 장치를 프로그래밍할 수 있습니다.

### 과제

장치를 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. Pi에서 직접 VS Code를 실행하거나 Remote SSH 확장을 통해 연결합니다.

    > ⚠️ 필요한 경우 [1강의 VS Code 설정 및 실행 지침을 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 터미널에서 새 폴더를 만듭니다. 위치는 `pi` 사용자의 홈 디렉터리이며, 폴더 이름은 `temperature-sensor`입니다. 이 폴더에 다음 이름의 파일을 만듭니다 `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. VS Code에서 이 폴더를 엽니다.

1. 온도 및 습도 센서를 사용하려면 추가 Pip 패키지를 설치해야 합니다. VS Code의 터미널에서 다음 명령을 실행하여 Pi에 이 Pip 패키지를 설치합니다:

    ```sh
    pip3 install seeed-python-dht
    ```

1. 다음 코드를 `app.py` 파일에 추가하여 필요한 라이브러리를 가져옵니다:

    ```python
    import time
    from seeed_dht import DHT
    ```

    이 `from seeed_dht import DHT` 문은 `DHT` 모듈에서 Grove 온도 센서와 상호 작용하는 센서 클래스를 가져옵니다 `seeed_dht` 모듈입니다.

1. 위 코드 다음에 다음 코드를 추가하여 온도 센서를 관리하는 클래스의 인스턴스를 만듭니다:

    ```python
    sensor = DHT("11", 5)
    ```

    이 코드는 `DHT` 클래스의 인스턴스를 선언합니다. 이 클래스는 **D**igital(디지털) **H**umidity(습도) 및 **T**emperature(온도) 센서를 관리합니다. 첫 번째 매개변수는 사용할 센서가 *DHT11* 센서임을 코드에 알려 줍니다. 사용 중인 라이브러리는 이 센서의 다른 변형도 지원합니다. 두 번째 매개변수는 센서가 Grove 베이스 hat의 디지털 포트 `D5` 에 연결되어 있음을 코드에 알려 줍니다.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 위 코드 다음에 무한 루프를 추가하여 온도 센서 값을 읽고 콘솔에 출력합니다:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    이 호출은 `sensor.read()` 습도와 온도로 이루어진 튜플을 반환합니다. 온도 값만 필요하므로 습도는 무시합니다. 그런 다음 온도 값을 콘솔에 출력합니다.

1. 온도 수준을 계속 확인할 필요는 없으므로 `loop` 의 끝에 10초 동안 잠시 멈추도록 코드를 추가합니다. 잠시 멈추면 장치의 전력 소비가 줄어듭니다.

    ```python
    time.sleep(10)
    ```

1. VS Code 터미널에서 다음 명령을 실행하여 Python 앱을 실행합니다:

    ```sh
    python3 app.py
    ```

    콘솔에 온도 값이 출력됩니다. 센서를 따뜻하게 해 보세요. 엄지손가락으로 센서를 누르거나 선풍기를 사용하면 값이 변하는 것을 볼 수 있습니다:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 이 코드는 [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) 폴더에서 찾을 수 있습니다.

😀 온도 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->