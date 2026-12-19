# 야간 조명 만들기 - 가상 IoT 하드웨어

이 단원에서는 가상 IoT 장치에 조도 센서를 추가합니다.

## 가상 하드웨어

야간 조명에는 CounterFit 앱에서 만든 센서 하나가 필요합니다.

센서는 **조도 센서**. 물리적 IoT 장치에서는 [광다이오드](https://wikipedia.org/wiki/Photodiode) 로, 빛을 전기 신호로 변환합니다. 조도 센서는 표준 측정 단위(예: [럭스](https://wikipedia.org/wiki/Lux).

### CounterFit에 센서 추가

가상 조도 센서를 사용하려면 CounterFit 앱에 추가해야 합니다.

#### 작업 - CounterFit에 센서 추가

CounterFit 앱에 조도 센서를 추가합니다.

1. 이 과제의 이전 부분에서 실행했던 CounterFit 웹 앱이 실행 중인지 확인합니다. 실행 중이 아니라면 시작합니다.

1. 조도 센서를 만듭니다:

    1. 의 *센서 만들기* 상자에서 <em>센서</em> 창의 *센서 유형* 상자를 펼친 다음 <em>빛</em>.

    1. 는 <em>단위</em> 를 *NoUnits*

    1. 가 <em>핀</em> 으로 설정되어 있는지 확인합니다 *0*

    1. 를 선택한 다음 <strong>추가</strong> 버튼을 눌러 핀 0에 조도 센서를 만듭니다

    ![조도 센서 설정](../../../../../translated_images/ko/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    조도 센서가 만들어져 센서 목록에 표시됩니다.

    ![만들어진 조도 센서](../../../../../translated_images/ko/counterfit-light-sensor.5d0f5584df56b90f.webp)

## 조도 센서 프로그래밍

이제 장치에서 기본 제공 조도 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - 조도 센서 프로그래밍

장치를 프로그래밍합니다.

1. 이 과제의 이전 부분에서 만든 야간 조명 프로젝트를 VS Code에서 엽니다. 필요한 경우 터미널을 종료한 후 다시 만들어 가상 환경에서 실행되도록 합니다.

1. 파일을 엽니다 `app.py` 파일

1. 다음 코드를 파일 맨 위에 추가합니다 `app.py` 나머지 `import` 문과 함께 필요한 라이브러리를 가져옵니다:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    이 `import time` 문은 Python의 `time` 모듈을 가져옵니다. 이 모듈은 과제의 뒷부분에서 사용합니다.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. 조도 센서를 관리하는 클래스의 인스턴스를 만들려면 다음 코드를 파일 맨 아래에 추가합니다:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    이 줄은 `light_sensor = GroveLightSensor(0)` 의 인스턴스를 만들고 `GroveLightSensor` 클래스를 핀에 연결합니다 **0** - 조도 센서가 연결된 CounterFit Grove 핀입니다.

1. 위 코드 다음에 무한 루프를 추가하여 조도 센서 값을 읽고 콘솔에 출력합니다:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    이 코드는 `light` 속성을 사용하여 현재 조도를 읽습니다. 이 속성은 `GroveLightSensor` 클래스의 아날로그 값을 핀에서 읽습니다. 그런 다음 이 값을 콘솔에 출력합니다.

1. 끝에 1초 동안 짧게 대기하는 코드를 추가합니다 `while` 루프에서는 조도를 계속 확인할 필요가 없습니다. 대기하면 장치의 전력 소비를 줄일 수 있습니다.

    ```python
    time.sleep(1)
    ```

1. VS Code 터미널에서 다음을 실행해 Python 앱을 실행합니다:

    ```sh
    python3 app.py
    ```

    조도 값이 콘솔에 출력됩니다. 처음에는 이 값이 0입니다.

1. CounterFit 앱에서 앱이 읽을 조도 센서 값을 변경합니다. 다음 두 가지 방법 중 하나로 변경할 수 있습니다:

    <em> 조도 센서의 </em>값* 상자에 숫자를 입력한 다음 <strong>설정</strong> 버튼을 선택합니다. 입력한 숫자가 센서에서 반환되는 값이 됩니다.

    <em> 확인란을 선택하고 </em>무작위<em> 를 선택한 다음 </em>최소<em> 및 </em>최대<em> 값을 입력하고 <strong>설정</strong> 버튼을 선택합니다. 센서가 값을 읽을 때마다 </em>최소<em> 와 </em>최대*.

    사이의 임의의 숫자를 읽습니다. 설정한 값이 콘솔에 출력됩니다. 값을 변경하려면 <em>값</em> 또는 <em>무작위</em> 설정을 변경합니다.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 이 코드는 [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) 폴더에서 찾을 수 있습니다.

😀 야간 조명 프로그램을 성공적으로 만들었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->