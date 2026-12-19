# 토양 수분 측정 - Wio Terminal

이 강의에서는 Wio Terminal에 정전용량식 토양 수분 센서를 추가하고 센서에서 값을 읽어 보겠습니다.

## 하드웨어

Wio Terminal에는 정전용량식 토양 수분 센서가 필요합니다.

사용할 센서는 [정전용량식 토양 수분 센서](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), 토양의 정전용량을 감지해 토양 수분을 측정합니다. 정전용량은 토양 수분에 따라 달라지는 특성입니다. 토양 수분이 증가하면 전압은 감소합니다.

이 센서는 아날로그 센서이므로 Wio Terminal의 아날로그 핀에 연결하고, 내장 ADC를 사용해 0~1,023의 값으로 변환합니다.

### 토양 수분 센서 연결하기

Grove 토양 수분 센서는 Wio Terminal의 구성 가능한 아날로그/디지털 포트에 연결할 수 있습니다.

#### 작업 - 토양 수분 센서 연결하기

토양 수분 센서를 연결합니다.

![Grove 토양 수분 센서](../../../../../translated_images/ko/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove 케이블의 한쪽 끝을 토양 수분 센서의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Wio Terminal이 컴퓨터나 다른 전원 공급 장치에 연결되어 있지 않은 상태에서, Grove 케이블의 다른 쪽 끝을 화면을 정면으로 보았을 때 Wio Terminal 오른쪽에 있는 Grove 소켓에 연결합니다. 이 소켓은 전원 버튼에서 가장 멀리 떨어져 있습니다.

![오른쪽 소켓에 연결된 Grove 토양 수분 센서](../../../../../translated_images/ko/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 토양 수분 센서를 흙에 꽂습니다. 센서에는 흰색 선으로 표시된 '최대 삽입선'이 있습니다. 이 선까지 꽂되 선을 넘기지 마세요.

![흙에 꽂힌 Grove 토양 수분 센서](../../../../../translated_images/ko/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. 이제 Wio Terminal을 컴퓨터에 연결할 수 있습니다.

## 토양 수분 센서 프로그래밍하기

이제 연결된 토양 수분 센서를 사용하도록 Wio Terminal을 프로그래밍할 수 있습니다.

### 작업 - 토양 수분 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. PlatformIO를 사용해 새 Wio Terminal 프로젝트를 만듭니다. 프로젝트 이름을 `soil-moisture-sensor`(으)로 지정합니다. `setup` 시리얼 포트를 설정하는 함수에 코드를 추가합니다.

    > ⚠️ 필요한 경우 [프로젝트 1, 강의 1의 PlatformIO 프로젝트 생성 안내를 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 이 센서용 라이브러리는 없지만, 내장 Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 함수를 사용해 아날로그 핀에서 값을 읽을 수 있습니다. 먼저 다음 내용을 추가해 아날로그 핀을 입력으로 설정합니다. 그러면 핀에서 값을 읽을 수 있습니다. 다음 내용을 `setup` 함수에 추가합니다.

    ```cpp
    pinMode(A0, INPUT);
    ```

    이 코드는 다음을 설정합니다. `A0` 핀을, 결합된 아날로그/디지털 핀을 전압을 읽을 수 있는 입력 핀으로 설정합니다.

1. 다음 내용을 `loop` 함수에 추가해 이 핀의 전압을 읽습니다.

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. 이 코드 아래에 다음 코드를 추가해 값을 시리얼 포트에 출력합니다.

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 마지막으로 끝에 10초 지연을 추가합니다.

    ```cpp
    delay(10000);
    ```

1. 코드를 빌드하고 Wio Terminal에 업로드합니다.

    > ⚠️ 필요한 경우 [프로젝트 1, 강의 1의 PlatformIO 프로젝트 생성 안내를 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 업로드한 뒤 시리얼 모니터를 사용해 토양 수분을 확인할 수 있습니다. 흙에 물을 조금 붓거나 센서를 흙에서 빼고 값이 어떻게 변하는지 확인합니다.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    위의 출력 예시에서 물을 추가할수록 전압이 낮아지는 것을 볼 수 있습니다.

> 💁 이 코드는 [코드/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 토양 수분 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->