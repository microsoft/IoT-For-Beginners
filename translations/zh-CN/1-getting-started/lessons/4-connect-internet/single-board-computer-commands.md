# 通过互联网控制夜灯 - 虚拟 IoT 硬件和 Raspberry Pi

在本部分课程中，你将订阅从 MQTT 代理发送到 Raspberry Pi 或虚拟 IoT 设备的命令。

## 订阅命令

下一步是订阅从 MQTT 代理发送的命令并对其作出响应。

### 任务

订阅命令。

1. 在 VS Code 中打开夜灯项目。

1. 如果使用虚拟 IoT 设备，请确保终端正在运行虚拟环境。如果使用 Raspberry Pi，则无需使用虚拟环境。

1. 在以下定义之后添加这段代码： `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    该 `server_command_topic` 是设备将订阅以接收 LED 命令的 MQTT 主题。

1. 在主循环上方、以下 `mqtt_client.loop_start()` 行之后添加这段代码：

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    这段代码定义了一个函数， `handle_command`，它将消息读取为 JSON 文档，并查找 `led_on` 属性的值。如果它设置为 `True` LED 就会亮起，否则会熄灭。

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. 按照运行作业上一部分代码的相同方式运行代码。如果你使用虚拟 IoT 设备，请确保 CounterFit 应用正在运行，并且光线传感器和 LED 已在正确的引脚上创建。

1. 调整实体或虚拟设备检测到的光照强度。收到的消息和发送的命令会显示在终端中。LED 也会根据光照强度亮起或熄灭。

> 💁 你可以在以下位置找到这段代码： [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) 文件夹，或 [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) 文件夹。

😀 你已成功编写代码，使设备能够响应来自 MQTT 代理的命令。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->