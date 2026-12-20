# IoT 장치를 클라우드에 연결하기 - Wio Terminal

이번 강의에서는 Wio Terminal을 IoT Hub에 연결하여 원격 분석 데이터를 보내고 명령을 받습니다.

## 장치를 IoT Hub에 연결하기

다음 단계는 장치를 IoT Hub에 연결하는 것입니다.

### 작업 - IoT Hub에 연결하기

1. 다음 항목을 엽니다 `soil-moisture-sensor` 프로젝트를 VS Code에서 엽니다

1. 다음 항목을 엽니다 `platformio.ini` 파일을 엽니다. 다음 항목을 제거합니다 `knolleary/PubSubClient` 라이브러리 종속성. 이 항목은 공개 MQTT 브로커에 연결하는 데 사용되었으며, IoT Hub에 연결할 때는 필요하지 않습니다.

1. 다음 라이브러리 종속성을 추가합니다:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    해당 `Seeed Arduino RTC` 라이브러리는 Wio Terminal의 실시간 시계와 상호 작용하는 코드를 제공하며, 시간을 추적하는 데 사용됩니다. 나머지 라이브러리는 IoT 장치가 IoT Hub에 연결할 수 있게 합니다.

1. 다음 내용을 `platformio.ini` 파일 맨 아래에 추가합니다:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    이 코드는 Arduino IoT Hub 코드를 컴파일할 때 필요한 컴파일러 플래그를 설정합니다.

1. 다음 항목을 엽니다 `config.h` 헤더 파일을 엽니다. 모든 MQTT 설정을 제거하고 장치 연결 문자열을 위한 다음 상수를 추가합니다:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    다음을 `<connection string>` 앞서 복사한 장치 연결 문자열로 바꿉니다.

1. IoT Hub에 연결할 때는 시간 기반 토큰을 사용합니다. 즉, IoT 장치는 현재 시간을 알아야 합니다. Windows, macOS, Linux와 같은 운영 체제와 달리 마이크로컨트롤러는 인터넷을 통해 현재 시간을 자동으로 동기화하지 않습니다. 따라서 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 서버에서 현재 시간을 가져오는 코드를 추가해야 합니다. 시간을 가져온 다음에는 Wio Terminal의 실시간 시계에 저장할 수 있으므로, 장치의 전원이 끊기지 않는 한 나중에 정확한 시간을 요청할 수 있습니다. 다음 코드를 사용하여 `ntp.h` 이라는 새 파일을 추가합니다:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    이 코드의 세부 사항은 이 강의의 범위를 벗어납니다. 이 코드는 `initTime` 라는 함수를 정의합니다. 이 함수는 NTP 서버에서 현재 시간을 가져와 Wio Terminal의 시계를 설정합니다.

1. 다음 항목을 엽니다 `main.cpp` 파일을 열고 다음을 포함한 모든 MQTT 코드를 제거합니다: `PubSubClient.h` 헤더 파일, `PubSubClient` 변수 선언, `reconnectMQTTClient` 메서드와 `createMQTTClient` 메서드 및 이 변수와 메서드를 호출하는 코드. 이 파일에는 WiFi에 연결하고, 토양 수분을 측정하고, 그 값으로 JSON 문서를 만드는 코드만 남아 있어야 합니다.

1. 다음 `#include` 지시문을 `main.cpp` 파일 맨 위에 추가하여 IoT Hub 라이브러리의 헤더 파일을 포함하고 시간을 설정합니다:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. 다음 호출을 `setup` 함수 끝에 추가하여 현재 시간을 설정합니다:

    ```cpp
    initTime();
    ```

1. 다음 변수 선언을 파일 맨 위의 include 지시문 바로 아래에 추가합니다:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    이 코드는 `IOTHUB_DEVICE_CLIENT_LL_HANDLE`를 선언합니다. 이는 IoT Hub 연결에 대한 핸들입니다.

1. 그 아래에 다음 코드를 추가합니다:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    이 코드는 IoT Hub 연결 상태가 연결 또는 연결 해제 등으로 바뀔 때 호출되는 콜백 함수를 선언합니다. 상태는 직렬 포트로 전송됩니다.

1. 그 아래에 IoT Hub에 연결하는 함수를 추가합니다:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    이 코드는 IoT Hub 라이브러리 코드를 초기화한 다음 `config.h` 헤더 파일에 있는 연결 문자열을 사용하여 연결을 생성합니다. 이 연결은 MQTT를 기반으로 합니다. 연결에 실패하면 그 내용이 직렬 포트로 전송됩니다. 출력에 이 메시지가 표시되면 연결 문자열을 확인하세요. 마지막으로 연결 상태 콜백을 설정합니다.

