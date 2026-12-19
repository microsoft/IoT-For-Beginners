# 야간 조명 만들기 - 가상 IoT 하드웨어

이 단원에서는 가상 IoT 장치에 LED를 추가하고 이를 사용해 야간 조명을 만듭니다.

## 가상 하드웨어

야간 조명에는 CounterFit 앱에서 만든 액추에이터 하나가 필요합니다.

액추에이터는 **LED**. 실제 IoT 장치에서는 [발광 다이오드](https://wikipedia.org/wiki/Light-emitting_diode) 로, 전류가 흐를 때 빛을 냅니다. 이는 켜짐과 꺼짐, 두 가지 상태를 가지는 디지털 액추에이터입니다. 값 1을 보내면 LED가 켜지고, 0을 보내면 꺼집니다.

야간 조명의 로직을 의사 코드로 나타내면 다음과 같습니다.

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### CounterFit에 액추에이터 추가

가상 LED를 사용하려면 CounterFit 앱에 추가해야 합니다.

#### 작업 - CounterFit에 액추에이터 추가

CounterFit 앱에 LED를 추가합니다.

1. 이 과제의 이전 부분에서 실행한 CounterFit 웹 앱이 계속 실행 중인지 확인합니다. 실행 중이 아니라면 앱을 시작하고 조도 센서를 다시 추가합니다.

1. LED를 만듭니다.

    1. 다음 *액추에이터 만들기* 상자의 <em>액추에이터</em> 창에서 *액추에이터 유형* 상자를 펼쳐 *LED*.

    1. 다음의 값을 설정합니다. <em>핀</em> 으로 *5*

    1. 다음을 선택합니다. <strong>추가</strong> 버튼을 눌러 핀 5에 LED를 만듭니다.

    ![LED 설정](../../../../../translated_images/ko/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED가 만들어져 액추에이터 목록에 표시됩니다.

    ![만들어진 LED](../../../../../translated_images/ko/counterfit-led.c0ab02de6d256ad8.webp)

    LED를 만든 후에는 다음을 사용해 색상을 변경할 수 있습니다. <em>색상</em> 선택기를 사용합니다. 다음을 선택하면 <strong>설정</strong> 버튼을 눌러 선택한 색상으로 변경할 수 있습니다.

### 야간 조명 프로그래밍

이제 CounterFit 조도 센서와 LED를 사용해 야간 조명을 프로그래밍할 수 있습니다.

#### 작업 - 야간 조명 프로그래밍

야간 조명을 프로그래밍합니다.

1. 이 과제의 이전 부분에서 만든 야간 조명 프로젝트를 VS Code에서 엽니다. 필요한 경우 터미널을 종료한 다음 다시 만들어 가상 환경에서 실행되고 있는지 확인합니다.

1. 다음 `app.py` 파일을 엽니다.

1. 다음 코드를 `app.py` 파일에 추가하여 필요한 라이브러리를 가져옵니다. 다른 `import` 문 아래, 파일의 맨 위에 추가해야 합니다.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    이 `from counterfit_shims_grove.grove_led import GroveLed` 문은 `GroveLed` CounterFit Grove shim Python 라이브러리에서 가져옵니다. 이 라이브러리에는 CounterFit 앱에서 만든 LED와 상호 작용하는 코드가 들어 있습니다.

1. 다음 코드를 `light_sensor` 선언문 다음에 추가하여 LED를 관리하는 클래스의 인스턴스를 만듭니다.

    ```python
    led = GroveLed(5)
    ```

    이 줄은 `led = GroveLed(5)` 클래스의 인스턴스를 만들고 핀 `GroveLed` 에 연결합니다. **5** 이 핀은 LED가 연결된 CounterFit Grove 핀입니다.

1. 다음 내부에 확인 코드를 추가하고, `while` 앞에서 조도를 확인한 다음 LED를 켜거나 끕니다. `time.sleep` 를 실행합니다.

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    이 코드는 `light` 값을 확인합니다. 값이 300보다 작으면 `on` 클래스의 `GroveLed` 메서드를 호출해 LED에 디지털 값 1을 보내고 LED를 켭니다. 조도 값이 300 이상이면 `off` 메서드를 호출해 디지털 값 0을 보내고 LED를 끕니다.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. VS Code 터미널에서 다음을 실행해 Python 앱을 실행합니다.

    ```sh
    python3 app.py
    ```

    조도 값이 콘솔에 출력됩니다.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. 다음의 <em>값</em> 또는 <em>무작위</em> 설정을 변경해 조도 값을 300보다 높거나 낮게 조정합니다. LED가 켜지고 꺼집니다.

![조도 변화에 따라 CounterFit 앱의 LED가 켜지고 꺼지는 모습](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) 폴더.

😀 야간 조명 프로그램이 성공적으로 실행되었습니다!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->