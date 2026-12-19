# 通过互联网控制夜灯 - Wio Terminal

在本课的这一部分，你将把 Wio Terminal 的光照水平遥测数据发送到 MQTT 代理。

## 安装 JSON Arduino 库

通过 MQTT 发送消息的一种常见方式是使用 JSON。Arduino 有一个 JSON 库，可以让读取和写入 JSON 文档变得更容易。

### 任务

安装 Arduino JSON 库。

1. 在 VS Code 中打开夜灯项目。

1. 将以下内容作为额外一行添加到 `lib_deps` 列表中，位于 `platformio.ini` 文件中：

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    这会导入 [ArduinoJson](https://arduinojson.org)，这是一个 Arduino JSON 库。

## 发布遥测数据

下一步是创建包含遥测数据的 JSON 文档，并将其发送到 MQTT 代理。

### 任务 - 发布遥测数据

将遥测数据发布到 MQTT 代理。

1. 将以下代码添加到 `config.h` 文件的末尾，以定义 MQTT 代理的遥测主题名称：

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    该 `CLIENT_TELEMETRY_TOPIC` 是设备将光照水平发布到的主题。

1. 打开 `main.cpp` 文件

1. 在文件顶部添加以下 `#include` 指令：

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 在 `loop` 函数中、紧接在 `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    此代码会读取光照水平，并使用 ArduinoJson 创建一个包含该光照水平的 JSON 文档。然后，它会将文档序列化为字符串，并由 MQTT 客户端发布到遥测 MQTT 主题。

1. 将代码上传到 Wio Terminal，并使用串行监视器查看发送到 MQTT 代理的光照水平数据。

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 你可以在 [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) 文件夹中找到此代码。

😀 你已成功从设备发送遥测数据。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->