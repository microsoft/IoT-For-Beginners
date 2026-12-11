# 将设备连接到互联网

![本课内容的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-4.7344e074ea68fa54.webp)

> 手绘笔记由 [Nitya Narasimhan](https://github.com/nitya)绘制。点击图片可查看大图。

本课是以下系列课程的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主办。本课分为两段视频：一小时的课程，以及一小时的答疑时间，深入讲解课程中的部分内容并回答问题。

[![第 4 课：将设备连接到互联网](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 课：将设备连接到互联网 - 答疑时间](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 简介

物联网中的 **I** 在 IoT 中代表 **Internet** ——云连接和云服务使 IoT 设备具备许多功能，例如收集连接到设备的传感器测量值，以及发送消息来控制执行器。IoT 设备通常使用标准通信协议连接到单个云 IoT 服务，而该服务又连接到 IoT 应用的其他部分，包括根据数据做出智能决策的 AI 服务，以及用于控制或报告的 Web 应用。

> 🎓 从传感器收集并发送到云端的数据称为遥测数据。

IoT 设备可以接收来自云端的消息。这些消息通常包含命令，也就是执行某个操作的指令，可以在设备内部执行 (例如重启或更新固件)，也可以通过执行器执行 (例如打开灯).

本课将介绍 IoT 设备可用于连接云端的一些通信协议，以及它们可能发送或接收的数据类型。你还将亲自动手使用这些协议，为夜灯添加互联网控制功能，并将 LED 控制逻辑移到本地运行的“服务器”代码中。

本课将介绍：

* [通信协议](#communication-protocols)
* [消息队列遥测传输 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遥测](#telemetry)
* [命令](#commands)

## 通信协议

IoT 设备用于与互联网通信的常见通信协议有很多。最常见的协议基于发布/订阅消息机制，并通过某种代理来实现。IoT 设备连接到代理，发布遥测数据并订阅命令。云服务也连接到代理，订阅所有遥测消息，并向特定设备或设备组发布命令。

![IoT 设备连接到代理，发布遥测数据并订阅命令。云服务连接到代理，订阅所有遥测数据，并向特定设备发送命令。](../../../../../translated_images/zh-CN/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是 IoT 设备最常用的通信协议，本课将介绍它。其他协议还包括 AMQP 和 HTTP/HTTPS。

## 消息队列遥测传输 (MQTT)

[MQTT](http://mqtt.org) 是一种轻量级的开放标准消息协议，可在设备之间发送消息。它于 1999 年为监控输油管道而设计，15 年后由 IBM 将其作为开放标准发布。

MQTT 由一个代理和多个客户端组成。所有客户端都连接到代理，代理负责将消息路由到相关客户端。消息通过命名主题进行路由，而不是直接发送给某个客户端。客户端可以向某个主题发布消息，任何订阅该主题的客户端都会收到消息。

![在 /遥测主题上发布遥测数据的 IoT 设备，以及订阅该主题的云服务](../../../../../translated_images/zh-CN/mqtt.cbf7f21d9adc3e17.webp)

✅ 做一些调研。如果 IoT 设备数量很多，如何确保 MQTT 代理能够处理所有消息？

### 将 IoT 设备连接到 MQTT

为夜灯添加互联网控制功能，首先要将它连接到 MQTT 代理。

#### 任务

将设备连接到 MQTT 代理。

在本部分课程中，你将把 IoT 夜灯连接到互联网，以便远程控制。稍后，你的 IoT 设备将通过 MQTT 向公共 MQTT 代理发送一条包含光照强度的遥测消息，该消息会由你编写的服务器代码接收。此代码将检查光照强度，并向设备发送一条命令消息，告知它打开或关闭 LED。

这种设置在现实中的应用场景，可以是在体育场等有许多灯的地点，从多个光线传感器收集数据，再决定是否开灯。这样可以避免因只有一个传感器被云或鸟遮挡，而其他传感器检测到的光线足够，却仍然开灯。

✅ 在哪些其他情况下，需要先评估多个传感器的数据，再发送命令？

无需在本作业中处理搭建 MQTT 代理的复杂工作，你可以使用一个运行 [Eclipse Mosquitto](https://www.mosquitto.org)的公共测试服务器。Eclipse Mosquitto 是一个开源 MQTT 代理。此测试代理可通过 [test.mosquitto.org](https://test.mosquitto.org)公开访问，无需注册帐户，因此非常适合用于测试 MQTT 客户端和服务器。

> 💁 此测试代理是公开的，并不安全。任何人都可能监听你发布的内容，因此不要用它传输任何需要保密的数据

![作业流程图，展示了读取和检查光照强度，以及控制 LED 的过程](../../../../../translated_images/zh-CN/assignment-1-internet-flow.3256feab5f052fd2.webp)

按照下面对应的步骤，将设备连接到 MQTT 代理：

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-mqtt.md)

### 深入了解 MQTT

主题可以具有层级结构，客户端可以使用通配符订阅层级结构中的不同级别。例如，你可以将温度遥测消息发送到 `/telemetry/temperature` 主题，将湿度消息发送到 `/telemetry/humidity` 主题，然后在云应用中订阅 `/telemetry/*` 主题，以接收温度和湿度遥测消息。

消息可以设置服务质量 (QoS)，用于确定消息送达的保证级别。

* 最多一次 - 消息只发送一次，客户端和代理不会采取额外措施确认是否送达 (尽力而为).
* 至少一次 - 发送方会多次重试发送消息，直到收到确认 (确认送达).
* 恰好一次 - 发送方和接收方进行两级握手，以确保只收到一份消息 (保证送达).

✅ 哪些情况下需要使用保证送达的消息，而不是尽力而为的消息？

虽然名称是消息队列 (MQTT 中的首字母缩写)，但它实际上并不支持消息队列。这意味着客户端断开连接后再重新连接时，不会收到断连期间发送的消息，但如果某条消息已通过 QoS 流程开始处理，则不在此列。消息可以设置保留标志。如果设置了该标志，MQTT 代理会存储在某个主题上发送的、带有此标志的最后一条消息，并将它发送给之后订阅该主题的任何客户端。这样，客户端始终能收到最新消息。

MQTT 还支持保活功能，可在长时间没有消息传输时检查连接是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供免费的 MQTT 代理，你可以自行运行以试用 MQTT；此外还有一个公共 MQTT 代理，可用于测试代码，托管于 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 连接可以是公开开放的，也可以使用用户名和密码或证书进行加密和保护。

> 💁 MQTT 通过 TCP/IP 通信，它与 HTTP 使用相同的底层网络协议，但使用不同的端口。你也可以通过 WebSocket 使用 MQTT 与浏览器中运行的 Web 应用通信，或者在防火墙或其他网络规则阻止标准 MQTT 连接时使用。

## 遥测

“telemetry”（遥测）一词源自希腊语词根，意为远程测量。遥测是指从传感器收集数据并将其发送到云端。

> 💁 最早的遥测设备之一于 1874 年在法国发明，用于将勃朗峰的实时天气和积雪深度数据发送到巴黎。当时无线技术尚不可用，因此它使用实体电线传输数据。

回顾一下第 1 课中的智能恒温器示例。

![连接互联网、使用多个房间传感器的恒温器](../../../../../translated_images/zh-CN/telemetry.21e5d8b97649d2eb.webp)

恒温器配有温度传感器来收集遥测数据。它很可能内置一个温度传感器，也可能通过无线协议（例如 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

）连接多个外部温度传感器。它发送的遥测数据示例如下：

| 名称 | 值 | 说明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 恒温器内置温度传感器测得的温度 |
| `livingroom_temperature` | 19°C | 远程温度传感器测得的温度；该传感器已命名为 `livingroom` ，用于标识其所在的房间 |
| `bedroom_temperature` | 21°C | 远程温度传感器测得的温度；该传感器已命名为 `bedroom` ，用于标识其所在的房间 |

云服务随后可以使用这些遥测数据，决定发送哪些命令来控制供暖。

### 从 IoT 设备发送遥测数据

为夜灯添加互联网控制功能的下一步，是将光照强度遥测数据发送到 MQTT 代理上的遥测主题。

#### 任务 - 从 IoT 设备发送遥测数据

向 MQTT 代理发送光照强度遥测数据。

数据以 JSON 格式编码发送。JSON 是 JavaScript Object Notation（JavaScript 对象表示法）的缩写，是一种使用键/值对以文本形式编码数据的标准。

✅ 如果你之前没接触过 JSON，可以在 [JSON.org 文档](https://www.json.org/).

中进一步了解。按照下面对应的步骤，从设备向 MQTT 代理发送遥测数据：

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-telemetry.md)

### 从 MQTT 代理接收遥测数据

如果没有接收端监听，发送遥测数据就没有意义。光照强度遥测数据需要有程序监听并处理。这类“服务器”代码通常会作为大型 IoT 应用的一部分部署到云服务中，但在这里，你将在本地计算机上运行这段代码 (如果你直接在 Pi 上编写代码，也可以在 Pi 上运行)。服务器代码是一个 Python 应用，它通过 MQTT 监听包含光照强度的遥测消息。本课稍后会让它回复一条命令消息，指示 LED 打开或关闭。

✅ 做一些调研：如果没有监听程序，MQTT 消息会怎样？

#### 安装 Python 和 VS Code

如果本地尚未安装 Python 和 VS Code，则需要安装这两者来编写服务器代码。如果你使用的是虚拟 IoT 设备，或者正在 Raspberry Pi 上操作，则可以跳过此步骤，因为这些工具应该已经安装并配置好了。

##### 任务 - 安装 Python 和 VS Code

安装 Python 和 VS Code。

1. 安装 Python。请参阅 [Python 下载页面](https://www.python.org/downloads/) ，了解如何安装最新版本的 Python。

1. 安装 Visual Studio Code (VS Code)。你将使用这个编辑器编写虚拟设备的 Python 代码。请参阅 [VS Code 文档](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安装 VS Code。

    > 💁 如果你有偏好的工具，也可以在这些课程中使用任何 Python IDE 或编辑器；不过，课程说明会以使用 VS Code 为基础。

1. 安装 VS Code Pylance 扩展。这是一个为 VS Code 提供 Python 语言支持的扩展。请参阅 [Pylance 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安装此扩展。

#### 配置 Python 虚拟环境

Python 的强大功能之一，是能够安装 [pip 软件包](https://pypi.org) ——这些是由他人编写并发布到互联网的代码包。你只需一条命令即可在计算机上安装 pip 软件包，然后在代码中使用它。本课程将使用 pip 安装一个用于通过 MQTT 通信的软件包。

默认情况下，安装软件包后，它会在你的计算机上随处可用，这可能会导致软件包版本问题——例如，某个应用依赖的软件包版本可能会因你为另一个应用安装了新版本而无法正常工作。要解决这个问题，你可以使用 [Python 虚拟环境](https://docs.python.org/3/library/venv.html)，它本质上是存放在专用文件夹中的 Python 副本；安装 pip 软件包时，它们只会安装到该文件夹中。

##### 任务 - 配置 Python 虚拟环境

配置 Python 虚拟环境并安装 MQTT pip 软件包。

1. 在终端或命令行中，选择一个位置并运行以下命令，以创建并进入一个新目录：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 现在运行以下命令，在 `.venv` 文件夹中

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要显式调用 `python3` 来创建虚拟环境，以防你除了 Python 3 之外还安装了 Python 2 (最新版本)。如果你安装了 Python2，那么调用 `python` 将使用 Python 2，而不是 Python 3

1. 激活虚拟环境：

    * 在 Windows 上：
        * 如果你使用命令提示符，或 Windows Terminal 中的命令提示符，请运行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用 PowerShell，请运行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * 在 macOS 或 Linux 上，运行：

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 这些命令应在你运行创建虚拟环境命令时所在的位置执行。你永远不需要进入 `.venv` 文件夹；你应始终运行激活命令，并在创建虚拟环境时所在的文件夹中运行安装软件包或执行代码的命令。

1. 激活虚拟环境后，默认的 `python` 命令将运行用于创建虚拟环境的 Python 版本。运行以下命令以查看版本：

    ```sh
    python --version
    ```

    输出应与以下内容类似：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 请使用当前仍受支持的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更高版本。如果你的 Python 版本太旧，请安装受支持的版本并重新创建此虚拟环境。

1. 运行以下命令，为 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)（一个常用的 MQTT 库）安装 pip 软件包。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 软件包只会安装在虚拟环境中，在虚拟环境之外不可用。

#### 编写服务器代码

现在可以用 Python 编写服务器代码了。

##### 任务 - 编写服务器代码

编写服务器代码。

1. 在终端或命令行中，在虚拟环境内运行以下命令，以创建名为 `app.py`:

    * 在 Windows 上运行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上运行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中打开当前文件夹：

    ```sh
    code .
    ```

1. VS Code 启动时会激活 Python 虚拟环境。底部状态栏会显示这一状态：

    ![VS Code 显示已选中的虚拟环境](../../../../../translated_images/zh-CN/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 启动时其终端已经在运行，那么该终端中不会激活虚拟环境。最简单的方法是使用 <strong>终止活动终端实例</strong> 按钮关闭终端：

    ![VS Code“终止活动终端实例”按钮](../../../../../translated_images/zh-CN/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. 通过选择 *终端 -> 新建终端，或按 `` CTRL+` ``，启动一个新的 VS Code 终端。新终端会加载虚拟环境，并在终端中显示激活命令。虚拟环境的名称 (`.venv`) 也会显示在命令提示符中：

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 打开 `app.py` 在 VS Code 资源管理器中的文件，并添加以下代码：

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    将 `<ID>` 第 6 行的内容替换为你创建设备代码时使用的唯一 ID。

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 在 VS Code 终端中运行以下命令，以运行你的 Python 应用：

    ```sh
    python app.py
    ```

    应用将开始监听来自 IoT 设备的消息。

1. 确保设备正在运行并发送遥测消息。调整实体设备或虚拟设备检测到的光照强度。收到的消息会打印在终端中。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight 虚拟环境中的 app.py 文件必须正在运行，nightlight-server 虚拟环境中的 app.py 文件才能接收发送的消息。

> 💁 你可以在 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 文件夹中找到此代码。

### 遥测应多久发送一次？

遥测的一个重要考量是多久测量并发送一次数据？答案是——视情况而定。频繁测量可以让你更快地响应测量值的变化，但会消耗更多电量和带宽、产生更多数据，并需要更多云资源来处理。测量频率要足够高，但也不能太高。

对于恒温器来说，每隔几分钟测量一次可能就绰绰有余，因为温度变化并不频繁。如果你一天只测量一次，那么在阳光明媚的白天，你可能会因为夜间的温度而给房子供暖；而如果你每秒测量一次，就会产生数千条不必要的重复温度测量数据，占用用户的互联网速度和带宽 (这对带宽套餐有限的用户来说是个问题)，还会消耗更多电量，这对远程传感器等电池供电设备可能是个问题，并增加服务提供商处理和存储这些数据所需的云计算资源成本。

如果你要监控工厂中的某台机器，而它一旦故障就可能造成灾难性损害和数百万美元的收入损失，那么每秒测量多次可能是必要的。与其错过表明机器需要停机检修、以免发生故障的遥测数据，不如多消耗一些带宽。

> 💁 在这种情况下，可以考虑使用边缘设备先处理遥测数据，以减少对互联网的依赖。

### 连接中断

互联网连接可能不稳定，断网也很常见。在这种情况下，IoT 设备该怎么做——丢弃数据，还是先存储数据，等连接恢复后再发送？同样，答案取决于具体情况。

对于恒温器来说，新的温度测量值产生后，旧数据可能就可以丢弃。如果当前温度是 19°C，那么供暖系统并不在意 20 分钟前的温度是 20.5°C；决定是否开启供暖的是当前温度。

对于机器设备，你可能希望保留数据，尤其是当这些数据用于寻找趋势时。有些机器学习模型可以通过分析一段指定时间内的数据 (例如最近一小时的数据) 来检测数据流中的异常，并识别异常数据。这通常用于预测性维护，寻找设备可能即将发生故障的迹象，以便在故障发生前修理或更换设备。你可能希望发送机器的每一条遥测数据，以便进行异常检测；因此，IoT 设备重新连接后会发送互联网中断期间产生的所有遥测数据。

IoT 设备设计者还应考虑，在互联网中断或因所在位置而失去信号时，IoT 设备是否仍可使用。如果智能恒温器因网络中断而无法向云端发送遥测数据，它也应能做出一些有限的供暖控制决策。

[![这辆法拉利被弄坏了，因为有人试图在没有手机信号的地下停车场升级它](../../../../../translated_images/zh-CN/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

要让 MQTT 应对连接中断，设备和服务器代码需要负责确保消息在必要时送达。例如，可以要求每条已发送的消息都由发布到回复主题的额外消息予以确认；如果没有收到确认，则手动将消息排队，以便稍后重新发送。

## 命令

命令是云端发送给设备、指示设备执行某项操作的消息。大多数情况下，这会涉及通过执行器产生某种输出，但也可以是发给设备本身的指令，例如重新启动，或收集额外的遥测数据并将其作为对命令的响应返回。

![连接互联网的恒温器收到开启供暖的命令](../../../../../translated_images/zh-CN/commands.d6c06bbbb3a02cce.webp)

恒温器可以从云端收到开启供暖的命令。云服务根据所有传感器的遥测数据判断应当开启供暖后，就会发送相应的命令。

### 向 MQTT 代理发送命令

我们的互联网控制夜灯接下来的步骤，是让服务器代码向 IoT 设备发送命令，根据设备检测到的光照强度控制灯光。

1. 在 VS Code 中打开服务器代码

1. 在声明 `client_telemetry_topic` 之后添加以下代码行，以定义要向哪个主题发送命令：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函数的末尾添加以下代码：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    这会向命令主题发送一条 JSON 消息，其中的值 `led_on` 会根据光照是否低于 300 设置为 true 或 false。如果光照低于 300，就会发送 true，指示设备开启 LED。

1. 像之前一样运行代码

1. 调整实体设备或虚拟设备检测到的光照强度。收到的消息和发送的命令都会显示在终端中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遥测和命令各自都通过单个主题发送。这意味着，多个设备的遥测数据会出现在同一个遥测主题上，发给多个设备的命令也会出现在同一个命令主题上。如果你想向特定设备发送命令，可以使用多个主题，并以唯一设备 ID 命名，例如 `/commands/device1`, `/commands/device2`。这样，设备就可以只监听发给自己的消息。

> 💁 你可以在 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 文件夹中找到此代码。

### 在 IoT 设备上处理命令

现在服务器已经可以发送命令，你可以在 IoT 设备上添加代码来处理这些命令并控制 LED。

按照下面相应的步骤，监听来自 MQTT 代理的命令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-commands.md)

编写并运行此代码后，试着改变光照强度。观察服务器和设备的输出，并在改变光照强度时观察 LED。

### 连接中断

如果云服务需要向离线的 IoT 设备发送命令，它该怎么办？同样，答案取决于具体情况。

如果最新的命令会覆盖较早的命令，那么较早的命令可能可以忽略。如果云服务先发送开启供暖的命令，随后又发送关闭供暖的命令，那么开启命令就可以忽略，不必重新发送。

如果命令必须按顺序处理，例如先向上移动机械臂，再闭合抓取器，那么连接恢复后就需要按顺序发送这些命令。

✅ 如果需要，设备或服务器代码如何确保命令始终按顺序通过 MQTT 发送和处理？

---

## 🚀 挑战

在最近三节课的挑战中，你需要尽可能多地列出家里、学校或工作场所中的 IoT 设备，并判断它们是基于微控制器、单板计算机，还是两者的组合构建的，同时思考它们使用了哪些传感器和执行器。

对于这些设备，想一想它们可能会发送或接收哪些消息。它们会发送什么遥测数据？它们可能会接收哪些消息或命令？你认为它们安全吗？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 复习与自学

阅读更多关于 MQTT 的内容，请参阅 [MQTT 维基百科页面](https://wikipedia.org/wiki/MQTT).

尝试自行运行一个 MQTT 代理，使用 [Mosquitto](https://www.mosquitto.org) 并从你的 IoT 设备和服务器代码连接到它。

> 💁 提示 - 默认情况下，Mosquitto 不允许匿名连接 (即在不提供用户名和密码的情况下进行连接)，并且不允许从运行它的计算机外部进行连接。
> 你可以通过一个 [`mosquitto.conf` 配置文件](https://www.mosquitto.org/man/mosquitto-conf-5.html) 来解决此问题，内容如下：
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 作业

[比较 MQTT 与其他通信协议的异同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->