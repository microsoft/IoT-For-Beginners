# 自动植物浇水

![本课内容速览手绘笔记](../../../../../translated_images/zh-CN/lesson-7.30b5f577d3cb8e03.webp)

> 手绘笔记作者： [Nitya Narasimhan](https://github.com/nitya)。点击图片查看大图。

本课是以下课程的一部分： [IoT 初学者项目 2：数字农业系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![物联网驱动的自动植物浇水](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## 简介

在上一课中，你学习了如何监测土壤湿度。本课将介绍如何构建自动浇水系统的核心组件，使其能够根据土壤湿度做出响应。你还将了解时序问题：传感器可能需要一段时间才能对变化做出响应，而执行器也可能需要一段时间才能改变传感器所测量的属性。

本课将介绍：

* [通过低功耗物联网设备控制高功率设备](#control-high-power-devices-from-a-low-power-iot-device)
* [控制继电器](#control-a-relay)
* [通过 MQTT 控制植物浇水](#control-a-relay)
* [传感器和执行器的时序](#sensor-and-actuator-timing)
* [为植物控制服务器添加时序功能](#add-timing-to-your-plant-control-server)

## 通过低功耗物联网设备控制高功率设备

物联网设备使用低电压。这足以驱动传感器和 LED 等低功耗执行器，但不足以控制更大型的硬件，例如用于灌溉的水泵。即使是用于室内植物的小型水泵，所需电流也超过物联网开发套件的承受能力，会烧毁开发板。

> 🎓 电流以安培为单位测量 (A)，指流经电路的电量。电压提供推动力，电流则表示推动的电量。你可以在以下页面进一步了解电流： [维基百科上的电流页面](https://wikipedia.org/wiki/Electric_current).

解决方法是将水泵连接到外部电源，并使用执行器启动水泵，就像开灯一样。只需极少的能量 (以你身体内的能量形式) ，手指就能拨动开关，将灯连接到 110V/至 240V 的市电。

![电灯开关可以打开电灯的电源](../../../../../translated_images/zh-CN/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [市电](https://wikipedia.org/wiki/Mains_electricity) 指在世界许多地区通过国家基础设施输送到家庭和企业的电力。

✅ 物联网设备通常可以提供 3.3V 或 5V、电流不到 1A (1A) 的电流。与之相比，市电的电压通常为 230V (北美为 120V，日本为 100V)，可以为电流高达 30A 的设备供电。

有许多执行器可以做到这一点，包括可安装在现有开关上的机械装置，用来模拟手指拨动开关。最常见的一种是继电器。

### 继电器

继电器是一种机电开关，可以将电信号转换为机械运动，从而打开开关。继电器的核心是电磁铁。

> 🎓 [电磁铁](https://wikipedia.org/wiki/Electromagnet) 是通过电流流过线圈而产生的磁铁。通电时，线圈会产生磁性；断电时，线圈就会失去磁性。

![通电时，电磁铁会产生磁场，打开输出电路的开关](../../../../../translated_images/zh-CN/relay-on.4db16a0fd6b66926.webp)

在继电器中，控制电路为电磁铁供电。电磁铁通电后会拉动杠杆，使开关移动，闭合一对触点并接通输出电路。

![断电时，电磁铁不会产生磁场，从而关闭输出电路的开关](../../../../../translated_images/zh-CN/relay-off.c34a178a2960fecd.webp)

控制电路断电时，电磁铁会关闭，释放杠杆并断开触点，从而关闭输出电路。继电器是数字执行器：向继电器发送高电平信号会使其开启，发送低电平信号则会使其关闭。

输出电路可用于为其他硬件供电，例如灌溉系统。物联网设备可以打开继电器，接通为灌溉系统供电的输出电路，从而给植物浇水。随后，物联网设备可以关闭继电器，切断灌溉系统的电源并停止供水。

![继电器开启后，水泵随之启动并向植物供水](../../../../../images/strawberry-pump.gif)

在上方视频中，继电器被打开。继电器上的 LED 会亮起，表示继电器已开启 (有些继电器板配有 LED，用来指示继电器是开启还是关闭)，同时电源会接通水泵，使其启动并向植物供水。

> 💁 继电器也可以用来在两个输出电路之间切换，而不是只开关一个电路。杠杆移动时，会带动开关从接通一个输出电路切换到接通另一个输出电路，这两个电路通常共用电源或接地连接。

✅ 做一些调研：继电器有多种类型，例如，施加电源时控制电路会使继电器开启或关闭，或者继电器具有多个输出电路。了解一下这些不同类型。

杠杆移动时，通常可以听到它接触电磁铁时发出的清晰咔嗒声。

> 💁 可以对继电器进行接线，使其接通时反而切断继电器的电源，从而关闭继电器；随后又会给继电器供电，使其重新开启，如此反复。这会使继电器极快地咔嗒作响，发出嗡嗡声。早期一些电动门铃使用的蜂鸣器就是这样工作的。

### 继电器的供电能力

电磁铁启动并拉动杠杆所需的功率很小，因此可以使用物联网开发套件的 3.3V 或 5V 输出进行控制。根据继电器的不同，输出电路可以承载大得多的功率，包括市电电压，甚至工业用途所需的更高功率。这样，物联网开发套件就能控制灌溉系统，既可以是用于单株植物的小水泵，也可以是用于整个商业农场的大型工业系统。

![一款 Grove 继电器，标出了控制电路、输出电路和继电器](../../../../../translated_images/zh-CN/grove-relay-labelled.293e068f5c3c2a19.webp)

上图展示的是一款 Grove 继电器。控制电路连接到物联网设备，并使用 3.3V 或 5V 来打开或关闭继电器。输出电路有两个接线端，任一端都可以连接电源或接地。输出电路最高可承受 250V、10A，足以驱动各种市电设备。你也可以选择能承受更高功率的继电器。

![通过继电器接线的水泵](../../../../../translated_images/zh-CN/pump-wired-to-relay.66c5cfc0d8918990.webp)

上图中，水泵通过继电器供电。一根红线将 USB 电源的 +5V 端子连接到继电器输出电路的一个端子，另一根红线将输出电路的另一个端子连接到水泵。一根黑线将水泵连接到 USB 电源的接地端。继电器开启时，电路接通，水泵获得 5V 电压并启动。

## 控制继电器

你可以通过物联网开发套件控制继电器。

### 任务 - 控制继电器

按照相应指南，使用物联网设备控制继电器：

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [单板计算机 - Raspberry Pi](pi-relay.md)
* [单板计算机 - 虚拟设备](virtual-device-relay.md)

## 通过 MQTT 控制植物浇水

到目前为止，你的继电器是由物联网设备根据单次土壤湿度读数直接控制的。在商业灌溉系统中，控制逻辑会集中处理，以便根据多个传感器的数据决定是否浇水，并能在一个地方统一更改所有配置。为了模拟这一点，你可以通过 MQTT 控制继电器。

### 任务 - 通过 MQTT 控制继电器

1. 添加相应的 MQTT 库/pip 包和代码到你的 `soil-moisture-sensor` 项目中，以连接到 MQTT。将客户端 ID 命名为 `soilmoisturesensor_client` 并在前面加上你的 ID。

    > ⚠️ 如有需要，可参考 [项目 1 第 4 课中有关连接 MQTT 的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. 添加相应的设备代码，以使用土壤湿度设置发送遥测数据。对于遥测消息，将属性命名为 `soil_moisture`.

    > ⚠️ 如有需要，可参考 [项目 1 第 4 课中有关向 MQTT 发送遥测数据的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. 创建一些本地服务器代码，用于订阅遥测数据并发送控制继电器的命令，将其放在名为 `soil-moisture-sensor-server`的文件夹中。将命令消息中的属性命名为 `relay_on`，并将客户端 ID 设置为 `soilmoisturesensor_server` 并在前面加上你的 ID。请沿用你为项目 1 第 4 课编写的服务器代码的相同结构，因为本课稍后会在此代码基础上继续添加内容。

    > ⚠️ 如有需要，可参考 [有关向 MQTT 发送遥测数据的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) 以及 [有关通过 MQTT 发送命令的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) （项目 1 第 4 课）。

1. 添加相应的设备代码，根据收到的命令控制继电器，使用消息中的 `relay_on` 属性。如果 `relay_on` 的值 `soil_moisture` 大于 450，则发送 true；否则发送 false，与之前为物联网设备添加的逻辑相同。

    > ⚠️ 如有需要，可参考 [项目 1 第 4 课中有关响应 MQTT 命令的说明](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 你可以在 [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) 文件夹中找到此代码。

确保设备和本地服务器上都在运行代码，然后通过改变土壤湿度来测试：你可以更改虚拟传感器发送的值，也可以给土壤加水或将传感器从土壤中取出，以改变土壤湿度。

## 传感器和执行器的时序

回到第 3 课，你制作了一个夜灯：光线传感器检测到光线不足时，LED 就会立即亮起。光线传感器可以即时检测光照水平的变化，设备也能迅速做出响应，唯一的限制是 `loop` 函数或 `while True:` 循环的延迟时间。作为物联网开发人员，你不能总是指望反馈循环如此迅速。

### 土壤湿度的时序

如果你在上一课中使用实体传感器测量土壤湿度，就会注意到给植物浇水后，土壤湿度读数需要几秒钟才会下降。这并不是因为传感器响应慢，而是因为水渗入土壤需要时间。

> 💁 如果你在传感器附近浇水，可能会看到读数迅速下降，随后又回升——这是因为传感器附近的水分扩散到土壤其他部分，降低了传感器周围的土壤湿度。

![土壤湿度读数为 658，在浇水过程中没有变化；浇水后，水分渗入土壤，读数才降至 320](../../../../../translated_images/zh-CN/soil-moisture-travel.a0e31af222cf1438.webp)

上图中，土壤湿度读数为 658。植物正在浇水，但读数不会立即变化，因为水还没有到达传感器。甚至可能已经浇完水，水才到达传感器，读数随后才会下降以反映新的湿度水平。

如果你要编写代码，根据土壤湿度通过继电器控制灌溉系统，就需要考虑这一延迟，并在物联网设备中加入更智能的时序逻辑。

✅ 花点时间想一想，你会如何实现这一点。

### 控制传感器和执行器的时序

设想你受命为一个农场建造灌溉系统。根据土壤类型，研究发现，所种植物的理想土壤湿度对应的模拟电压读数为 400-450。

你可以像控制夜灯那样编写设备程序：只要传感器读数高于 450，就打开继电器并启动水泵。问题在于，水从水泵流出、穿过土壤到达传感器需要一段时间。传感器检测到读数达到 450 时会停止供水，但由于泵出的水仍在土壤中渗透，读数还会继续下降。最终会浪费水资源，并有损伤植物根系的风险。

✅ 请记住——水太多和水太少一样会对植物造成伤害，还会浪费宝贵的资源。

更好的解决方案是理解执行器开启与传感器读取的属性发生变化之间存在延迟。这意味着传感器不仅应等待一段时间后再测量一次数值，执行器也需要在下一次传感器测量前关闭一段时间。

每次应该让继电器保持开启多长时间？最好谨慎一些，只让继电器开启较短时间，然后等待水渗透，再重新检查湿度。毕竟，你总是可以再次开启继电器来添加更多水分，但无法从土壤中移除水分。

> 💁 这种定时控制方式具体取决于你正在构建的 IoT 设备、要测量的属性以及所使用的传感器和执行器。

![一株草莓通过水泵连接到水源，水泵连接到继电器。继电器和植物中的土壤湿度传感器都连接到 Raspberry Pi](../../../../../translated_images/zh-CN/strawberry-with-pump.b410fc72ac6aabad.webp)

例如，我有一株草莓，配有土壤湿度传感器和由继电器控制的水泵。我观察到，浇水后土壤湿度读数大约需要 20 秒才能稳定下来。这意味着我需要关闭继电器并等待 20 秒，然后再检查湿度。我宁可水少一点，也不想水太多——我总能再次开启水泵，但无法从植物中取出水分。

![步骤 1，进行测量。步骤 2，添加水。步骤 3，等待水渗透土壤。步骤 4，重新测量](../../../../../translated_images/zh-CN/soil-moisture-delay.865f3fae206db01d.webp)

这意味着，最佳流程应当是一个类似这样的浇水周期：

* 开启水泵 5 秒
* 等待 20 秒
* 检查土壤湿度
* 如果湿度仍高于所需值，则重复上述步骤

对于水泵来说，5 秒可能太长，尤其是在湿度只略高于所需值时。要知道应该使用什么时间，最好的办法就是先尝试，然后根据传感器数据进行调整，并持续反馈。这甚至可以采用更精细的定时方式，例如土壤湿度每超过所需值 100，就开启水泵 1 秒，而不是固定开启 5 秒。

✅ 做一些研究：还有其他需要考虑的定时因素吗？土壤湿度过低时，任何时间都可以给植物浇水吗？还是说一天中的某些时段适合或不适合给植物浇水？

> 💁 控制户外种植的自动浇水系统时，也可以考虑天气预报。如果预计会下雨，就可以暂停浇水，直到雨停。届时土壤可能已经足够湿润，不需要浇水；这比在下雨前浇水、浪费水要高效得多。

## 为植物控制服务器添加定时功能

可以修改服务器代码，为浇水周期添加定时控制，并等待土壤湿度发生变化。用于控制继电器定时的服务器逻辑如下：

1. 收到遥测消息
1. 检查土壤湿度
1. 如果湿度合适，则不执行任何操作。如果读数过高 (也就是说，土壤湿度过低) 则：
    1. 发送开启继电器的命令
    1. 等待 5 秒
    1. 发送关闭继电器的命令
    1. 等待 20 秒，让土壤湿度稳定下来

从收到遥测消息到再次准备好处理土壤湿度数据，整个浇水周期大约需要 25 秒。我们每 10 秒发送一次土壤湿度数据，因此会出现重叠：服务器还在等待土壤湿度稳定时就收到了消息，这可能会启动另一个浇水周期。

有两种方法可以解决这个问题：

* 修改 IoT 设备代码，让它每分钟才发送一次遥测数据，这样下次发送消息前浇水周期就已完成
* 在浇水周期内取消订阅遥测数据

第一种方法并不总是适用于大型农场。农民可能希望在浇水过程中采集土壤湿度数据，以便之后分析，例如了解农场不同区域的水流情况，从而更有针对性地浇水。第二种方法更好——代码只是在无法使用遥测数据时忽略它，但遥测数据仍然可供可能订阅它的其他服务使用。

> 💁 IoT 数据并非只从一台设备发送到一项服务，而是多台设备可以向代理发送数据，许多服务也可以监听代理上的数据。例如，一项服务可以监听土壤湿度数据，并将其存储在数据库中，以供日后分析。另一项服务也可以监听相同的遥测数据来控制灌溉系统。

### 任务 - 为植物控制服务器添加定时功能

更新服务器代码，让继电器运行 5 秒，然后等待 20 秒。

1. 打开 `soil-moisture-sensor-server` 文件夹（如果尚未打开）。确保虚拟环境已激活。

1. 打开 `app.py` 文件

1. 将以下代码添加到 `app.py` 文件中，放在现有导入语句下方：

    ```python
    import threading
    ```

    此语句从 Python 库中导入 `threading` ；threading 允许 Python 在等待时执行其他代码。

1. 将以下代码添加到服务器代码中处理收到的遥测消息的 `handle_telemetry` 函数之前：

    ```python
    water_time = 5
    wait_time = 20
    ```

    此处定义了继电器的运行时长 (`water_time`)，以及之后等待多长时间再检查土壤湿度 (`wait_time`).

1. 在此代码下方，添加以下内容：

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    此代码定义了一个名为 `send_relay_command` 的函数，它通过 MQTT 发送命令来控制继电器。遥测数据先创建为字典，然后转换为 JSON 字符串。传入 `state` 的值决定继电器应开启还是关闭。

1. 在 `send_relay_code` 函数后，添加以下代码：

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    此处定义了一个根据所需时间控制继电器的函数。它首先取消订阅遥测数据，这样浇水期间就不会处理土壤湿度消息。接着，它发送命令开启继电器。然后等待 `water_time` ，再发送命令关闭继电器。最后，它等待土壤湿度稳定 `wait_time` 秒，然后重新订阅遥测数据。

1. 将 `handle_telemetry` 函数修改如下：

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    此代码会检查土壤湿度。如果湿度大于 450，就需要浇水，因此它会调用 `control_relay` 函数。此函数会在单独的线程中运行，并在后台执行。

1. 确保 IoT 设备正在运行，然后运行这段代码。改变土壤湿度并观察继电器的反应——它应开启 5 秒，然后至少保持关闭 20 秒；只有在土壤湿度不足时才会再次开启。

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    在模拟灌溉系统中测试这一功能的好方法是使用干燥的土壤，然后在继电器开启时手动浇水，并在继电器关闭时停止浇水。

> 💁 你可以在 [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) 文件夹中找到这段代码。

> 💁 如果你想使用水泵来构建真正的灌溉系统，可以使用 [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) 和 [USB 端子电源](https://www.adafruit.com/product/3628)。确保水泵的供电线路经过继电器连接。

---

## 🚀 挑战

你能想到其他具有类似问题的 IoT 设备或电气设备吗？也就是说，执行器的作用需要一段时间才能传递到传感器。你家里或学校里可能就有几种这样的设备。

* 它们测量什么属性？
* 使用执行器后，该属性需要多长时间才会发生变化？
* 该属性超过所需值可以吗？
* 如果需要，如何让它恢复到所需值？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## 复习与自学

* 在以下页面阅读有关继电器的更多内容，包括它们在电话交换机中的历史用途： [维基百科上的继电器页面](https://wikipedia.org/wiki/Relay).

## 作业

[构建一个更高效的浇水周期](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->