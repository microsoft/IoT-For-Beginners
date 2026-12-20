# 测量温度 - Wio Terminal

在本课的这一部分，你将为 Wio Terminal 添加一个温度传感器，并读取温度值。

## 硬件

Wio Terminal 需要一个温度传感器。

你将使用的传感器是 [DHT11 湿度和温度传感器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它将两个传感器组合在一个封装中。这类传感器相当常见，市面上有许多传感器将温度、湿度，有时还包括大气压力测量功能组合在一起。温度传感器部分是一个负温度系数 (NTC) 热敏电阻，也就是一种电阻值会随着温度升高而降低的热敏电阻。

这是一个数字传感器，因此它内置了 ADC，可生成包含温度和湿度数据的数字信号，供微控制器读取。

### 连接温度传感器

Grove 温度传感器可以连接到 Wio Terminal 的数字端口。

#### 任务 - 连接温度传感器

连接温度传感器。

![Grove 温度传感器](../../../../../translated_images/zh-CN/grove-dht11.07f8eafceee17004.webp)

1. 将一根 Grove 线缆的一端插入湿度和温度传感器上的插座。插头只有一个方向可以插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接，然后从屏幕正面看，将 Grove 线缆的另一端连接到 Wio Terminal 右侧的 Grove 插座。这是离电源按钮最远的插座。

![连接到右侧插座的 Grove 温度传感器](../../../../../translated_images/zh-CN/wio-temperature-sensor.2934928f38c7f79a.webp)

## 编写温度传感器程序

现在可以为 Wio Terminal 编写程序，以使用连接的温度传感器。

### 任务：编写温度传感器程序

为设备编写程序。

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `temperature-sensor`。在 `setup` 函数中添加代码，以配置串口。

    > ⚠️ 如有需要，请参阅 [项目 1 第 1 课中关于创建 PlatformIO 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 将 Seeed Grove 湿度和温度传感器库添加为项目的库依赖项 `platformio.ini` 文件：

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 如有需要，请参阅 [项目 1 第 4 课中关于向 PlatformIO 项目添加库的说明](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 在文件顶部的现有内容下方添加以下 `#include` 指令： `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    这会导入与传感器交互所需的文件。 `DHT.h` 头文件包含传感器本身的代码，而添加 `SPI.h` 头文件可确保编译应用时链接用于与传感器通信的代码。

1. 在`setup` 函数之前，声明 DHT 传感器：

    ```cpp
    DHT dht(D0, DHT11);
    ```

    这会声明一个 `DHT` 类的实例，该类用于管理 <strong>数</strong>字 <strong>湿</strong>度和 <strong>温</strong>度传感器。它连接到端口 `D0`，也就是 Wio Terminal 右侧的 Grove 插座。第二个参数告诉代码所用的传感器是 *DHT11* 传感器——你使用的库也支持此传感器的其他型号。

1. 在 `setup` 函数中，添加设置串口连接的代码：

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 在 `setup` 函数末尾的最后一个 `delay`之后，添加调用以启动 DHT 传感器：

    ```cpp
    dht.begin();
    ```

1. 在 `loop` 函数中，添加调用传感器并将温度打印到串口的代码：

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    这段代码声明了一个包含 2 个浮点数的空数组，并将其传递给对 `readTempAndHumidity` 的调用，该调用针对 `DHT` 实例。此调用会将 2 个值填入数组——湿度放在数组的第 0 项 (请记住，在 C++ 中，数组的索引从 0 开始，因此第 0 项就是数组中的“第一”项)，温度则放在第 1 项。

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. 构建代码并将其上传到 Wio Terminal。

    > ⚠️ 如有需要，请参阅 [项目 1 第 1 课中关于创建 PlatformIO 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上传完成后，你可以使用串口监视器查看温度：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 你可以在 [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) 文件夹中找到此代码。

😀 温度传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->