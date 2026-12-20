# 捕获音频 - Raspberry Pi

在本课的这一部分，你将编写代码，在 Raspberry Pi 上捕获音频。音频捕获将由按钮控制。

## 硬件

Raspberry Pi 需要一个按钮来控制音频捕获。

你将使用的按钮是 Grove 按钮。这是一种可开启或关闭信号的数字传感器。可以将这些按钮配置为按下时发送高电平信号、未按下时发送低电平信号，也可以配置为按下时发送低电平信号、未按下时发送高电平信号。

如果你使用 ReSpeaker 2-Mics Pi HAT 作为麦克风，就不需要连接按钮，因为该扩展板已经自带按钮。请跳到下一节。

### 连接按钮

可以将按钮连接到 Grove Base HAT。

#### 任务 - 连接按钮

![一个 Grove 按钮](../../../../../translated_images/zh-CN/grove-button.a70cfbb809a85636.webp)

1. 将一根 Grove 电缆的一端插入按钮模块上的插座。电缆只能按一个方向插入。

1. 关闭 Raspberry Pi 电源后，将 Grove 电缆的另一端连接到标有 **D5** 的数字插座。该插座位于连接到 Pi 的 Grove Base HAT 上，是 GPIO 引脚旁那排插座中从左数第二个。

![连接到 D5 插座的 Grove 按钮](../../../../../translated_images/zh-CN/pi-button.c7a1a4f55943341c.webp)

## 捕获音频

你可以使用 Python 代码从麦克风捕获音频。

### 任务 - 捕获音频

1. 启动 Pi 并等待其完成启动

1. 直接在 Pi 上启动 VS Code，或通过 Remote SSH 扩展进行连接。

1. PyAudio Pip 包提供了录制和播放音频的函数。该包依赖一些音频库，因此需要先安装这些库。在终端中运行以下命令进行安装：

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. 安装 PyAudio Pip 包。

    ```sh
    pip3 install pyaudio
    ```

1. 新建一个名为 `smart-timer` 的文件，并将其添加到此文件夹中。 `app.py` 。

1. 在此文件的顶部添加以下导入语句：

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    这会导入 `pyaudio` 模块、一些用于处理 wave 文件的标准 Python 模块，以及 `grove.factory` 模块，用于导入一个 `Factory` 来创建按钮类。

1. 在此下方添加代码来创建一个 Grove 按钮。

    如果你使用的是 ReSpeaker 2-Mics Pi HAT，请使用以下代码：

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    这会在端口 **D17**, 上创建一个按钮，该端口连接的是 ReSpeaker 2-Mics Pi HAT 上的按钮。此按钮设置为按下时发送低电平信号。

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    这会在端口 **D5** 上创建一个按钮，并将其设置为按下时发送高电平信号。

1. 在此下方创建一个 PyAudio 类实例来处理音频：

    ```python
    audio = pyaudio.PyAudio()
    ```

1. 声明麦克风和扬声器的硬件卡号。此号码就是你在本课前面运行 `arecord -l` 和 `aplay -l` 时找到的卡号。

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    将 `<microphone card number>` 替换为麦克风卡的编号。

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. 在此下方声明音频捕获和播放所用的采样率。根据所用硬件，你可能需要更改此值。

    ```python
    rate = 48000 #48KHz
    ```

    如果稍后运行此代码时出现采样率错误，请将此值更改为 `44100` 或 `16000`。值越高，声音质量越好。

1. 在此下方创建一个名为 `capture_audio`的新函数。调用此函数可从麦克风捕获音频：

    ```python
    def capture_audio():
    ```

1. 在此函数中添加以下代码来捕获音频：

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    此代码使用 PyAudio 对象打开一个音频输入流。该流会以 16KHz 的频率从麦克风捕获音频，并将其存入大小为 4096 字节的缓冲区。

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. 在此函数末尾添加以下代码：

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    此代码创建一个二进制缓冲区，并将捕获的所有音频以 [WAV 文件](https://wikipedia.org/wiki/WAV)的形式写入其中。这是一种将未压缩音频写入文件的标准方式。随后会返回此缓冲区。

1. 添加以下 `play_audio` 函数来播放音频缓冲区：

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    此函数会打开另一个音频流，这次是输出流，用于播放音频。它使用与输入流相同的设置。随后会将缓冲区作为 wave 文件打开，并以每块 4096 字节的方式写入输出流，从而播放音频。最后关闭该流。

1. 在 `capture_audio` 函数下方添加以下代码，使程序循环运行，直到按下按钮。按下按钮后，程序会捕获音频，然后播放音频。

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. 运行代码。按下按钮并对着麦克风说话。说完后松开按钮，即可听到录音。

    创建 PyAudio 实例时，可能会出现一些 ALSA 错误。这是因为 Pi 上针对你没有的音频设备进行了配置。你可以忽略这些错误。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    如果出现以下错误：

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    则将 `rate` 更改为 44100 或 16000。

> 💁 你可以在 [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) 文件夹中找到此代码。

😀 你的音频录制程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->