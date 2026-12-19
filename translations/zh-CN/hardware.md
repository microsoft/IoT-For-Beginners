# 硬件

物联网中的 **T** 代表 **Things（事物）** ，指的是与我们周围世界互动的设备。每个项目都基于学生和爱好者可以获得的真实硬件。根据个人偏好、编程语言知识或偏好、学习目标和可用性，我们提供两种物联网硬件供选择。我们还提供了“虚拟硬件”版本，供无法使用实体硬件或希望在购买前了解更多的人使用。

> 💁 完成这些作业不需要购买任何物联网硬件。使用虚拟物联网硬件即可完成所有内容。

实体硬件有 Arduino 和 Raspberry Pi 两种选择。每个平台各有优缺点，初始课程之一会详细介绍这些内容。如果你还没有决定使用哪个硬件平台，可以查看 [第一个项目的第二课](./1-getting-started/lessons/2-deeper-dive/README.md) 来决定你最想学习哪个硬件平台。

选择这些特定硬件是为了降低课程和作业的复杂性。尽管其他硬件也可能适用，但我们无法保证所有作业都能在你的设备上完成，除非另配硬件。例如，许多 Arduino 设备没有 WiFi，而连接云端需要 WiFi，因此我们选择了内置 WiFi 的 Wio Terminal。

你还需要一些非技术用品，例如土壤或盆栽，以及水果或蔬菜。

## 购买套件

![Seeed Studios 徽标](../../translated_images/zh-CN/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios 非常热心地将所有硬件整理成易于购买的套件：

### Arduino - Wio Terminal

**[Seeed 和 Microsoft 推出的 IoT for beginners - Wio Terminal 入门套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Wio Terminal 硬件套件](../../translated_images/zh-CN/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[Seeed 和 Microsoft 推出的 IoT for beginners - Raspberry Pi 4 入门套件](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Raspberry Pi Terminal 硬件套件](../../translated_images/zh-CN/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Arduino 的所有设备代码均使用 C++ 编写。要完成所有作业，你需要以下物品：

### Arduino 硬件

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
<em> </em>可选* - USB-C 线缆或 USB-A 转 USB-C 适配器。Wio Terminal 配有 USB-C 端口，并附带一根 USB-C 转 USB-A 线缆。如果你的 PC 或 Mac 只有 USB-C 端口，则需要 USB-C 线缆或 USB-A 转 USB-C 适配器。

### Arduino 专用传感器和执行器

这些配件专用于 Wio Terminal Arduino 设备，与 Raspberry Pi 的使用无关。

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [面包板跳线](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* 带 3.5 毫米插孔的耳机或其他扬声器，或 JST 扬声器，例如：
  * [单声道封闭式扬声器 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* 16GB 或更小的 microSD 卡，以及一个可将 SD 卡连接到电脑的读卡器（如果电脑没有内置读卡器）。 <strong>注意</strong> - Wio Terminal 仅支持最大 16GB 的 SD 卡，不支持更大容量的卡。

## Raspberry Pi

Raspberry Pi 的所有设备代码均使用 Python 编写。要完成所有作业，你需要以下物品：

### Raspberry Pi 硬件

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Pi 2B 及更高版本应该都能用于本课程的作业。如果你计划直接在 Pi 上运行 VS Code，则需要配备至少 2GB RAM 的 Pi 4。如果你打算远程访问 Pi，则 Pi 2B 及更高版本均可使用。
* microSD 卡 (你可以购买附带 microSD 卡的 Raspberry Pi 套件)，以及一个可将 SD 卡连接到电脑的读卡器（如果电脑没有内置读卡器）。
* USB 电源适配器 (你可以购买附带电源适配器的 Raspberry Pi 4 套件)。如果使用 Raspberry Pi 4，则需要 USB-C 电源适配器；较早的设备需要 micro-USB 电源适配器。

### Raspberry Pi 专用传感器和执行器

这些配件专用于 Raspberry Pi，与 Arduino 设备的使用无关。

* [Grove Pi 扩展板](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Raspberry Pi 摄像头模块](https://www.raspberrypi.org/products/camera-module-v2/)
* 麦克风和扬声器：

  使用以下任意一种 (或同等设备):
  * 任意 USB 麦克风搭配任意 USB 扬声器、带 3.5 毫米插孔线缆的扬声器；如果 Raspberry Pi 连接到带扬声器的显示器或电视，也可以使用 HDMI 音频输出
  * 任何内置麦克风的 USB 耳机
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 搭配
    * 带 3.5 毫米插孔的耳机或其他扬声器，或 JST 扬声器，例如：
    * [单声道封闭式扬声器 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [USB 免提电话](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Grove 光线传感器](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Grove 按钮](https://www.seeedstudio.com/Grove-Button.html)

## 传感器和执行器

Arduino 和 Raspberry Pi 两种学习路径大多都会用到以下传感器和执行器：

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Grove 湿度和温度传感器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Grove 电容式土壤湿度传感器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Grove 继电器](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Grove 飞行时间距离传感器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## 可选硬件

自动浇水课程使用继电器。作为可选项，你可以将此继电器连接到下列硬件所列的 USB 供电水泵。

* [6V 水泵](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [USB 接线端子](https://www.adafruit.com/product/3628)
* 硅胶管
* 红色和黑色电线
* 小号一字螺丝刀

## 虚拟硬件

虚拟硬件学习路径会提供用 Python 实现的传感器和执行器模拟器。根据你可用的硬件，你可以在常用的开发设备上运行这些模拟器，例如 Mac 或 PC；也可以在 Raspberry Pi 上运行，只模拟你没有的硬件。例如，如果你有 Raspberry Pi 摄像头但没有 Grove 传感器，就可以在 Pi 上运行虚拟设备代码来模拟 Grove 传感器，同时使用实体摄像头。

虚拟硬件将使用 [CounterFit 项目](https://github.com/CounterFit-IoT/CounterFit).

要完成这些课程，你需要网络摄像头、麦克风和音频输出设备，例如扬声器或耳机。这些设备可以是内置的，也可以是外接的；你需要配置它们，使其能够与操作系统配合使用，并可供所有应用程序访问。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->