# 文本转语音 - Wio Terminal

在本课中，你将把文本转换为语音，以提供语音反馈。

## 文本转语音

上一课中用于将语音转换为文本的语音服务 SDK，也可以用于将文本转换回语音。

## 获取语音列表

请求语音时，需要提供要使用的语音，因为语音可以通过多种不同的声音生成。每种语言都支持多种不同的语音，你可以通过语音服务 SDK 获取每种语言支持的语音列表。此时微控制器的限制就会显现出来——获取文本转语音服务所支持语音列表的调用会返回一个大小超过 77KB 的 JSON 文档，对于 Wio Terminal 来说太大了，无法处理。撰写本文时，完整列表包含 215 种语音，每种语音都由类似如下的 JSON 文档定义：

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

此 JSON 对应 **Aria** 语音，它支持多种语音风格。将文本转换为语音时，所需的只是短名称， `en-US-AriaNeural`.

你不需要在微控制器上下载并解码整个列表，而是需要编写更多无服务器代码，以获取所用语言的语音列表，并从 Wio Terminal 调用这些代码。然后，你的代码可以从列表中选择合适的语音，例如找到的第一种语音。

### 任务 - 创建无服务器函数以获取语音列表

1. 在 VS Code 中打开你的 `smart-timer-trigger` 项目，并打开终端，确保已激活虚拟环境。如果没有，请关闭终端并重新创建。

1. 打开 `local.settings.json` 文件，并添加语音 API 密钥和区域的设置：

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    将 `<key>` 替换为语音服务资源的 API 密钥。将 `<location>` 替换为创建语音服务资源时使用的区域。

1. 为此应用添加一个名为 `get-voices` 的新 HTTP 触发器。在 functions 应用项目的根文件夹中，从 VS Code 终端运行以下命令：

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    这将创建一个名为 `get-voices`.

1. 的 HTTP 触发器。将 `__init__.py` 文件在 `get-voices` 文件夹中的内容替换为以下内容：

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    此代码向相应终结点发送 HTTP 请求以获取语音。语音列表是一个包含所有语言语音的大型 JSON 数据块，因此会筛选出请求正文中所传语言对应的语音，然后提取短名称并以 JSON 列表形式返回。短名称是文本转语音所需的值，因此只返回此值。

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. 在本地运行函数应用。然后，你可以像测试 `text-to-timer` HTTP 触发器时那样，使用 curl 等工具调用它。请确保将语言作为 JSON 正文传递：

    ```json
    {
        "language":"<language>"
    }
    ```

    将 `<language>` 替换为你的语言，例如 `en-GB`，或 `zh-CN`.

> 💁 你可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 文件夹中找到此代码。

### 任务 - 从 Wio Terminal 获取语音

1. 如果 VS Code 中尚未打开，请打开 `smart-timer` 项目。

1. 打开 `config.h` 头文件，并添加函数应用的 URL：

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    将 `<URL>` 替换为函数应用中 `get-voices` HTTP 触发器的 URL。它与 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，只是函数名称为 `get-voices` 而不是 `text-to-timer`.

1. 在 `src` 文件夹中创建一个名为 `text_to_speech.h`的新文件。此文件将用于定义一个将文本转换为语音的类。

1. 在新建的 `text_to_speech.h` 文件顶部添加以下 include 指令：

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. 在下方添加以下代码，以声明 `TextToSpeech` 类，并创建一个可在应用其余部分中使用的实例：

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. 要调用函数应用，需要声明一个 WiFi 客户端。在类的 `private` 部分添加以下内容：

    ```cpp
    WiFiClient _client;
    ```

1. 在 `private` 部分中，为所选语音添加一个字段：

    ```cpp
    String _voice;
    ```

1. 在 `public` 部分中，添加一个 `init` 函数，用于获取第一种语音：

    ```cpp
    void init()
    {
    }
    ```

1. 要获取语音，需要将包含语言的 JSON 文档发送到函数应用。在 `init` 函数中添加以下代码以创建此 JSON 文档：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. 接下来，创建一个 `HTTPClient`，然后使用它发布 JSON 文档并调用函数应用来获取语音：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 在此下方添加代码以检查响应代码；如果为 200 (成功)，则提取语音列表并从列表中获取第一种语音：

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. 之后，结束 HTTP 客户端连接：

    ```cpp
    httpClient.end();
    ```

1. 打开 `main.cpp` 文件，并在顶部添加以下 include 指令，以包含这个新的头文件：

    ```cpp
    #include "text_to_speech.h"
    ```

1. 在 `setup` 函数中，在调用 `speechToText.init();`之后，添加以下内容以初始化 `TextToSpeech` 类：

    ```cpp
    textToSpeech.init();
    ```

1. 构建此代码，将其上传到 Wio Terminal，并通过串行监视器进行测试。确保函数应用正在运行。

    你将看到函数应用返回的可用语音列表，以及所选语音。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## 将文本转换为语音

选定要使用的语音后，就可以用它将文本转换为语音。将语音转换为文本时同样会受到语音列表的内存限制，因此你需要将语音写入 SD 卡，以便通过 ReSpeaker 播放。

> 💁 在本项目之前的课程中，你使用闪存存储从麦克风采集的语音。本课使用 SD 卡，因为使用 Seeed 音频库从 SD 卡播放音频更容易。

还需要考虑另一项限制：语音服务提供的音频数据格式，以及 Wio Terminal 支持的格式。与完整计算机不同，微控制器的音频库支持的音频格式可能非常有限。例如，可通过 ReSpeaker 播放声音的 Seeed Arduino Audio 库仅支持采样率为 44.1KHz 的音频。Azure 语音服务可以提供多种格式的音频，但没有一种使用此采样率；它们只提供 8KHz、16KHz、24KHz 和 48KHz。这意味着音频需要重新采样为 44.1KHz，而这需要的资源超出了 Wio Terminal 的能力，尤其是内存。

