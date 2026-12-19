# 检测接近距离 - Wio Terminal

在本部分课程中，你将为 Wio Terminal 添加一个接近传感器，并读取它测得的距离。

## 硬件

Wio Terminal 需要一个接近传感器。

你将使用的传感器是 [Grove 飞行时间距离传感器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。该传感器使用激光测距模块来检测距离。它的测量范围为 10mm 到 2000mm (1cm - 2m)，并且能够相当准确地报告该范围内的数值；对于大于 1000mm 的距离，报告值为 8109mm。

激光测距仪位于传感器背面，也就是与 Grove 插座相对的一侧。

这是一个 I<sup>2</sup>C 传感器。

### 连接飞行时间传感器

Grove 飞行时间传感器可以连接到 Wio Terminal。

#### 任务 - 连接飞行时间传感器

连接飞行时间传感器。

![Grove 飞行时间传感器](../../../../../translated_images/zh-CN/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 将一根 Grove 线缆的一端插入飞行时间传感器的插座。它只有一个方向可以插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接后，将 Grove 线缆的另一端连接到 Wio Terminal 左侧的 Grove 插座（面向屏幕时）。这是离电源按钮最近的插座。这是一个数字和 I<sup>2</sup>C 复合插座。

![连接到左侧插座的 Grove 飞行时间传感器](../../../../../translated_images/zh-CN/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. 现在可以将 Wio Terminal 连接到电脑。

## 为飞行时间传感器编程

现在可以对 Wio Terminal 进行编程，以使用所连接的飞行时间传感器。

### 任务 - 为飞行时间传感器编程

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `distance-sensor`。在 `setup` 函数中添加代码以配置串行端口。

1. 为项目添加 Seeed Grove 飞行时间距离传感器库的库依赖项 `platformio.ini` 文件：

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. 在 `main.cpp`中，在现有的 include 指令下方添加以下内容，以声明一个 `Seeed_vl53l0x` 类的实例，用于与飞行时间传感器交互：

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. 将以下内容添加到 `setup` 函数的末尾，以初始化传感器：

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. 在 `loop` 函数中，从传感器读取一个值：

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    这段代码初始化一个用于读取数据的数据结构，然后将其传递给 `PerformSingleRangingMeasurement` 方法，该方法会将测得的距离填入其中。

1. 在下面写出测得的距离，然后延迟 1 秒：

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. 构建、上传并运行此代码。你可以通过串行监视器查看距离测量值。将物体放在传感器附近，就能看到距离测量值：

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    测距仪位于传感器背面，因此测量距离时请确保使用正确的一侧。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-CN/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 你可以在 [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) 文件夹中找到此代码。

😀 你的接近传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->