# 添加传感器 - Wio Terminal

在本课的这一部分，你将使用 Wio Terminal 上的光传感器。

## 硬件

本课使用的传感器是一个 <strong>光传感器</strong> 它使用 [光电二极管](https://wikipedia.org/wiki/Photodiode) 将光转换为电信号。这是一种模拟传感器，会发送一个 0 到 1,023 之间的整数值，用来表示相对光照强度；该值无法对应到诸如 [勒克斯](https://wikipedia.org/wiki/Lux).

光传感器内置于 Wio Terminal 中，可以透过背面的透明塑料窗口看到。

![Wio Terminal 背面的光传感器](../../../../../translated_images/zh-CN/wio-light-sensor.b1f529f3c95f5165.webp)

## 为光传感器编写程序

现在可以对设备进行编程，以使用内置的光传感器。

### 任务

为设备编写程序。

1. 在 VS Code 中打开你在本作业前一部分创建的 nightlight 项目

1. 在 `setup` 函数的底部添加以下这一行：

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    这一行会配置用于与传感器硬件通信的引脚。

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. 删除 `loop` 函数中的内容。

1. 在现在为空的 `loop` 函数中添加以下代码。

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    这段代码从 `WIO_LIGHT` 引脚读取一个模拟值。它会从板载光传感器读取一个 0 到 1,023 之间的值。随后，该值会发送到串口，这样运行这段代码时，你就可以在串口监视器中读取它。 `Serial.print` 会写入文本，且末尾不换行，因此每一行都将以 `Light value:` 开头，并以实际光照值结尾。

1. 添加一秒的小延迟 (1,000 毫秒) 在 `loop` 的末尾，因为无需持续检查光照水平。延迟可以降低设备的功耗。

    ```cpp
    delay(1000);
    ```

1. 将 Wio Terminal 重新连接到电脑，并像之前一样上传新代码。

1. 连接串口监视器。光照值将输出到终端。遮住并露出 Wio Terminal 背面的光传感器，数值就会变化。

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 你可以在 [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) 文件夹中找到这段代码。

😀 成功为你的夜灯程序添加了传感器!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->