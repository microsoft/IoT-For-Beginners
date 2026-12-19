# 配置麦克风和扬声器 - Raspberry Pi

在本课程的这一部分，你将为 Raspberry Pi 添加麦克风和扬声器。

## 硬件

Raspberry Pi 需要麦克风。

Pi 没有内置麦克风，因此你需要添加一个外接麦克风。有多种方式可以做到这一点：

* USB 麦克风
* USB 耳机
* USB 一体式免提电话
* USB 音频适配器和带 3.5 毫米插头的麦克风
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi 并不支持所有蓝牙麦克风，因此如果你使用蓝牙麦克风或耳机，配对或采集音频时可能会遇到问题。

Raspberry Pi 配有 3.5 毫米耳机插孔。你可以用它连接耳机、耳麦或扬声器。你也可以通过以下方式添加扬声器：

* 通过显示器或电视输出 HDMI 音频
* USB 扬声器
* USB 耳机
* USB 一体式免提电话
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 并连接扬声器，可以接到 3.5 毫米插孔或 JST 端口

## 连接并配置麦克风和扬声器

需要连接并配置麦克风和扬声器。

### 任务 - 连接并配置麦克风

1. 使用合适的方式连接麦克风。例如，通过其中一个 USB 端口连接。

1. 如果使用 ReSpeaker 2-Mics Pi HAT，可以拆下 Grove base hat，然后将 ReSpeaker hat 安装到原来的位置。

    ![装有 ReSpeaker hat 的 Raspberry Pi](../../../../../translated_images/zh-CN/pi-respeaker-hat.f00fabe7dd039a93.webp)

    本课程稍后会用到 Grove 按钮，不过这个 hat 上已经内置了一个，因此不需要 Grove base hat。

    安装好 hat 后，需要安装一些驱动程序。请参阅 [Seeed 入门说明](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) 以获取驱动程序安装说明。

    > ⚠️ 这些说明使用 `git` 来克隆代码库。如果你的 Pi 上没有安装 `git` ，可以运行以下命令进行安装：
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. 在 Pi 上的终端中运行以下命令，或使用 VS Code 连接到远程 SSH 会话后运行，以查看已连接麦克风的信息：

    ```sh
    arecord -l
    ```

    你将看到已连接麦克风的列表。内容大致如下：

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    假设你只有一个麦克风，那么应该只会看到一个条目。在 Linux 上配置麦克风可能比较棘手，因此最简单的做法是只使用一个麦克风，并拔掉其他麦克风。

    Note down the card number, as you will need this later. In the output above the card number is 1.

### 任务 - 连接并配置扬声器

1. 使用合适的方式连接扬声器。

1. 在 Pi 上的终端中运行以下命令，或使用 VS Code 连接到远程 SSH 会话后运行，以查看已连接扬声器的信息：

    ```sh
    aplay -l
    ```

    你将看到已连接扬声器的列表。内容大致如下：

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    你总会看到 `card 0: Headphones` ，因为这是内置的耳机插孔。如果你添加了其他扬声器，例如 USB 扬声器，也会在此列出。

1. 如果你使用的是额外的扬声器，而不是连接到内置耳机插孔的扬声器或耳机，则需要将其设为默认设备。为此，请运行以下命令：

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    这会在 `nano`中打开一个配置文件，这是一个基于终端的文本编辑器。使用键盘上的箭头键向下滚动，直到找到以下这一行：

    ```output
    defaults.pcm.card 0
    ```

    将值从 `0` 改为你想使用的声卡编号，该编号来自调用 `aplay -l`后返回的列表。例如，在上面的输出中，第二个声卡名为 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`，编号为 1。要使用它，我会将这一行改为：

    ```output
    defaults.pcm.card 1
    ```

    将此值设为相应的声卡编号。你可以使用键盘上的箭头键移到该编号，然后像编辑普通文本文件一样删除并输入新编号。

1. 按下 `Ctrl+x`保存更改并关闭文件。按 `y` 保存文件，然后按 `return` 选择文件名。

### 任务 - 测试麦克风和扬声器

1. 运行以下命令，通过麦克风录制 5 秒音频：

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    命令运行期间，对着麦克风发出声音，例如说话、唱歌、打节拍、演奏乐器，或者做任何你喜欢的事情。

1. 5 秒后，录音会停止。运行以下命令播放音频：

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    你会听到扬声器播放录制的音频。根据需要调整扬声器的输出音量。

1. 如果需要调整内置麦克风端口的音量，或调整麦克风增益，可以使用 `alsamixer` 实用程序。你可以在 [Linux alsamixer 手册页](https://linux.die.net/man/1/alsamixer)

1. 如果播放音频时出错，请检查你设置为 `defaults.pcm.card` 的声卡是否正确，该设置位于 `alsa.conf` 文件中。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->