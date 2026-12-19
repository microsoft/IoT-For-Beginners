# 解码 GPS 数据 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将解码 Raspberry Pi 或虚拟 IoT 设备从 GPS 传感器读取的 NMEA 消息，并提取纬度和经度。

## 解码 GPS 数据

从串行端口读取原始 NMEA 数据后，可以使用开源 NMEA 库对其进行解码。

### 任务 - 解码 GPS 数据

对设备进行编程以解码 GPS 数据。

1. 打开 `gps-sensor` 应用项目（如果尚未打开）

1. 安装 `pynmea2` Pip 包。此包包含用于解码 NMEA 消息的代码。

    ```sh
    pip3 install pynmea2
    ```

1. 将以下代码添加到 `app.py` 文件的导入语句中，以导入 `pynmea2` 模块：

    ```python
    import pynmea2
    ```

1. 将 `print_gps_data` 函数的内容替换为以下代码：

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    此代码将使用 `pynmea2` 库来解析从 UART 串行端口读取的行。

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. 运行代码。如果你使用的是虚拟 IoT 设备，请确保 CounterFit 应用正在运行，并且 GPS 数据正在发送。

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 你可以在 [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) 文件夹中找到此代码，也可以在 [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) 文件夹中找到。

😀 你的 GPS 传感器程序已成功解码数据!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->