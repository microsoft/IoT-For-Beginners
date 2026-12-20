# 配置麦克风和扬声器 - Wio Terminal

在本课的这一部分，你将为 Wio Terminal 添加扬声器。Wio Terminal 已内置麦克风，可用于采集语音。

## 硬件

Wio Terminal 已内置麦克风，可用于采集音频以进行语音识别。

![Wio Terminal 上的麦克风](../../../../../translated_images/zh-CN/wio-mic.3f8c843dbe8ad917.webp)

要添加扬声器，你可以使用 [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)。这是一块外接板，配有 2 个 MEMS 麦克风，以及一个扬声器接口和一个耳机插孔。

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/zh-CN/respeaker.f5d19d1c6b14ab16.webp)

你需要添加耳机、带 3.5 毫米插头的扬声器，或带 JST 接口的扬声器，例如 [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

要连接 ReSpeaker 2-Mics Pi Hat，你需要 40 根针针直连 (也称为公对公) 跳线。

> 💁 如果你熟悉焊接，可以使用 [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) 来连接 ReSpeaker。

你还需要一张 SD 卡，用于下载和播放音频。Wio Terminal 仅支持容量不超过 16GB 的 SD 卡，并且这些卡需要格式化为 FAT32 或 exFAT。

### 任务 - 连接 ReSpeaker Pi Hat

1. 关闭 Wio Terminal 电源后，使用跳线和 Wio Terminal 背面的 GPIO 插座，将 ReSpeaker 2-Mics Pi Hat 连接到 Wio Terminal：

    引脚需要按以下方式连接：

    ![引脚示意图](../../../../../translated_images/zh-CN/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. 将 ReSpeaker 和 Wio Terminal 放置好，使 GPIO 插座朝上并位于左侧。

1. 从 ReSpeaker 上 GPIO 插座左上角的插孔开始。用一根针针直连跳线，将 ReSpeaker 左上角的插孔连接到 Wio Terminal 左上角的插孔。

1. 沿着左侧的 GPIO 插座依次完成连接。确保引脚牢固插入。

    ![ReSpeaker 左侧引脚连接到 Wio Terminal 左侧引脚](../../../../../translated_images/zh-CN/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker 左侧引脚连接到 Wio Terminal 左侧引脚](../../../../../translated_images/zh-CN/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 如果你的跳线连成了排线，请将它们保持在一起——这样更容易确保按顺序连接所有线缆。

1. 使用 ReSpeaker 和 Wio Terminal 右侧的 GPIO 插座重复上述过程。这些线缆需要绕过已经接好的线缆。

    ![ReSpeaker 右侧引脚连接到 Wio Terminal 右侧引脚](../../../../../translated_images/zh-CN/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker 右侧引脚连接到 Wio Terminal 右侧引脚](../../../../../translated_images/zh-CN/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 如果你的跳线连成了排线，请将其分成两排。分别从现有线缆的两侧穿过。

    > 💁 你可以用胶带将引脚固定成一块，避免连接时引脚脱落。
    >
    > ![用胶带固定的引脚](../../../../../translated_images/zh-CN/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. 你需要添加一个扬声器。

    * 如果你使用的是带 JST 线缆的扬声器，请将其连接到 ReSpeaker 上的 JST 接口。

      ![通过 JST 线缆连接到 ReSpeaker 的扬声器](../../../../../translated_images/zh-CN/respeaker-jst-speaker.a441d177809df945.webp)

    * 如果你使用的是带 3.5 毫米插头的扬声器或耳机，请将其插入 3.5 毫米插孔。

      ![通过 3.5 毫米插孔连接到 ReSpeaker 的扬声器](../../../../../translated_images/zh-CN/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### 任务 - 设置 SD 卡

1. 将 SD 卡连接到电脑；如果电脑没有 SD 卡插槽，请使用外置读卡器。

1. 使用电脑上合适的工具格式化 SD 卡，并确保使用 FAT32 或 exFAT 文件系统。

1. 将 SD 卡插入 Wio Terminal 左侧、電源按钮正下方的 SD 卡插槽。确保将卡完全插入，直到听到卡入声——你可能需要使用细长工具或另一张 SD 卡将它推到底。

    ![将 SD 卡插入电源开关下方的 SD 卡插槽](../../../../../translated_images/zh-CN/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 要弹出 SD 卡，请稍微向里推一下，卡就会弹出。你需要使用细长工具来操作，例如一字螺丝刀或另一张 SD 卡。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->