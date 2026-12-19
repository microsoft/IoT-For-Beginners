# 文本转语音 - Raspberry Pi

在本课的这一部分中，你将编写代码，使用语音服务将文本转换为语音。

## 使用语音服务将文本转换为语音

可以使用 REST API 将文本发送到语音服务，以获取可在 IoT 设备上播放的音频文件。请求语音时，你需要指定要使用的声音，因为语音可以使用多种不同的声音生成。

每种语言都支持多种不同的声音，你可以向语音服务发送 REST 请求，获取每种语言支持的声音列表。

### 任务 - 获取声音

1. 在 VS Code 中打开 `smart-timer` 项目。

1. 在 `say` 函数上方添加以下代码，以请求某种语言的声音列表：

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    这段代码定义了一个名为 `get_voice` 的函数，它使用语音服务获取声音列表。然后，它会查找与所用语言匹配的第一个声音。

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### 任务 - 将文本转换为语音

1. 在其下方，定义一个常量，用于指定从语音服务获取的音频格式。请求音频时，可以选择多种不同的格式。

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    可使用的格式取决于你的硬件。如果你遇到 `Invalid sample rate` 播放音频时出错，请将其更改为其他值。你可以在 [Microsoft Docs 上的文本转语音 REST API 文档](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)中找到支持的值列表。你需要使用 `riff` 格式的音频，可以尝试的值包括 `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` 和 `riff-48khz-16bit-mono-pcm`.

1. 在其下方，声明一个名为 `get_speech` 的函数，它将使用语音服务 REST API 将文本转换为语音：

    ```python
    def get_speech(text):
    ```

1. 在 `get_speech` 函数中，定义要调用的 URL 和要传递的标头：

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    这段代码设置标头，以便使用生成的访问令牌，将内容设为 SSML，并指定所需的音频格式。

1. 在其下方，定义要发送到 REST API 的 SSML：

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    此 SSML 设置了语言和要使用的声音，以及要转换的文本。

1. 最后，在此函数中添加代码来发出 REST 请求并返回二进制音频数据：

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### 任务 - 播放音频

1. 在 `get_speech` 函数下方，定义一个新函数，用于播放 REST API 调用返回的音频：

    ```python
    def play_speech(speech):
    ```

1. 传递给此函数的 `speech` 将是 REST API 返回的二进制音频数据。使用以下代码将其作为 wave 文件打开，并传递给 PyAudio 来播放音频：

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    这段代码使用 PyAudio 流，与采集音频时相同。不同之处在于，此处的流被设为输出流，数据从音频数据中读取并推送到流中。

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. 将 `say` 函数的内容替换为以下内容：

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    这段代码将文本转换为二进制音频数据，并播放音频。

1. 运行应用，并确保函数应用也在运行。设置一些计时器，你会听到语音提示计时器已设置；计时器结束时，还会听到另一条语音提示。

    如果遇到 `Invalid sample rate` 错误，请按上述说明更改 `playback_format` 。

> 你可以在 [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) 文件夹中找到这段代码。

😀 你的计时器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->