# 근접 감지 - Wio Terminal

이 단원에서는 Wio Terminal에 근접 센서를 추가하고 거리를 읽어 봅니다.

## 하드웨어

Wio Terminal에는 근접 센서가 필요합니다.

사용할 센서는 [Grove Time of Flight 거리 센서](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)입니다. 이 센서는 레이저 거리 측정 모듈을 사용해 거리를 감지합니다. 측정 범위는 10mm~2000mm입니다 (1cm~2m)이며, 이 범위 내의 값을 상당히 정확하게 보고합니다. 1000mm를 초과하는 거리는 8109mm로 보고됩니다.

레이저 거리 측정기는 센서의 뒷면, Grove 소켓의 반대쪽에 있습니다.

이 센서는 I<sup>2</sup>C 센서입니다.

### Time of Flight 센서 연결하기

Grove Time of Flight 센서는 Wio Terminal에 연결할 수 있습니다.

#### 작업 - Time of Flight 센서 연결하기

Time of Flight 센서를 연결합니다.

![Grove Time of Flight 센서](../../../../../translated_images/ko/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove 케이블의 한쪽 끝을 Time of Flight 센서의 소켓에 꽂습니다. 한 방향으로만 들어갑니다.

1. Wio Terminal을 컴퓨터나 다른 전원 공급 장치에서 분리한 상태에서, Grove 케이블의 다른 쪽 끝을 화면을 바라봤을 때 Wio Terminal 왼쪽에 있는 Grove 소켓에 연결합니다. 이 소켓은 전원 버튼에서 가장 가까운 소켓입니다. 이 소켓은 디지털 및 I<sup>2</sup>C 겸용 소켓입니다.

![왼쪽 소켓에 연결된 Grove Time of Flight 센서](../../../../../translated_images/ko/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. 이제 Wio Terminal을 컴퓨터에 연결할 수 있습니다.

## Time of Flight 센서 프로그래밍하기

이제 연결된 Time of Flight 센서를 사용하도록 Wio Terminal을 프로그래밍할 수 있습니다.

### 작업 - Time of Flight 센서 프로그래밍하기

1. PlatformIO를 사용해 완전히 새로운 Wio Terminal 프로젝트를 만듭니다. 이 프로젝트의 이름을 `distance-sensor`(으)로 지정합니다. 다음 함수에 코드를 추가해 직렬 포트를 설정합니다. `setup` 함수

1. 프로젝트의 파일에 Seeed Grove Time of Flight 거리 센서 라이브러리의 라이브러리 종속성을 추가합니다 `platformio.ini` 파일:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. 에서 `main.cpp`기존 include 지시문 아래에 다음 내용을 추가해 `Seeed_vl53l0x` 클래스의 인스턴스를 선언하고 Time of Flight 센서와 상호 작용하도록 합니다:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. 다음 내용을 `setup` 함수 끝에 추가해 센서를 초기화합니다:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. 에서 `loop` 함수에서 센서 값을 읽습니다:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    이 코드는 데이터를 읽어 저장할 데이터 구조를 초기화한 다음, 이를 `PerformSingleRangingMeasurement` 메서드에 전달합니다. 이 메서드에서 거리 측정값이 채워집니다.

1. 그 아래에 거리 측정값을 출력한 다음 1초 동안 대기하도록 작성합니다:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. 이 코드를 빌드하고 업로드한 다음 실행합니다. 시리얼 모니터에서 거리 측정값을 확인할 수 있습니다. 센서 가까이에 물체를 두면 거리 측정값이 표시됩니다:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    거리 측정기는 센서 뒷면에 있으므로 거리를 측정할 때 올바른 면을 사용해야 합니다.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ko/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) 폴더.

😀 근접 센서 프로그램을 성공적으로 완성했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->