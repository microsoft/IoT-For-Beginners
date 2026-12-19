# 读取 GPS 数据 - Wio Terminal

在本课的这一部分，你将为 Wio Terminal 添加一个 GPS 传感器，并读取其数值。

## 硬件

Wio Terminal 需要一个 GPS 传感器。

你将使用的传感器是 [Grove GPS Air530 传感器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。该传感器可连接多个 GPS 系统，从而快速、准确地定位。传感器由两部分组成：传感器的核心电子元件，以及通过细线连接、用于接收卫星无线电波的外置天线。

这是一个 UART 传感器，因此会通过 UART 发送 GPS 数据。

### 连接 GPS 传感器

Grove GPS 传感器可以连接到 Wio Terminal。

#### 任务 - 连接 GPS 传感器

连接 GPS 传感器。

![一个 Grove GPS 传感器](../../../../../translated_images/zh-CN/grove-gps-sensor.247943bf69b03f0d.webp)

1. 将 Grove 线缆的一端插入 GPS 传感器上的插座。它只有一个方向可以插入。

1. 断开 Wio Terminal 与电脑或其他电源的连接，然后将 Grove 线缆的另一端连接到 Wio Terminal 左侧的 Grove 插座（面向屏幕时）。这是离电源按钮最近的插座。

    ![连接到左侧插座的 Grove GPS 传感器](../../../../../translated_images/zh-CN/wio-gps-sensor.19fd52b81ce58095.webp)

1. 摆放 GPS 传感器，使其连接的天线能够无遮挡地接收天空信号——最好放在打开的窗户旁或室外。天线周围没有遮挡物时，更容易获得清晰的信号。

1. 现在可以将 Wio Terminal 连接到电脑。

1. GPS 传感器有 2 个 LED：蓝色 LED 在发送数据时闪烁，绿色 LED 在接收卫星数据时每秒闪烁一次。启动 Wio Terminal 时，请确认蓝色 LED 正在闪烁。几分钟后，绿色 LED 会开始闪烁；如果没有，你可能需要重新摆放天线。

## 编写 GPS 传感器程序

现在可以对 Wio Terminal 进行编程，以使用连接的 GPS 传感器。

### 任务 - 编写 GPS 传感器程序

为设备编写程序。

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `gps-sensor`。在 `setup` 函数中添加代码以配置串行端口。

1. 在 `main.cpp` 文件顶部添加以下 include 指令。它会引入一个头文件，其中包含用于将左侧 Grove 端口配置为 UART 的函数。

    ```cpp
    #include <wiring_private.h>
    ```

1. 在其下方添加以下代码行，以声明与 UART 端口的串行连接：

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. 你需要添加一些代码，将部分内部信号处理程序重定向到此串行端口。在 `Serial3` 声明下方添加以下代码：

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. 在 `setup` 函数中，在配置 `Serial` 端口的位置，使用以下代码配置 UART 串行端口：

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. 在 `setup` 函数中的这段代码下方，添加以下代码，将 Grove 引脚连接到串行端口：

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. 在 `loop` 函数之前添加以下函数，以将 GPS 数据发送到串行监视器：

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. 在 `loop` 函数中，添加以下代码以从 UART 串行端口读取数据，并将输出打印到串行监视器：

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    此代码从 UART 串行端口读取数据。 `readStringUntil` 函数会一直读取，直到遇到终止字符；在本例中，该字符是换行符。这样就能读取一整条 NMEA 语句 (NMEA 语句以换行符结束)。只要还能从 UART 串行端口读取数据，就会读取数据并通过 `printGPSData` 函数发送到串行监视器。没有更多数据可读时， `loop` 会延迟 1 秒 (1,000 毫秒).

1. 构建代码并将其上传到 Wio Terminal。

1. 上传后，你可以使用串行监视器查看 GPS 数据。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 你可以在 [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) 文件夹中找到此代码。

😀 GPS 传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->