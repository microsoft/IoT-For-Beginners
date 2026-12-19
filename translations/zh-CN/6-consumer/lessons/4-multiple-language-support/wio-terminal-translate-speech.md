# 翻译语音 - Wio Terminal

在本课的这一部分中，你将编写代码，使用翻译器服务翻译文本。

## 使用翻译器服务将文本转换为语音

语音服务 REST API 不支持直接翻译，因此你可以使用翻译器服务来翻译语音转文本服务生成的文本，以及口头响应的文本。该服务提供可用于翻译文本的 REST API，但为了让它更易于使用，我们会在函数应用中将其封装到另一个 HTTP 触发器中。

### 任务 - 创建无服务器函数来翻译文本

1. 打开你的 `smart-timer-trigger` 项目并在 VS Code 中打开终端，确保已激活虚拟环境。如果没有，请关闭终端并重新创建。

1. 打开 `local.settings.json` 文件，并添加翻译器 API 密钥和区域设置：

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    将 `<key>` 替换为翻译器服务资源的 API 密钥。将 `<location>` 替换为创建翻译器服务资源时使用的区域。

1. 向此应用添加一个名为 `translate-text` 的新 HTTP 触发器，在函数应用项目的根文件夹中打开 VS Code 终端，然后运行以下命令：

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    这将创建一个名为 `translate-text`.

1. 将 `__init__.py` 文件（位于 `translate-text` 文件夹中）的内容替换为以下内容：

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    此代码从 HTTP 请求中提取文本和语言。然后，它向翻译器 REST API 发送请求，将语言作为 URL 参数传递，并将待翻译文本作为请求正文传递。最后，返回翻译结果。

1. 在本地运行函数应用。然后，你可以像测试 `text-to-timer` HTTP 触发器那样，使用 curl 等工具调用它。请确保以 JSON 请求正文传入待翻译的文本和语言：

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    此示例会将 *设置一个 30 秒的计时器* 从法语翻译成美国英语。它将返回 *设置一个 30 秒的计时器*.

> 💁 你可以在 [代码/函数](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) 文件夹中找到此代码。

### 任务 - 使用翻译器函数翻译文本

1. 如果尚未打开，请在 VS Code 中打开 `smart-timer` 项目。

1. 你的智能计时器将设置两种语言：用于训练 LUIS 的服务器语言 (（同一种语言也用于构建要向用户播报的消息)），以及用户所说的语言。更新 `LANGUAGE` 常量（位于 `config.h` 头文件中），将其设为用户所说的语言，并添加一个名为 `SERVER_LANGUAGE` 的新常量，用于表示训练 LUIS 时使用的语言：

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    将 `<user language>` 替换为你将要使用的语言的区域设置名称，例如 `fr-FR` （法语），或 `zn-HK` （粤语）。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-CN/bing-translate.348aa796d6efe2a9.webp)

1. 在 `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    下方添加翻译器 API 密钥和区域。将 `<KEY>` 替换为翻译器服务资源的 API 密钥。将 `<LOCATION>` 替换为创建翻译器服务资源时使用的区域。

1. 在 `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    下方添加翻译器触发器 URL。将 `<URL>` 替换为函数应用中 `translate-text` HTTP 触发器的 URL。它与 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，但函数名称应为 `translate-text` 而不是 `text-to-timer`.

1. 在 `src` 文件夹中添加一个名为 `text_translator.h`.

1. 的新 `text_translator.h` 头文件，其中将包含一个用于翻译文本的类。将以下内容添加到此文件中以声明该类：

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    此代码声明了 `TextTranslator` 类及其实例。该类只有一个字段，即 WiFi 客户端。

1. 在此类的 `public` 部分中，添加一个用于翻译文本的方法：

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    此方法接收要翻译的源语言和目标语言。处理语音时，语音会从用户语言翻译成 LUIS 服务器语言；在提供响应时，则会从 LUIS 服务器语言翻译成用户语言。

1. 在此方法中，添加代码来构造一个 JSON 请求正文，其中包含待翻译的文本和语言：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. 在此代码下方，添加以下代码，将请求正文发送到无服务器函数应用：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 接下来，添加用于获取响应的代码：

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. 最后，添加用于关闭连接并返回翻译文本的代码：

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### 任务 - 翻译识别出的语音和响应

1. 打开 `main.cpp` 文件。

1. 在文件顶部添加一个 include 指令，用于包含 `TextTranslator` 类的头文件：

    ```cpp
    #include "text_translator.h"
    ```

1. 设置计时器或计时器到期时播报的文本需要翻译。为此，请将以下内容作为 `say` 函数的第一行：

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    这会将文本翻译成用户的语言。

1. 在 `processAudio` 函数中，使用 `String text = speechToText.convertSpeechToText();` 调用从捕获的音频中获取文本。在此调用后，翻译文本：

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    这会将文本从用户的语言翻译成服务器所用的语言。

1. 编译此代码，将其上传到 Wio Terminal，并通过串行监视器进行测试。当你在串行监视器中看到 `Ready` 时，按下 C 按钮 (即左侧、离电源开关最近的那个按钮)，然后说话。确保函数应用正在运行，并用用户语言请求设置计时器；你可以自己说这种语言，也可以使用翻译应用。

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 你可以在 [代码/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) 文件夹中找到此代码。

😀 你的多语言计时器程序成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->