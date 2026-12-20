# 测量土壤湿度 - Wio Terminal

在本课的这一部分，你将为 Wio Terminal 添加一个电容式土壤湿度传感器，并读取它的数值。

## 硬件

Wio Terminal 需要一个电容式土壤湿度传感器。

你将使用的传感器是 [电容式土壤湿度传感器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它通过检测土壤的电容来测量土壤湿度。电容会随土壤湿度变化而变化。土壤湿度越高，电压越低。

这是一个模拟传感器，因此需要连接到 Wio Terminal 的模拟引脚，并使用板载 ADC 将读数转换为 0–1,023 之间的数值。

### 连接土壤湿度传感器

Grove 土壤湿度传感器可以连接到 Wio Terminal 可配置的模拟/数字端口。

#### 任务 - 连接土壤湿度传感器

连接土壤湿度传感器。

![一个 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 将 Grove 电缆的一端插入土壤湿度传感器的插座中。它只能以一个方向插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接，然后将 Grove 电缆的另一端插入从屏幕方向看 Wio Terminal 右侧的 Grove 插座。这是离电源按钮最远的插座。

![连接到右侧插座的 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 将土壤湿度传感器插入土壤中。传感器上有一条“最高位置线”——横跨传感器的白线。将传感器插入土壤，直到这条线为止，但不要超过它。

![插在土壤中的 Grove 土壤湿度传感器](../../../../../translated_images/zh-CN/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. 现在可以将 Wio Terminal 连接到电脑。

## 为土壤湿度传感器编写程序

现在可以为 Wio Terminal 编写程序，以使用连接的土壤湿度传感器。

### 任务 - 为土壤湿度传感器编写程序

为设备编写程序。

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `soil-moisture-sensor`. `setup` 函数中添加代码来配置串行端口。

    > ⚠️ 你可以参考 [项目 1 第 1 课中有关创建 PlatformIO 项目的说明（如有需要）](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 这个传感器没有对应的库，但你可以使用内置的 Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 函数从模拟引脚读取数据。首先，将模拟引脚配置为输入，以便读取其数值；将以下内容添加到 `setup` 函数中。

    ```cpp
    pinMode(A0, INPUT);
    ```

    这会将 `A0` 引脚（组合模拟/数字引脚）设置为输入引脚，以便读取电压。

1. 将以下内容添加到 `loop` 函数中，以读取该引脚的电压：

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. 在这段代码下方，添加以下代码，将数值打印到串行端口：

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 最后，在末尾添加 10 秒的延迟：

    ```cpp
    delay(10000);
    ```

1. 编译代码并将其上传到 Wio Terminal。

    > ⚠️ 你可以参考 [项目 1 第 1 课中有关创建 PlatformIO 项目的说明（如有需要）](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上传后，你可以使用串行监视器监测土壤湿度。给土壤加一些水，或者将传感器从土壤中取出，观察数值的变化。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    在上面的示例输出中，可以看到加水后电压下降。

> 💁 你可以在 [代码/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) 文件夹中找到此代码。

😀 你的土壤湿度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->