# 将 IoT 设备连接到云端 - Wio Terminal

在本课的这一部分，你将把 Wio Terminal 连接到 IoT Hub，以发送遥测数据并接收命令。

## 将设备连接到 IoT Hub

下一步是将设备连接到 IoT Hub。

### 任务 - 连接到 IoT Hub

1. 在 VS Code 中打开 `soil-moisture-sensor` 项目

1. 打开 `platformio.ini` 文件。删除 `knolleary/PubSubClient` 库依赖项。它用于连接到公共 MQTT 代理，连接到 IoT Hub 时不需要它。

1. 添加以下库依赖项：

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    该 `Seeed Arduino RTC` 库提供了用于与 Wio Terminal 中实时时钟交互的代码，可用于跟踪时间。其余库允许 IoT 设备连接到 IoT Hub。

1. 在 `platformio.ini` 文件的末尾添加以下内容：

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    这会设置一个编译 Arduino IoT Hub 代码时需要的编译器标志。

1. 打开 `config.h` 头文件。删除所有 MQTT 设置，并添加以下常量来保存设备连接字符串：

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    将 `<connection string>` 替换为你之前复制的设备连接字符串。

1. 与 IoT Hub 的连接使用基于时间的令牌。这意味着 IoT 设备需要知道当前时间。与 Windows、macOS 或 Linux 等操作系统不同，微控制器不会自动通过互联网同步当前时间。这意味着你需要添加代码，从 [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) 服务器获取当前时间。获取时间后，可以将其存储在 Wio Terminal 的实时时钟中，以便之后请求正确的时间，前提是设备没有断电。新建一个名为 `ntp.h` 的文件，并添加以下代码：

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

    本课不涉及这段代码的详细信息。它定义了一个名为 `initTime` 的函数，用于从 NTP 服务器获取当前时间，并用它设置 Wio Terminal 上的时钟。

1. 打开 `main.cpp` 文件并删除所有 MQTT 代码，包括 `PubSubClient.h` 头文件、对 `PubSubClient` 变量的声明、 `reconnectMQTTClient` 和 `createMQTTClient` 方法，以及对这些变量和方法的任何调用。此文件中只应包含连接 WiFi、获取土壤湿度并据此创建 JSON 文档的代码。

1. 添加以下 `#include` 指令到 `main.cpp` 文件的顶部，以包含 IoT Hub 库的头文件，并设置时间：

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. 在 `setup` 函数的末尾添加以下调用，以设置当前时间：

    ```cpp
    initTime();
    ```

1. 在文件顶部的 include 指令下方添加以下变量声明：

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    这会声明一个 `IOTHUB_DEVICE_CLIENT_LL_HANDLE`，即用于连接到 IoT Hub 的句柄。

1. 在其下方添加以下代码：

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

    这会声明一个回调函数，当与 IoT Hub 的连接状态发生变化（例如连接或断开连接）时，将调用该函数。状态会发送到串行端口。

1. 在其下方添加一个连接到 IoT Hub 的函数：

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

    这段代码会初始化 IoT Hub 库代码，然后使用 `config.h` 头文件中的连接字符串创建连接。此连接基于 MQTT。如果连接失败，相关信息会发送到串行端口——如果在输出中看到此信息，请检查连接字符串。最后，设置连接状态回调。

1. 在 `setup` 函数中，在调用 `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. 之后调用此函数。与 MQTT 客户端一样，这段代码在单个线程上运行，因此需要留出时间来处理 Hub 发送和接收的消息。将以下内容添加到 `loop` 函数的顶部，以实现此目的：

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. 构建并上传此代码。你会在串行监视器中看到连接信息：

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    在输出中，你可以看到获取到的 NTP 时间，随后是设备客户端建立连接。连接可能需要几秒钟，因此设备连接期间，你可能会在输出中看到土壤湿度。

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## 发送遥测数据

现在设备已连接，你可以将遥测数据发送到 IoT Hub，而不是 MQTT 代理。

### 任务 - 发送遥测数据

1. 在 `setup` 函数上方添加以下函数：

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    这段代码根据作为参数传入的字符串创建一条 IoT Hub 消息，将其发送到 Hub，然后清理消息对象。

1. 在 `loop` 函数中调用此代码，紧接在将遥测数据发送到串行端口的那一行之后：

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## 处理命令

设备需要处理来自服务器代码的命令，以控制继电器。该命令以直接方法请求的形式发送。

## 任务 - 处理直接方法请求

1. 在 `connectIoTHub` 函数之前添加以下代码：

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

    这段代码定义了一个回调方法，当 IoT Hub 库收到直接方法请求时可以调用该方法。请求的方法会通过 `method_name` 参数传入。此函数会将被调用的方法打印到串行端口，然后根据方法名称打开或关闭继电器。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. 在 `directMethodCallback` 函数末尾添加以下代码：

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    直接方法请求需要响应，响应分为两部分——文本响应和返回代码。这段代码会创建如下 JSON 文档作为结果：

    ```JSON
    {
        "Result": ""
    }
    ```

    然后将其复制到 `response` 参数中，并在 `response_size` 参数中设置此响应的大小。然后，这段代码返回 `IOTHUB_CLIENT_OK` ，表示方法已成功处理。

1. 在 `connectIoTHub` 函数末尾添加以下内容，以连接回调：

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. 该 `loop` 函数会调用 `IoTHubDeviceClient_LL_DoWork` 函数来处理 IoT Hub 发送的事件。由于 `delay`，该函数每 10 秒才调用一次，这意味着直接方法也只能每 10 秒处理一次。为了提高效率，可以将 10 秒的延迟拆分为许多较短的延迟，并在每次延迟时调用 `IoTHubDeviceClient_LL_DoWork` 。为此，在 `loop` 函数上方添加以下代码：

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

    这段代码会循环执行，反复调用 `IoTHubDeviceClient_LL_DoWork` 并在每次调用后延迟 100 毫秒。它会根据  `delay_time` 参数给定的时长，按需重复执行。这意味着设备等待处理直接方法请求的时间最长为 100 毫秒。

1. 在 `loop` 函数中，删除对 `IoTHubDeviceClient_LL_DoWork`的调用，并将 `delay(10000)` 调用替换为以下内容，以调用这个新函数：

    ```cpp
    work_delay(10000);
    ```

> 💁 你可以在 [代码的/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) 文件夹中找到这段代码。

😀 你的土壤湿度传感器程序已连接到 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->