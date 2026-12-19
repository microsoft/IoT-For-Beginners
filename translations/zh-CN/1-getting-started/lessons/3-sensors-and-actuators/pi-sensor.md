# 构建夜灯 - Raspberry Pi

在本课的这一部分中，你将为 Raspberry Pi 添加一个光传感器。

## 硬件

本课使用的传感器是 <strong>光传感器</strong> 它使用 [光电二极管](https://wikipedia.org/wiki/Photodiode) 将光转换为电信号。这是一种模拟传感器，会发送一个介于 0 到 1,000 之间的整数值，用来表示相对光照量；该值不对应任何标准测量单位，例如 [lux](https://wikipedia.org/wiki/Lux).

光传感器是 Grove 外接传感器，需要连接到 Raspberry Pi 上的 Grove Base 帽。

### 连接光传感器

用于检测光照强度的 Grove 光传感器需要连接到 Raspberry Pi。

#### 任务 - 连接光传感器

连接光传感器

![一个 Grove 光传感器](../../../../../translated_images/zh-CN/grove-light-sensor.b8127b7c434e632d.webp)

1. 将一根 Grove 线缆的一端插入光传感器模块上的插座。它只能以一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 线缆的另一端连接到 Grove Base 帽上标记为 **A0** 的模拟插座。Grove Base 帽安装在 Pi 上。该插座位于 GPIO 引脚旁边那排插座中，从右数第二个。

![连接到 A0 插座的 Grove 光传感器](../../../../../translated_images/zh-CN/pi-light-sensor.66cc1e31fa48cd7d.webp)

## 编写光传感器程序

现在可以使用 Grove 光传感器对设备进行编程。

### 任务 - 编写光传感器程序

为设备编写程序。

1. 启动 Pi 并等待其完成启动

1. 在 VS Code 中打开你在本作业前一部分创建的夜灯项目；你可以直接在 Pi 上运行 VS Code，也可以使用 Remote SSH 扩展进行连接。

1. 打开 `app.py` 文件并删除其中的所有代码

1. 将以下代码添加到 `app.py` 文件中，以导入一些必需的库：

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    该 `import time` 语句会导入 `time` 模块，该模块将在本作业后续部分中使用。

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. 在上面的代码后添加以下代码，以创建一个管理光传感器的类的实例：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    这一行 `light_sensor = GroveLightSensor(0)` 创建了一个 `GroveLightSensor` 类的实例，并连接到引脚 **A0** ——这是连接光传感器的 Grove 模拟引脚。

1. 在上面的代码后添加一个无限循环，以轮询光传感器的值并将其打印到控制台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    这会使用 `light` 类的 `GroveLightSensor` 属性，以 0-1,023 的范围读取当前光照强度。此属性会读取引脚的模拟值，然后将该值打印到控制台。

1. 在 `loop` 的末尾添加一秒的短暂休眠，因为无需持续检查光照强度。休眠可以降低设备的功耗。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 终端中运行以下命令来运行 Python 应用：

    ```sh
    python3 app.py
    ```

    光照值会输出到控制台。遮住并移开光传感器上的遮挡物，数值就会发生变化：

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 你可以在 [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) 文件夹中找到此代码。

😀 成功将传感器添加到夜灯程序中!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->