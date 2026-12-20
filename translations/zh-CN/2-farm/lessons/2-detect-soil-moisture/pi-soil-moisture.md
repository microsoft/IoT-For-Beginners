# 测量土壤湿度 - Raspberry Pi

在本课的这一部分，你将为 Raspberry Pi 添加一个电容式土壤湿度传感器，并读取它的数值。

## 硬件

Raspberry Pi 需要一个电容式土壤湿度传感器。

你将使用的传感器是 [电容式土壤湿度传感器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它通过检测土壤的电容来测量土壤湿度。电容会随着土壤湿度的变化而改变。土壤湿度越高，电压越低。

这是一个模拟传感器，因此会使用模拟引脚，并通过 Pi 上 Grove Base Hat 中的 10 位 ADC 将电压转换为 1–1,023 的数字信号。然后通过 Pi 的 GPIO 引脚经 I<sup>2</sup>C 发送。

### 连接土壤湿度传感器

Grove 土壤湿度传感器可以连接到 Raspberry Pi。

#### 任务 - 连接土壤湿度传感器

连接土壤湿度传感器。

![一个 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 将 Grove 线缆的一端插入土壤湿度传感器上的插座。它只能以一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 线缆的另一端连接到 **A0** 模拟插座。该插座位于连接到 Pi 的 Grove Base Hat 上，紧邻 GPIO 引脚的一排插座中，从右数第二个。

![连接到 A0 插座的 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 将土壤湿度传感器插入土壤中。传感器上有一条“最高位置线”——一条横跨传感器的白线。将传感器插入土壤，最多到达这条线，不要超过它。

![插在土壤中的 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 编写土壤湿度传感器程序

现在可以对 Raspberry Pi 进行编程，以使用已连接的土壤湿度传感器。

### 任务 - 编写土壤湿度传感器程序

为设备编写程序。

1. 启动 Pi 并等待它完成启动

1. 直接在 Pi 上启动 VS Code，或通过 Remote SSH 扩展进行连接。

    > ⚠️ 如有需要，你可以参考 [nightlight - 第 1 课中有关设置和启动 VS Code 的说明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在终端中，于 `pi` 用户主目录中创建一个名为 `soil-moisture-sensor`的文件夹。在该文件夹中创建一个名为 `app.py`.

1. 在 VS Code 中打开此文件夹

1. 在 `app.py` 文件中添加以下代码，以导入一些必需的库：

    ```python
    import time
    from grove.adc import ADC
    ```

    该 `import time` 语句会导入 `time` 模块，供本次任务稍后使用。

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 在下方添加以下代码，以创建一个 `ADC` 类的实例：

    ```python
    adc = ADC()
    ```

1. 添加一个无限循环，从 A0 引脚上的这个 ADC 读取数据，并将结果写入控制台。随后可以让此循环休眠 10 秒，再进行下一次读取。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. 运行 Python 应用。你将在控制台中看到土壤湿度测量值。给土壤加一些水，或将传感器从土壤中取出，观察数值的变化。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    在上面的示例输出中，可以看到加水后电压下降。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) 文件夹中找到此代码。

😀 你的土壤湿度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->