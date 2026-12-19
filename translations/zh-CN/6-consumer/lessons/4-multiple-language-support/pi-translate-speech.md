# 翻译语音 - Raspberry Pi

在本部分课程中，你将编写代码，使用翻译服务翻译文本。

## 使用翻译服务将文本转换为语音

语音服务 REST API 不支持直接翻译，你可以改用翻译服务来翻译语音转文本服务生成的文本，以及语音回复的文本。该服务提供了可用于翻译文本的 REST API。

### 任务 - 使用翻译资源翻译文本

1. 你的智能计时器将设置两种语言：用于训练 LUIS 的服务器语言 (同一种语言也用于构建要向用户播报的消息)，以及用户所说的语言。更新 `language` 变量，使其表示用户将使用的语言，并添加一个名为 `server_language` 的新变量，用于表示训练 LUIS 时使用的语言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    将 `<user language>` 替换为你将使用的语言的区域设置名称，例如 `fr-FR` （法语）或 `zn-HK` （粤语）。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-CN/bing-translate.348aa796d6efe2a9.webp)

1. 在 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    下方添加翻译器 API 密钥。将 `<key>` 替换为你的翻译器服务资源的 API 密钥。

1. 在 `say` 函数上方，定义一个 `translate_text` 函数，用于将文本从服务器语言翻译为用户语言：

    ```python
    def translate_text(text, from_language, to_language):
    ```

    源语言和目标语言会传入此函数——应用需要在识别语音时将文本从用户语言转换为服务器语言，并在提供语音反馈时将文本从服务器语言转换为用户语言。

1. 在此函数中，定义 REST API 调用的 URL 和标头：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 不区分位置，位置会作为标头传入。API 密钥会直接使用，因此与语音服务不同，无需从令牌颁发 API 获取访问令牌。

1. 在下方定义调用的参数和请求正文：

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    此 `params` 用于定义传递给 API 调用的参数，并传入源语言和目标语言。此调用会将文本从 `from` 语言翻译为 `to` 语言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 调用 REST API 并获取响应：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    返回的响应是一个 JSON 数组，其中有一个包含译文的项。该项包含一个数组，其中列出了请求正文中所有项目的译文。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. 返回数组中第一项的第一个译文中的 `test` 属性：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `while True` 循环，将调用中的文本从用户语言翻译为 `convert_speech_to_text` 服务器语言：

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    此代码还会将原文和译文打印到控制台。

1. 更新 `say` 函数，将要播报的文本从服务器语言翻译为用户语言：

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    此代码还会将原文和译文打印到控制台。

1. 运行代码。确保函数应用正在运行，然后用用户语言请求一个计时器；你可以亲自说出该语言，也可以使用翻译应用。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 由于不同语言表达同一内容的方式各不相同，你得到的译文可能与提供给 LUIS 的示例略有不同。如果出现这种情况，请向 LUIS 添加更多示例，重新训练，然后重新发布模型。

> 你可以在 [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) 文件夹中找到此代码。

😀 你的多语言计时器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->