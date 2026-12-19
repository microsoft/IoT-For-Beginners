# 文本转语音 - 虚拟 IoT 设备

在本课的这一部分，你将编写代码，使用语音服务将文本转换为语音。

## 将文本转换为语音

上一课中用于将语音转换为文本的语音服务 SDK，也可用于将文本转换回语音。请求语音时，需要指定要使用的声音，因为语音可以使用多种不同的声音生成。

每种语言都支持多种不同的声音，你可以从语音服务 SDK 获取每种语言支持的声音列表。

### 任务 - 将文本转换为语音

1. 打开 `smart-timer` VS Code 中的项目，并确保终端中已加载虚拟环境。

1. 导入 `SpeechSynthesizer` （来自 `azure.cognitiveservices.speech` 包），并将其添加到现有导入语句中：

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. 在 `say` 函数上方，创建一个供语音合成器使用的语音配置：

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    这使用了与识别器相同的 API 密钥、位置和语言。

1. 在此下方，添加以下代码以获取一个声音并将其设置到语音配置中：

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    这会检索所有可用声音的列表，然后找到第一个与当前使用语言相匹配的声音。

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. 更新 `say` 函数的内容以生成响应的 SSML：

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. 在此下方，停止语音识别、朗读 SSML，然后重新开始识别：

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    朗读文本时会停止识别，以避免检测到计时器启动的播报、将其发送到 LUIS，并可能将其解释为设置新计时器的请求。

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. 运行应用，并确保函数应用也在运行。设置几个计时器，你会听到语音响应，告知计时器已设置；计时器结束时，还会听到另一条语音响应。

> 💁 你可以在 [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) 文件夹中找到这段代码。

😀 你的计时器程序成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->