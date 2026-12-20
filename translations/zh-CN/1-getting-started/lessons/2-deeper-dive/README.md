# 深入了解 IoT

![本课内容的速写笔记概览](../../../../../translated_images/zh-CN/lesson-2.324b0580d620c25e.webp)

> 速写笔记由 [Nitya Narasimhan 绘制](https://github.com/nitya)。点击图片查看大图。

本课是以下活动的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主办。本课分为 2 个视频：一节 1 小时的课程，以及一节 1 小时的答疑时间，深入讲解课程的部分内容并回答问题。

[![第 2 课：深入了解 IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![第 2 课：深入了解 IoT——答疑时间](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 点击上方图片观看视频

## 课前测验

[课前测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## 简介

本课将深入探讨上一课介绍的一些概念。

本课将介绍：

* [IoT 应用的组成部分](#components-of-an-iot-application)
* [深入了解微控制器](#deeper-dive-into-microcontrollers)
* [深入了解单板计算机](#deeper-dive-into-single-board-computers)

## IoT 应用的组成部分

IoT 应用由两个部分组成： <em>互联网</em> 和 <em>事物</em>. 让我们更详细地看看这两个组成部分。

### 事物

![Raspberry Pi 4](../../../../../translated_images/zh-CN/raspberry-pi-4.fd4590d308c3d456.webp)

IoT 中的 <strong>事物</strong> 部分指的是能够与物理世界交互的设备。这些设备通常是小型、低价的计算机，以较低速度运行且功耗较低——例如，只有几 KB RAM 的简单微控制器 (而 PC 的 RAM 通常以 GB 计) 运行频率只有几百 MHz (而 PC 的运行频率通常以 GHz 计)，但有时功耗极低，使用电池就能运行数周、数月甚至数年。

这些设备通过传感器收集周围环境的数据，或通过控制输出设备或执行器来产生物理变化，从而与物理世界交互。智能恒温器就是一个典型的例子：它配有温度传感器、用于设定目标温度的方式（例如旋钮或触摸屏），以及一个可在检测到的温度超出目标范围时开启的供暖或制冷系统。温度传感器检测到房间太冷后，执行器便会开启供暖。

![示意图：温度和旋钮作为 IoT 设备的输入，控制加热器作为输出](../../../../../translated_images/zh-CN/basic-thermostat.a923217fd1f37e5a.webp)

可以充当 IoT 设备的事物种类繁多，从只能感知某一种情况的专用硬件，到通用设备，甚至包括你的智能手机! 智能手机可以利用传感器感知周围环境，并通过执行器与环境交互——例如，使用 GPS 传感器确定你的位置，并通过扬声器提供前往目的地的导航指引。

✅ 想想你周围还有哪些系统会读取传感器数据并据此作出决策。烤箱上的恒温器就是一个例子。你还能找到其他例子吗？

### 互联网

IoT 应用的 <strong>互联网</strong> 部分由 IoT 设备可以连接以发送和接收数据的应用，以及能够处理 IoT 设备数据并帮助决定向其执行器发送哪些请求的其他应用组成。

一种常见的配置是让 IoT 设备连接到某种云服务，由该云服务负责安全等事项，以及接收来自 IoT 设备的消息并向设备发送消息。随后，该云服务会连接到其他应用，用于处理或存储传感器数据，或者将传感器数据与其他系统的数据结合起来作出决策。

设备也不一定总是通过 WiFi 或有线连接直接连接到互联网。有些设备会使用网状网络，通过 Bluetooth 等技术相互通信，并经由连接到互联网的集线器设备进行连接。

以智能恒温器为例，它会通过家庭 WiFi 连接到云端运行的云服务。它会将温度数据发送到该云服务，随后数据会被写入某种数据库，让房主可以通过手机应用查看当前和过去的温度。云端的另一项服务会了解房主想要的温度，并通过云服务向 IoT 设备发送消息，指示供暖系统开启或关闭。

![示意图：温度和旋钮作为 IoT 设备的输入；IoT 设备与云端双向通信，云端再与手机双向通信；IoT 设备控制加热器作为输出](../../../../../translated_images/zh-CN/mobile-controlled-thermostat.4a994010473d8d6a.webp)

更智能的版本可以在云端使用 AI，并结合来自其他 IoT 设备的传感器数据（例如检测哪些房间正在使用的占用传感器），以及天气、日历等数据，智能地决定如何设定温度。例如，如果日历显示你正在度假，它可以关闭供暖；也可以根据你使用的房间逐个关闭供暖，并从数据中学习，随着时间推移不断提高准确性。

![示意图：多个温度传感器和旋钮作为 IoT 设备的输入；IoT 设备与云端双向通信，云端再与手机、日历和天气服务双向通信；IoT 设备控制加热器作为输出](../../../../../translated_images/zh-CN/smarter-thermostat.a75855f15d2d9e63.webp)

✅ 还有哪些数据可以让联网恒温器变得更智能？

### 边缘端的 IoT

虽然 IoT 中的 I 代表互联网，但这些设备不一定要连接互联网。在某些情况下，设备可以连接到“边缘”设备——也就是运行在本地网络上的网关设备，这样就能在不通过互联网发出请求的情况下处理数据。当数据量很大或互联网连接较慢时，这种方式可能更快；当无法连接互联网时，例如在船上，或在灾区应对人道主义危机时，它可以让你离线运行；同时还能保护数据隐私。有些设备会包含使用云工具创建的处理代码，并在本地运行这些代码，以便在无需通过互联网作出决策的情况下收集和响应数据。

一个例子是 Apple HomePod、Amazon Alexa 或 Google Home 等智能家居设备。它们会使用在云端训练、但在设备本地运行的 AI 模型监听你的语音。当说出特定的词语或短语时，设备就会“唤醒”，只有此时才会将你的语音发送到互联网上进行处理。当设备检测到你说话暂停等适当时机时，就会停止发送语音。在唤醒词触发设备之前说的一切内容，以及设备停止监听之后说的一切内容，都不会通过互联网发送给设备提供商，因此会保持私密。

✅ 想想还有哪些场景需要保护隐私，因此最好在边缘端而不是云端处理数据。提示：想想配有摄像头或其他成像设备的 IoT 设备。

### IoT 安全

只要涉及互联网连接，安全就是一个重要考量。曾经有个老笑话说“​​IoT 中的 S 代表安全（Security）”——但 IoT 中并没有“S”，暗示它并不安全。

IoT 设备会连接到云服务，因此其安全性不会高于该云服务的安全性——如果云服务允许任何设备连接，就可能有人发送恶意数据或发动病毒攻击。这可能造成非常现实的后果，因为 IoT 设备会与其他设备交互并控制它们。例如， [Stuxnet 蠕虫](https://wikipedia.org/wiki/Stuxnet) 操纵了离心机中的阀门并对其造成损坏。黑客还利用 [薄弱的安全防护访问婴儿监视器](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) 以及其他家庭监控设备。

> 💁 有时，IoT 设备和边缘设备会运行在与互联网完全隔离的网络上，以保护数据隐私和安全。这称为 [物理隔离](https://wikipedia.org/wiki/Air_gap_(networking)).

## 深入了解微控制器

上一课中，我们介绍了微控制器。现在让我们深入了解它们。

### CPU

CPU 是微控制器的“大脑”。它是运行代码的处理器，可以向任何连接的设备发送数据，也可以从中接收数据。CPU 可以包含一个或多个核心——本质上就是一个或多个协同运行代码的 CPU。

CPU 依靠时钟每秒跳动数百万或数十亿次。每一次跳动，也称为一个周期，都会同步 CPU 可以执行的操作。每次跳动时，CPU 都可以执行程序中的一条指令，例如从外部设备获取数据或进行数学计算。这个固定周期让所有操作都能在处理下一条指令之前完成。

时钟周期越快，每秒可处理的指令就越多，因此 CPU 也就越快。CPU 速度以 [赫兹 (Hz)](https://wikipedia.org/wiki/Hertz)为单位衡量，这是一个标准单位，1 Hz 表示每秒一个周期或一次时钟跳动。

> 🎓 CPU 速度通常以 MHz 或 GHz 表示。1MHz 等于 100 万 Hz，1GHz 等于 10 亿 Hz。

> 💁 CPU 使用 [取指—译码—执行周期](https://wikipedia.org/wiki/Instruction_cycle)来执行程序。每次时钟跳动时，CPU 都会从内存中取出下一条指令，对其译码，然后执行，例如使用算术逻辑单元 (ALU) 将两个数字相加。有些操作需要多个时钟周期才能完成，因此下一次周期会在该指令完成后的下一次时钟跳动时运行。

![取指、译码和执行周期示意图：从存储在 RAM 中的程序取出一条指令，然后由 CPU 对其译码并执行](../../../../../translated_images/zh-CN/fetch-decode-execute.2fd6f150f6280392.webp)

微控制器的时钟速度远低于台式机或笔记本电脑，甚至低于大多数智能手机。例如，Wio Terminal 的 CPU 以 120MHz 运行，即每秒 120,000,000 个周期。

✅ 普通 PC 或 Mac 的 CPU 通常有多个核心，以数 GHz 的速度运行，这意味着每秒时钟跳动数十亿次。查一下你电脑的时钟速度，并比较它比 Wio Terminal 快多少倍。

每个时钟周期都会消耗电力并产生热量。时钟跳动越快，耗电越多，产生的热量也越多。PC 配有散热器和风扇来散热，否则会在几秒钟内过热并关机。微控制器通常两者都没有，因为它们运行时温度低得多，也慢得多。PC 使用市电或大型电池供电，通常可运行数小时；微控制器使用小型电池则可以运行数天、数月甚至数年。微控制器也可以让不同核心以不同速度运行；当 CPU 负载较低时，切换到速度较慢、功耗较低的核心，以减少能耗。

> 💁 一些 PC 和 Mac 也开始采用相同的设计，混合使用速度快、功耗高的核心和速度慢、功耗低的核心，并通过切换来节省电池电量。例如，最新款 Apple 笔记本电脑中的 M1 芯片可以在 4 个性能核心和 4 个能效核心之间切换，根据运行的任务优化电池续航或速度。

✅ 做一点调查：阅读关于 CPU 的 [Wikipedia CPU 文章](https://wikipedia.org/wiki/Central_processing_unit)

#### 任务

调查 Wio Terminal。

如果你在这些课程中使用 Wio Terminal，试着找到它的 CPU。找到 <em>硬件概览</em> 部分，在 [Wio Terminal 产品页面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 查看内部结构图片，并试着透过背面的透明塑料窗口找到 CPU。

### 内存

微控制器通常有两种内存：程序内存和随机存取存储器 (RAM).

程序内存是非易失性的，这意味着即使设备断电，写入其中的内容也会保留。这种内存用于存储程序代码。

RAM 是程序运行时使用的内存，其中包含程序分配的变量以及从外设收集的数据。RAM 是易失性的，断电后其中的内容会丢失，实际上相当于重置程序。

> 🎓 程序内存用于存储代码，即使断电也会保留。

> 🎓 RAM 用于运行程序，断电后其中的内容会被清除。

与 CPU 一样，微控制器的内存也比 PC 或 Mac 小几个数量级。典型的 PC 可能有 8 吉字节 (GB) 的 RAM，即 8,000,000,000 字节，每个字节足以存储一个字母或一个 0 到 255 的数字。微控制器的 RAM 只有几千字节 (KB) ，其中 1 千字节为 1,000 字节。上文提到的 Wio Terminal 有 192KB RAM，即 192,000 字节，比普通 PC 少 40,000 多倍!

下图展示了 192KB 与 8GB 之间的相对大小差异——中心的小点代表 192KB。

![192KB 与 8GB 的大小对比——后者大 40,000 多倍](../../../../../translated_images/zh-CN/ram-comparison.6beb73541b42ac6f.webp)

程序存储空间也比 PC 小。典型的 PC 可能有一个 500GB 的硬盘用于存储程序，而微控制器可能只有几千字节，或几兆字节 (MB) 的存储空间 (1MB 等于 1,000KB，或 1,000,000 字节)。Wio Terminal 有 4MB 的程序存储空间。

✅ 做一点调查：你用来阅读本文的计算机有多少 RAM 和存储空间？这与微控制器相比如何？

### 输入/输出

微控制器需要输入和输出 (I/O) 连接，用于读取传感器数据并向执行器发送控制信号。它们通常包含多个通用输入/输出 (GPIO) 引脚。这些引脚可以通过软件配置为输入 (也就是说，它们接收信号)，或配置为输出 (也就是说，它们发送信号).

🧠⬅️ 输入引脚用于读取传感器的数值

🧠➡️ 输出引脚向执行器发送指令

✅ 你将在后续课程中进一步了解这一点。

#### 任务

了解 Wio Terminal。

如果你在这些课程中使用 Wio Terminal，请找到 GPIO 引脚。查找 <em>引脚排列图</em> 部分，参阅 [Wio Terminal 产品页面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ，了解各引脚的用途。Wio Terminal 附带一张贴纸，可贴在背面标示引脚编号；如果你还没有贴，现在就贴上吧。

### 物理尺寸

微控制器通常体积很小，其中最小的型号之一是 [Freescale Kinetis KL03 MCU，小到可以放进高尔夫球表面的凹坑里](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/)。PC 中仅 CPU 的尺寸就可能达到 40mm x 40mm，这还不包括散热片和风扇；这些部件能确保 CPU 不会在运行几秒后过热。相比之下，CPU 的尺寸远大于完整的微控制器。Wio Terminal 开发套件包含微控制器、外壳、屏幕以及各种接口和组件，其尺寸与裸露的 Intel i9 CPU 相差不大，但远小于带散热片和风扇的 CPU!

| 设备                          | 尺寸                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio Terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU、散热片和风扇 | 136mm x 145mm x 103mm |

### 框架和操作系统

由于速度较慢且内存较小，微控制器不会运行操作系统 (OS) ——这里的操作系统是指桌面环境中的操作系统。让计算机运行的操作系统 (Windows、Linux 或 macOS) 需要大量内存和处理能力，才能执行对微控制器来说完全没必要的任务。请记住，微控制器通常被编程为执行一项或多项非常具体的任务；而 PC 或 Mac 这样的通用计算机则需要支持用户界面、播放音乐或电影、提供文档或代码编写工具、运行游戏或浏览互联网。

要在没有 OS 的情况下为微控制器编程，你确实需要一些工具，以便用微控制器能够运行的方式构建代码，并使用能够与各种外围设备通信的 API。每种微控制器都不相同，因此制造商通常会支持标准框架，让你按照标准的“配方”构建代码，并在任何支持该框架的微控制器上运行代码。

你也可以使用 OS 为微控制器编程，这种 OS 通常称为实时操作系统 (RTOS)，因为它们专为实时处理与外围设备之间的数据传输而设计。这些操作系统非常轻量，并提供如下功能：

* 多线程，让代码可以同时运行多个代码块；既可以在多个核心上运行，也可以在单个核心上轮流运行
* 联网，以便安全地通过互联网进行通信
* 图形用户界面 (GUI) 组件，用于构建用户界面 (UI) ，适用于带屏幕的设备。

✅ 阅读一些不同的 RTOS 相关资料： [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino 标志](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) 可能是最受欢迎的微控制器框架，尤其是在学生、业余爱好者和创客中。Arduino 是一个开源电子平台，结合了软件和硬件。你可以从 Arduino 官方或其他制造商处购买兼容 Arduino 的开发板，然后使用 Arduino 框架编写代码。

Arduino 开发板使用 C 或 C++ 编写代码。使用 C/C++ 可以让代码编译后体积很小且运行速度很快，这对于微控制器这样的资源受限设备至关重要。Arduino 应用的核心称为 sketch，它是由 C/C++ 代码组成，包含两个函数—— `setup` 和 `loop`。开发板启动时，Arduino 框架代码会先运行一次 `setup` 函数，然后反复运行 `loop` 函数，持续运行，直到断电。

你可以在 `setup` 函数中编写设置代码，例如连接 WiFi 和云服务，或初始化输入和输出引脚。然后，你的循环代码会包含处理代码，例如读取传感器并将数值发送到云端。通常，你会在每次循环中加入延迟；例如，如果你只希望每 10 秒发送一次传感器数据，就可以在循环末尾添加 10 秒的延迟，让微控制器进入休眠以节省电量，然后在 10 秒后按需再次运行循环。

![Arduino sketch 先运行 setup，然后反复运行 loop](../../../../../translated_images/zh-CN/arduino-sketch.79590cb837ff7a7c.webp)

✅ 这种程序架构称为 <em>事件循环</em> 或 <em>消息循环</em>. 。许多应用程序都在底层使用这种架构，它也是大多数运行在 Windows、macOS 或 Linux 等 OS 上的桌面应用程序的标准架构。 `loop` 会侦听来自用户界面组件（如按钮）或键盘等设备的消息，并对此作出响应。你可以在这篇文章中了解更多 [关于事件循环的文章](https://wikipedia.org/wiki/Event_loop).

。Arduino 提供了用于与微控制器及 I/O 引脚交互的标准库，其底层实现会因微控制器而异。例如， [`delay` 函数](https://www.arduino.cc/reference/en/language/functions/time/delay/) 会让程序暂停指定时长； [`digitalRead` 函数](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) 会读取给定引脚上的 `HIGH` 或 `LOW` 数值，无论代码运行在哪种开发板上。这些标准库意味着，为某块开发板编写的 Arduino 代码可以重新编译后用于其他 Arduino 开发板，只要引脚相同且开发板支持相同的功能即可。

Arduino 拥有庞大的第三方库生态系统，你可以借此为 Arduino 项目添加额外功能，例如使用传感器和执行器，或连接到云端 IoT 服务。

##### 任务

了解 Wio Terminal。

如果你在这些课程中使用 Wio Terminal，请重新阅读上一课编写的代码。找到 `setup` 和 `loop` 函数。监视串行输出，观察 loop 函数是否被反复调用。尝试在 `setup` 函数中添加向串行端口写入内容的代码，并观察这段代码是否只在每次重启时调用一次。尝试使用设备侧面的电源开关重启设备，验证每次设备重启时都会调用该函数。

## 深入了解单板计算机

上一课中，我们介绍了单板计算机。现在，让我们更深入地了解它们。

### Raspberry Pi

![Raspberry Pi 标志](../../../../../translated_images/zh-CN/raspberry-pi-logo.4efaa16605cee054.webp)

英国慈善机构 [Raspberry Pi Foundation](https://www.raspberrypi.org) 于 2009 年成立，旨在推广计算机科学的学习，尤其是在学校教育中。作为这项使命的一部分，他们开发了名为 Raspberry Pi 的单板计算机。目前有 3 种 Raspberry Pi 型号：全尺寸版本、较小的 Pi Zero，以及可集成到最终 IoT 设备中的计算模块。

![Raspberry Pi 4](../../../../../translated_images/zh-CN/raspberry-pi-4.fd4590d308c3d456.webp)

最新一代的全尺寸 Raspberry Pi 是 Raspberry Pi 4B。它配备四核 (4 核) 1.5GHz CPU、2、4 或 8GB RAM、千兆以太网、WiFi、支持 4k 屏幕的 2 个 HDMI 端口、音频和复合视频输出端口、USB 端口 (2 个 USB 2.0、2 个 USB 3.0)、40 个 GPIO 引脚、用于连接 Raspberry Pi 摄像头模块的摄像头接口，以及一个 SD 卡插槽。所有这些都集成在一块尺寸为 88mm x 58mm x 19.5mm 的电路板上，并由 3A USB-C 电源供电。售价起步为 35$美元，远低于 PC 或 Mac。

> 💁 另外还有一款 Pi400 一体式电脑，它将 Pi4 集成在键盘中。

![Raspberry Pi Zero](../../../../../translated_images/zh-CN/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero 的体积小得多，功耗也更低。它配备单核 1GHz CPU、512MB RAM、WiFi (Zero W 型号支持)、一个 HDMI 端口、一个 micro-USB 端口、40 个 GPIO 引脚、用于连接 Raspberry Pi 摄像头模块的摄像头接口，以及一个 SD 卡插槽。它的尺寸为 65mm x 30mm x 5mm，功耗极低。Zero 售价为 5$美元，而带 WiFi 的 W 版本售价为 US$10.

> 🎓 这两款设备中的 CPU 都是 ARM 处理器，而不是 Intel/或 AMD x86 或 x64 处理器；后者常见于大多数 PC 和 Mac。ARM 处理器与一些微控制器中的 CPU 类似，也与几乎所有手机、Microsoft Surface X 以及搭载 Apple Silicon 的新款 Apple Mac 中的 CPU 类似。

所有 Raspberry Pi 型号都运行名为 Raspberry Pi OS 的 Debian Linux 版本。它提供不带桌面环境的精简版，非常适合不需要屏幕的“无头”项目；也提供完整版本，包含完整的桌面环境、网页浏览器、办公应用、编程工具和游戏。由于该 OS 是 Debian Linux 的一个版本，你可以安装任何能在 Debian 上运行且为 Pi 中 ARM 处理器构建的应用程序或工具。

#### 任务

了解 Raspberry Pi。

如果你在这些课程中使用 Raspberry Pi，请查阅开发板上不同硬件组件的相关资料。

* 你可以在以下页面找到有关所用处理器的详细信息： [Raspberry Pi 硬件文档页面](https://www.raspberrypi.org/documentation/hardware/raspberrypi/)。查阅你所用 Pi 型号中处理器的相关资料。
* 找到 GPIO 引脚。你可以在 [Raspberry Pi GPIO 文档](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md)中了解更多信息。使用 [GPIO 引脚使用指南](https://www.raspberrypi.org/documentation/usage/gpio/README.md) 来识别 Pi 上的不同引脚。

### 为单板计算机编程

单板计算机是完整的计算机，运行完整的 OS。这意味着你可以使用各种编程语言、框架和工具为其编写代码；而微控制器则不同，它们依赖 Arduino 等框架对开发板的支持。大多数编程语言都有能够访问 GPIO 引脚的库，可用于收发传感器和执行器的数据。

✅ 你熟悉哪些编程语言？它们是否受 Linux 支持？

在 Raspberry Pi 上构建 IoT 应用最常用的编程语言是 Python。为 Pi 设计的硬件生态系统十分庞大，几乎所有产品都包含相应代码，可通过 Python 库使用。其中一些生态系统基于“帽子”（hat）设计而成——它们之所以得名，是因为它们像帽子一样安装在 Pi 上方，并通过一个大型插座连接到 40 个 GPIO 引脚。这些扩展板可以提供额外功能，例如屏幕、传感器、遥控汽车，或让你通过标准化线缆连接传感器的适配器

### 单板计算机在专业 IoT 部署中的应用

单板计算机用于专业级 IoT 部署，而不仅仅是作为开发套件。它们可以提供一种强大的方式来控制硬件并运行复杂任务，例如运行机器学习模型。例如，有一种 [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) 它具备 Raspberry Pi 4 的全部性能，但采用紧凑且更便宜的外形设计，并且省去了大多数接口，专为安装到定制硬件中而设计。

---

## 🚀 挑战

上一课的挑战是尽可能列出家中、学校或工作场所的所有 IoT 设备。对于清单中的每一台设备，你认为它们是基于微控制器、单板计算机构建的，还是两者兼有？

## 课后测验

[课后测验](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## 复习与自学

* 阅读 [Arduino 入门指南](https://www.arduino.cc/en/Guide/Introduction) 以进一步了解 Arduino 平台。
* 阅读 [Raspberry Pi 4 简介](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) 以进一步了解 Raspberry Pi。
* 在这篇文章中了解更多概念和缩略语： [《Electrical Engineering Journal》上的《CPU、MPU、MCU 和 GPU 到底是什么？》](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ 使用这些指南，并结合点击以下链接查看的成本信息： [硬件指南](../../../hardware.md) 来决定要使用哪种硬件平台，或者是否更愿意使用虚拟设备。

## 作业

[比较微控制器和单板计算机的异同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->