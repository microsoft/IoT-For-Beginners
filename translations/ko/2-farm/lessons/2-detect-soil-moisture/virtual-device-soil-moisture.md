# 토양 수분 측정 - 가상 IoT 하드웨어

이 단원에서는 가상 IoT 장치에 정전식 토양 수분 센서를 추가하고 센서에서 값을 읽습니다.

## 가상 하드웨어

가상 IoT 장치는 시뮬레이션된 Grove 정전식 토양 수분 센서를 사용합니다. 이를 통해 이 실습을 실제 Grove 정전식 토양 수분 센서를 장착한 Raspberry Pi를 사용하는 경우와 동일하게 진행할 수 있습니다.

실제 IoT 장치에서는 토양 수분 센서가 토양의 정전 용량을 감지하여 토양 수분을 측정하는 정전식 센서입니다. 정전 용량은 토양 수분이 변함에 따라 달라지는 특성입니다. 토양 수분이 증가하면 전압은 감소합니다.

이 센서는 아날로그 센서이므로 시뮬레이션된 10비트 ADC를 사용해 1~1,023 사이의 값을 보고합니다.

### CounterFit에 토양 수분 센서 추가

가상 토양 수분 센서를 사용하려면 CounterFit 앱에 추가해야 합니다.

#### 작업 - CounterFit에 토양 수분 센서 추가

CounterFit 앱에 토양 수분 센서를 추가합니다.

1. 컴퓨터에서 다음 이름의 폴더에 새 Python 앱을 만들고 `soil-moisture-sensor` 다음 이름의 파일 하나를 추가한 다음 `app.py` Python 가상 환경을 만들고 CounterFit pip 패키지를 추가합니다.

    > ⚠️ 필요한 경우 [1단원에서 CounterFit Python 프로젝트를 만들고 설정하는 방법을 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. CounterFit 웹 앱이 실행 중인지 확인합니다.

1. 토양 수분 센서를 만듭니다:

    1. 의 *센서 만들기* 상자에서 <em>센서</em> 창의 *센서 유형* 상자를 펼치고 *토양 수분*.

    1. 는 그대로 둡니다. <em>단위</em> 로 설정된 *단위 없음*

    1. 인지 확인합니다. <em>핀</em> 로 설정되어 *0*

    1. 선택합니다. <strong>추가</strong> 버튼을 눌러 *토양 수분* 센서를 핀 0에 만듭니다.

    ![토양 수분 센서 설정](../../../../../translated_images/ko/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    토양 수분 센서가 생성되어 센서 목록에 표시됩니다.

    ![생성된 토양 수분 센서](../../../../../translated_images/ko/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## 토양 수분 센서 앱 프로그래밍

이제 CounterFit 센서를 사용하여 토양 수분 센서 앱을 프로그래밍할 수 있습니다.

### 작업 - 토양 수분 센서 앱 프로그래밍

토양 수분 센서 앱을 프로그래밍합니다.

1. 다음이 `soil-moisture-sensor` VS Code에서 열려 있는지 확인합니다.

1. 파일을 `app.py` 엽니다.

1. 다음 코드를 맨 위에 추가하여 앱을 CounterFit에 연결합니다: `app.py` 다음 코드를

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 파일에 추가하여 필요한 라이브러리를 가져옵니다: `app.py` 파일에 추가합니다:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    다음 `import time` 문은 `time` 모듈을 가져옵니다. 이 모듈은 과제 뒷부분에서 사용됩니다.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. 아래에 다음 코드를 추가하여 클래스의 인스턴스를 만듭니다: `ADC` 클래스:

    ```python
    adc = ADC()
    ```

1. 이 ADC의 핀 0에서 값을 읽고 결과를 콘솔에 출력하는 무한 루프를 추가합니다. 그런 다음 이 루프가 다음 값을 읽기 전에 10초 동안 대기하도록 할 수 있습니다.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. CounterFit 앱에서 앱이 읽을 토양 수분 센서 값을 변경합니다. 다음 두 가지 방법 중 하나로 변경할 수 있습니다:

    <em> 토양 수분 센서의 </em>값* 상자에 숫자를 입력한 다음 <strong>설정</strong> 버튼을 선택합니다. 입력한 숫자가 센서에서 반환되는 값이 됩니다.

    <em> 확인란을 선택하고 </em>무작위<em> 에 체크한 다음 </em>최솟값<em> 및 </em>최댓값<em> 을 입력하고 <strong>설정</strong> 버튼을 선택합니다. 센서가 값을 읽을 때마다 </em>최솟값<em> 과 </em>최댓값*.

1. 사이의 임의의 숫자를 읽습니다. Python 앱을 실행하면 토양 수분 측정값이 콘솔에 표시됩니다. 값을 변경하려면 <em>값</em> 또는 <em>무작위</em> 설정을 바꿔 보세요.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 이 코드는 [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->