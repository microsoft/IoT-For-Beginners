# 通过互联网控制夜灯 - 虚拟物联网硬件和 Raspberry Pi

需要对物联网设备进行编程，使其能够与 *test.mosquitto.org* 使用 MQTT 发送包含光线传感器读数的遥测值，并接收控制 LED 的命令。

在本课程的这一部分，你将把 Raspberry Pi 或虚拟物联网设备连接到 MQTT 代理。

## 安装 MQTT 客户端软件包

要与 MQTT 代理通信，你需要在 Raspberry Pi 上安装 MQTT 库的 pip 软件包；如果使用虚拟设备，则需要在虚拟环境中安装。

### 任务

安装 pip 软件包

1. 在 VS Code 中打开夜灯项目。

1. 如果你使用虚拟物联网设备，请确保终端正在运行虚拟环境。如果你使用 Raspberry Pi，则不会使用虚拟环境。

1. 运行以下命令安装 MQTT pip 软件包：

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## 编写设备代码

现在可以编写设备代码了。

### 任务

编写设备代码。

1. 在以下文件的顶部添加下面的导入语句： `app.py` 文件：

    ```python
    import paho.mqtt.client as mqtt
    ```

    该 `paho.mqtt.client` 库可让你的应用通过 MQTT 进行通信。

1. 在光线传感器和 LED 的定义之后添加以下代码：

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    将 `<ID>` 替换为一个唯一 ID，该 ID 将用作此设备客户端的名称，之后也会用于此设备发布和订阅的主题。 *test.mosquitto.org* 代理是公开的，许多人都会使用，包括正在完成本作业的其他学生。使用唯一的 MQTT 客户端名称和主题名称，可以确保你的代码不会与其他人的代码冲突。在本作业后续创建服务器代码时，也需要用到此 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. 在这段新代码下方添加以下代码，以创建 MQTT 客户端对象并连接到 MQTT 代理：

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    这段代码使用 Paho 的第 2 版回调 API 创建客户端对象，并将 `client_id` 设置为你的唯一客户端名称。它会连接到公共 MQTT 代理，并启动一个在后台线程中运行的处理循环，以侦听所有已订阅主题上的消息。Paho 2 要求 Python 3.7 或更高版本；请使用当前仍受支持的 Python 版本。

1. 按照与运行本作业上一部分代码相同的方式运行此代码。如果你使用虚拟物联网设备，请确保 CounterFit 应用正在运行，并且光线传感器和 LED 已创建在正确的引脚上。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 你可以在 [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) 文件夹中找到此代码，也可以在 [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) 文件夹中找到。

😀 你已成功将设备连接到 MQTT 代理。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->