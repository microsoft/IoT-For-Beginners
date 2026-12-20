# 設定 Wio Terminal 的麥克風和喇叭

在本課程的這部分，你會為 Wio Terminal 加上麥克風和喇叭。Wio Terminal 已內置麥克風，可用來擷取語音。

## 硬件

Wio Terminal 已內置麥克風，可用來擷取音訊以進行語音識別。

![Wio Terminal 上的麥克風](../../../../../translated_images/zh-HK/wio-mic.3f8c843dbe8ad917.webp)

如要加上喇叭，你可以使用 [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)。這是一塊外置電路板，內有 2 個 MEMS 麥克風，並設有喇叭接頭和耳機插孔。

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/zh-HK/respeaker.f5d19d1c6b14ab16.webp)

你需要接上耳機、配備 3.5 毫米插頭的喇叭，或配備 JST 接頭的喇叭，例如 [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

如要連接 ReSpeaker 2-Mics Pi Hat，你需要 40 條針對針 (亦稱為公對公) 跳線。

> 💁 如果你熟悉焊接，可以使用 [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) 來連接 ReSpeaker。

你亦需要一張 SD 卡來下載和播放音訊。Wio Terminal 只支援容量不超過 16GB 的 SD 卡，而且必須格式化為 FAT32 或 exFAT。

### 任務 - 連接 ReSpeaker Pi Hat

1. 關閉 Wio Terminal 電源後，使用跳線和 Wio Terminal 背面的 GPIO 插座，將 ReSpeaker 2-Mics Pi Hat 連接至 Wio Terminal：

    各針腳必須按以下方式連接：

    ![針腳示意圖](../../../../../translated_images/zh-HK/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. 將 ReSpeaker 和 Wio Terminal 的 GPIO 插座朝上，並把兩者放在左側。

1. 從 ReSpeaker GPIO 插座左上方的插座開始。用一條針對針跳線，連接 ReSpeaker 左上方的插座和 Wio Terminal 左上方的插座。

1. 沿着左側的 GPIO 插座逐一重複以上步驟。確保針腳已牢固插入。

    ![ReSpeaker 左側的針腳已連接至 Wio Terminal 左側針腳](../../../../../translated_images/zh-HK/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker 左側的針腳已連接至 Wio Terminal 左側針腳](../../../../../translated_images/zh-HK/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 如果你的跳線連成一束，請讓它們保持在一起，這樣更容易確保所有線材都按順序連接。

1. 使用 ReSpeaker 和 Wio Terminal 右側的 GPIO 插座重複以上步驟。這些線材需要繞過已連接好的線材。

    ![ReSpeaker 右側的針腳已連接至 Wio Terminal 右側針腳](../../../../../translated_images/zh-HK/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker 右側的針腳已連接至 Wio Terminal 右側針腳](../../../../../translated_images/zh-HK/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 如果你的跳線連成一束，請將它們分成兩束。讓兩束線材分別穿過現有線材的兩側。

    > 💁 你可以用膠紙把針腳固定成一組，避免連接時有針腳脫出。
    >
    > ![用膠紙固定的針腳](../../../../../translated_images/zh-HK/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. 你需要加上一個喇叭。

    * 如果你使用配有 JST 線的喇叭，請將它連接至 ReSpeaker 上的 JST 插座。

      ![透過 JST 線連接至 ReSpeaker 的喇叭](../../../../../translated_images/zh-HK/respeaker-jst-speaker.a441d177809df945.webp)

    * 如果你使用配有 3.5 毫米插頭的喇叭或耳機，請將它們插入 3.5 毫米插孔。

      ![透過 3.5 毫米插孔連接至 ReSpeaker 的喇叭](../../../../../translated_images/zh-HK/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### 任務 - 設定 SD 卡

1. 將 SD 卡連接至電腦；如果電腦沒有 SD 卡插槽，請使用外置讀卡器。

1. 使用電腦上合適的工具格式化 SD 卡，並確保使用 FAT32 或 exFAT 檔案系統

1. 將 SD 卡插入 Wio Terminal 左側、電源按鈕正下方的 SD 卡插槽。確保將卡完全插入，直至聽到卡入聲；你可能需要用薄工具或另一張 SD 卡協助將它推到底。

    ![將 SD 卡插入電源開關下方的 SD 卡插槽](../../../../../translated_images/zh-HK/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 如要退出 SD 卡，請稍微向內推一下，卡便會彈出。你需要使用薄工具，例如一字螺絲批或另一張 SD 卡。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->