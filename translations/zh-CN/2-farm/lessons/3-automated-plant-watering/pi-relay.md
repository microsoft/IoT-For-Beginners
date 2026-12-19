# 控制继电器 - Raspberry Pi

在本课的这一部分中，你将在 Raspberry Pi 上添加一个继电器和土壤湿度传感器，并根据土壤湿度控制继电器。

## 硬件

Raspberry Pi 需要一个继电器。

你将使用的继电器是 [Grove 继电器](https://www.seeedstudio.com/Grove-Relay.html)，一种常开继电器 (这意味着没有信号发送到继电器时，输出电路处于开路或断开状态) 它可处理最高 250V、10A 的输出电路。

这是一个数字执行器，因此要连接到 Grove Base Hat 上的数字引脚。

### 连接继电器

Grove 继电器可以连接到 Raspberry Pi。

#### 任务

连接继电器。

![一个 Grove 继电器](../../../../../translated_images/zh-CN/grove-relay.d426958ca210fbd0.webp)

1. 将 Grove 电缆的一端插入继电器上的插口。电缆只有一个方向可以插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 电缆的另一端连接到标有 **D5** 的数字插口，该插口位于连接到 Pi 的 Grove Base Hat 上。这个插口是 GPIO 引脚旁那排插口中从左数第二个。让土壤湿度传感器继续连接到 **A0** 插口。

![Grove 继电器连接到 D5 插口，土壤湿度传感器连接到 A0 插口](../../../../../translated_images/zh-CN/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 将土壤湿度传感器插入土壤中（如果上一课后还没有插入的话）。

## 为继电器编程

现在可以对 Raspberry Pi 进行编程，以使用连接的继电器。

### 任务

为设备编程。

1. 启动 Pi 并等待它完成启动

1. 打开 `soil-moisture-sensor` 上一课的项目（如果它尚未打开），并在此项目中继续添加内容。

1. 将以下代码添加到 `app.py` 文件中现有导入语句的下方：

    ```python
    from grove.grove_relay import GroveRelay
    ```

    此语句从 Grove Python 库导入 `GroveRelay` ，以便与 Grove 继电器交互。

1. 在声明 `ADC` 类的代码下方添加以下代码，以创建一个 `GroveRelay` 实例：

    ```python
    relay = GroveRelay(5)
    ```

    这会使用引脚 **D5**, 创建继电器；这是你连接继电器的数字引脚。

1. 要测试继电器是否正常工作，请将以下代码添加到 `while True:` 循环中：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    这段代码会打开继电器，等待 0.5 秒，然后关闭继电器。

1. 运行 Python 应用。继电器每隔 10 秒就会开启和关闭一次，开启与关闭之间会延迟半秒。你会听到继电器先咔哒一声开启，再咔哒一声关闭。继电器开启时，Grove 板上的 LED 会亮起；继电器关闭时，LED 会熄灭。

    ![继电器开启和关闭](../../../../../images/relay-turn-on-off.gif)

## 根据土壤湿度控制继电器

现在继电器已经可以正常工作了，你可以根据土壤湿度读数控制它。

### 任务

控制继电器。

1. 删除你为测试继电器而添加的 3 行代码，并将它们替换为以下代码：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    这段代码会检查土壤湿度传感器测得的土壤湿度。如果读数高于 450，就会打开继电器；低于 450 时则会关闭继电器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 运行 Python 应用。你会看到继电器根据土壤湿度开启或关闭。先在干燥的土壤中试试，然后加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) 文件夹中找到这段代码。

😀 你成功完成了用土壤湿度传感器控制继电器的程序!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->