# 온도 측정 - Wio Terminal

이 강의에서는 Wio Terminal에 온도 센서를 추가하고, 센서에서 온도 값을 읽습니다.

## 하드웨어

Wio Terminal에는 온도 센서가 필요합니다.

사용할 센서는 [DHT11 습도 및 온도 센서](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)로, 하나의 패키지에 센서 두 개가 결합되어 있습니다. 이 유형은 꽤 널리 사용되며, 시중에는 온도, 습도, 때로는 기압까지 측정하는 센서도 여러 종류 있습니다. 온도 센서 부품은 음의 온도 계수를 갖는 (NTC) 서미스터입니다. 서미스터는 온도가 올라갈수록 저항이 감소합니다.

이 센서는 디지털 센서이므로, 마이크로컨트롤러가 읽을 수 있는 온도 및 습도 데이터가 포함된 디지털 신호를 생성하는 ADC가 내장되어 있습니다.

### 온도 센서 연결하기

Grove 온도 센서는 Wio Terminal의 디지털 포트에 연결할 수 있습니다.

#### 작업 - 온도 센서 연결하기

온도 센서를 연결합니다.

![Grove 온도 센서](../../../../../translated_images/ko/grove-dht11.07f8eafceee17004.webp)

1. Grove 케이블의 한쪽 끝을 습도 및 온도 센서의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Wio Terminal을 컴퓨터나 다른 전원 공급 장치에서 분리한 상태에서, 화면을 바라봤을 때 Wio Terminal 오른쪽에 있는 Grove 소켓에 Grove 케이블의 다른 쪽 끝을 연결합니다. 이 소켓은 전원 버튼에서 가장 멀리 떨어져 있습니다.

![오른쪽 소켓에 연결된 Grove 온도 센서](../../../../../translated_images/ko/wio-temperature-sensor.2934928f38c7f79a.webp)

## 온도 센서 프로그래밍하기

이제 Wio Terminal에서 연결된 온도 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 온도 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. PlatformIO를 사용해 새로운 Wio Terminal 프로젝트를 만듭니다. 프로젝트 이름을 `temperature-sensor`. 다음 `setup` 함수에 코드를 추가하여 직렬 포트를 설정합니다.

    > ⚠️ 필요한 경우 [프로젝트 1, 강의 1의 PlatformIO 프로젝트 생성 안내를 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove 습도 및 온도 센서 라이브러리의 라이브러리 종속성을 프로젝트의 `platformio.ini` 파일에 추가합니다:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 필요한 경우 [프로젝트 1, 강의 4의 PlatformIO 프로젝트에 라이브러리를 추가하는 안내를 참조하세요](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 다음 `#include` 지시문을 기존 항목 아래 파일 맨 위에 추가합니다: `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    이 코드는 센서와 상호 작용하는 데 필요한 파일을 가져옵니다. `DHT.h` 헤더 파일에는 센서 자체를 제어하는 코드가 들어 있으며, `SPI.h` 헤더를 추가하면 앱을 컴파일할 때 센서와 통신하는 데 필요한 코드가 함께 연결됩니다.

1. 함수 앞에`setup` DHT 센서를 선언합니다:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    이는 `DHT` 클래스의 인스턴스를 선언합니다. 이 클래스는 **D**igital **H**umidity and **T**emperature sensor를 관리합니다. 이 센서는 포트 `D0`에 연결됩니다. Wio Terminal의 오른쪽 Grove 소켓입니다. 두 번째 매개변수는 코드에서 사용하는 센서가 *DHT11* 센서임을 나타냅니다. 사용 중인 라이브러리는 이 센서의 다른 변형도 지원합니다.

1. 함수에서 직렬 연결을 설정하는 코드를 `setup` 추가합니다:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 함수 끝에서 마지막 `setup` 뒤에 `delay`DHT 센서를 시작하는 호출을 추가합니다:

    ```cpp
    dht.begin();
    ```

1. 함수에 센서를 호출하고 온도를 직렬 포트에 출력하는 코드를 `loop` 추가합니다:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    이 코드는 비어 있는 float 배열 두 개를 선언하고, 이를 `readTempAndHumidity` 인스턴스의 `DHT` 호출에 전달합니다. 이 호출은 배열에 두 값을 채웁니다. 습도는 배열의 0번째 항목에 저장되고 (C++ 배열의 인덱스는 0부터 시작하므로, 0번째 항목이 배열의 '첫 번째' 항목이라는 점을 기억하세요), 온도는 1번째 항목에 저장됩니다.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. 코드를 빌드하여 Wio Terminal에 업로드합니다.

    > ⚠️ 필요한 경우 [프로젝트 1, 강의 1의 PlatformIO 프로젝트 생성 안내를 참조하세요](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 업로드가 완료되면 직렬 모니터를 사용해 온도를 확인할 수 있습니다:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 이 코드는 [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) 폴더에서 확인할 수 있습니다.

😀 온도 센서 프로그램이 성공적으로 완성되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->