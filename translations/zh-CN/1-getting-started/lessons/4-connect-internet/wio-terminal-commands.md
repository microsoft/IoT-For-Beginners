# 通过互联网控制夜灯 - Wio Terminal

在本部分课程中，你将订阅从 MQTT broker 发送到 Wio Terminal 的命令。

## 订阅命令

下一步是订阅从 MQTT broker 发送的命令，并对其作出响应。

### 任务

订阅命令。

1. 在 VS Code 中打开夜灯项目。

1. 将以下代码添加到 `config.h` 文件的末尾，以定义命令的主题名称：

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    这个 `SERVER_COMMAND_TOPIC` 是设备将订阅以接收 LED 命令的主题。

1. 在 `reconnectMQTTClient` 函数的末尾添加以下代码，以便在 MQTT 客户端重新连接时订阅命令主题：

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. 在 `reconnectMQTTClient` 函数下方添加以下代码。

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    当 MQTT 客户端收到服务器发来的消息时，会调用此函数作为回调。

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. 将以下代码添加到 `createMQTTClient` 函数中：

    ```cpp
    client.setCallback(clientCallback);
    ```

    此代码将 `clientCallback` 设置为 MQTT broker 收到消息时调用的回调函数。

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. 将代码上传到 Wio Terminal，并使用 Serial Monitor 查看发送到 MQTT broker 的光照强度。

1. 调整实体设备或虚拟设备检测到的光照强度。你将在终端中看到接收到的消息和发送的命令。你还会看到 LED 根据光照强度亮起或熄灭。

> 💁 你可以在 [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) 文件夹中找到此代码。

😀 你已成功编写代码，让设备能够响应 MQTT broker 发来的命令。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->