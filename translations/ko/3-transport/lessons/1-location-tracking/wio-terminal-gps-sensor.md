# GPS 데이터 읽기 - Wio Terminal

이 강의에서는 Wio Terminal에 GPS 센서를 추가하고 센서에서 값을 읽습니다.

## 하드웨어

Wio Terminal에는 GPS 센서가 필요합니다.

사용할 센서는 [Grove GPS Air530 센서](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)입니다. 이 센서는 여러 GPS 시스템에 연결하여 빠르고 정확하게 위치를 파악할 수 있습니다. 센서는 두 부분으로 구성됩니다. 센서의 핵심 전자 부품과 위성의 전파를 수신하기 위해 가는 선으로 연결된 외부 안테나입니다.

이 센서는 UART 센서이므로 UART를 통해 GPS 데이터를 전송합니다.

### GPS 센서 연결하기

Grove GPS 센서를 Wio Terminal에 연결할 수 있습니다.

#### 작업 - GPS 센서 연결하기

GPS 센서를 연결합니다.

![Grove GPS 센서](../../../../../translated_images/ko/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove 케이블의 한쪽 끝을 GPS 센서의 소켓에 꽂습니다. 한 방향으로만 꽂을 수 있습니다.

1. Wio Terminal을 컴퓨터나 다른 전원 공급 장치에서 분리한 상태에서 Grove 케이블의 다른 쪽 끝을 화면을 바라봤을 때 Wio Terminal의 왼쪽 Grove 소켓에 연결합니다. 이 소켓은 전원 버튼에서 가장 가까운 소켓입니다.

    ![왼쪽 소켓에 연결된 Grove GPS 센서](../../../../../translated_images/ko/wio-gps-sensor.19fd52b81ce58095.webp)

1. 부착된 안테나가 하늘을 향하도록 GPS 센서를 놓습니다. 가능하면 열린 창가나 실외에 두세요. 안테나를 가리는 것이 없으면 더 선명한 신호를 받기 쉽습니다.

1. 이제 Wio Terminal을 컴퓨터에 연결할 수 있습니다.

1. GPS 센서에는 LED가 두 개 있습니다. 데이터가 전송될 때 깜박이는 파란색 LED와 위성에서 데이터를 수신할 때 매초 깜박이는 녹색 LED입니다. Wio Terminal의 전원을 켤 때 파란색 LED가 깜박이는지 확인합니다. 몇 분 후 녹색 LED가 깜박입니다. 깜박이지 않으면 안테나 위치를 조정해야 할 수 있습니다.

## GPS 센서 프로그래밍하기

이제 Wio Terminal에서 연결된 GPS 센서를 사용하도록 프로그래밍할 수 있습니다.

### 작업 - GPS 센서 프로그래밍하기

장치를 프로그래밍합니다.

1. PlatformIO를 사용하여 새 Wio Terminal 프로젝트를 만듭니다. 이 프로젝트의 이름을 `gps-sensor`. `setup` 함수에 코드를 추가하여 직렬 포트를 구성합니다.

1. 다음 include 지시문을 `main.cpp` 파일의 맨 위에 추가합니다. 이 지시문은 왼쪽 Grove 포트를 UART용으로 구성하는 함수가 포함된 헤더 파일을 가져옵니다.

    ```cpp
    #include <wiring_private.h>
    ```

1. 그 아래에 다음 코드 줄을 추가하여 UART 포트에 대한 직렬 포트 연결을 선언합니다:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. 내부 신호 처리기 일부를 이 직렬 포트로 리디렉션하는 코드를 추가해야 합니다. 다음 코드를 `Serial3` 선언 아래에 추가합니다:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. 아래 `setup` 함수에서 `Serial` 포트를 구성하는 부분에 다음 코드로 UART 직렬 포트를 구성합니다:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. 이 코드 아래의 `setup` 함수에 다음 코드를 추가하여 Grove 핀을 직렬 포트에 연결합니다:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. 다음 함수를 `loop` 함수 앞에 추가하여 GPS 데이터를 직렬 모니터로 전송합니다:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. 에서 `loop` 함수에 다음 코드를 추가하여 UART 직렬 포트에서 읽은 출력을 직렬 모니터에 출력합니다:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    이 코드는 UART 직렬 포트에서 데이터를 읽습니다. `readStringUntil` 함수는 종료 문자를 만날 때까지 읽습니다. 여기서는 줄 바꿈 문자가 종료 문자입니다. 이렇게 하면 NMEA 문장 전체를 읽습니다 (NMEA 문장은 줄 바꿈 문자로 끝납니다). UART 직렬 포트에서 데이터를 읽을 수 있는 동안에는 데이터를 읽어 `printGPSData` 함수를 통해 직렬 모니터로 보냅니다. 더 이상 읽을 데이터가 없으면 `loop` 함수는 1초 동안 지연합니다 (1,000ms).

1. 코드를 빌드하여 Wio Terminal에 업로드합니다.

1. 업로드한 후 직렬 모니터를 사용하여 GPS 데이터를 확인할 수 있습니다.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) 폴더.

😀 GPS 센서 프로그램이 성공적으로 실행되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->