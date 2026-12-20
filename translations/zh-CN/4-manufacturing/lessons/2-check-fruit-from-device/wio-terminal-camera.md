# 拍摄图像 - Wio Terminal

在本课程的这一部分中，你将为 Wio Terminal 添加摄像头，并用它拍摄图像。

## 硬件

Wio Terminal 需要一个摄像头。

你将使用的摄像头是 [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)。这是一款基于 OV2640 图像传感器的 200 万像素摄像头。它通过 SPI 接口通信以拍摄图像，并使用 I<sup>2</sup>C 配置传感器。

## 连接摄像头

ArduCam 没有 Grove 插座，而是通过 Wio Terminal 上的 GPIO 引脚连接到 SPI 和 I<sup>2</sup>C 总线。

### 任务 - 连接摄像头

连接摄像头。

![一款 ArduCam 传感器](../../../../../translated_images/zh-CN/arducam.20e4e4cbb2682965.webp)

1. ArduCam 底部的引脚需要连接到 Wio Terminal 的 GPIO 引脚。为了方便找到正确的引脚，请将 Wio Terminal 随附的 GPIO 引脚贴纸贴在引脚周围：

    ![贴有 GPIO 引脚贴纸的 Wio Terminal](../../../../../translated_images/zh-CN/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. 使用跳线进行以下连接：

    | ArduCAM 引脚 | Wio Terminal 引脚 | 说明                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI 片选                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI 控制器输出，外设输入 |
    | MISO        | 21 (SPI_MISO)    | SPI 控制器输入，外设输出 |
    | SCK         | 23 (SPI_SCLK)    | SPI 串行时钟                        |
    | GND         | 6 (GND)          | 接地 - 0V                             |
    | VCC         | 4 (5V)           | 5V 电源                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C 串行数据              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C 串行时钟             |

    ![通过跳线连接到 ArduCam 的 Wio Terminal](../../../../../translated_images/zh-CN/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND 和 VCC 连接为 ArduCam 提供 5V 电源。它的工作电压为 5V，不同于工作电压为 3V 的 Grove 传感器。电源直接来自为设备供电的 USB-C 接口。

    > 💁 对于 SPI 连接，ArduCam 上的引脚标签以及代码中使用的 Wio Terminal 引脚名称仍采用旧命名约定。本课程的说明将使用新的命名约定，但代码中使用的引脚名称除外。

1. 现在可以将 Wio Terminal 连接到计算机。

## 编程设备以连接摄像头

现在可以对 Wio Terminal 进行编程，以使用已连接的 ArduCAM 摄像头。

### 任务 - 编程设备以连接摄像头

1. 使用 PlatformIO 创建一个全新的 Wio Terminal 项目。将此项目命名为 `fruit-quality-detector`。在 `setup` 函数中添加代码以配置串行端口。

1. 添加连接 WiFi 的代码，并将 WiFi 凭据放在名为 `config.h`的文件中。别忘了将所需的库添加到 `platformio.ini` 文件中。

1. ArduCam 库无法作为 Arduino 库从 `platformio.ini` 文件中安装。相反，需要从其 GitHub 页面获取源代码并安装。你可以通过以下任一方式获取：

    * 克隆此仓库： [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * 前往 GitHub 上的仓库： [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) 然后通过 **Code** 按钮下载代码压缩包

1. 你只需要这份代码中的 `ArduCAM` 文件夹。将整个文件夹复制到项目中的 `lib` 文件夹。

    > ⚠️ 必须复制整个文件夹，因此代码应位于 `lib/ArduCam`中。不要只将 `ArduCam` 文件夹中的内容复制到 `lib` 文件夹中，而要复制整个文件夹。

1. ArduCam 库代码适用于多种摄像头类型。你想使用的摄像头类型通过编译器标志进行配置——这样可以移除未使用摄像头对应的代码，尽可能减小生成的库。若要为 OV2640 摄像头配置库，请将以下内容添加到 `platformio.ini` 文件末尾：

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    这会设置两个编译器标志：

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. 在 `src` 文件夹中添加一个名为 `camera.h`的头文件。此文件将包含与摄像头通信的代码。将以下代码添加到此文件中：

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    这是使用 ArduCam 库配置摄像头的底层代码，并在需要时通过 SPI 总线提取图像。这段代码专门适用于 ArduCam，因此此时你无需担心它的工作原理。

1. 在 `main.cpp`中，在其他 `include` 语句下方添加以下代码，以包含这个新文件并创建一个摄像头类实例：

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    这会创建一个 `Camera` 对象，以 640 x 480 的分辨率将图像保存为 JPEG。虽然也支持更高的分辨率 (最高可达 3280x2464)，但图像分类器处理的是小得多的图像 (227x227) 因此无需拍摄和发送更大的图像。

1. 在此代码下方添加以下代码，以定义一个用于设置摄像头的函数：

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    这个 `setupCamera` 函数首先将 SPI 片选引脚配置为高电平 (`PIN_SPI_SS`) ，使 Wio Terminal 成为 SPI 控制器。随后启动 I<sup>2</sup>C 和 SPI 总线。最后，它初始化摄像头类，以配置摄像头传感器设置并确保所有连接均正确无误。

1. 在 `setup` 函数末尾调用此函数：

    ```cpp
    setupCamera();
    ```

1. 编译并上传此代码，然后检查串行监视器的输出。如果看到 `Error setting up the camera!` ，请检查接线，确保所有线缆都将 ArduCam 上的正确引脚连接到 Wio Terminal 上的正确 GPIO 引脚，并且所有跳线都已牢固插好。

## 拍摄图像

现在可以对 Wio Terminal 进行编程，使其在按下按钮时拍摄图像。

### 任务 - 拍摄图像

1. 微控制器会持续运行代码，因此如果不响应传感器，就很难触发拍照之类的操作。Wio Terminal 配有按钮，因此可以将摄像头设置为由其中一个按钮触发。将以下代码添加到 `setup` 函数末尾，以配置 C 按钮 (它是顶部三个按钮之一，也是最靠近电源开关的那个).

    ![顶部最靠近电源开关的 C 按钮](../../../../../translated_images/zh-CN/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    模式 `INPUT_PULLUP` 本质上会反转输入信号。例如，按钮通常在未按下时发送低电平信号，在按下时发送高电平信号。设置为 `INPUT_PULLUP`时，按钮会在未按下时发送高电平信号，在按下时发送低电平信号。

1. 在 `loop` 函数之前添加一个空函数，用于响应按钮按下事件：

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. 在按钮被按下时，于 `loop` 方法中调用此函数：

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    此键用于检查按钮是否按下。如果按下了按钮，就会调用 `buttonPressed` 函数，并让循环延迟 2 秒。这是为了留出松开按钮的时间，以免长按被重复识别。

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. 将以下代码添加到 `buttonPressed` 函数中：

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    此代码通过调用 `startCapture`开始摄像头拍摄。摄像头硬件不会在你请求数据时立即返回数据；相反，你需要发送开始拍摄的指令，摄像头便会在后台拍摄图像，将其转换为 JPEG，并存储在摄像头自身的本地缓冲区中。随后， `captureReady` 调用会检查图像拍摄是否已完成。

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. 编译并上传此代码，然后检查串行监视器中的输出。每次按下 C 按钮，都会拍摄一张图像，并且你会在串行监视器中看到发送的图像大小。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    不同图像的大小会有所不同。图像会压缩为 JPEG 格式，而给定分辨率下 JPEG 文件的大小取决于图像内容。

> 💁 你可以在 [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) 文件夹中找到此代码。

😀 你已成功使用 Wio Terminal 拍摄图像。

## 可选 - 使用 SD 卡验证摄像头图像

查看摄像头拍摄图像的最简单方法，是将图像写入 Wio Terminal 中的 SD 卡，然后在计算机上查看。如果你有一张备用 microSD 卡，并且计算机配有 microSD 卡插槽或适配器，可以执行此步骤。

Wio Terminal 仅支持容量不超过 16GB 的 microSD 卡。如果 SD 卡容量更大，则无法使用。

### 任务 - 使用 SD 卡验证摄像头图像

1. 使用计算机上的相应应用程序将 microSD 卡格式化为 FAT32 或 exFAT (例如 macOS 上的“磁盘工具”、Windows 上的“文件资源管理器”，或 Linux 上的命令行工具)

1. 将 microSD 卡插入电源开关正下方的插槽。确保将卡完全插入，直到听到咔嗒声并卡在位置上；你可能需要用指甲或细工具将其推入。

1. 在 `main.cpp` 文件顶部添加以下 include 语句：

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. 在 `setup` 函数之前添加以下函数：

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    这会使用 SPI 总线配置 SD 卡。

1. 在 `setup` 函数中调用此函数：

    ```cpp
    setupSDCard();
    ```

1. 在 `buttonPressed` 函数上方添加以下代码：

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    这会为文件计数定义一个全局变量。它用于图像文件名，这样就可以拍摄多张图像，并为文件名依次递增编号—— `1.jpg`, `2.jpg` 依此类推。

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. 在 `saveToSDCard` 函数中调用 `buttonPressed` 函数。此调用应放在 <strong>之前</strong> 删除缓冲区：

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. 编译并上传此代码，然后检查串行监视器中的输出。每次按下 C 按钮，都会拍摄一张图像并保存到 SD 卡。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. 关闭 microSD 卡的电源，然后轻轻按下并松开卡以将其弹出。你可能需要用细工具来操作。将 microSD 卡插入计算机以查看图像。

    ![使用 ArduCam 拍摄的香蕉照片](../../../../../translated_images/zh-CN/banana-arducam.be1b32d4267a8194.webp)

    > 💁 摄像头的白平衡可能需要拍摄几张图像后才能自动调整。你可以从拍摄图像的颜色中看出来，最初几张的颜色可能不太准确。你可以修改代码，让它先拍摄几张在 `setup` 函数中忽略的图像，以此解决这个问题。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->