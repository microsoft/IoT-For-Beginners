# Wio Terminal

这款 [Seeed Studios 的 Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 是一款兼容 Arduino 的微控制器，内置 WiFi 和一些传感器与执行器，还提供端口，可通过名为 [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![一台 Seeed Studios Wio Terminal](../../../../../translated_images/zh-CN/wio-terminal.b8299ee16587db9a.webp)

## 准备工作

要使用 Wio Terminal，你需要在电脑上安装一些免费软件。在连接 WiFi 之前，还需要更新 Wio Terminal 固件。

### 任务 - 准备工作

安装所需软件并更新固件。

1. 安装 Visual Studio Code (VS Code)。这是你将用来以 C/C++ 编写设备代码的编辑器。请参阅 [VS Code 文档](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安装 VS Code。

    > 💁 另一个常用于 Arduino 开发的 IDE 是 [Arduino IDE](https://www.arduino.cc/en/software)。如果你已经熟悉这个工具，可以用它代替 VS Code 和 PlatformIO，不过课程中的说明将以使用 VS Code 为准。

1. 安装 VS Code PlatformIO 扩展。这是一个 VS Code 扩展，支持使用 C/C++ 为微控制器编程。请参阅 [PlatformIO 扩展文档](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) ，了解如何在 VS Code 中安装此扩展。此扩展依赖 Microsoft C/C++ 扩展来处理 C 和 C++ 代码；安装 PlatformIO 时会自动安装 C/C++ 扩展。

1. 将 Wio Terminal 连接到电脑。Wio Terminal 底部有一个 USB-C 端口，需要将其连接到电脑上的 USB 端口。Wio Terminal 随附一根 USB-C 转 USB-A 线缆，但如果电脑只有 USB-C 端口，则需要 USB-C 线缆或 USB-A 转 USB-C 适配器。

1. 按照 [Wio Terminal Wiki WiFi 概览文档](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) 中的说明设置 Wio Terminal 并更新固件。

## Hello world

开始学习一种新的编程语言或技术时，传统上会创建一个“Hello World”应用程序——一个小型应用程序，用于输出类似 `"Hello World"` 这样的文本，以显示所有工具都已正确配置。

Wio Terminal 的 Hello World 应用将确保 Visual Studio Code 已正确安装并配置好 PlatformIO，且已做好微控制器开发的准备。

### 创建 PlatformIO 项目

第一步是使用为 Wio Terminal 配置的 PlatformIO 创建一个新项目。

#### 任务 - 创建 PlatformIO 项目

创建 PlatformIO 项目。

1. 将 Wio Terminal 连接到电脑

1. 启动 VS Code

1. 侧边栏菜单中会显示 PlatformIO 图标：

    ![PlatformIO 菜单选项](../../../../../translated_images/zh-CN/vscode-platformio-menu.297be26b9733e5c4.webp)

    选择此菜单项，然后选择 *PIO Home -> 打开*

    ![PlatformIO 打开选项](../../../../../translated_images/zh-CN/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. 在欢迎屏幕中，选择 **+ 新建项目** 按钮

    ![新建项目按钮](../../../../../translated_images/zh-CN/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. 在 <em>项目向导</em>:

    1. 中配置项目：为项目命名 `nightlight`

    1. 在 <em>开发板</em> 下拉列表中，输入 `WIO` 以筛选开发板，然后选择 *Seeeduino Wio Terminal*

    1. 将 <em>框架</em> 保留为 *Arduino*

    1. 可以保留 <em>使用默认位置</em> 复选框为选中状态，也可以取消选中并为项目选择一个位置

    1. 选择 <strong>完成</strong> 按钮

    ![已完成的项目向导](../../../../../translated_images/zh-CN/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO 将下载为 Wio Terminal 编译代码所需的组件，并创建项目。这可能需要几分钟。

### 查看 PlatformIO 项目

VS Code 资源管理器会显示由 PlatformIO 向导创建的若干文件和文件夹。

#### 文件夹

* `.pio` - 此文件夹包含 PlatformIO 所需的临时数据，例如库或已编译的代码。如果删除，该文件夹会自动重新创建；如果要在 GitHub 等网站上分享项目，则无需将其添加到源代码管理中。
* `.vscode` - 此文件夹包含 PlatformIO 和 VS Code 使用的配置。如果删除，该文件夹会自动重新创建；如果要在 GitHub 等网站上分享项目，则无需将其添加到源代码管理中。
* `include` - 此文件夹用于存放向代码中添加其他库时所需的外部头文件。本课程中不会用到此文件夹。
* `lib` - 此文件夹用于存放你希望在代码中调用的外部库。本课程中不会用到此文件夹。
* `src` - 此文件夹包含应用程序的主要源代码。最初，其中会有一个文件 - `main.cpp`.
* `test` - 此文件夹用于存放代码的单元测试

#### 文件

* `main.cpp` - 此文件位于 `src` 文件夹中，包含应用程序的入口点。打开此文件，其中会有以下代码：

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    设备启动时，Arduino 框架会运行一次 `setup` 函数，然后反复运行 `loop` 函数，直到设备关闭。

* `.gitignore` - 此文件列出在将代码添加到 git 源代码管理时应忽略的文件和目录，例如上传到 GitHub 仓库时。

* `platformio.ini` - 此文件包含设备和应用程序的配置。打开此文件，其中会有以下代码：

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    该 `[env:seeed_wio_terminal]` 部分包含 Wio Terminal 的配置。你可以有多个 `env` 部分，以便为多个开发板编译代码。

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` 定义 Wio Terminal 使用的硬件 (基于 ATSAMD51 的微控制器)
  * `board = seeed_wio_terminal` 定义微控制器开发板的类型 (Wio Terminal)
  * `framework = arduino` 定义此项目使用 Arduino 框架。

### 编写 Hello World 应用

现在可以开始编写 Hello World 应用了。

#### 任务 - 编写 Hello World 应用

编写 Hello World 应用。

1. 在 VS Code 中打开 `main.cpp` 文件

1. 将代码修改为以下内容：

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    这个 `setup` 函数用于初始化与串行端口的连接——在本例中是用于将 Wio Terminal 连接到电脑的 USB 端口。参数 `9600` 表示 [波特率](https://wikipedia.org/wiki/Symbol_rate) (也称为符号率)，即通过串行端口发送数据的速度，单位为每秒比特数。此设置表示每秒发送 9,600 位 (0 和 1) 数据。随后，程序会等待串行端口就绪。

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. 将 Wio Terminal 置于上传模式。每次向设备上传新代码时，都需要执行此操作：

    1. 快速向下拨动电源开关两次——每次拨动后开关都会弹回到开启位置。

    1. 检查 USB 端口右侧的蓝色状态 LED。它应该在闪烁。
    
    [![展示如何将 Wio Terminal 置于上传模式的视频](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    点击上方图片即可观看如何执行此操作的视频。

1. 构建代码并将其上传到 Wio Terminal

    1. 打开 VS Code 命令面板

    1. 输入 `PlatformIO Upload` 以搜索上传选项，然后选择 *PlatformIO: Upload*

        ![命令面板中的 PlatformIO 上传选项](../../../../../translated_images/zh-CN/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        如有需要，PlatformIO 会在上传前自动构建代码。

    1. 代码将被编译并上传到 Wio Terminal

        > 💁 如果你使用的是 macOS，系统会显示有关 <em>磁盘未正确推出</em> 的通知。这是因为在烧录过程中，Wio Terminal 会作为驱动器挂载；编译后的代码写入设备时，该驱动器会断开连接。你可以忽略此通知。

    ⚠️ 如果出现上传端口不可用的错误，请先确认 Wio Terminal 已连接到电脑，并通过屏幕左侧的开关打开，且已进入上传模式。底部的绿灯应亮起，蓝灯应闪烁。如果仍然出现错误，请快速连续向下拨动电源/开关两次，再次强制 Wio Terminal 进入上传模式，然后重试上传。

PlatformIO 提供了一个串行监视器，可监视通过 USB 线缆从 Wio Terminal 发送的数据。这样你就可以监视 `Serial.println("Hello World");` 命令发送的数据。

1. 打开 VS Code 命令面板

1. 输入 `PlatformIO Serial` 以搜索串行监视器选项，然后选择 *PlatformIO: Serial Monitor*

    ![命令面板中的 PlatformIO 串行监视器选项](../../../../../translated_images/zh-CN/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    将打开一个新的终端，通过串行端口发送的数据会显示在该终端中：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` 每隔 5 秒就会打印到串行监视器中。

> 💁 你可以在 [代码/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) 文件夹中找到此代码。

😀 你的“Hello World”程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->