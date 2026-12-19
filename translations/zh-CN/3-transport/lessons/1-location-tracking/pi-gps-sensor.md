# 读取 GPS 数据 - Raspberry Pi

在本课程的这一部分，你将为 Raspberry Pi 添加一个 GPS 传感器，并读取它提供的数据。

## 硬件

Raspberry Pi 需要一个 GPS 传感器。

你将使用的传感器是 [Grove GPS Air530 传感器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。该传感器可以连接到多个 GPS 系统，从而快速、准确地定位。传感器由两部分组成：传感器的核心电子元件，以及通过细导线连接、用于接收卫星无线电波的外置天线。

这是一个 UART 传感器，因此会通过 UART 发送 GPS 数据。

## 连接 GPS 传感器

Grove GPS 传感器可以连接到 Raspberry Pi。

### 任务 - 连接 GPS 传感器

连接 GPS 传感器。

![Grove GPS 传感器](../../../../../translated_images/zh-CN/grove-gps-sensor.247943bf69b03f0d.webp)

1. 将 Grove 线缆的一端插入 GPS 传感器上的插座。它只能以一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 线缆的另一端连接到 Grove Base 帽上的 UART 插座，该插座标记为 **UART** 。Grove Base 帽安装在 Pi 上。这个插座位于中间一排，靠近 SD 卡插槽的一侧，与 USB 端口和以太网插座位于相反的一端。

    ![连接到 UART 插座的 Grove GPS 传感器](../../../../../translated_images/zh-CN/pi-gps-sensor.1f99ee2b2f652891.webp)

1. 摆放 GPS 传感器，使连接的天线能够接收天空信号——最好放在敞开的窗户旁边或室外。天线前方没有遮挡物时，更容易获得清晰的信号。

## 编写 GPS 传感器程序

现在可以对 Raspberry Pi 进行编程，以使用连接的 GPS 传感器。

### 任务 - 为 GPS 传感器编写程序

为设备编写程序。

1. 启动 Pi 并等待它完成引导

1. GPS 传感器有 2 个 LED：一个蓝色 LED，在数据传输时闪烁；一个绿色 LED，在接收卫星数据时每秒闪烁一次。启动 Pi 时，请确保蓝色 LED 正在闪烁。几分钟后，绿色 LED 会开始闪烁；如果没有闪烁，你可能需要重新摆放天线。

1. 直接在 Pi 上启动 VS Code，或通过 Remote SSH 扩展进行连接。

    > ⚠️ 如有需要，可以参考 [第 1 课中有关设置和启动 VS Code 的说明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在支持蓝牙的较新版本 Raspberry Pi 上，蓝牙使用的串行端口与 Grove UART 端口使用的串行端口之间存在冲突。要解决此问题，请执行以下操作：

    1. 在 VS Code 终端中，编辑 `/boot/config.txt` 文件，使用 `nano`，这是一款内置的终端文本编辑器。使用以下命令：

        ```sh
        sudo nano /boot/config.txt
        ```

        > 由于需要使用 `sudo` 权限（即提升后的权限）编辑此文件，因此无法通过 VS Code 编辑。VS Code 不会以此权限运行。

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        你可以使用设备上的常规键盘快捷键进行粘贴 (`Ctrl+v` 在 Windows、Linux 或 Raspberry Pi OS 上， `Cmd+v` 在 macOS 上).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. 此文件包含多个以空格分隔的键/值对。删除所有键/值对中键为 `console`的项。它们可能看起来像这样：

        ```output
        console=serial0,115200 console=tty1 
        ```

        你可以使用光标键导航到这些条目，然后使用常规的 `del` 或 `backspace` 键删除它们。

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        新版本将如下所示：

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. 按照上述步骤保存此文件并退出 nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. 在终端中，在 `pi` 用户的主目录下创建一个名为 `gps-sensor`的新文件夹。在此文件夹中创建一个名为 `app.py`.

1. 在 VS Code 中打开此文件夹

1. GPS 模块通过串行端口发送 UART 数据。安装 `pyserial` Pip 软件包，以便在 Python 代码中与串行端口通信：

    ```sh
    pip3 install pyserial
    ```

1. 将以下代码添加到你的 `app.py` 文件中：

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    此代码导入 `serial` 模块，该模块来自 `pyserial` Pip 软件包。然后，它连接到 `/dev/ttyAMA0` 串行端口——这是 Grove Pi Base Hat 的 UART 端口所使用的串行端口地址。接着，它会清除此串行连接中已有的所有数据。

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. 运行此代码。你将看到 GPS 传感器输出的原始数据，大致如下：

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > 如果在停止并重新运行代码时遇到以下错误之一，请在 while 循环中添加一个 `try - except` 代码块。

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 你可以在 [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) 文件夹中找到此代码。

😀 GPS 传感器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->