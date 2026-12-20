# 设置计时器 - 虚拟 IoT 硬件和 Raspberry Pi

在本部分课程中，你将调用无服务器代码来理解语音，并根据识别结果在虚拟 IoT 设备或 Raspberry Pi 上设置计时器。

## 设置计时器

语音转文本调用返回的文本需要发送到无服务器代码，由 LUIS 处理并返回计时器的秒数。这个秒数可用于设置计时器。

可以使用 Python `threading.Timer` 类来设置计时器。此类接收一个延迟时间和一个函数，并在延迟时间结束后执行该函数。

### 任务 - 将文本发送到无服务器函数

1. 在 VS Code 中打开 `smart-timer` 项目；如果你使用的是虚拟 IoT 设备，请确保终端中已加载虚拟环境。

1. 在 `process_text` 函数上方，声明一个名为 `get_timer_time` 的函数，用于调用你创建的 REST 终结点：

    ```python
    def get_timer_time(text):
    ```

1. 将以下代码添加到此函数中，以定义要调用的 URL：

    ```python
    url = '<URL>'
    ```

    将 `<URL>` 替换为你在上一课中构建的 REST 终结点的 URL，可以是计算机上的 URL，也可以是云端的 URL。

1. 添加以下代码，将文本作为 JSON 属性传递给调用：

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. 在此代码下方，从响应负载中获取 `seconds` ；如果调用失败，则返回 0：

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    成功的 HTTP 调用会返回 200 范围内的状态代码；如果文本已处理并被识别为“设置计时器”意图，你的无服务器代码会返回 200。

### 任务 - 在线程后台设置计时器

1. 在文件顶部添加以下导入语句，以导入 Python threading 库：

    ```python
    import threading
    ```

1. 在 `process_text` 函数上方，添加一个用于播报响应的函数。目前它只会将内容写入控制台，但在本课后面会用它来播报文本。

    ```python
    def say(text):
        print(text)
    ```

1. 在此代码下方，添加一个由计时器调用、用于播报计时结束的函数：

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    此函数接收计时器的分钟数和秒数，并构建一句表示计时结束的话语。它会检查分钟数和秒数，并且仅在时间单位对应的数值存在时才将其包含在内。例如，如果分钟数为 0，则消息中只会包含秒数。然后将这句话传递给 `say` 函数。

1. 在此代码下方，添加以下 `create_timer` 函数来创建计时器：

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    此函数接收命令中传入的计时器总秒数，并将其转换为分钟和秒数。随后，它会使用总秒数创建并启动一个计时器对象，并传入 `announce_timer` 函数以及一个包含分钟数和秒数的列表。计时结束时，它会调用 `announce_timer` 函数，并将此列表的内容作为参数传入：列表中的第一项会作为 `minutes` 参数传入，第二项则作为 `seconds` 参数传入。

1. 在 `create_timer` 函数的末尾，添加一些代码来构建一条消息，告知用户计时器即将开始：

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    同样，这里只会包含有数值的时间单位。然后将这句话传递给 `say` 函数。

1. 在 `process_text` 函数末尾添加以下代码，从文本中获取计时器的时间，然后创建计时器：

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    仅当秒数大于 0 时才会创建计时器。

1. 运行应用，并确保函数应用也在运行。设置几个计时器，输出中会显示计时器已设置，并在计时结束时显示相应信息：

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 你可以在 [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) 或 [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) 文件夹中找到此代码。

😀 你的计时器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->