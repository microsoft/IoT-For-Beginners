# 构建夜灯 - 虚拟 IoT 硬件

在本部分课程中，你将向虚拟 IoT 设备添加一个 LED，并用它来制作夜灯。

## 虚拟硬件

夜灯需要一个执行器，可在 CounterFit 应用中创建。

这个执行器是一个 **LED**. 在实体 IoT 设备中，它会是一个 [发光二极管](https://wikipedia.org/wiki/Light-emitting_diode) 有电流通过时会发光。这是一个有 2 种状态（开和关）的数字执行器。发送值 1 会打开 LED，发送值 0 会将其关闭。

夜灯的伪代码逻辑如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 将执行器添加到 CounterFit

要使用虚拟 LED，需要将其添加到 CounterFit 应用中

#### 任务 - 将执行器添加到 CounterFit

将 LED 添加到 CounterFit 应用中。

1. 确保此作业前一部分中运行着 CounterFit Web 应用。如果没有，请启动它并重新添加光线传感器。

1. 创建一个 LED：

    1. 在 <em>创建执行器</em> 框中，在 <em>执行器</em> 窗格中，展开 <em>执行器类型</em> 框并选择 *LED*.

    1. 将 <em>引脚</em> 设为 *5*

    1. 选择 <strong>添加</strong> 按钮，在引脚 5 上创建 LED

    ![LED 设置](../../../../../translated_images/zh-CN/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED 将会创建并显示在执行器列表中。

    ![已创建的 LED](../../../../../translated_images/zh-CN/counterfit-led.c0ab02de6d256ad8.webp)

    创建 LED 后，可以使用 <em>颜色</em> 选择器更改颜色。选择 <strong>设置</strong> 按钮，即可在选好颜色后进行更改。

### 编写夜灯程序

现在可以使用 CounterFit 光线传感器和 LED 来编写夜灯程序。

#### 任务 - 编写夜灯程序

编写夜灯程序。

1. 在 VS Code 中打开你在此作业前一部分中创建的夜灯项目。如有必要，关闭并重新创建终端，以确保它在虚拟环境中运行。

1. 打开 `app.py` 文件

1. 将以下代码添加到 `app.py` 文件中，以导入所需的库。应将其添加到顶部，放在其他 `import` 语句的下方。

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    这条 `from counterfit_shims_grove.grove_led import GroveLed` 语句从 CounterFit Grove shim Python 库中导入 `GroveLed` 。该库包含用于与 CounterFit 应用中创建的 LED 交互的代码。

1. 在 `light_sensor` 声明之后添加以下代码，以创建管理 LED 的类的实例：

    ```python
    led = GroveLed(5)
    ```

    这行代码 `led = GroveLed(5)` 创建一个 `GroveLed` 类的实例，并连接到引脚 **5** ——即 LED 所连接的 CounterFit Grove 引脚。

1. 在 `while` 循环中、且在 `time.sleep` 之前添加一项检查，以检测光线强度并打开或关闭 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    这段代码会检查 `light` 值。如果该值小于 300，就会调用 `on` 类的 `GroveLed` 方法，向 LED 发送数字值 1，从而将其打开。如果光线值大于或等于 300，就会调用 `off` 方法，发送数字值 0，从而关闭 LED。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. 在 VS Code 终端中运行以下命令，启动 Python 应用：

    ```sh
    python3 app.py
    ```

    光线值将输出到控制台。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. 更改 <em>值</em> 或 <em>随机</em> 设置，使光线强度在 300 以上和以下变化。LED 将会随之打开和关闭。

![CounterFit 应用中的 LED 随着光线强度变化而打开和关闭](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) 文件夹中找到这段代码。

😀 你的夜灯程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->