# 通过互联网控制你的夜灯 - Wio Terminal

需要对 IoT 设备进行编程，使其能够与 *test.mosquitto.org* 通信，使用 MQTT 发送包含光线传感器读数的遥测值，并接收控制 LED 的命令。

在本课的这一部分，你将把 Wio Terminal 连接到 MQTT 代理。

## 安装 WiFi 和 MQTT Arduino 库

要与 MQTT 代理通信，你需要安装一些 Arduino 库，以便使用 Wio Terminal 中的 WiFi 芯片并进行 MQTT 通信。在为 Arduino 设备开发时，你可以使用大量库；这些库包含开源代码，可实现各种功能。Seeed 发布了适用于 Wio Terminal 的库，使其能够通过 WiFi 通信。其他开发者也发布了用于与 MQTT 代理通信的库，你将把这些库用于你的设备。

这些库以源代码形式提供，可以自动导入 PlatformIO 并为你的设备编译。这样，只要设备具备库所需的特定硬件，Arduino 库就能在任何支持 Arduino 框架的设备上运行。有些库（例如 Seeed WiFi 库）仅适用于特定硬件。

可以全局安装库，并在需要时进行编译；也可以将库安装到特定项目中。在本任务中，库将安装到项目中。

✅ 你可以在以下文档中进一步了解库管理，以及如何查找和安装库： [PlatformIO 库文档](https://docs.platformio.org/en/latest/librarymanager/index.html).

### 任务 - 安装 WiFi 和 MQTT Arduino 库

安装 Arduino 库。

1. 在 VS Code 中打开 nightlight 项目。

1. 将以下内容添加到 `platformio.ini` 文件的末尾：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    这会导入 Seeed WiFi 库。 `@ <number>` 语法表示库的特定版本号。

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 将以下内容添加到 `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    这会导入 [PubSubClient](https://github.com/knolleary/pubsubclient)，一个 Arduino MQTT 客户端

## 连接到 WiFi

现在可以将 Wio Terminal 连接到 WiFi。

### 任务 - 连接到 WiFi

将 Wio Terminal 连接到 WiFi。

1. 在 `src` 文件夹中创建一个名为 `config.h`的新文件。你可以选择 `src` 文件夹或其中的 `main.cpp` 文件，然后在资源管理器中点击 <strong>新建文件</strong> 按钮来创建。只有将光标悬停在资源管理器上时，此按钮才会显示。

    ![新建文件按钮](../../../../../translated_images/zh-CN/vscode-new-file-button.182702340fe6723c.webp)

1. 将以下代码添加到此文件中，以定义 WiFi 凭据常量：

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    将 `<SSID>` 替换为你的 WiFi SSID。将 `<PASSWORD>` 替换为你的 WiFi 密码。

1. 打开 `main.cpp` 文件

1. 将以下 `#include` 指令添加到文件顶部：

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    这会包含你之前添加的库的头文件，以及配置头文件。这些头文件是必需的，它们会告知 PlatformIO 引入库中的代码。如果不显式包含这些头文件，某些代码将不会被编译，你也会遇到编译器错误。

1. 在 `setup` 函数上方添加以下代码：

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    当设备尚未连接到 WiFi 时，这段代码会循环运行，并尝试使用配置头文件中的 SSID 和密码进行连接。

1. 在 `setup` 函数的末尾（引脚配置完成后）调用此函数。

    ```cpp
    connectWiFi();
    ```

1. 将此代码上传到设备，以检查 WiFi 连接是否正常。你应该能在串口监视器中看到如下内容。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## 连接到 MQTT

Wio Terminal 连接到 WiFi 后，就可以连接到 MQTT 代理。

### 任务 - 连接到 MQTT

连接到 MQTT 代理。

1. 将以下代码添加到 `config.h` 文件末尾，以定义 MQTT 代理的连接详细信息：

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    将 `<ID>` 替换为一个唯一 ID，该 ID 将用作此设备客户端的名称，之后也将用于此设备发布和订阅的主题。 *test.mosquitto.org* 代理是公共的，许多人都在使用，包括其他正在完成本任务的学生。使用唯一的 MQTT 客户端名称和主题名称可以确保你的代码不会与其他人的代码冲突。在本任务稍后创建服务器代码时，也需要用到此 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. 打开 `main.cpp` 文件，并将以下代码添加到 `connectWiFi` 函数下方和 `setup` 函数上方：

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    这段代码使用 Wio Terminal WiFi 库创建一个 WiFi 客户端，并用它创建一个 MQTT 客户端。

1. 在这段代码下方，添加以下内容：

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    此函数会测试与 MQTT 代理的连接，并在未连接时重新连接。只要尚未连接，它就会持续循环，并尝试使用配置头文件中定义的唯一客户端名称进行连接。

    If the connection fails, it retries after 5 seconds.

1. 在 `reconnectMQTTClient` 函数下方添加以下代码：

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    这段代码为客户端设置 MQTT 代理，并设置收到消息时的回调函数。然后，它会尝试连接到代理。

1. 在 WiFi 连接后，在 `createMQTTClient` 函数中调用 `setup` 函数。

1. 将整个 `loop` 函数替换为以下内容：

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    这段代码首先会重新连接到 MQTT 代理。连接很容易中断，因此定期检查并在必要时重新连接很有必要。然后，它会调用 MQTT 客户端上的 `loop` 方法，处理订阅主题上收到的消息。此应用采用单线程，因此无法在后台线程中接收消息；因此，需要在主线程中分配时间来处理网络连接上等待接收的消息。

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. 将代码上传到 Wio Terminal，并使用串口监视器查看设备连接到 WiFi 和 MQTT 的过程。

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 你可以在以下位置找到此代码： [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) 文件夹。

😀 你已成功将设备连接到 MQTT 代理。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->