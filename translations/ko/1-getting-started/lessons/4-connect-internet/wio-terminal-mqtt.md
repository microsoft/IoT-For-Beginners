# 인터넷으로 야간 조명 제어하기 - Wio Terminal

IoT 장치는 *test.mosquitto.org* 와 MQTT를 사용해 조도 센서 판독값을 텔레메트리 값으로 보내고 LED를 제어하는 명령을 받아 통신하도록 코딩해야 합니다.

이 수업의 이 부분에서는 Wio Terminal을 MQTT 브로커에 연결합니다.

## WiFi 및 MQTT Arduino 라이브러리 설치

MQTT 브로커와 통신하려면 Wio Terminal의 WiFi 칩을 사용하고 MQTT와 통신할 수 있도록 Arduino 라이브러리를 설치해야 합니다. Arduino 장치용 프로그램을 개발할 때는 오픈 소스 코드가 포함되어 있고 다양한 기능을 구현하는 여러 라이브러리를 사용할 수 있습니다. Seeed는 Wio Terminal이 WiFi로 통신할 수 있도록 라이브러리를 제공합니다. 다른 개발자들이 MQTT 브로커와 통신하는 라이브러리를 공개했으며, 이 장치에서 이를 사용합니다.

이 라이브러리는 PlatformIO로 자동 가져와 장치용으로 컴파일할 수 있는 소스 코드로 제공됩니다. 이렇게 하면 Arduino 프레임워크를 지원하는 모든 장치에서 Arduino 라이브러리를 사용할 수 있습니다. 단, 해당 라이브러리에 필요한 특정 하드웨어가 장치에 있어야 합니다. Seeed WiFi 라이브러리처럼 일부 라이브러리는 특정 하드웨어 전용입니다.

라이브러리는 전역으로 설치하여 필요한 경우 컴파일하거나 특정 프로젝트에 설치할 수 있습니다. 이 과제에서는 라이브러리를 프로젝트에 설치합니다.

