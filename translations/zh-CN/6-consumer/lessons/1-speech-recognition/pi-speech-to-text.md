# 语音转文本 - Raspberry Pi

在本课的这一部分中，你将编写代码，使用语音服务将录制音频中的语音转换为文本。

## 将音频发送到语音服务

可以使用 REST API 将音频发送到语音服务。要使用语音服务，首先需要请求访问令牌，然后使用该令牌访问 REST API。这些访问令牌会在 10 分钟后过期，因此你的代码应定期请求令牌，以确保令牌始终是最新的。

### 任务 - 获取访问令牌

1. 在你的 Pi 上打开 `smart-timer` 项目。

1. 移除 `play_audio` 函数。现在不再需要它，因为你不希望智能计时器把你说的话重复给你听。

1. 在 `app.py` 文件顶部添加以下导入语句：

    ```python
    import requests
    ```

1. 在 `while True` 循环上方添加以下代码，为语音服务声明一些设置：

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    将 `<key>` 替换为语音服务资源的 API 密钥。将 `<location>` 替换为创建语音服务资源时使用的位置。

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. 在下方添加以下函数以获取访问令牌：

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    此函数会调用令牌颁发端点，并将 API 密钥作为标头传递。此调用会返回一个访问令牌，可用于调用语音服务。

1. 在下方声明一个函数，使用 REST API 将录制音频中的语音转换为文本：

    ```python
    def convert_speech_to_text(buffer):
    ```

1. 在此函数中，设置 REST API URL 和标头：

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    此代码会使用语音服务资源的位置构建 URL。然后将标头填入来自 `get_access_token` 函数的访问令牌，以及用于录制音频的采样率。最后，它会定义要与 URL 一同传递的一些参数，其中包含音频所用的语言。

1. 在下方添加以下代码以调用 REST API 并获取返回的文本：

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    此代码会调用该 URL，并解码响应中传回的 JSON 值。响应中的 `RecognitionStatus` 值表示调用是否成功提取语音并转换为文本；如果该值为 `Success` ，函数就会返回文本，否则会返回空字符串。

1. 在 `while True:` 循环上方，定义一个函数来处理语音转文本服务返回的文本。此函数目前只会将文本打印到控制台。

    ```python
    def process_text(text):
        print(text)
    ```

1. 最后，将对 `play_audio` 的调用替换为 `while True` 循环中的调用，改为调用 `convert_speech_to_text` 函数，并将文本传递给 `process_text` 函数：

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. 运行代码。按下按钮并对着麦克风说话。说完后松开按钮，音频就会被转换为文本并打印到控制台。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    尝试说不同类型的句子，也可以试试包含发音相同但含义不同单词的句子。例如，如果你说的是英语，可以说“我想买两根香蕉，也想买一个苹果”，并注意它会根据单词的上下文，而不只是发音，正确使用 to、two 和 too。

> 💁 你可以在 [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) 文件夹中找到此代码。

😀 你的语音转文本程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->