# 测量土壤湿度 - 虚拟 IoT 硬件

本课这一部分中，您将向虚拟 IoT 设备添加一个电容式土壤湿度传感器，并读取其数值。

## 虚拟硬件

虚拟 IoT 设备将使用模拟的 Grove 电容式土壤湿度传感器。这样，本实验与使用配备实体 Grove 电容式土壤湿度传感器的 Raspberry Pi 保持一致。

在实体 IoT 设备中，土壤湿度传感器会是一个电容式传感器，它通过检测土壤的电容来测量土壤湿度；土壤电容会随着土壤湿度的变化而变化。土壤湿度增加时，电压会降低。

这是一个模拟传感器，因此使用模拟的 10 位 ADC 报告 1–1,023 之间的值。

### 将土壤湿度传感器添加到 CounterFit

要使用虚拟土壤湿度传感器，您需要将其添加到 CounterFit 应用中

#### 任务 - 将土壤湿度传感器添加到 CounterFit

将土壤湿度传感器添加到 CounterFit 应用中。

1. 在计算机上的名为 `soil-moisture-sensor` 的文件夹中创建一个新的 Python 应用，其中包含一个名为 `app.py` 的单个文件，并创建一个 Python 虚拟环境，然后添加 CounterFit pip 包。

    > ⚠️ 您可以参考 [如有需要，请参阅第 1 课中创建和设置 CounterFit Python 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 确保 CounterFit Web 应用正在运行

1. 创建土壤湿度传感器：

    1. 在 <em>创建传感器</em> 框中，在 <em>传感器</em> 窗格中，展开 <em>传感器类型</em> 框并选择 <em>土壤湿度</em>.

    1. 将 <em>单位</em> 保持设置为 *NoUnits*

    1. 确保 <em>引脚</em> 设置为 *0*

    1. 选择 <strong>添加</strong> 按钮以创建 <em>土壤湿度</em> 引脚 0 上的传感器

    ![土壤湿度传感器设置](../../../../../translated_images/zh-CN/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    土壤湿度传感器将被创建，并显示在传感器列表中。

    ![已创建土壤湿度传感器](../../../../../translated_images/zh-CN/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## 为土壤湿度传感器应用编写程序

现在可以使用 CounterFit 传感器为土壤湿度传感器应用编写程序。

### 任务 - 为土壤湿度传感器应用编写程序

为土壤湿度传感器应用编写程序。

1. 确保 `soil-moisture-sensor` 应用已在 VS Code 中打开

1. 打开 `app.py` 文件

1. 将以下代码添加到文件顶部 `app.py` 以将应用连接到 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 将以下代码添加到 `app.py` 文件中，以导入一些所需的库：

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    该 `import time` 语句会导入 `time` 模块，该模块将在本任务稍后使用。

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. 在其下方添加以下代码，以创建一个 `ADC` 类的实例：

    ```python
    adc = ADC()
    ```

1. 添加一个无限循环，从引脚 0 上的此 ADC 读取数据，并将结果写入控制台。然后，此循环可以在每次读取之间休眠 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. 在 CounterFit 应用中，更改应用将读取的土壤湿度传感器值。您可以通过以下两种方式之一进行操作：

    <em> 在 </em>值* 土壤湿度传感器的框中输入一个数字，然后选择 <strong>设置</strong> 按钮。您输入的数字将是传感器返回的值。

    <em> 勾选 </em>随机<em> 复选框，然后输入一个 </em>最小值<em> 和 </em>最大值<em> ，然后选择 <strong>设置</strong> 按钮。每次传感器读取数值时，它都会读取一个介于 </em>最小值<em> 和 </em>最大值*.

1. 运行 Python 应用。您会看到土壤湿度测量值被写入控制台。更改 <em>值</em> 或 <em>随机</em> 设置以查看数值变化。

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 您可以在 [代码/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) 文件夹中找到此代码。

😀 土壤湿度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->