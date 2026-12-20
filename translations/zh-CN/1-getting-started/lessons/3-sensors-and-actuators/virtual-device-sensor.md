# 构建夜灯 - 虚拟 IoT 硬件

在本课的这一部分，你将为虚拟 IoT 设备添加一个光线传感器。

## 虚拟硬件

夜灯需要一个在 CounterFit 应用中创建的传感器。

该传感器是 <strong>光线传感器</strong>. 在实体 IoT 设备中，它会是一个 [光电二极管](https://wikipedia.org/wiki/Photodiode) 可将光线转换为电信号。光线传感器是模拟传感器，会发送一个表示相对光照量的整数值，该值不对应任何标准测量单位，例如 [勒克斯](https://wikipedia.org/wiki/Lux).

### 将传感器添加到 CounterFit

要使用虚拟光线传感器，需要将它添加到 CounterFit 应用中

#### 任务 - 将传感器添加到 CounterFit

将光线传感器添加到 CounterFit 应用中。

1. 确保此作业上一部分中运行着 CounterFit Web 应用。如果没有运行，请启动它。

1. 创建光线传感器：

    1. 在 <em>创建传感器</em> 框中，在 <em>传感器</em> 窗格中，展开 <em>传感器类型</em> 框并选择 <em>光线</em>.

    1. 将 <em>单位</em> 设为 <em>无单位</em>

    1. 确保 <em>引脚</em> 设为 *0*

    1. 选择 <strong>添加</strong> 按钮，以在引脚 0 上创建光线传感器

    ![光线传感器设置](../../../../../translated_images/zh-CN/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    光线传感器将被创建并显示在传感器列表中。

    ![已创建的光线传感器](../../../../../translated_images/zh-CN/counterfit-light-sensor.5d0f5584df56b90f.webp)

## 为光线传感器编写程序

现在可以对设备进行编程，以使用内置光线传感器。

### 任务 - 为光线传感器编写程序

为设备编写程序。

1. 在 VS Code 中打开你在此作业上一部分创建的夜灯项目。如有必要，请终止并重新创建终端，以确保它在虚拟环境中运行。

1. 打开 `app.py` 文件

1. 在 `app.py` 文件顶部添加以下代码，并与其余 `import` 语句放在一起，以导入一些必需的库：

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    该 `import time` 语句导入 Python `time` 模块，稍后将在本作业中使用。

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. 在文件底部添加以下代码，以创建管理光线传感器的类实例：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    这一行 `light_sensor = GroveLightSensor(0)` 创建了一个 `GroveLightSensor` 类的实例，并连接到引脚 **0** ——即连接光线传感器的 CounterFit Grove 引脚。

1. 在上述代码后添加一个无限循环，以轮询光线传感器的值并将其打印到控制台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    这将使用 `light` 属性读取 `GroveLightSensor` 类的当前光照级别。此属性从引脚读取模拟值，然后将此值打印到控制台。

1. 在 `while` 循环末尾添加一秒钟的短暂休眠，因为不需要连续检查光照级别。休眠可以降低设备的功耗。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 终端中运行以下命令，以运行 Python 应用：

    ```sh
    python3 app.py
    ```

    光照值将输出到控制台。初始值为 0。

1. 在 CounterFit 应用中，更改应用将读取的光线传感器值。你可以通过以下两种方式之一进行更改：

    <em> 在光线传感器的 </em>值* 框中输入一个数字，然后选择 <strong>设置</strong> 按钮。输入的数字将作为传感器返回的值。

    <em> 勾选 </em>随机<em> 复选框，然后输入 </em>最小值<em> 和 </em>最大值<em> ，再选择 <strong>设置</strong> 按钮。传感器每次读取值时，都会读取一个介于 </em>最小值<em> 和 </em>最大值*.

    你设置的值将输出到控制台。更改 <em>值</em> 或 <em>随机</em> 设置，即可使数值发生变化。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 你可以在 [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) 文件夹中找到这段代码。

😀 你的夜灯程序运行成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->