# 解码 GPS 数据 - Wio Terminal

在本课的这一部分，你将解码 Wio Terminal 从 GPS 传感器读取的 NMEA 消息，并提取纬度和经度。

## 解码 GPS 数据

从串行端口读取原始 NMEA 数据后，可以使用开源 NMEA 库对其进行解码。

### 任务 - 解码 GPS 数据

对设备编程，以解码 GPS 数据。

1. 打开 `gps-sensor` 应用项目（如果尚未打开）

1. 添加对 [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) 库的依赖项，并将其添加到项目的 `platformio.ini` 文件中。此库包含用于解码 NMEA 数据的代码。

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. 在 `main.cpp`中，添加 TinyGPSPlus 库的 include 指令：

    ```cpp
    #include <TinyGPS++.h>
    ```

1. 在 `Serial3`的声明下方，声明一个 TinyGPSPlus 对象来处理 NMEA 语句：

    ```cpp
    TinyGPSPlus gps;
    ```

1. 将 `printGPSData` 函数的内容更改为以下内容：

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    这段代码会从 UART 串行端口读取下一个字符，并将其写入 `gps` NMEA 解码器。每读取一个字符后，它都会检查解码器是否已读取有效语句，然后检查是否已读取有效位置。如果位置有效，它会将其连同参与此次定位的卫星数量一起发送到串行监视器。

1. 构建代码并将其上传到 Wio Terminal。

1. 上传后，你可以使用串行监视器查看 GPS 位置数据。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 你可以在 [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) 文件夹中找到这段代码。

😀 你的 GPS 传感器数据解码程序已成功运行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->