# 制作夜灯 - Raspberry Pi

在本课的这一部分中，你将为 Raspberry Pi 添加一个 LED，并用它制作一盏夜灯。

## 硬件

现在，夜灯需要一个执行器。

该执行器是 **LED**, ，也就是 [发光二极管](https://wikipedia.org/wiki/Light-emitting_diode) ，电流流过时会发光。这是一种有两种状态（开和关）的数字执行器。发送值 1 会点亮 LED，发送 0 会将其熄灭。LED 是一个外接的 Grove 执行器，需要连接到 Raspberry Pi 上的 Grove Base Hat。

夜灯的伪代码逻辑如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 连接 LED

Grove LED 是一个带有多种 LED 的模块，你可以选择颜色。

#### 任务 - 连接 LED

连接 LED。

![一个 Grove LED](../../../../../translated_images/zh-CN/grove-led.6c853be93f473cf2.webp)

1. 挑选你喜欢的 LED，并将引脚插入 LED 模块上的两个孔中。

    LED 是发光二极管，而二极管是一种只能让电流单向通过的电子元件。这意味着 LED 必须以正确的方向连接，否则将无法工作。

    LED 的其中一条引脚是正极，另一条是负极。LED 并非完全圆形，其中一侧稍微扁平一些。稍扁平的一侧是负极。将 LED 连接到模块时，请确保靠近圆弧一侧的引脚连接到标有 **+** + 的插孔（位于模块外侧），而较扁平一侧的引脚连接到更靠近模块中间的插孔。

1. LED 模块带有一个旋钮，可用于控制亮度。开始时将亮度调到最大：用一把小型十字螺丝刀逆时针旋转旋钮，直到转不动为止。

1. 将 Grove 线缆的一端插入 LED 模块上的插孔。它只能以一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 线缆的另一端连接到标有 **D5** 的数字插孔，该插孔位于连接到 Pi 的 Grove Base Hat 上。这个插孔是 GPIO 引脚旁边那排插孔中从左数第二个。

![连接到插孔 D5 的 Grove LED](../../../../../translated_images/zh-CN/pi-led.97f1d474981dc35d.webp)

## 编写夜灯程序

现在可以使用 Grove 光线传感器和 Grove LED 为夜灯编写程序。

### 任务 - 编写夜灯程序

编写夜灯程序。

1. 启动 Pi 并等待其完成启动

1. 在 VS Code 中打开你在本作业上一部分创建的夜灯项目。你可以直接在 Pi 上运行 VS Code，也可以使用 Remote SSH 扩展进行连接。

1. 将以下代码添加到 `app.py` 文件中，以导入所需的库。应将其添加到文件顶部，放在其他 `import` 行的下方。

    ```python
    from grove.grove_led import GroveLed
    ```

    该 `from grove.grove_led import GroveLed` 语句会从 Grove Python 库中导入 `GroveLed` 。这个库包含用于与 Grove LED 交互的代码。

1. 在 `light_sensor` 声明之后添加以下代码，以创建一个用于控制 LED 的类实例：

    ```python
    led = GroveLed(5)
    ```

    这一行 `led = GroveLed(5)` 会创建一个 `GroveLed` 类的实例，并连接到引脚 **D5** ——也就是连接 LED 的数字 Grove 引脚。

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在 `while` 循环内部、且位于 `time.sleep` 之前添加一项检查，以检查光照水平并打开或关闭 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    此代码会检查 `light` 值。如果该值小于 300，则会调用 `on` 方法，该方法属于 `GroveLed` 类，它会向 LED 发送数字值 1，从而点亮 LED。如果光照值大于或等于 300，则会调用 `off` 方法，向 LED 发送数字值 0，从而熄灭 LED。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. 在 VS Code 终端中运行以下命令，启动 Python 应用：

    ```sh
    python3 app.py
    ```

    光照值将输出到控制台。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 遮住并露出光线传感器。观察当光照水平为 300 或更低时 LED 如何亮起，以及当光照水平高于 300 时 LED 如何熄灭。

    > 💁 如果 LED 没有亮起，请确认连接方向正确，并将旋钮调到最大亮度。

![连接到 Pi 的 LED 随着光照水平变化而亮起和熄灭](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) 文件夹中找到这段代码。

😀 夜灯程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->