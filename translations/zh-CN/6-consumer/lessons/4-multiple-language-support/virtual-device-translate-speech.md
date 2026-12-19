# 翻译语音 - 虚拟 IoT 设备

在本课的这一部分，你将编写代码，在使用语音服务将语音转换为文本时翻译语音，然后使用 Translator 服务翻译文本，再生成语音响应。

## 使用语音服务翻译语音

语音服务不仅可以将语音转换为同一种语言的文本，还可以将输出翻译成其他语言。

### 任务 - 使用语音服务翻译语音

1. 打开 `smart-timer` 项目并在 VS Code 中打开，确保终端中已加载虚拟环境。

1. 在现有导入语句下方添加以下导入语句：

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    这会导入用于翻译语音的类，以及一个 `requests` 库，稍后将在本课中使用它来调用 Translator 服务。

1. 你的智能计时器将设置两种语言：用于训练 LUIS 的服务器语言 (同时也会使用这种语言来构建向用户播报的消息)，以及用户所说的语言。更新 `language` 变量，将其设为用户所说的语言，并添加一个名为 `server_language` 的新变量，用于表示训练 LUIS 所用的语言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    将 `<user language>` 替换为你要使用的语言的区域设置名称，例如 `fr-FR` 表示法语，或 `zn-HK` 表示粤语。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-CN/bing-translate.348aa796d6efe2a9.webp)

1. 将 `recognizer_config` 和 `recognizer` 声明替换为以下内容：

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    这会创建一个翻译配置，用于识别用户使用的语言，并生成用户语言和服务器语言的翻译。然后，它会使用此配置创建一个翻译识别器——一种能够将语音识别结果翻译成多种语言的语音识别器。

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. 更新 `recognized` 函数，将函数的全部内容替换为以下内容：

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    此代码会检查已识别事件是否因语音被翻译而触发 (此事件也可能在其他情况下触发，例如语音已被识别但未翻译时)。如果语音已被翻译，它会在 `args.result.translations` 字典中查找与服务器语言匹配的翻译。

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. 运行此代码以测试翻译。确保函数应用正在运行，然后用用户语言请求设置计时器；你可以自己说这种语言，也可以使用翻译应用。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## 使用翻译器服务翻译文本

语音服务不支持将文本翻译后再转换为语音，因此你可以使用 Translator 服务来翻译文本。此服务提供 REST API，可供你用于翻译文本。

### 任务 - 使用翻译器资源翻译文本

1. 在 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    下方添加翻译器 API 密钥 `<key>` 替换为你的翻译器服务资源的 API 密钥。

1. 在 `say` 函数上方，定义一个 `translate_text` 函数，用于将文本从服务器语言翻译成用户语言：

    ```python
    def translate_text(text):
    ```

1. 在此函数中，定义 REST API 调用的 URL 和标头：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 不因位置而异，位置通过标头传入。API 密钥可直接使用，因此与语音服务不同，无需从令牌颁发 API 获取访问令牌。

1. 在此定义调用的参数和请求正文：

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    该 `params` 定义要传递给 API 调用的参数，并传入源语言和目标语言。此调用会将 `from` 语言的文本翻译成 `to` 语言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 调用 REST API 并获取响应：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    返回的响应是一个 JSON 数组，其中包含一个条目。该条目包含一个数组，列出请求正文中所有项目的翻译结果。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. 返回第一个条目中第一个翻译的 `test` 属性：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `say` 函数，在生成 SSML 之前翻译要播报的文本：

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    此代码还会将文本的原文和译文打印到控制台。

1. 运行代码。确保函数应用正在运行，然后用用户语言请求设置计时器；你可以自己说这种语言，也可以使用翻译应用。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 由于不同语言表达同一内容的方式各不相同，你得到的译文可能与提供给 LUIS 的示例略有不同。如果出现这种情况，请在 LUIS 中添加更多示例，重新训练模型，然后重新发布。

> 💁 你可以在 [代码/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) 文件夹中找到此代码。

😀 你的多语言计时器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->