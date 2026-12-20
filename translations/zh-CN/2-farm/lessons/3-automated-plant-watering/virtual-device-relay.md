# 控制继电器 - 虚拟 IoT 硬件

在本课的这一部分中，你将在虚拟 IoT 设备中添加一个继电器，与土壤湿度传感器配合使用，并根据土壤湿度对其进行控制。

## 虚拟硬件

虚拟 IoT 设备将使用模拟的 Grove 继电器。这样一来，本实验与使用配备实体 Grove 继电器的 Raspberry Pi 完全相同。

在实体 IoT 设备中，继电器会是一个常开继电器 (也就是说，在没有信号发送到继电器时，输出电路处于开路状态，或处于断开状态)。这样的继电器可以处理最高 250V、10A 的输出电路。

### 将继电器添加到 CounterFit

要使用虚拟继电器，需要将其添加到 CounterFit 应用中

#### 任务

将继电器添加到 CounterFit 应用中。

1. 打开 `soil-moisture-sensor` 如果上一课中的项目尚未在 VS Code 中打开，请打开它。你将在此项目中添加内容。

1. 确保 CounterFit Web 应用正在运行

1. 创建继电器：

    1. 在 <em>创建执行器</em> 框中，在 <em>执行器</em> 面板中，展开 <em>执行器类型</em> 框并选择 <em>继电器</em>.

    1. 将 <em>引脚</em> 设为 *5*

    1. 选择 <strong>添加</strong> 按钮，在引脚 5 上创建继电器

    ![继电器设置](../../../../../translated_images/zh-CN/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    继电器将被创建并显示在执行器列表中。

    ![已创建的继电器](../../../../../translated_images/zh-CN/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## 编写继电器程序

现在可以对土壤湿度传感器应用进行编程，以使用虚拟继电器。

### 任务

为虚拟设备编写程序。

1. 打开 `soil-moisture-sensor` 如果上一课中的项目尚未在 VS Code 中打开，请打开它。你将在此项目中添加内容。

1. 将以下代码添加到 `app.py` 文件中，放在现有导入语句下方：

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    此语句导入 `GroveRelay` 以便通过 Grove Python shim 库与虚拟 Grove 继电器交互。

1. 在 `ADC` 类的声明下方添加以下代码，以创建一个 `GroveRelay` 实例：

    ```python
    relay = GroveRelay(5)
    ```

    这将使用引脚 **5**, 创建继电器，也就是你连接继电器的那个引脚。

1. 要测试继电器是否正常工作，请将以下代码添加到 `while True:` 循环中：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    这段代码会打开继电器，等待 0.5 秒，然后关闭继电器。

1. 运行 Python 应用。继电器每隔 10 秒就会打开和关闭一次，打开和关闭之间延迟半秒。你会看到 CounterFit 应用中的虚拟继电器随着继电器的打开和关闭而闭合和断开。

    ![虚拟继电器正在打开和关闭](../../../../../images/virtual-relay-turn-on-off.gif)

## 根据土壤湿度控制继电器

现在继电器已能正常工作，可以根据土壤湿度读数来控制它。

### 任务

控制继电器。

1. 删除你添加的 3 行测试继电器的代码，并用以下代码替换：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    这段代码会检查土壤湿度传感器测得的土壤湿度。如果数值高于 450，就会打开继电器；如果数值低于 450，就会关闭继电器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 运行 Python 应用。你会看到继电器根据土壤湿度水平打开或关闭。更改 <em>数值</em> 或 <em>随机</em> 设置，查看数值变化。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) 文件夹中找到这段代码。

😀 恭喜！你的虚拟土壤湿度传感器控制继电器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->