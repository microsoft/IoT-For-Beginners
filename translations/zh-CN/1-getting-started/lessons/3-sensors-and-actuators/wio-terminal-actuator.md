# 构建夜灯 - Wio Terminal

在本课的这一部分中，你将向 Wio Terminal 添加一个 LED，并用它来制作夜灯。

## 硬件

夜灯现在需要一个执行器。

这个执行器是一个 **LED**, ，一种 [发光二极管](https://wikipedia.org/wiki/Light-emitting_diode) 电流流过时会发光。这是一种有两种状态（开和关）的数字执行器。发送值 1 会点亮 LED，发送 0 会将其关闭。这是一个外接的 Grove 执行器，需要连接到 Wio Terminal。

夜灯的伪代码逻辑如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 连接 LED

Grove LED 是一个模块，配有多种 LED，可供你选择颜色。

#### 任务 - 连接 LED

连接 LED。

![一个 Grove LED](../../../../../translated_images/zh-CN/grove-led.6c853be93f473cf2.webp)

1. 挑选你喜欢的 LED，并将引脚插入 LED 模块上的两个孔中。

    LED 是发光二极管，而二极管是一种只能让电流单向通过的电子器件。这意味着 LED 必须按正确方向连接，否则就无法工作。

    LED 的一条引脚是正极，另一条是负极。LED 并非完全圆形，其中一侧略扁。较扁的一侧是负极。将 LED 连接到模块时，确保靠近圆弧侧的引脚连接到标有 **+** + 的插孔（位于模块外侧），而较扁一侧的引脚连接到靠近模块中间的插孔。

1. LED 模块上有一个旋钮，可用于控制亮度。开始时将亮度调到最高：用小号十字螺丝刀逆时针将旋钮转到底。

1. 将 Grove 线缆的一端插入 LED 模块上的插孔。它只能以一个方向插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接后，将 Grove 线缆的另一端连接到 Wio Terminal 右侧的 Grove 插孔（面向屏幕时）。这是距离电源按钮最远的插孔。

    > 💁 右侧 Grove 插孔可用于模拟或数字传感器和执行器。左侧插孔仅用于 I<sup>2</sup>C 和数字传感器及执行器。I<sup>2</sup>C 将在后续课程中介绍。

![连接到右侧插孔的 Grove LED](../../../../../translated_images/zh-CN/wio-led.265a1897e72d7f21.webp)

## 编写夜灯程序

现在可以使用内置光线传感器和 Grove LED 为夜灯编写程序。

### 任务 - 编写夜灯程序

编写夜灯程序。

1. 在 VS Code 中打开你在本作业上一部分创建的夜灯项目

1. 在 `setup` 函数的末尾添加以下代码行：

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    此行配置用于通过 Grove 端口与 LED 通信的引脚。

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. 在循环函数中的 `delay` 之前立即添加以下代码：

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    此代码会检查 `light` 值。如果该值小于 300，就会向 `HIGH` 发送一个 `D0` 值到 `HIGH` 数字引脚。该值为 1 时会点亮 LED。如果光线值大于或等于 300，则向引脚发送值 `LOW` 0，从而关闭 LED。

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. 重新将 Wio Terminal 连接到电脑，并像之前一样上传新代码。

1. 连接串行监视器。光线值会输出到终端。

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

1. 遮住并露出光线传感器。注意，当光线值为 300 或更低时，LED 会亮起；当光线值大于 300 时，LED 会熄灭。

![连接到 Wio 的 LED 随着光线强度变化而亮起和熄灭](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) 文件夹中找到此代码。

😀 夜灯程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->