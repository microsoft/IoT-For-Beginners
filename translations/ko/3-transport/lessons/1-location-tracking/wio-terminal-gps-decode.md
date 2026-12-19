# GPS 데이터 디코딩 - Wio Terminal

이번 강의에서는 Wio Terminal이 GPS 센서에서 읽은 NMEA 메시지를 디코딩하고 위도와 경도를 추출합니다.

## GPS 데이터 디코딩

시리얼 포트에서 원시 NMEA 데이터를 읽으면 오픈 소스 NMEA 라이브러리를 사용해 디코딩할 수 있습니다.

### 작업 - GPS 데이터 디코딩

GPS 데이터를 디코딩하도록 장치를 프로그래밍합니다.

1. 다음 `gps-sensor` 앱 프로젝트를 아직 열지 않았다면 엽니다

1. 다음에 대한 라이브러리 종속성을 추가합니다. [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) 라이브러리를 프로젝트의 `platformio.ini` 파일에 추가합니다. 이 라이브러리에는 NMEA 데이터를 디코딩하는 코드가 포함되어 있습니다.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. 에서 `main.cpp`, TinyGPSPlus 라이브러리에 대한 include 지시문을 추가합니다:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. 선언 아래에 `Serial3`, NMEA 문장을 처리할 TinyGPSPlus 객체를 선언합니다:

    ```cpp
    TinyGPSPlus gps;
    ```

1. 내용을 `printGPSData` 함수의 내용을 다음과 같이 변경합니다:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    이 코드는 UART 시리얼 포트에서 다음 문자를 읽어 `gps` NMEA 디코더에 전달합니다. 각 문자를 처리한 후 디코더가 유효한 문장을 읽었는지 확인하고, 이어서 유효한 위치를 읽었는지 확인합니다. 위치가 유효하면 해당 위치를 시리얼 모니터에 출력하고, 이 위치를 계산하는 데 사용된 위성의 수도 함께 표시합니다.

1. 코드를 빌드하고 Wio Terminal에 업로드합니다.

1. 업로드한 후 시리얼 모니터를 사용해 GPS 위치 데이터를 확인할 수 있습니다.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 이 코드는 다음 [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 데이터 디코딩을 포함한 GPS 센서 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->