✅ 라이브러리 관리와 라이브러리 검색 및 설치 방법에 대한 자세한 내용은 [PlatformIO 라이브러리 문서](https://docs.platformio.org/en/latest/librarymanager/index.html).

### 과제 - WiFi 및 MQTT Arduino 라이브러리 설치

Arduino 라이브러리를 설치합니다.

1. VS Code에서 야간 조명 프로젝트를 엽니다.

1. 다음 내용을 `platformio.ini` 파일 끝에 추가합니다:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    이 코드는 Seeed WiFi 라이브러리를 가져옵니다. `@ <number>` 구문은 라이브러리의 특정 버전 번호를 지정합니다.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 다음 내용을 `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    가져옵니다: [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT 클라이언트

## WiFi에 연결

이제 Wio Terminal을 WiFi에 연결할 수 있습니다.

### 과제 - WiFi에 연결

Wio Terminal을 WiFi에 연결합니다.

1. 새 파일을 만듭니다. `src` 폴더에 `config.h`. 다음 중 하나를 선택해 만들 수 있습니다: `src` 폴더 또는 `main.cpp` 그 안의 파일을 선택한 다음 탐색기에서 **새 파일** 버튼을 선택합니다. 이 버튼은 커서를 탐색기 위에 놓았을 때만 표시됩니다.

    ![새 파일 버튼](../../../../../translated_images/ko/vscode-new-file-button.182702340fe6723c.webp)

1. WiFi 인증 정보를 정의하려면 이 파일에 다음 코드를 추가합니다:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    을 `<SSID>` WiFi의 SSID로 바꿉니다. `<PASSWORD>` 을 WiFi 비밀번호로 바꿉니다.

1. 파일을 `main.cpp` 엽니다

1. 다음 지시문을 `#include` 파일 맨 위에 추가합니다:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    이 코드는 앞서 추가한 라이브러리의 헤더 파일과 설정 헤더 파일을 포함합니다. PlatformIO가 라이브러리의 코드를 가져오도록 하려면 이러한 헤더 파일이 필요합니다. 헤더 파일을 명시적으로 포함하지 않으면 일부 코드가 컴파일되지 않아 컴파일러 오류가 발생합니다.

1. 다음 코드를 `setup` 함수 위에 추가합니다:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    이 코드는 장치가 WiFi에 연결되지 않은 동안 반복 실행되며, 설정 헤더 파일의 SSID와 비밀번호를 사용해 연결을 시도합니다.

1. 이 함수를 `setup` 함수의 맨 아래, 핀을 설정한 다음에 호출하도록 추가합니다.

    ```cpp
    connectWiFi();
    ```

1. WiFi 연결이 작동하는지 확인하려면 이 코드를 장치에 업로드합니다. 시리얼 모니터에 다음과 같이 표시되어야 합니다.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT에 연결

Wio Terminal이 WiFi에 연결되면 MQTT 브로커에 연결할 수 있습니다.

### 과제 - MQTT에 연결

MQTT 브로커에 연결합니다.

1. MQTT 브로커의 연결 정보를 정의하려면 다음 코드를 `config.h` 파일의 맨 아래에 추가합니다:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    을 `<ID>` 이 장치 클라이언트의 이름과 나중에 장치가 게시하고 구독하는 토픽에 사용할 고유 ID로 바꿉니다. *test.mosquitto.org* 브로커는 공개 브로커로, 이 과제를 수행 중인 다른 학생을 비롯한 많은 사람이 사용합니다. 고유한 MQTT 클라이언트 이름과 토픽 이름을 사용하면 다른 사람의 코드와 충돌하지 않습니다. 이 과제에서 나중에 서버 코드를 만들 때도 이 ID가 필요합니다.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. 파일을 `main.cpp` 열고 다음 코드를 `connectWiFi` 함수 아래, `setup` 함수 위에 추가합니다:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    이 코드는 Wio Terminal WiFi 라이브러리를 사용해 WiFi 클라이언트를 만든 다음, 이를 사용해 MQTT 클라이언트를 만듭니다.

1. 이 코드 아래에 다음을 추가합니다:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    이 함수는 MQTT 브로커 연결을 확인하고 연결되어 있지 않으면 다시 연결합니다. 연결되지 않은 동안 계속 반복하며 설정 헤더 파일에 정의된 고유한 클라이언트 이름을 사용해 연결을 시도합니다.

    If the connection fails, it retries after 5 seconds.

1. 다음 코드를 `reconnectMQTTClient` 함수 아래에 추가합니다:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    이 코드는 클라이언트의 MQTT 브로커를 설정하고 메시지를 받을 때 실행할 콜백도 설정합니다. 그런 다음 브로커에 연결을 시도합니다.

1. 다음을 호출합니다: `createMQTTClient` 함수에서 `setup` WiFi에 연결된 다음에 함수를 호출합니다.

1. 전체 `loop` 함수를 다음으로 바꿉니다:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    이 코드는 먼저 MQTT 브로커에 다시 연결합니다. 연결은 쉽게 끊길 수 있으므로 정기적으로 확인하고 필요한 경우 다시 연결하는 것이 좋습니다. 그런 다음 MQTT 클라이언트의 `loop` 메서드를 호출해 구독한 토픽으로 들어오는 메시지를 처리합니다. 이 앱은 단일 스레드로 실행되므로 백그라운드 스레드에서 메시지를 받을 수 없습니다. 따라서 네트워크 연결에서 대기 중인 메시지를 처리하도록 메인 스레드의 시간을 할애해야 합니다.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Wio Terminal에 코드를 업로드하고 시리얼 모니터에서 장치가 WiFi와 MQTT에 연결되는 것을 확인합니다.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 이 코드는 다음 위치에서 찾을 수 있습니다: [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) 폴더.

😀 장치를 MQTT 브로커에 성공적으로 연결했습니다.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->