# 將 IoT 裝置連線至雲端 - Wio Terminal

在本課程的這個部分，您會將 Wio Terminal 連線至 IoT Hub，以傳送遙測資料並接收命令。

## 將裝置連線至 IoT Hub

下一步是將裝置連線至 IoT Hub。

### 工作 - 連線至 IoT Hub

1. 在 VS Code 中開啟 `soil-moisture-sensor` 專案

1. 開啟 `platformio.ini` 檔案。移除 `knolleary/PubSubClient` 程式庫相依性。此程式庫用於連線至公用 MQTT 代理程式，連線至 IoT Hub 時不需要使用。

1. 新增下列程式庫相依性：

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    此 `Seeed Arduino RTC` 程式庫提供程式碼，可與 Wio Terminal 中的即時時鐘互動，以追蹤時間。其餘程式庫可讓 IoT 裝置連線至 IoT Hub。

1. 在 `platformio.ini` 檔案的底部加入下列內容：

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    這會設定編譯 Arduino IoT Hub 程式碼時所需的編譯器旗標。

1. 開啟 `config.h` 標頭檔。移除所有 MQTT 設定，並新增下列常數以存放裝置連線字串：

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    將 `<connection string>` 替換為先前複製的裝置連線字串。

1. 連線至 IoT Hub 時會使用以時間為基礎的權杖。這表示 IoT 裝置必須知道目前時間。與 Windows、macOS 或 Linux 等作業系統不同，微控制器不會自動透過網際網路同步目前時間。這表示您需要新增程式碼，從 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 伺服器取得目前時間。取得時間後，就能將時間儲存在 Wio Terminal 的即時時鐘中，以便日後要求正確時間，前提是裝置沒有失去電源。新增名為 `ntp.h` 的新檔案，並加入下列程式碼：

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

    本課程不會深入說明這段程式碼。它會定義一個名為 `initTime` 的函式，從 NTP 伺服器取得目前時間，並用來設定 Wio Terminal 上的時鐘。

1. 開啟 `main.cpp` 檔案並移除所有 MQTT 程式碼，包括 `PubSubClient.h` 標頭檔、 `PubSubClient` 變數的宣告、 `reconnectMQTTClient` 和 `createMQTTClient` 方法，以及對這些變數和方法的任何呼叫。此檔案應只包含連線至 WiFi、取得土壤濕度，以及建立包含濕度資料的 JSON 文件所需的程式碼。

1. 在 `#include` 的頂端加入下列 `main.cpp` 指示詞，以納入 IoT Hub 程式庫的標頭檔，並設定時間：

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. 在 `setup` 函式的末尾加入下列呼叫，以設定目前時間：

    ```cpp
    initTime();
    ```

1. 在檔案頂端的 include 指示詞正下方，加入下列變數宣告：

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    這會宣告一個 `IOTHUB_DEVICE_CLIENT_LL_HANDLE`，也就是 IoT Hub 連線的控制代碼。

1. 在此下方加入下列程式碼：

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

    這會宣告一個回呼函式，當 IoT Hub 連線狀態變更時（例如連線或中斷連線）就會呼叫此函式。狀態會傳送至序列埠。

1. 在此下方加入一個連線至 IoT Hub 的函式：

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

    此程式碼會初始化 IoT Hub 程式庫程式碼，接著使用 `config.h` 標頭檔中的連線字串建立連線。此連線是以 MQTT 為基礎。如果連線失敗，錯誤訊息會傳送至序列埠；如果您在輸出中看到此訊息，請檢查連線字串。最後會設定連線狀態回呼。

1. 在 `setup` 函式中，放在呼叫 `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. 之後呼叫此函式。與 MQTT 用戶端一樣，此程式碼會在單一執行緒上執行，因此需要時間處理中樞傳送及傳送至中樞的訊息。請在 `loop` 函式頂端加入下列內容：

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. 建置並上傳此程式碼。您會在序列監控視窗中看到連線狀態：

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    在輸出中，您可以看到先取得 NTP 時間，接著裝置用戶端開始連線。連線可能需要幾秒鐘，因此在裝置連線期間，您可能會在輸出中看到土壤濕度。

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## 傳送遙測資料

現在裝置已連線，您可以將遙測資料傳送至 IoT Hub，而不是 MQTT 代理程式。

### 工作 - 傳送遙測資料

1. 在 `setup` 函式上方加入下列函式：

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    此程式碼會使用傳入參數的字串建立 IoT Hub 訊息、將訊息傳送至中樞，然後清除訊息物件。

1. 在 `loop` 函式中，於將遙測資料傳送至序列埠的那一行之後呼叫此程式碼：

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## 處理命令

裝置需要處理伺服器程式碼傳送的命令，以控制繼電器。此命令會以直接方法要求的形式傳送。

## 工作 - 處理直接方法要求

1. 在 `connectIoTHub` 函式之前加入下列程式碼：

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

    此程式碼會定義一個回呼方法，當 IoT Hub 程式庫收到直接方法要求時即可呼叫此方法。要求的方法會傳入 `method_name` 參數。此函式會將呼叫的方法列印到序列埠，然後依據方法名稱開啟或關閉繼電器。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. 在 `directMethodCallback` 函式的末尾加入下列程式碼：

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    直接方法要求需要回應，而回應分為兩個部分：文字回應和傳回碼。此程式碼會建立如下列 JSON 文件所示的結果：

    ```JSON
    {
        "Result": ""
    }
    ```

    接著會將此內容複製到 `response` 參數中，並將此回應的大小設定在 `response_size` 參數中。接著此程式碼會傳回 `IOTHUB_CLIENT_OK` ，表示方法已成功處理。

1. 在 `connectIoTHub` 函式的末尾加入下列內容，以連接回呼：

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. 此 `loop` 函式會呼叫 `IoTHubDeviceClient_LL_DoWork` 函式，以處理 IoT Hub 傳送的事件。由於 `delay`，此函式每 10 秒才會呼叫一次，這表示直接方法也只會每 10 秒處理一次。若要提升效率，可以將 10 秒的延遲拆分成多個較短的延遲，並在每次延遲時呼叫 `IoTHubDeviceClient_LL_DoWork` 。若要這麼做，請在 `loop` 函式上方加入下列程式碼：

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

    此程式碼會重複執行迴圈，每次呼叫 `IoTHubDeviceClient_LL_DoWork` 並延遲 100 毫秒。它會視需要重複執行，以符合  `delay_time` 參數指定的延遲時間。這表示裝置最多只會等待 100 毫秒，就會處理直接方法要求。

1. 在 `loop` 函式中，移除對 `IoTHubDeviceClient_LL_DoWork`的呼叫，並將 `delay(10000)` 呼叫替換為下列內容，以呼叫這個新函式：

    ```cpp
    work_delay(10000);
    ```

> 💁 您可以在 [程式碼/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) 資料夾中找到此程式碼。

😀 您的土壤濕度感測器程式已連線至 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->