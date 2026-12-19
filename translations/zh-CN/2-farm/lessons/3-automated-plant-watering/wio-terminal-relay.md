# 控制继电器 - Wio Terminal

在本课的这一部分中，除了土壤湿度传感器，你还会在 Wio Terminal 上添加一个继电器，并根据土壤湿度来控制它。

## 硬件

Wio Terminal 需要一个继电器。

你将使用的继电器是 [Grove 继电器](https://www.seeedstudio.com/Grove-Relay.html)，一种常开继电器 (这意味着没有向继电器发送信号时，输出电路处于断开状态) 它可处理最高 250V、10A 的输出电路。

这是一个数字执行器，因此连接到 Wio Terminal 的数字引脚。组合模拟/数字端口已连接土壤湿度传感器，因此继电器要连接到另一个端口，也就是组合 I<sub>2</sub>C 和数字端口。

### 连接继电器

Grove 继电器可以连接到 Wio Terminal 的数字端口。

#### 任务

连接继电器。

![一个 Grove 继电器](../../../../../translated_images/zh-CN/grove-relay.d426958ca210fbd0.webp)

1. 将一根 Grove 线缆的一端插入继电器上的插座。它只有一个方向可以插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接后，将 Grove 线缆的另一端连接到屏幕朝向你时 Wio Terminal 左侧的 Grove 插座。让土壤湿度传感器保持连接在右侧插座上。

![Grove 继电器连接到左侧插座，土壤湿度传感器连接到右侧插座](../../../../../translated_images/zh-CN/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 如果上一课后还没有将土壤湿度传感器插入土壤，现在就插入。

## 编写继电器程序

现在可以对 Wio Terminal 编程，以使用已连接的继电器。

### 任务

为设备编写程序。

1. 打开 `soil-moisture-sensor` 上一课的项目；如果它尚未在 VS Code 中打开，请先打开。你将在这个项目中继续添加内容。

2. 这个执行器没有对应的库——它是由高电平或低电平信号控制的数字执行器。要打开它，请向引脚发送高电平信号 (3.3V)；要关闭它，请发送低电平信号 (0V)。你可以使用内置的 Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 函数来实现。首先，将以下内容添加到 `setup` 函数的末尾，以便将组合 I<sub>2</sub>C/数字端口设置为输出引脚，从而向继电器发送电压：

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` 是组合 I<sub>2</sub>C/数字端口的端口编号。

1. 要测试继电器是否正常工作，请在 `loop` 函数中，最后一条 `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    代码会向继电器所连接的引脚写入高电平信号以打开继电器，等待 500 毫秒 (半秒)，然后写入低电平信号以关闭继电器。

1. 构建代码并将其上传到 Wio Terminal。

1. 上传后，继电器会每隔 10 秒打开和关闭一次，打开和关闭之间间隔半秒。你会听到继电器咔嗒一声打开，然后再咔嗒一声关闭。继电器打开时，Grove 板上的 LED 会亮起；继电器关闭时，LED 会熄灭。

    ![继电器打开和关闭](../../../../../images/relay-turn-on-off.gif)

## 根据土壤湿度控制继电器

现在继电器已经正常工作，可以根据土壤湿度读数来控制它。

### 任务

控制继电器。

1. 删除用于测试继电器的 3 行代码，并用以下代码替换：

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    这段代码会读取土壤湿度传感器测得的土壤湿度。如果读数高于 450，就会打开继电器；低于 450 时则会关闭继电器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 构建代码并将其上传到 Wio Terminal。

1. 通过串行监视器监控设备。你会看到继电器根据土壤湿度读数打开或关闭。先在干燥的土壤中试试，然后加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) 文件夹中找到这段代码。

😀 成功编写了由土壤湿度传感器控制继电器的程序!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->