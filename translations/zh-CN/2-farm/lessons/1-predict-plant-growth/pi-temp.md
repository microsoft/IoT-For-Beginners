# 测量温度 - Raspberry Pi

在本课的这一部分中，你将为 Raspberry Pi 添加一个温度传感器。

## 硬件

你将使用的传感器是 [DHT11 湿度和温度传感器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它将两个传感器组合在一个封装中。这类传感器相当常见，市面上有许多商用传感器将温度、湿度，有时还包括大气压力传感器组合在一起。温度传感器组件是负温度系数 (NTC) 热敏电阻，即一种电阻会随着温度升高而降低的热敏电阻。

这是一个数字传感器，因此它带有板载 ADC，可生成包含温度和湿度数据的数字信号，供微控制器读取。

### 连接温度传感器

Grove 温度传感器可以连接到 Raspberry Pi。

#### 任务

连接温度传感器

![一个 Grove 温度传感器](../../../../../translated_images/zh-CN/grove-dht11.07f8eafceee17004.webp)

1. 将 Grove 电缆的一端插入湿度和温度传感器上的插座。它只有一个方向可以插入。

1. 在 Raspberry Pi 断电的情况下，将 Grove 电缆的另一端连接到标记为 **D5** 的数字插座。该插座位于 Grove Base 帽上，紧邻 GPIO 引脚那排插座中从左数第二个。

![连接到插座 A0 的 Grove 温度传感器](../../../../../translated_images/zh-CN/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 编写温度传感器程序

现在可以对设备进行编程，以使用连接的温度传感器。

### 任务

为设备编写程序。

1. 启动 Pi 并等待其完成启动

1. 直接在 Pi 上启动 VS Code，或通过 Remote SSH 扩展进行连接。

    > ⚠️ 如有需要，请参阅 [第 1 课中有关设置和启动 VS Code 的说明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在终端中，于 `pi` 用户主目录中创建一个名为 `temperature-sensor`的文件夹。在此文件夹中创建一个名为 `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. 在 VS Code 中打开此文件夹

1. 要使用温度和湿度传感器，需要安装一个额外的 Pip 软件包。在 VS Code 的终端中运行以下命令，在 Pi 上安装此 Pip 软件包：

    ```sh
    pip3 install seeed-python-dht
    ```

1. 将以下代码添加到 `app.py` 文件中，以导入所需的库：

    ```python
    import time
    from seeed_dht import DHT
    ```

    此 `from seeed_dht import DHT` 语句会导入 `DHT` 传感器类，以便与 Grove 温度传感器交互；它来自 `seeed_dht` 模块。

1. 在上面的代码之后添加以下代码，以创建用于管理温度传感器的类实例：

    ```python
    sensor = DHT("11", 5)
    ```

    这会声明一个 `DHT` 类的实例，用于管理 <strong>数</strong>字 <strong>湿</strong>度和 <strong>温</strong>度传感器。第一个参数告诉代码所用的传感器是 *DHT11* 传感器——你使用的库还支持此传感器的其他型号。第二个参数告诉代码传感器连接到了 Grove 扩展板上的数字端口 `D5` 。

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在上面的代码之后添加一个无限循环，以轮询温度传感器的数值并将其打印到控制台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    对 `sensor.read()` 的调用会返回一个由湿度和温度组成的元组。你只需要温度值，因此会忽略湿度。随后，温度值会被打印到控制台。

1. 在 `loop` 末尾添加一个短暂的十秒休眠，因为无需持续检查温度。休眠可以降低设备的功耗。

    ```python
    time.sleep(10)
    ```

1. 在 VS Code 终端中运行以下命令，启动你的 Python 应用：

    ```sh
    python3 app.py
    ```

    你应该会看到温度值输出到控制台。可以用某种方式加热传感器，例如用拇指按住它，或使用风扇，观察数值的变化：

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 你可以在 [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) 文件夹中找到此代码。

😀 你的温度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->