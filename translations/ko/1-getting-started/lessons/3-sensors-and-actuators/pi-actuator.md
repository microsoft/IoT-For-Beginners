# 야간 조명 만들기 - Raspberry Pi

이 수업의 이 부분에서는 Raspberry Pi에 LED를 추가하고 이를 사용해 야간 조명을 만듭니다.

## 하드웨어

이제 야간 조명에 액추에이터가 필요합니다.

액추에이터는 **LED**, 즉 [발광 다이오드](https://wikipedia.org/wiki/Light-emitting_diode) 전류가 흐르면 빛을 내는 장치입니다. LED는 켜짐과 꺼짐의 두 가지 상태를 가진 디지털 액추에이터입니다. 값 1을 보내면 LED가 켜지고, 0을 보내면 꺼집니다. LED는 외부 Grove 액추에이터이므로 Raspberry Pi의 Grove Base hat에 연결해야 합니다.

야간 조명의 로직을 의사 코드로 나타내면 다음과 같습니다.

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED 연결하기

Grove LED는 여러 LED를 선택할 수 있는 모듈로 제공되므로 원하는 색상을 고를 수 있습니다.

#### 작업 - LED 연결하기

LED를 연결합니다.

![Grove LED](../../../../../translated_images/ko/grove-led.6c853be93f473cf2.webp)

1. 원하는 LED를 골라 다리를 LED 모듈의 두 구멍에 꽂습니다.

    LED는 발광 다이오드이며, 다이오드는 전류를 한 방향으로만 흐르게 하는 전자 부품입니다. 따라서 LED를 올바른 방향으로 연결해야 작동합니다.

    LED의 다리 하나는 양극 핀이고 다른 하나는 음극 핀입니다. LED는 완벽한 원형이 아니며 한쪽이 약간 평평합니다. 약간 평평한 쪽이 음극 핀입니다. LED를 모듈에 연결할 때는 둥근 쪽에 있는 핀을 다음 표시가 있는 소켓에 연결해야 합니다. **+** 모듈 바깥쪽에 있는 소켓에 연결하고, 평평한 쪽은 모듈 중앙에 더 가까운 소켓에 연결합니다.

1. LED 모듈에는 밝기를 조절하는 회전식 버튼이 있습니다. 작은 십자 드라이버를 사용해 시계 반대 방향으로 최대한 돌려 처음에는 밝기를 최대로 설정합니다.

1. Grove 케이블의 한쪽 끝을 LED 모듈의 소켓에 꽂습니다. 한 방향으로만 들어갑니다.

1. Raspberry Pi의 전원을 끈 상태에서 Grove 케이블의 다른 쪽 끝을 다음 표시가 있는 디지털 소켓에 연결합니다. **D5** Pi에 장착된 Grove Base hat에 있습니다. 이 소켓은 GPIO 핀 옆 소켓 줄에서 왼쪽으로부터 두 번째입니다.

![D5 소켓에 연결된 Grove LED](../../../../../translated_images/ko/pi-led.97f1d474981dc35d.webp)

## 야간 조명 프로그래밍하기

이제 Grove 조도 센서와 Grove LED를 사용해 야간 조명을 프로그래밍할 수 있습니다.

### 작업 - 야간 조명 프로그래밍하기

야간 조명을 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. 이 과제의 이전 부분에서 만든 야간 조명 프로젝트를 VS Code에서 엽니다. Pi에서 직접 실행하거나 Remote SSH 확장 프로그램을 사용해 연결할 수 있습니다.

1. 다음 코드를 `app.py` 파일에 추가해 필요한 라이브러리를 가져옵니다. 이 코드는 다른 `import` 줄 아래, 파일 맨 위에 추가해야 합니다.

    ```python
    from grove.grove_led import GroveLed
    ```

    이 `from grove.grove_led import GroveLed` 문은 Grove Python 라이브러리에서 `GroveLed` 를 가져옵니다. 이 라이브러리에는 Grove LED와 상호 작용하는 코드가 들어 있습니다.

1. 다음 코드를 `light_sensor` 선언 뒤에 추가하여 LED를 관리하는 클래스의 인스턴스를 만듭니다:

    ```python
    led = GroveLed(5)
    ```

    다음 줄은 `led = GroveLed(5)` 의 인스턴스를 만들고 `GroveLed` 핀에 연결합니다. **D5** - LED가 연결된 디지털 Grove 핀입니다.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 다음 코드를 `while` 루프 안에, 그리고 `time.sleep` 앞에 추가해 조도 값을 확인하고 LED를 켜거나 끕니다:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    이 코드는 `light` 값을 확인합니다. 값이 300보다 작으면 `on` 클래스의 메서드를 호출해 `GroveLed` LED에 디지털 값 1을 보내고 LED를 켭니다. 조도 값이 300 이상이면 `off` 메서드를 호출해 LED에 디지털 값 0을 보내고 LED를 끕니다.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. VS Code 터미널에서 다음 명령을 실행해 Python 앱을 실행합니다:

    ```sh
    python3 app.py
    ```

    조도 값이 콘솔에 출력됩니다.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 조도 센서를 가렸다가 다시 드러내 보세요. 조도 값이 300 이하일 때 LED가 켜지고, 300보다 클 때 꺼지는 것을 확인합니다.

    > 💁 LED가 켜지지 않으면 올바른 방향으로 연결했는지, 회전식 버튼이 최대로 켜져 있는지 확인합니다.

![조도 값이 변함에 따라 켜지고 꺼지는 Pi에 연결된 LED](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 이 코드는 [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) 폴더에서 찾을 수 있습니다.

😀 야간 조명 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->