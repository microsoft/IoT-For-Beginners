# 读取 GPS 数据 - 虚拟 IoT 硬件

在本课中，你将为虚拟 IoT 设备添加 GPS 传感器，并读取其数值。

## 虚拟硬件

虚拟 IoT 设备将使用模拟 GPS 传感器，该传感器可通过串行端口经由 UART 访问。

实体 GPS 传感器会使用天线接收 GPS 卫星发出的无线电波，并将 GPS 信号转换为 GPS 数据。虚拟版本通过允许你设置纬度和经度、发送原始 NMEA 语句，或上传包含多个位置的 GPX 文件（这些位置可依次返回）来模拟这一过程。

> 🎓 本课稍后将介绍 NMEA 语句

### 将传感器添加到 CounterFit

要使用虚拟 GPS 传感器，你需要在 CounterFit 应用中添加一个

#### 任务 - 将传感器添加到 CounterFit

将 GPS 传感器添加到 CounterFit 应用。

1. 在电脑上新建一个 Python 应用，放在名为 `gps-sensor` 的文件夹中，并创建一个名为 `app.py` 的文件以及 Python 虚拟环境，然后添加 CounterFit pip 包。

    > ⚠️ 如有需要，可参考 [第 1 课中有关创建和设置 CounterFit Python 项目的说明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安装一个额外的 Pip 包，以安装能够通过串行连接与基于 UART 的传感器通信的 CounterFit shim。请确保在已激活虚拟环境的终端中安装此包。

    ```sh
    pip install counterfit-shims-serial
    ```

1. 确保 CounterFit Web 应用正在运行

1. 创建 GPS 传感器：

    1. 在 <em>创建传感器</em> 框中，在 <em>传感器</em> 面板里，展开 <em>传感器类型</em> 框并选择 *UART GPS*.

    1. 将 <em>端口</em> 保持为 */dev/ttyAMA0*

    1. 选择 <strong>添加</strong> 按钮，在端口上创建 GPS 传感器 `/dev/ttyAMA0`

    ![GPS 传感器设置](../../../../../translated_images/zh-CN/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS 传感器将被创建，并显示在传感器列表中。

    ![已创建的 GPS 传感器](../../../../../translated_images/zh-CN/counterfit-gps-sensor.3fbb15af0a536756.webp)

## 编写 GPS 传感器程序

现在可以对虚拟 IoT 设备进行编程，使其使用虚拟 GPS 传感器。

### 任务 - 编写 GPS 传感器程序

编写 GPS 传感器应用。

1. 确保 `gps-sensor` 应用已在 VS Code 中打开

1. 打开 `app.py` 文件

1. 在 `app.py` 顶部添加以下代码，以将应用连接到 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在下方添加以下代码，以导入所需的库，包括 CounterFit 串行端口库：

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    此代码从 `serial` 模块中导入 `counterfit_shims_serial` Pip 包。然后，它连接到 `/dev/ttyAMA0` 串行端口——这是虚拟 GPS 传感器用于 UART 端口的串行端口地址。

1. 在下方添加以下代码，从串行端口读取数据并将数值打印到控制台：

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    定义了一个名为 `print_gps_data` 的函数，它会将传入的行打印到控制台。

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 运行此代码时，请确保使用与运行 CounterFit 应用不同的终端，这样 CounterFit 应用就能继续运行。

1. 在 CounterFit 应用中更改 GPS 传感器的数值。可以通过以下任一方式进行：

    * 将 <strong>来源</strong> 设置为 `Lat/Lon`，并明确设置纬度、经度以及用于获取 GPS 定位的卫星数量。此数值只会发送一次，因此请勾选 <strong>重复</strong> 框，使数据每秒重复发送。

      ![已选择经纬度的 GPS 传感器](../../../../../translated_images/zh-CN/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * 将 <strong>来源</strong> 设置为 `NMEA` ，并在文本框中添加一些 NMEA 语句。所有这些数值都会发送，每条新的 GGA (定位) 语句发送前会延迟 1 秒。

      ![已设置 NMEA 语句的 GPS 传感器](../../../../../translated_images/zh-CN/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      你可以使用诸如 [nmeagen.org](https://www.nmeagen.org) 这样的工具，通过在地图上绘制路线来生成这些语句。这些数值只会发送一次，因此请勾选 <strong>重复</strong> 框，使数据在全部发送完毕后每隔一秒重复发送。

    * 将 <strong>来源</strong> 设置为 GPX 文件，并上传包含轨迹位置的 GPX 文件。你可以从许多知名的地图和徒步网站下载 GPX 文件，例如 [AllTrails](https://www.alltrails.com/)。这些文件包含作为轨迹的多个 GPS 位置，GPS 传感器会每隔 1 秒返回一个新位置。

      ![已设置 GPX 文件的 GPS 传感器](../../../../../translated_images/zh-CN/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      这些数值只会发送一次，因此请勾选 <strong>重复</strong> 框，使数据在全部发送完毕后每隔一秒重复发送。

    配置好 GPS 设置后，选择 <strong>设置</strong> 按钮，将这些数值应用到传感器。

1. 你将看到 GPS 传感器输出的原始数据，类似如下内容：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 你可以在 [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) 文件夹中找到此代码。

😀 GPS 传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->