1. 이 함수를 `setup` 함수에서 호출을 수행한 다음 호출합니다 `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT 클라이언트와 마찬가지로 이 코드는 단일 스레드에서 실행되므로 허브에서 보내고 허브로 보내는 메시지를 처리할 시간이 필요합니다. 이를 위해 다음 내용을 `loop` 함수 맨 위에 추가합니다:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. 이 코드를 빌드하고 업로드합니다. 직렬 모니터에서 연결 상태를 확인할 수 있습니다:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    출력에는 먼저 NTP 시간을 가져온 다음 장치 클라이언트가 연결되는 과정이 표시됩니다. 연결하는 데 몇 초가 걸릴 수 있으므로 장치가 연결되는 동안 출력에 토양 수분 값이 표시될 수도 있습니다.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## 원격 분석 데이터 보내기

이제 장치가 연결되었으므로 MQTT 브로커 대신 IoT Hub로 원격 분석 데이터를 보낼 수 있습니다.

### 작업 - 원격 분석 데이터 보내기

1. 다음 함수를 `setup` 함수 위에 추가합니다:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    이 코드는 매개 변수로 전달된 문자열에서 IoT Hub 메시지를 만들고, 허브로 보낸 다음, 메시지 객체를 정리합니다.

1. 다음 코드를 `loop` 함수에서 원격 분석 데이터가 직렬 포트로 전송되는 줄 바로 뒤에 호출합니다:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## 명령 처리하기

장치는 릴레이를 제어하기 위해 서버 코드에서 보내는 명령을 처리해야 합니다. 이 명령은 직접 메서드 요청으로 전송됩니다.

## 작업 - 직접 메서드 요청 처리하기

1. 다음 코드를 `connectIoTHub` 함수 앞에 추가합니다:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    이 코드는 IoT Hub 라이브러리가 직접 메서드 요청을 받았을 때 호출할 수 있는 콜백 메서드를 정의합니다. 요청된 메서드는 `method_name` 매개 변수로 전달됩니다. 이 함수는 호출된 메서드를 직렬 포트에 출력한 다음, 메서드 이름에 따라 릴레이를 켜거나 끕니다.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. 다음 코드를 `directMethodCallback` 함수 끝에 추가합니다:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    직접 메서드 요청에는 응답이 필요하며, 응답은 텍스트 응답과 반환 코드의 두 부분으로 구성됩니다. 이 코드는 다음 JSON 문서와 같은 결과를 만듭니다:

    ```JSON
    {
        "Result": ""
    }
    ```

    그런 다음 이 내용을 `response` 매개 변수에 복사하고, 이 응답의 크기를 `response_size` 매개 변수에 설정합니다. 그런 다음 이 코드는 `IOTHUB_CLIENT_OK` 을 반환하여 메서드가 정상적으로 처리되었음을 나타냅니다.

1. 다음 내용을 `connectIoTHub` 함수 끝에 추가하여 콜백을 연결합니다:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. 이 `loop` 함수는 IoT Hub가 보내는 이벤트를 처리하기 위해 `IoTHubDeviceClient_LL_DoWork` 함수를 호출합니다. 하지만 이는 10초마다 한 번씩만 호출되므로 직접 메서드도 10초마다 한 번씩만 처리됩니다. 이를 더 효율적으로 만들기 위해 10초 지연을 여러 번의 짧은 지연으로 나누고, 매번 `delay`을 호출할 수 있습니다. 이렇게 하려면 다음 코드를 `IoTHubDeviceClient_LL_DoWork` 함수 위에 추가합니다: `loop` 이 코드는

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    를 호출한 다음 매번 100ms씩 지연하면서 반복 실행됩니다. 이는 `IoTHubDeviceClient_LL_DoWork` 매개 변수에 지정된 시간만큼 지연하는 데 필요한 횟수만큼 반복됩니다. 따라서 장치가 직접 메서드 요청을 처리하기 위해 대기하는 시간은 최대 100ms입니다.  `delay_time` 매개 변수

1. 의 `loop` 호출을 제거하고, `IoTHubDeviceClient_LL_DoWork`호출을 다음과 같이 바꾸어 새 함수를 호출합니다: `delay(10000)` 다음 코드는

    ```cpp
    work_delay(10000);
    ```

> 에서 찾을 수 있습니다 [코드/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) 폴더.

😀 토양 수분 센서 프로그램이 IoT Hub에 연결되었습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->