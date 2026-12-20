# 测量温度 - 虚拟 IoT 硬件

在本课的这一部分中，你将为虚拟 IoT 设备添加一个温度传感器。

## 虚拟硬件

虚拟 IoT 设备将使用模拟的 Grove 数字湿度和温度传感器。这样，本实验与使用配备实体 Grove DHT11 传感器的 Raspberry Pi 完全相同。

该传感器集成了 <strong>温度传感器</strong> 和 <strong>湿度传感器</strong>, 但在本实验中，你只需要了解温度传感器部分。在实体 IoT 设备中，温度传感器会是一个 [热敏电阻](https://wikipedia.org/wiki/Thermistor) 它通过感知温度变化时电阻的变化来测量温度。温度传感器通常是数字传感器，会在内部将测得的电阻转换为摄氏度温度 (或开尔文温度、华氏温度).

### 将传感器添加到 CounterFit

要使用虚拟湿度和温度传感器，需要将这两个传感器添加到 CounterFit 应用中

#### 任务 - 将传感器添加到 CounterFit

将湿度和温度传感器添加到 CounterFit 应用中。

1. 在计算机上新建一个 Python 应用，放在名为 `temperature-sensor` 的文件夹中，并创建一个名为 `app.py` 的单文件项目和 Python 虚拟环境，然后添加 CounterFit pip 包。

    > ⚠️ 如有需要，请参阅 [第 1 课中创建和设置 CounterFit Python 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安装另一个 Pip 包，以安装适用于 DHT11 传感器的 CounterFit shim。请确保在已激活虚拟环境的终端中安装此包。

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. 确保 CounterFit Web 应用正在运行

1. 创建湿度传感器：

    1. 在 <em>创建传感器</em> 框中的 <em>传感器</em> 面板里，展开 <em>传感器类型</em> 框并选择 <em>湿度</em>.

    1. 保持 <em>单位</em> 设置为 <em>百分比</em>

    1. 确保 <em>引脚</em> 设置为 *5*

    1. 选择 <strong>添加</strong> 按钮，在引脚 5 上创建湿度传感器

    ![湿度传感器设置](../../../../../translated_images/zh-CN/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    湿度传感器将会创建，并显示在传感器列表中。

    ![已创建的湿度传感器](../../../../../translated_images/zh-CN/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 创建温度传感器：

    1. 在 <em>创建传感器</em> 框中的 <em>传感器</em> 面板里，展开 <em>传感器类型</em> 框并选择 <em>温度</em>.

    1. 保持 <em>单位</em> 设置为 <em>摄氏度</em>

    1. 确保 <em>引脚</em> 设置为 *6*

    1. 选择 <strong>添加</strong> 按钮，在引脚 6 上创建温度传感器

    ![温度传感器设置](../../../../../translated_images/zh-CN/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    温度传感器将会创建，并显示在传感器列表中。

    ![已创建的温度传感器](../../../../../translated_images/zh-CN/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 编写温度传感器应用程序

现在可以使用 CounterFit 传感器为温度传感器应用程序编写程序。

### 任务 - 编写温度传感器应用程序

编写温度传感器应用程序。

1. 确保 `temperature-sensor` 应用已在 VS Code 中打开

1. 打开 `app.py` 文件

1. 在 `app.py` 顶部添加以下代码，将应用连接到 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 文件中添加以下代码，以导入所需的库：

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    该 `from seeed_dht import DHT` 语句导入 `DHT` 传感器类，以便通过来自 `counterfit_shims_seeed_python_dht` 模块的 shim 与虚拟 Grove 温度传感器交互。

1. 在上面的代码之后添加以下代码，以创建一个管理虚拟湿度和温度传感器的类实例：

    ```python
    sensor = DHT("11", 5)
    ```

    这段代码声明了一个 `DHT` 类的实例，用于管理虚拟 <strong>数</strong>字 <strong>湿</strong>度和 <strong>温</strong>度传感器。第一个参数告诉代码，所使用的传感器是虚拟的 *DHT11* 传感器。第二个参数告诉代码传感器连接到端口 `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 在上面的代码后添加一个无限循环，以轮询温度传感器的读数并将其打印到控制台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    对 `sensor.read()` 的调用会返回一个包含湿度和温度的元组。你只需要温度值，因此会忽略湿度。随后将温度值打印到控制台。

1. 在 `loop` 末尾添加一个短暂的十秒休眠，因为无需持续检查温度。休眠可以降低设备的功耗。

    ```python
    time.sleep(10)
    ```

1. 在已激活虚拟环境的 VS Code 终端中，运行以下命令来运行 Python 应用：

    ```sh
    python app.py
    ```

1. 在 CounterFit 应用中，更改应用将读取的温度传感器值。你可以通过以下两种方式之一进行更改：

    <em> 在温度传感器的 </em>值* 框中输入一个数字，然后选择 <strong>设置</strong> 按钮。你输入的数字将成为传感器返回的值。

    <em> 选中 </em>随机<em> 复选框，并输入 </em>最小值<em> 和 </em>最大值<em> 然后选择 <strong>设置</strong> 按钮。每次传感器读取数值时，都会读取一个介于 </em>最小值<em> 和 </em>最大值*.

    你应该会看到设置的值显示在控制台中。更改 <em>值</em> 或 <em>随机</em> 设置，观察数值变化。

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 你可以在 [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) 文件夹中找到这段代码。

😀 温度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->