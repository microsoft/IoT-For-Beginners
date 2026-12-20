# 发布温度 - Wio Terminal

在本课的这一部分，你将通过 MQTT 发布 Wio Terminal 检测到的温度值，以便稍后使用这些值计算 GDD。

## 发布温度

读取温度后，可以通过 MQTT 将其发布到某些“服务器”代码，以便读取并存储这些值，供 GDD 计算使用。微控制器开箱后不会从互联网读取时间，也不会通过实时时钟跟踪时间；需要对设备进行编程来实现这一点（前提是它具备所需的硬件）。

为了简化本课的内容，传感器数据中不会发送时间，而是在服务器代码稍后收到消息时添加时间。

### 任务

编程设备以发布温度数据。

1. 打开 `temperature-sensor` Wio Terminal 项目

1. 重复第 4 课中连接 MQTT 并发送遥测数据的步骤。你将使用同一个公共 Mosquitto 代理。

    步骤如下：

    - 将 Seeed WiFi 和 MQTT 库添加到 `.ini` 文件中
    - 添加配置文件和连接 WiFi 的代码
    - 添加连接到 MQTT 代理的代码
    - 添加发布遥测数据的代码

    > ⚠️ 如有需要，请参阅 [连接到 MQTT 的说明](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) 以及 [发送遥测数据的说明](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) （见第 4 课）。

1. 确保 `CLIENT_NAME` 在 `config.h` 头文件中的设置反映了此项目：

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. 发送遥测数据时，不要发送光照值，而是在 JSON 文档中名为 `temperature` 的属性中发送从 DHT 传感器读取的温度值，方法是修改 `loop` 中的函数 `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. 温度值无需频繁读取——短时间内它不会有太大变化，因此请将 `delay` 在 `loop` 函数中设置为 10 分钟：

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` 函数以毫秒为单位接收时间，因此为了便于阅读，该值以计算结果的形式传入。1 秒有 1,000ms，1 分钟有 60s，因此 10 乘以 (每分钟 60s) 乘以 (每秒 1000ms) 即可得到 10 分钟的延迟。

1. 将此程序上传到 Wio Terminal，并使用串口监视器查看发送到 MQTT 代理的温度。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 你可以在 [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) 文件夹中找到此代码。

😀 你已成功将温度作为遥测数据从设备发布。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->