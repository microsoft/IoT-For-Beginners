# 将设备连接到互联网

![本课的手绘笔记概览](../../../../../translated_images/zh-CN/lesson-4.7344e074ea68fa54.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

本课是以下系列课程的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)举办。本课分为两段视频：一小时的课程，以及一小时的答疑时间，深入讲解课程中的部分内容并回答问题。

[![第 4 课：将设备连接到互联网](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 课：将设备连接到互联网——答疑时间](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 简介

物联网中的 **I** 代表 **Internet（互联网）** ——云连接和服务让物联网设备具备了许多功能，例如收集连接到设备的传感器所测量的数据，以及发送消息来控制执行器。物联网设备通常使用标准通信协议连接到单个云端物联网服务，而该服务则与物联网应用的其他部分相连，例如用于根据数据做出智能决策的 AI 服务，以及用于控制或生成报告的 Web 应用。

> 🎓 从传感器收集并发送到云端的数据称为遥测数据。

物联网设备可以接收来自云端的消息。这些消息通常包含命令，也就是执行某项操作的指令，可以是在设备内部执行， (例如重新启动或更新固件)，也可以通过执行器执行， (例如打开灯).

本课将介绍物联网设备用于连接云端的一些通信协议，以及它们可能发送或接收的数据类型。你还将亲自动手使用这些协议，为夜灯添加互联网控制功能，并将 LED 控制逻辑移至本地运行的“服务器”代码中。

本课将涵盖以下内容：

* [通信协议](#communication-protocols)
* [消息队列遥测传输 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遥测数据](#telemetry)
* [命令](#commands)

## 通信协议

物联网设备使用多种流行的通信协议与互联网通信。最流行的协议基于某种代理实现发布/订阅消息机制。物联网设备连接到代理，发布遥测数据并订阅命令。云服务也连接到代理，订阅所有遥测消息，并向特定设备或设备组发布命令。

![物联网设备连接到代理，发布遥测数据并订阅命令。云服务连接到代理，订阅所有遥测数据，并向特定设备发送命令。](../../../../../translated_images/zh-CN/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是物联网设备最流行的通信协议，本课将对此进行介绍。其他协议包括 AMQP 和 HTTP/HTTPS。

## 消息队列遥测传输 (MQTT)

[MQTT](http://mqtt.org) 是一种轻量级、开放标准的消息传递协议，可在设备之间发送消息。它于 1999 年设计，最初用于监控输油管道；15 年后，IBM 将其作为开放标准发布。

MQTT 使用一个代理和多个客户端。所有客户端都连接到代理，由代理将消息路由到相关客户端。消息通过命名主题进行路由，而不是直接发送给某个客户端。客户端可以向某个主题发布消息，任何订阅该主题的客户端都会收到消息。

![在遥测主题上发布遥测数据的物联网设备 /，以及订阅该主题的云服务](../../../../../translated_images/zh-CN/mqtt.cbf7f21d9adc3e17.webp)

✅ 做一些调研。如果你的物联网设备很多，如何确保 MQTT 代理能够处理所有消息？

### 将物联网设备连接到 MQTT

为夜灯添加互联网控制功能，首先要将它连接到 MQTT 代理。

#### 任务

将设备连接到 MQTT 代理。

在本课的这一部分，你将把物联网夜灯连接到互联网，以便远程控制它。在本课稍后的内容中，你的物联网设备会通过 MQTT 向公共 MQTT 代理发送一条包含光照强度的遥测消息，之后由你编写的服务器代码接收。该代码会检查光照强度，并向设备发送一条命令消息，指示它打开或关闭 LED。

这种设置在现实中的一个应用场景是：在体育场等有许多灯光的场所，先收集多个光线传感器的数据，再决定是否开灯。这样可以避免仅仅因为一个传感器被云或鸟遮挡，而其他传感器检测到的光线足够，就打开灯光。

✅ 还有哪些情况需要先评估多个传感器的数据，再发送命令？

本练习不要求你处理搭建 MQTT 代理的复杂工作，你可以使用一个运行 [Eclipse Mosquitto](https://www.mosquitto.org)的公共测试服务器。Eclipse Mosquitto 是一个开源 MQTT 代理。该测试代理可通过 [test.mosquitto.org](https://test.mosquitto.org)公开访问，而且无需注册账号，非常适合用于测试 MQTT 客户端和服务器。

> 💁 这个测试代理是公开的，没有安全保护。任何人都可能监听你发布的内容，因此不要用它传输任何需要保密的数据

![练习流程图：读取并检查光照强度，然后控制 LED](../../../../../translated_images/zh-CN/assignment-1-internet-flow.3256feab5f052fd2.webp)

按照下方相应的步骤，将设备连接到 MQTT 代理：

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [单板计算机 - Raspberry Pi/虚拟物联网设备](single-board-computer-mqtt.md)

### 深入了解 MQTT

主题可以分层组织，客户端可以使用通配符订阅层级中的不同部分。例如，你可以将温度遥测消息发送到 `/telemetry/temperature` 主题，并将湿度消息发送到 `/telemetry/humidity` 主题，然后在云端应用中订阅 `/telemetry/*` 主题，以接收温度和湿度遥测消息。

消息可以设置服务质量 (QoS)，用于确定消息送达的保证级别。

* 至多一次——消息只发送一次，客户端和代理不会采取其他步骤来确认是否送达 (尽力而为).
* 至少一次——发送方会多次重试发送消息，直到收到确认 (确认送达).
* 恰好一次——发送方和接收方进行两阶段握手，以确保只收到一份消息 (确保送达).

✅ 哪些情况下可能需要使用确保送达的消息，而不是尽力而为的消息？

虽然名称中有“消息队列” (这几个词在 MQTT 中的首字母)，但 MQTT 实际上并不支持消息队列。这意味着客户端断开连接后再重新连接时，不会收到它断开期间发送的消息，除非这些消息已经按照 QoS 流程开始处理。消息可以设置保留标志。如果设置了该标志，MQTT 代理会保存该主题上最近发布的消息，并在之后有客户端订阅该主题时将消息发送给它们。这样，客户端总能获取最新消息。

MQTT 还支持保活功能，可在消息间隔较长时检查连接是否仍然有效。

> 🦟 [Eclipse 基金会的 Mosquitto](https://mosquitto.org) 提供免费的 MQTT 代理，你可以自行运行来试验 MQTT；此外还有一个公共 MQTT 代理，可用于测试代码，地址为 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 连接可以是公开开放的，也可以通过用户名和密码或证书进行加密和保护。

> 💁 MQTT 使用 TCP/IP 通信，与 HTTP 使用相同的底层网络协议，但端口不同。你也可以通过 WebSocket 使用 MQTT 与浏览器中运行的 Web 应用通信，或者在防火墙或其他网络规则阻止标准 MQTT 连接时使用。

## 遥测数据

“telemetry”（遥测）一词源自希腊语词根，意为远程测量。遥测是指从传感器收集数据并将其发送到云端。

> 💁 最早的遥测设备之一于 1874 年在法国发明，用于将勃朗峰的实时天气和积雪深度数据发送到巴黎。当时尚无无线技术，因此它使用了实体线路。

我们来回顾一下第 1 课中智能恒温器的例子。

![使用多个房间传感器的联网恒温器](../../../../../translated_images/zh-CN/telemetry.21e5d8b97649d2eb.webp)

恒温器配有用于收集遥测数据的温度传感器。它很可能内置一个温度传感器，还可能通过无线协议连接多个外部温度传感器，例如 [低功耗蓝牙](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它发送的遥测数据可能如下所示：

| 名称 | 值 | 说明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 恒温器内置温度传感器测得的温度 |
| `livingroom_temperature` | 19°C | 远程温度传感器测得的温度，该传感器的名称用于 `livingroom` 标识其所在的房间 |
| `bedroom_temperature` | 21°C | 远程温度传感器测得的温度，该传感器的名称用于 `bedroom` 标识其所在的房间 |

云服务随后可以利用这些遥测数据，决定发送哪些命令来控制供暖。

### 从物联网设备发送遥测数据

为夜灯添加互联网控制功能的下一步，是将光照强度遥测数据发送到 MQTT 代理的遥测主题。

#### 任务——从物联网设备发送遥测数据

将光照强度遥测数据发送到 MQTT 代理。

数据以 JSON 编码发送。JSON 是 JavaScript 对象表示法的缩写，是一种使用键值/对在文本中编码数据的标准。

✅ 如果你之前没接触过 JSON，可以在以下文档中了解更多： [JSON.org 文档](https://www.json.org/).

按照下方相应的步骤，将设备的遥测数据发送到 MQTT 代理：

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [单板计算机 - Raspberry Pi/虚拟物联网设备](single-board-computer-telemetry.md)

### 从 MQTT 代理接收遥测数据

如果没有接收端，发送遥测数据就毫无意义。需要有程序监听光照强度遥测数据并处理它。这类“服务器”代码通常会作为大型物联网应用的一部分部署到云服务中，但在这里，你将在自己的计算机上本地运行这些代码 (如果直接在 Pi 上编写代码，也可以在 Pi 上运行)。服务器代码是一个 Python 应用，用于通过 MQTT 监听包含光照强度的遥测消息。本课稍后你会让它回复一条命令消息，指示 LED 打开或关闭。

✅ 做一些调研：如果没有监听程序，MQTT 消息会发生什么？

#### 安装 Python 和 VS Code

如果本地尚未安装 Python 和 VS Code，则需要安装二者，以便编写服务器代码。如果你使用的是虚拟物联网设备，或在 Raspberry Pi 上操作，可以跳过此步骤，因为应该已经安装并配置好了。

##### 任务——安装 Python 和 VS Code

安装 Python 和 VS Code。

1. 安装 Python。有关安装最新版本 Python 的说明，请参阅 [Python 下载页面](https://www.python.org/downloads/) 。

1. 安装 Visual Studio Code (VS Code)。你将使用这个编辑器编写虚拟设备的 Python 代码。有关安装 VS Code 的说明，请参阅 [VS Code 文档](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 。

    > 💁 如果你有惯用的工具，也可以使用任何 Python IDE 或编辑器完成这些课程；不过，课程中的说明将以使用 VS Code 为基础。

1. 安装 VS Code 的 Pylance 扩展。该扩展可为 VS Code 提供 Python 语言支持。有关在 VS Code 中安装此扩展的说明，请参阅 [Pylance 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 。

#### 配置 Python 虚拟环境

Python 的一项强大功能是能够安装 [pip 包](https://pypi.org) ——这些是由其他人编写并发布到互联网的代码包。只需一条命令即可在计算机上安装 pip 包，然后在代码中使用它。本课将使用 pip 安装一个用于 MQTT 通信的包。

默认情况下，安装的软件包在计算机上的任何位置都可以使用，这可能会导致软件包版本问题——例如，某个应用依赖的软件包版本可能会因你为另一个应用安装了新版本而遭到破坏。要解决这个问题，你可以使用 [Python 虚拟环境](https://docs.python.org/3/library/venv.html)，本质上就是放在专用文件夹中的 Python 副本；安装 pip 软件包时，它们只会安装到该文件夹中。

##### 任务 - 配置 Python 虚拟环境

配置 Python 虚拟环境并安装 MQTT pip 软件包。

1. 在终端或命令行中，选择一个位置，运行以下命令来创建并进入一个新目录：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 现在运行以下命令，在 `.venv` 文件夹中创建虚拟环境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要显式调用 `python3` 来创建虚拟环境，以防你除了 Python 3 之外还安装了 Python 2 (最新版本)。如果安装了 Python 2，那么调用 `python` 将使用 Python 2，而不是 Python 3

1. 激活虚拟环境：

    * 在 Windows 上：
        * 如果使用命令提示符，或通过 Windows Terminal 使用命令提示符，请运行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果使用 PowerShell，请运行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * 在 macOS 或 Linux 上，运行：

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 应在创建虚拟环境时运行命令的同一位置运行这些命令。你永远不需要进入 `.venv` 文件夹；你应始终运行激活命令，并从创建虚拟环境时所在的文件夹运行安装软件包或运行代码的命令。

1. 激活虚拟环境后，默认的 `python` 命令将运行用于创建虚拟环境的 Python 版本。运行以下命令查看版本：

    ```sh
    python --version
    ```

    输出结果类似于以下内容：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 请使用当前受支持的 Python 版本。Paho-MQTT 2 要求 Python 3.7 或更高版本。如果你的 Python 版本太旧，请安装受支持的版本并重新创建此虚拟环境。

1. 运行以下命令，安装 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)的 pip 软件包，这是一个常用的 MQTT 库。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 软件包只会安装在虚拟环境中，在虚拟环境之外不可用。

#### 编写服务器代码

现在可以用 Python 编写服务器代码了。

##### 任务 - 编写服务器代码

编写服务器代码。

1. 在终端或命令行中，于虚拟环境内运行以下命令，创建一个名为 `app.py`:

    * 在 Windows 上运行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上，运行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中打开当前文件夹：

    ```sh
    code .
    ```

1. VS Code 启动时会激活 Python 虚拟环境。底部状态栏会显示这一信息：

    ![VS Code 显示已选中的虚拟环境](../../../../../translated_images/zh-CN/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 启动时其终端已经在运行，那么该终端中不会激活虚拟环境。最简单的做法是使用 <strong>终止活动终端实例</strong> 按钮：

    ![VS Code“终止活动终端实例”按钮](../../../../../translated_images/zh-CN/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. 选择 *终端 -> 新建终端，或按 `` CTRL+` ``。新终端会加载虚拟环境，并在终端中显示激活命令。虚拟环境的名称 (`.venv`) 也会显示在提示符中：

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 打开 `app.py` 文件，并在其中添加以下代码：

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

    将第 6 行的 `<ID>` 替换为创建设备代码时使用的唯一 ID。

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 在 VS Code 终端中运行以下命令来运行 Python 应用：

    ```sh
    python app.py
    ```

    应用将开始监听来自 IoT 设备的消息。

1. 确保设备正在运行并发送遥测消息。调整物理设备或虚拟设备检测到的光照强度。收到的消息会打印到终端中。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight 虚拟环境中的 app.py 文件必须正在运行，nightlight-server 虚拟环境中的 app.py 文件才能收到发送的消息。

> 💁 你可以在 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 文件夹中找到此代码。

### 遥测应该多久发送一次？

遥测方面一个重要的考虑因素是：多久测量并发送一次数据？答案是——视情况而定。频繁测量可以更快地响应测量值的变化，但会消耗更多电量、占用更多带宽、产生更多数据，并需要更多云资源来处理。测量频率需要足够高，但也不能过高。

对于恒温器来说，每隔几分钟测量一次可能就足够了，因为温度变化并不频繁。如果一天只测量一次，你可能会在晴朗的白天按夜间温度给房屋供暖；而如果每秒测量一次，就会产生数千条不必要的重复温度测量数据，占用用户的互联网速度和带宽 (这对带宽套餐有限的用户来说是个问题)，还会消耗更多电量，这对远程传感器等电池供电设备可能是个问题，并增加服务提供商处理和存储这些数据所需的云计算资源成本。

如果你正在监控工厂中的某台机器，而它一旦故障就可能造成灾难性损失并导致数百万美元的收入损失，那么每秒测量多次可能是必要的。浪费带宽也比错过表明机器需要停机维修、以免发生故障的遥测数据要好。

> 💁 在这种情况下，可以考虑使用边缘设备先处理遥测数据，以减少对互联网的依赖。

### 连接中断

互联网连接可能不可靠，断网也很常见。在这种情况下，IoT 设备该怎么做——丢弃数据，还是将其存储起来，等连接恢复后再发送？同样，答案是视情况而定。

对于恒温器来说，一旦取得新的温度测量值，之前的数据可能就可以丢弃。如果当前温度是 19°C，那么供暖系统并不关心 20 分钟前的温度是 20.5°C；决定是否开启供暖的是当前温度。

对于机器，你可能希望保留数据，尤其是当这些数据用于寻找趋势时。有些机器学习模型可以通过查看一段指定时间内的数据 (例如最近一小时) ，检测数据流中的异常并找出异常数据。这通常用于预测性维护，即寻找设备可能很快发生故障的迹象，以便在故障发生前进行维修或更换。你可能希望将机器的所有遥测数据都发送出去，以便进行异常检测；因此，IoT 设备重新连接后，会发送互联网中断期间产生的所有遥测数据。

IoT 设备设计人员还应考虑：发生互联网中断，或因位置原因导致信号丢失时，IoT 设备是否仍可使用。如果智能恒温器因断网而无法将遥测数据发送到云端，它也应该能够做出一些有限的决策来控制供暖。

[![这辆法拉利因为有人试图在地下、没有手机信号的地方升级系统而变砖了](../../../../../translated_images/zh-CN/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

要让 MQTT 应对连接中断，设备端和服务器端代码需要负责确保消息送达（如果确有需要）。例如，可以要求每条发送的消息都必须通过回复主题上的额外消息得到确认；如果没有收到确认，则手动将消息排队，以便稍后重新发送。

## 命令

命令是云端发送给设备、指示设备执行某项操作的消息。大多数情况下，这涉及通过执行器输出某种内容，但也可能是发给设备本身的指令，例如重启，或收集额外的遥测数据并作为命令的响应返回。

![联网恒温器收到开启供暖的命令](../../../../../translated_images/zh-CN/commands.d6c06bbbb3a02cce.webp)

恒温器可以接收云端发来的开启供暖命令。云服务根据所有传感器的遥测数据判断应该开启供暖后，就会发送相应的命令。

### 向 MQTT 代理发送命令

我们的联网夜灯接下来需要让服务器代码向 IoT 设备发送命令，根据设备感知到的光照强度来控制灯光。

1. 在 VS Code 中打开服务器代码

1. 在 `client_telemetry_topic` 的声明后添加以下行，以定义发送命令的主题：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 将以下代码添加到 `handle_telemetry` 函数的末尾：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    这会向命令主题发送一条 JSON 消息，其中 `led_on` 的值根据光照是否低于 300 而设为 true 或 false。如果光照低于 300，则发送 true，指示设备点亮 LED。

1. 像之前一样运行代码

1. 调整物理设备或虚拟设备检测到的光照强度。收到的消息和发送的命令都会显示在终端中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遥测和命令分别通过单个主题发送。这意味着来自多个设备的遥测数据会出现在同一个遥测主题上，发给多个设备的命令也会出现在同一个命令主题上。如果要向特定设备发送命令，可以使用多个主题，并以唯一设备 ID 命名，例如 `/commands/device1`, `/commands/device2`。这样，设备就可以监听只发给它自己的消息。

> 💁 你可以在 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 文件夹中找到此代码。

### 在 IoT 设备上处理命令

现在服务器已经开始发送命令，你可以向 IoT 设备添加代码来处理这些命令并控制 LED。

按照下面相应的步骤，监听来自 MQTT 代理的命令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [单板计算机 - Raspberry Pi/虚拟 IoT 设备](single-board-computer-commands.md)

编写并运行此代码后，尝试调整光照强度。观察服务器和设备的输出，并在调整光照强度时观察 LED。

### 连接中断

如果云服务需要向离线的 IoT 设备发送命令，该怎么办？同样，答案是视情况而定。

如果最新命令会覆盖较早的命令，那么较早的命令可能可以忽略。如果云服务发送了开启供暖的命令，随后又发送关闭供暖的命令，那么可以忽略开启命令，不再重新发送。

如果命令必须按顺序处理，例如先抬起机械臂，再闭合夹爪，那么连接恢复后就需要按顺序发送这些命令。

✅ 如果有需要，设备端或服务器端代码如何确保命令始终通过 MQTT 按顺序发送和处理？

---

## 🚀 挑战

在之前的三节课中，挑战是尽可能多地列出家中、学校或工作场所里的 IoT 设备，并判断它们是基于微控制器、单板计算机，还是两者结合构建的，同时思考它们使用了哪些传感器和执行器。

对于这些设备，思考它们可能发送或接收哪些消息。它们会发送什么遥测数据？它们可能会接收哪些消息或命令？你认为它们安全吗？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 复习与自学

在以下页面阅读更多有关 MQTT 的内容： [MQTT 维基百科页面](https://wikipedia.org/wiki/MQTT).

尝试使用以下方式自行运行一个 MQTT 代理 [Mosquitto](https://www.mosquitto.org) 并从你的 IoT 设备和服务器代码连接到它。

> 💁 提示 - 默认情况下，Mosquitto 不允许匿名连接 (也就是不使用用户名和密码进行连接)，并且不允许从运行它的计算机以外的位置连接。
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