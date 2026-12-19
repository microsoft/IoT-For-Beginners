# 发布温度 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将通过 MQTT 发布 Raspberry Pi 或虚拟 IoT 设备检测到的温度值，以便稍后用来计算 GDD。

## 发布温度

读取温度后，可以通过 MQTT 将其发布给某些“服务器”代码；这些代码会读取并存储这些值，以便用于计算 GDD。

### 任务 - 发布温度

编写设备程序以发布温度数据。

1. 打开 `temperature-sensor` app 项目（如果尚未打开）

1. 重复第 4 课中连接 MQTT 并发送遥测数据的步骤。你将使用相同的公共 Mosquitto 代理。

    步骤如下：

    - 添加 MQTT pip 软件包
    - 添加连接到 MQTT 代理的代码
    - 添加发布遥测数据的代码

    > ⚠️ 如有需要，请参阅第 4 课中关于 [连接到 MQTT 的说明](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) 以及 [发送遥测数据的说明](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) 。

1. 确保 `client_name` 反映此项目的名称：

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. 对于遥测数据，不要发送光照值，而应将从 DHT 传感器读取的温度值作为 JSON 文档中名为 `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 温度值不需要经常读取——短时间内它不会有太大变化，因此将 `time.sleep` 设置为 10 分钟：

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` 函数以秒为单位接收时间，因此为了更便于阅读，该值作为计算结果传入。1 分钟有 60 秒，因此 10 x (每分钟 60 秒) 就会得到 10 分钟的延迟。

1. 按照运行作业上一部分代码的相同方式运行代码。如果使用的是虚拟 IoT 设备，请确保 CounterFit 应用正在运行，并且已在正确的引脚上创建湿度和温度传感器。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 你可以在以下位置找到此代码： [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) 文件夹，或者在 [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) 文件夹中。

😀 你已成功将温度作为遥测数据从设备发布。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->