需要进行此类数据处理时，通常最好使用无服务器代码，尤其是在通过 Web 调用获取数据的情况下。Wio Terminal 可以调用无服务器函数并传入要转换的文本；无服务器函数既可以调用语音服务将文本转换为语音，也可以将音频重新采样为所需的采样率。随后，它可以按 Wio Terminal 所需的格式返回音频，以便将音频存储到 SD 卡并通过 ReSpeaker 播放。

### 任务 - 创建无服务器函数以将文本转换为语音

1. 在 VS Code 中打开你的 `smart-timer-trigger` 项目，并打开终端，确保已激活虚拟环境。如果没有，请关闭终端并重新创建。

1. 为此应用添加一个名为 `text-to-speech` 的新 HTTP 触发器。在 functions 应用项目的根文件夹中，从 VS Code 终端运行以下命令：

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    这将创建一个名为 `text-to-speech`.

1. 的 HTTP 触发器。 [librosa](https://librosa.org) Pip 包提供了音频重新采样函数，因此请将其添加到 `requirements.txt` 文件中：

    ```sh
    librosa
    ```

    添加完成后，从 VS Code 终端运行以下命令安装 Pip 包：

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ 如果你使用的是 Linux（包括 Raspberry Pi OS），可能需要安装 `libsndfile` ，请运行以下命令：
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. 要将文本转换为语音，不能直接使用语音 API 密钥，而是需要请求访问令牌，并使用 API 密钥对访问令牌请求进行身份验证。从 `__init__.py` 文件夹中的 `text-to-speech` 文件打开文件，并将其中的所有代码替换为以下内容：

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    此代码定义了区域和语音密钥的常量，这些值将从设置中读取。随后，它定义了 `get_access_token` 函数，用于获取语音服务的访问令牌。

1. 在此代码下方，添加以下内容：

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    此代码定义了一个将文本转换为语音的 HTTP 触发器。它从请求所设置的 JSON 正文中提取要转换的文本、语言和语音，构建用于请求语音的 SSML，然后调用相应的 REST API，并使用访问令牌进行身份验证。此 REST API 调用会返回编码为 16 位、48KHz、单声道 WAV 文件的音频，其格式由 `playback_format`的值定义，并将此值发送给 REST API 调用。

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. 在本地运行函数应用，或将其部署到云端。然后，你可以像测试 `text-to-timer` HTTP 触发器时那样，使用 curl 等工具调用它。请确保将语言、语音和文本作为 JSON 正文传递：

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    将 `<language>` 替换为你的语言，例如 `en-GB`，或 `zh-CN`。将 `<voice>` 替换为你想使用的语音。将 `<text>` 替换为要转换为语音的文本。你可以将输出保存到文件，并使用任何能够播放 WAV 文件的音频播放器进行播放。

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    这会将音频保存到 `hello.wav` 当前目录中。

> 💁 你可以在 [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) 文件夹中找到此代码。

### 任务 - 从 Wio Terminal 获取语音

1. 如果 VS Code 中尚未打开，请打开 `smart-timer` 项目。

1. 打开 `config.h` 头文件，并添加函数应用的 URL：

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    将 `<URL>` 替换为函数应用中 `text-to-speech` HTTP 触发器的 URL。它与 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，只是函数名称为 `text-to-speech` 而不是 `text-to-timer`.

1. 打开 `text_to_speech.h` 头文件，并向 `public` 部分添加以下方法 `TextToSpeech` 类：

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. 在 `convertTextToSpeech` 方法中，添加以下代码以创建要发送到函数应用的 JSON：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    此代码将语言、语音和文本写入 JSON 文档，然后将其序列化为字符串。

1. 在此下方添加以下代码以调用函数应用：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    此代码创建一个 HTTPClient，然后使用 JSON 文档向文本转语音 HTTP 触发器发送 POST 请求。

1. 如果调用成功，可以将函数应用调用返回的原始二进制数据流式写入 SD 卡上的文件。添加以下代码来实现：

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    此代码会检查响应；如果为 200 (成功)，则将二进制数据流式写入 SD 卡根目录中名为 `SPEECH.WAV`.

1. 的方法末尾，关闭 HTTP 连接：

    ```cpp
    httpClient.end();
    ```

1. 现在可以将要朗读的文本转换为音频。在 `main.cpp` 文件中，在 `say` 函数末尾添加以下行，以将要说的文本转换为音频：

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### 任务 - 从 Wio Terminal 播放音频

<strong>即将推出</strong>

## 将函数应用部署到云端

在本地运行函数应用的原因是， `librosa` Linux 上的 Pip 软件包依赖一个默认未安装的库，因此必须先安装该库，函数应用才能运行。函数应用采用无服务器架构——没有可供你自行管理的服务器，因此无法预先安装此库。

另一种做法是使用 Docker 容器部署函数应用。每当云端需要启动函数应用的新实例时，都会部署此容器 (（例如，当需求超过可用资源，或者函数应用一段时间未使用而被关闭时）。).

有关设置函数应用并通过 Docker 部署的说明，请参阅 [Microsoft Docs 上的“在 Linux 上使用自定义容器创建函数”文档](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

部署完成后，你可以修改 Wio Terminal 代码来访问此函数：

1. 将 Azure Functions 证书添加到 `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. 将所有对 `<WiFiClient.h>` 的引用更改为 `<WiFiClientSecure.h>`.

1. 将所有 `WiFiClient` 字段更改为 `WiFiClientSecure`.

1. 在每个包含 `WiFiClientSecure` 字段的类中，添加一个构造函数，并在该构造函数中设置证书：

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->