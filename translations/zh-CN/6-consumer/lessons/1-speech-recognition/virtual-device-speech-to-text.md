# 语音转文本 - 虚拟 IoT 设备

在本部分课程中，你将编写代码，使用语音服务将麦克风捕获的语音转换为文本。

## 将语音转换为文本

在 Windows、Linux 和 macOS 上，可以使用语音服务 Python SDK 来监听麦克风，并将检测到的语音转换为文本。它会持续监听，检测音频电平，并在音频电平降低时（例如一段语音结束时）发送语音进行文本转换。

### 任务 - 将语音转换为文本

1. 在计算机上创建一个新的 Python 应用，并将其放在名为 `smart-timer` 并包含一个名为 `app.py` 以及一个 Python 虚拟环境的文件夹中。

1. 安装语音服务的 Pip 包。确保在已激活虚拟环境的终端中安装。

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ 如果出现以下错误：
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > 你需要更新 Pip。使用以下命令进行更新，然后再次尝试安装该包
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 将以下导入语句添加到 `app.py` 文件中：

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    这会导入一些用于识别语音的类。

1. 添加以下代码来声明一些配置：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    将 `<key>` 替换为语音服务的 API 密钥。将 `<location>` 替换为创建语音服务资源时所用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. 添加以下代码来创建语音识别器：

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. 语音识别器在后台线程中运行，监听音频并将其中的语音转换为文本。你可以使用回调函数获取文本——这是你定义并传递给识别器的函数。每次检测到语音时，都会调用该回调函数。添加以下代码来定义回调函数并将其传递给识别器，同时定义一个处理文本并将其写入控制台的函数：

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. 只有在你明确启动后，识别器才会开始监听。添加以下代码来启动识别。它会在后台运行，因此你的应用还需要一个会休眠的无限循环，以保持应用运行。

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. 运行此应用。对着麦克风说话，转换后的文本将输出到控制台。

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    尝试说不同类型的句子，也可以尝试那些单词发音相同但含义不同的句子。例如，如果你用英语说出“I want to buy two bananas and an apple too”，并留意它如何根据单词的上下文，而不只是发音，正确选择 to、two 和 too。

> 💁 你可以在 [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) 文件夹中找到此代码。

😀 你的语音转文本程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->