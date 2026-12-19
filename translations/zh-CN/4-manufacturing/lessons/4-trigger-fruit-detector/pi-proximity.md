# 检测接近情况 - Raspberry Pi

在本课的这一部分，你将为 Raspberry Pi 添加一个接近传感器，并读取距离。

## 硬件

Raspberry Pi 需要一个接近传感器。

你将使用的传感器是 [Grove 飞行时间距离传感器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。该传感器使用激光测距模块来检测距离。它的测量范围为 10 mm 至 2000 mm (1 厘米 - 2 米)，并且在此范围内报告的数值相当准确；对于超过 1000 mm 的距离，它会报告为 8109 mm。

激光测距仪位于传感器背面，也就是 Grove 插座的另一侧。

这是一个 I<sup>2</sup>C 传感器。

### 连接飞行时间传感器

Grove 飞行时间传感器可以连接到 Raspberry Pi。

#### 任务 - 连接飞行时间传感器

连接飞行时间传感器。

![一个 Grove 飞行时间传感器](../../../../../translated_images/zh-CN/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 将 Grove 电缆的一端插入飞行时间传感器上的插座。电缆只能以一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 电缆的另一端连接到其中一个标有 I<sup>2</sup>C 的插座 **I<sup>2</sup>C** ，这些插座位于连接到 Pi 的 Grove Base 扩展板底部一排，处在与 GPIO 引脚相反的一端，紧挨着摄像头排线插槽。

![连接到 I²C 插座的 Grove 飞行时间传感器](../../../../../translated_images/zh-CN/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## 为飞行时间传感器编写程序

现在可以对 Raspberry Pi 进行编程，以使用已连接的飞行时间传感器。

### 任务 - 为飞行时间传感器编写程序

为设备编写程序。

1. 启动 Pi 并等待其完成启动。

1. 打开 `fruit-quality-detector` 在 VS Code 中编写的代码；你可以直接在 Pi 上操作，也可以通过 Remote SSH 扩展连接。

1. 安装 rpi-vl53l0x Pip 包，这是一个用于与 VL53L0X 飞行时间距离传感器交互的 Python 包。使用以下 pip 命令安装：

    ```sh
    pip install rpi-vl53l0x
    ```

1. 在此项目中新建一个名为 `distance-sensor.py`.

    > 💁 模拟多个 IoT 设备的简单方法是将每个设备分别放在不同的 Python 文件中，然后同时运行这些文件。

1. 将以下代码添加到此文件中：

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    这会导入 Grove I<sup>2</sup>C 总线库，以及用于 Grove 飞行时间传感器内置核心传感器硬件的传感器库。

1. 在下方添加以下代码以访问传感器：

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    这段代码通过 Grove I<sup>2</sup>C 总线声明了一个距离传感器，然后启动该传感器。

1. 最后，添加一个无限循环来读取距离：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    这段代码会等待传感器准备好可读取的数值，然后将其打印到控制台。

1. 运行这段代码。

    > 💁 别忘了，这个文件名是 `distance-sensor.py`! 确保通过 Python 运行，而不是 `app.py`.

1. 你会在控制台中看到距离测量值。将物体放在传感器附近，就能看到测得的距离：

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    测距仪位于传感器背面，因此测量距离时请确保使用正确的一侧。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-CN/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 你可以在 [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) 文件夹中找到这段代码。

😀 你的接近传感器程序运行成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->