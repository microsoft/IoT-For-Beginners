# 通过互联网控制夜灯 - 虚拟 IoT 硬件和 Raspberry Pi

在本部分课程中，你将把 Raspberry Pi 或虚拟 IoT 设备的光照强度遥测数据发送到 MQTT 代理。

## 发布遥测数据

下一步是创建包含遥测数据的 JSON 文档，并将其发送到 MQTT 代理。

### 任务

将遥测数据发布到 MQTT 代理。

1. 在 VS Code 中打开夜灯项目。

1. 如果你使用的是虚拟 IoT 设备，请确保终端正在运行虚拟环境。如果你使用的是 Raspberry Pi，则不会使用虚拟环境。

1. 在 `app.py` 文件顶部添加以下导入语句：

    ```python
    import json
    ```

    该 `json` 库用于将遥测数据编码为 JSON 文档。

1. 在 `client_name` 声明后添加以下内容：

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    该 `client_telemetry_topic` 是设备用来发布光照强度的 MQTT 主题。

1. 将 `while True:` 文件末尾循环中的内容替换为以下内容：

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    这段代码将光照强度打包成 JSON 文档，并将其发布到 MQTT 代理。随后代码会休眠，以降低消息发送频率。

1. 按照运行作业前一部分代码的相同方式运行这段代码。如果你使用的是虚拟 IoT 设备，请确保 CounterFit 应用正在运行，并且已在正确的引脚上创建光线传感器和 LED。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 你可以在 [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) 文件夹中找到这段代码，也可以在 [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) 文件夹中找到。

😀 你已成功从设备发送遥测数据。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->