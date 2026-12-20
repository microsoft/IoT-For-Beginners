# 온도 측정 - 가상 IoT 하드웨어

이 강의에서는 가상 IoT 장치에 온도 센서를 추가합니다.

## 가상 하드웨어

가상 IoT 장치는 시뮬레이션된 Grove 디지털 습도 및 온도 센서를 사용합니다. 따라서 이 실습은 실제 Grove DHT11 센서를 사용하는 Raspberry Pi 실습과 동일하게 진행할 수 있습니다.

이 센서는 **온도 센서** 와 **습도 센서**, 를 결합한 장치이지만, 이 실습에서는 온도 센서 구성 요소에만 관심이 있습니다. 실제 IoT 장치에서 온도 센서는 [서미스터](https://wikipedia.org/wiki/Thermistor) 로, 온도가 변할 때 저항의 변화를 감지하여 온도를 측정합니다. 온도 센서는 일반적으로 측정된 저항을 섭씨 온도로 내부 변환하는 디지털 센서입니다 ((또는 켈빈이나 화씨 온도)).

### CounterFit에 센서 추가

가상 습도 및 온도 센서를 사용하려면 CounterFit 앱에 두 센서를 추가해야 합니다

#### 작업 - CounterFit에 센서 추가

CounterFit 앱에 습도 및 온도 센서를 추가합니다.

1. 컴퓨터의 다음 폴더에 새 Python 앱을 만듭니다: `temperature-sensor` 파일 하나만 포함하도록 만들고 `app.py` Python 가상 환경을 만든 다음 CounterFit pip 패키지를 추가합니다.

    > ⚠️ 필요한 경우 [강의 1의 CounterFit Python 프로젝트 생성 및 설정 지침을 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. DHT11 센서용 CounterFit shim을 설치하기 위한 추가 Pip 패키지를 설치합니다. 가상 환경을 활성화한 터미널에서 설치해야 합니다.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. CounterFit 웹 앱이 실행 중인지 확인합니다

1. 습도 센서를 만듭니다:

    1. 다음의 *센서 만들기* 상자에서 <em>센서</em> 창의 *센서 유형* 상자를 펼쳐 <em>습도</em>.

    1. 은 그대로 둡니다 <em>단위</em> 를 <em>백분율</em>

    1. 가 되도록 합니다 <em>핀</em> 이 다음과 같이 설정되어 있는지 확인합니다: *5*

    1. 다음 <strong>추가</strong> 버튼을 선택하여 핀 5에 습도 센서를 만듭니다

    ![습도 센서 설정](../../../../../translated_images/ko/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    습도 센서가 생성되어 센서 목록에 표시됩니다.

    ![생성된 습도 센서](../../../../../translated_images/ko/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 온도 센서를 만듭니다:

    1. 다음의 *센서 만들기* 상자에서 <em>센서</em> 창의 *센서 유형* 상자를 펼쳐 <em>온도</em>.

    1. 은 그대로 둡니다 <em>단위</em> 를 <em>섭씨</em>

    1. 가 되도록 합니다 <em>핀</em> 이 다음과 같이 설정되어 있는지 확인합니다: *6*

    1. 다음 <strong>추가</strong> 버튼을 선택하여 핀 6에 온도 센서를 만듭니다

    ![온도 센서 설정](../../../../../translated_images/ko/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    온도 센서가 생성되어 센서 목록에 표시됩니다.

    ![생성된 온도 센서](../../../../../translated_images/ko/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 온도 센서 앱 프로그래밍

이제 CounterFit 센서를 사용하여 온도 센서 앱을 프로그래밍할 수 있습니다.

### 작업 - 온도 센서 앱 프로그래밍

온도 센서 앱을 프로그래밍합니다.

1. 다음 `temperature-sensor` 앱이 VS Code에서 열려 있는지 확인합니다

1. 다음 `app.py` 파일을 엽니다

1. 다음 코드를 파일 맨 위에 추가하여 `app.py` 앱을 CounterFit에 연결합니다:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 다음 코드를 `app.py` 파일에 추가하여 필요한 라이브러리를 가져옵니다:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    이 `from seeed_dht import DHT` 문은 다음을 가져옵니다: `DHT` shim을 사용하여 가상 Grove 온도 센서와 상호 작용하는 센서 클래스 `counterfit_shims_seeed_python_dht` 모듈에서 가져옵니다.

1. 위 코드 다음에 다음 코드를 추가하여 가상 습도 및 온도 센서를 관리하는 클래스의 인스턴스를 만듭니다:

    ```python
    sensor = DHT("11", 5)
    ```

    이 코드는 다음을 관리하는 `DHT` 클래스의 인스턴스를 선언합니다. 이 클래스는 가상 <strong>디</strong>지털 <strong>습</strong>도 및 <strong>온</strong>도 센서입니다. 첫 번째 매개 변수는 사용 중인 센서가 가상 *DHT11* 센서임을 코드에 알립니다. 두 번째 매개 변수는 센서가 연결된 포트가 다음과 같음을 코드에 알립니다: `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 위 코드 다음에 무한 루프를 추가하여 온도 센서 값을 가져와 콘솔에 출력합니다:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    다음 호출은 `sensor.read()` 습도와 온도가 들어 있는 튜플을 반환합니다. 온도 값만 필요하므로 습도 값은 무시합니다. 그런 다음 온도 값을 콘솔에 출력합니다.

1. 다음의 끝에 10초 동안 짧게 대기하는 코드를 추가합니다 `loop` 온도 수준을 계속 확인할 필요는 없습니다. 대기하면 장치의 전력 소비가 줄어듭니다.

    ```python
    time.sleep(10)
    ```

1. 가상 환경이 활성화된 VS Code 터미널에서 다음을 실행하여 Python 앱을 실행합니다:

    ```sh
    python app.py
    ```

1. CounterFit 앱에서 앱이 읽을 온도 센서 값을 변경합니다. 두 가지 방법으로 변경할 수 있습니다:

    <em> 다음 상자에 숫자를 입력합니다: </em>값* 온도 센서의 상자에 숫자를 입력한 다음 <strong>설정</strong> 버튼을 선택합니다. 입력한 숫자가 센서에서 반환되는 값이 됩니다.

    <em> 다음 확인란을 선택합니다: </em>무작위<em> 그런 다음 다음을 입력합니다: </em>최솟값<em> 및 </em>최댓값<em> 값을 입력한 다음 <strong>설정</strong> 버튼을 선택합니다. 센서가 값을 읽을 때마다 다음 범위에서 임의의 숫자를 읽습니다: </em>최솟값<em> 및 </em>최댓값*.

    설정한 값이 콘솔에 표시됩니다. 다음 설정을 변경해 보세요: <em>값</em> 또는 <em>무작위</em> 설정을 변경하면 값이 바뀌는 것을 확인할 수 있습니다.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 이 코드는 다음에서 찾을 수 있습니다: [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) 폴더.

😀 온도 센서 프로그램이 성공적으로 실행되었습니다!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->