# 토양 수분 측정 - Raspberry Pi

이 수업에서는 정전식 토양 수분 센서를 Raspberry Pi에 추가하고, 센서에서 값을 읽어 봅니다.

## 하드웨어

Raspberry Pi에는 정전식 토양 수분 센서가 필요합니다.

사용할 센서는 [정전식 토양 수분 센서](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)입니다. 토양의 정전 용량을 감지하여 토양 수분을 측정하며, 정전 용량은 토양 수분이 변함에 따라 달라집니다. 토양 수분이 증가하면 전압은 감소합니다.

이 센서는 아날로그 센서이므로 아날로그 핀을 사용하며, Pi의 Grove Base Hat에 있는 10비트 ADC가 전압을 1~1,023의 디지털 신호로 변환합니다. 그런 다음 이 신호는 Pi의 GPIO 핀을 통해 I<sup>2</sup>C로 전송됩니다.

### 토양 수분 센서 연결하기

Grove 토양 수분 센서는 Raspberry Pi에 연결할 수 있습니다.

#### 작업 - 토양 수분 센서 연결하기

토양 수분 센서를 연결합니다.

![Grove 토양 수분 센서](../../../../../translated_images/ko/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove 케이블 한쪽 끝을 토양 수분 센서의 소켓에 꽂습니다. 케이블은 한 방향으로만 꽂을 수 있습니다.

1. Raspberry Pi의 전원이 꺼진 상태에서 Grove 케이블의 다른 쪽 끝을 표시가 있는 아날로그 소켓에 연결합니다. **A0** Pi에 장착된 Grove Base Hat의 소켓에 연결합니다. 이 소켓은 GPIO 핀 옆에 있는 소켓 행에서 오른쪽에서 두 번째입니다.

![A0 소켓에 연결된 Grove 토양 수분 센서](../../../../../translated_images/ko/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 토양 수분 센서를 흙에 꽂습니다. 센서에는 '최대 삽입 위치선'이 있습니다. 센서에 흰색 선으로 표시되어 있습니다. 이 선까지 꽂되, 선을 넘겨 꽂지 마세요.

![흙에 꽂은 Grove 토양 수분 센서](../../../../../translated_images/ko/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 토양 수분 센서 프로그래밍하기

이제 Raspberry Pi에서 연결된 토양 수분 센서를 사용하도록 프로그램을 작성할 수 있습니다.

### 작업 - 토양 수분 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. Pi의 전원을 켜고 부팅될 때까지 기다립니다.

1. Pi에서 직접 VS Code를 실행하거나 Remote SSH 확장을 통해 연결합니다.

    > ⚠️ 필요한 경우 [nightlight - 1과의 수업에서 VS Code를 설정하고 실행하는 방법에 대한 안내를 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 터미널에서 `pi` 사용자의 홈 디렉터리에 있는 `soil-moisture-sensor`라는 폴더를 새로 만듭니다. 이 폴더에 `app.py`.

1. VS Code에서 이 폴더를 엽니다.

1. 다음 코드를 `app.py` 파일에 추가하여 필요한 라이브러리를 가져옵니다:

    ```python
    import time
    from grove.adc import ADC
    ```

    이 `import time` 문은 `time` 이 과제의 뒷부분에서 사용할 모듈을 가져옵니다.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 아래에 다음 코드를 추가하여 `ADC` 클래스의 인스턴스를 만듭니다:

    ```python
    adc = ADC()
    ```

1. 이 ADC에서 A0 핀을 통해 값을 읽고 그 결과를 콘솔에 출력하는 무한 루프를 추가합니다. 읽기 작업 사이에 10초 동안 대기하도록 루프를 설정할 수 있습니다.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Python 앱을 실행합니다. 토양 수분 측정값이 콘솔에 출력됩니다. 흙에 물을 더하거나 센서를 흙에서 빼내어 값이 어떻게 변하는지 확인합니다.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    위의 출력 예시에서 물을 더할수록 전압이 떨어지는 것을 확인할 수 있습니다.

> 💁 이 코드는 [코드/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->