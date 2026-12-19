# 设置计时器 - Wio Terminal

本节课中，你将调用无服务器代码来识别语音，并根据识别结果在 Wio Terminal 上设置计时器。

## 设置计时器

语音转文本调用返回的文本需要发送到无服务器代码，由 LUIS 进行处理，并返回计时器的秒数。这个秒数可用于设置计时器。

Arduino 中的微控制器原生不支持多线程，因此没有标准的计时器类，就像使用 Python 或其他高级语言编程时可能会用到的那样。相反，你可以使用计时器库，通过测量在 `loop` 函数中经过的时间，并在时间到时调用函数来实现计时。

### 任务 - 将文本发送到无服务器函数

1. 在 VS Code 中打开 `smart-timer` 项目（如果尚未打开）。

1. 打开 `config.h` 头文件，并添加函数应用的 URL：

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    将 `<URL>` 替换为你在上一课最后一步中获取的函数应用 URL，并指向运行函数应用的本地计算机的 IP 地址。

1. 在 `src` 文件夹中创建一个名为 `language_understanding.h`的新文件。该文件将用于定义一个类，把识别出的语音发送到函数应用，再通过 LUIS 将其转换为秒数。

1. 在此文件顶部添加以下内容：

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    这会包含一些必需的头文件。

1. 定义一个名为 `LanguageUnderstanding`的类，并声明该类的一个实例：

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. 若要调用函数应用，需要声明一个 WiFi 客户端。将以下内容添加到类的 `private` 部分：

    ```cpp
    WiFiClient _client;
    ```

1. 在 `public` 部分中，声明一个名为 `GetTimerDuration` 的方法来调用函数应用：

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. 在 `GetTimerDuration` 方法中，添加以下代码以构建要发送给函数应用的 JSON：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    这会将传递给 `GetTimerDuration` 方法的文本转换为以下 JSON：

    ```json
    {
        "text" : "<text>"
    }
    ```

    其中 `<text>` 是传递给函数的文本。

1. 在此下方，添加以下代码以调用函数应用：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    这会向函数应用发送 POST 请求，传递 JSON 请求正文并获取响应代码。

1. 在此下方添加以下代码：

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    此代码会检查响应代码。如果它是 200 (（成功）)，则从响应正文中获取计时器的秒数。否则，会向串行监视器发送错误，并将秒数设为 0。

1. 在此方法末尾添加以下代码，以关闭 HTTP 连接并返回秒数：

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. 在 `main.cpp` 文件中，包含这个新的头文件：

    ```cpp
    #include "speech_to_text.h"
    ```

1. 在 `processAudio` 函数末尾，调用 `GetTimerDuration` 方法以获取计时器时长：

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    这会将调用传入的文本转换为 `SpeechToText` 类所需的计时器秒数。

### 任务 - 设置计时器

秒数可用于设置计时器。

1. 将以下库依赖项添加到 `platformio.ini` 文件，以添加用于设置计时器的库：

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. 将此库的 include 指令添加到 `main.cpp` 文件中：

    ```cpp
    #include <arduino-timer.h>
    ```

1. 在 `processAudio` 函数上方，添加以下代码：

    ```cpp
    auto timer = timer_create_default();
    ```

    此代码声明一个名为 `timer`.

1. 的计时器。在此下方，添加以下代码：

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    此 `say` 函数最终会将文本转换为语音，但目前它只会将传入的文本写入串行监视器。

1. 在 `say` 函数下方，添加以下代码：

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    这是一个回调函数，会在计时器到期时被调用。它会接收一条计时器到期时要播报的消息。计时器可以重复运行，这可以通过此回调函数的返回值控制——此处返回 `false`，以告知计时器不要再次运行。

1. 在 `processAudio` 函数末尾添加以下代码：

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    此代码会检查总秒数；如果为 0，则从函数调用中返回，不设置任何计时器。然后，它会将总秒数转换为分钟和秒数。

1. 在此代码下方，添加以下内容，以创建一条在计时器启动时播报的消息：

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. 在此下方，添加类似的代码，以创建一条在计时器到期时播报的消息：

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. 此后，播报计时器已启动的消息：

    ```cpp
    say(begin_message);
    ```

1. 在此函数末尾，启动计时器：

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    这会触发计时器。计时器以毫秒为单位设置，因此总秒数要乘以 1,000 转换为毫秒。将 `timerExpired` 函数作为回调传入，而将 `end_message` 作为参数传入，以便传递给回调。此回调只接受 `void *` 个参数，因此字符串会进行相应转换。

1. 最后，计时器需要 <em>运行</em>, 这通过 `loop` 函数完成。在 `loop` 函数末尾添加以下代码：

    ```cpp
    timer.tick();
    ```

1. 构建此代码，将其上传到 Wio Terminal，并通过串行监视器进行测试。当你在串行监视器中看到 `Ready` 后，按下 C 按钮 (（左侧那个，最靠近电源开关）)，然后说话。系统会捕获 4 秒音频，将其转换为文本，然后发送到函数应用，并设置一个计时器。请确保函数应用在本地运行。

    你会看到计时器何时启动以及何时结束。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 你可以在 [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) 文件夹中找到此代码。

😀 你的计时器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->