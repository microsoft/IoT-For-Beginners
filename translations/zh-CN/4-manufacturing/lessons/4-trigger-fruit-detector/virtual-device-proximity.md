# 检测接近情况 - 虚拟 IoT 硬件

在本课的这一部分，你将为虚拟 IoT 设备添加一个接近传感器，并读取距离。

## 硬件

虚拟 IoT 设备将使用一个模拟的距离传感器。

在实体 IoT 设备中，你会使用带有激光测距模块的传感器来检测距离。

### 将距离传感器添加到 CounterFit

要使用虚拟距离传感器，你需要在 CounterFit 应用中添加一个传感器

#### 任务 - 将距离传感器添加到 CounterFit

将距离传感器添加到 CounterFit 应用中。

1. 打开 `fruit-quality-detector` 中的代码，并确保虚拟环境已激活。

1. 安装一个额外的 Pip 包，以安装一个 CounterFit shim，通过模拟 [rpi-vl53l0x Pip 包](https://pypi.org/project/rpi-vl53l0x/)（这是一个用于与 [VL53L0X 飞行时间距离传感器](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)交互的 Python 包）。请确保在已激活虚拟环境的终端中安装此包。

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. 确保 CounterFit Web 应用正在运行

1. 创建一个距离传感器：

    1. 在 <em>创建传感器</em> 框中，在 <em>传感器</em> 窗格中，展开 <em>传感器类型</em> 框并选择 <em>距离</em>.

    1. 将 <em>单位</em> 保留为 `Millimeter`

    1. 该传感器是 I<sup>2</sup>C 传感器，因此将地址设为 `0x29`。如果你使用实体 VL53L0X 传感器，这个地址会被硬编码为该值。

    1. 选择 <strong>添加</strong> 按钮以创建距离传感器

    ![距离传感器设置](../../../../../translated_images/zh-CN/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    距离传感器将被创建，并显示在传感器列表中。

    ![已创建的距离传感器](../../../../../translated_images/zh-CN/counterfit-distance-sensor.079eefeeea0b68af.webp)

## 编写距离传感器程序

现在可以对虚拟 IoT 设备进行编程，以使用模拟的距离传感器。

### 任务 - 编写飞行时间传感器程序

1. 在 `fruit-quality-detector` 项目中创建一个新文件，名为 `distance-sensor.py`.

    > 💁 模拟多个 IoT 设备的简单方法是为每个设备使用不同的 Python 文件，然后同时运行它们。

1. 使用以下代码启动与 CounterFit 的连接：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在此代码下方添加以下代码：

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    这会导入 VL53L0X 飞行时间传感器的传感器库 shim。

1. 在此代码下方添加以下代码来访问传感器：

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    这段代码声明了一个距离传感器，然后启动该传感器。

1. 最后，添加一个无限循环来读取距离：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    这段代码会等待传感器准备好可读取的值，然后将其打印到控制台。

1. 运行这段代码。

    > 💁 别忘了，这个文件名为 `distance-sensor.py`! 请使用 Python 运行此文件，而不是 `app.py`.

1. 你会在控制台中看到距离测量值。更改 CounterFit 中的值即可查看该值的变化，也可以使用随机值。

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 你可以在 [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) 文件夹中找到这段代码。

😀 你的接近传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->