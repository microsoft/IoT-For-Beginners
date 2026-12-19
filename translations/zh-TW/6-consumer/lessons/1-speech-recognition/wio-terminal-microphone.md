# 設定 Wio Terminal 的麥克風和喇叭

在本課程的這個部分，你將為 Wio Terminal 新增喇叭。Wio Terminal 已內建麥克風，可用來擷取語音。

## 硬體

Wio Terminal 已內建麥克風，可用來擷取音訊以進行語音辨識。

![Wio Terminal 上的麥克風](../../../../../translated_images/zh-TW/wio-mic.3f8c843dbe8ad917.webp)

若要新增喇叭，可以使用 [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)。這是一塊外接板，內含 2 個 MEMS 麥克風，以及喇叭接頭和耳機插孔。

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/zh-TW/respeaker.f5d19d1c6b14ab16.webp)

你需要另外準備耳機、附有 3.5 mm 插頭的喇叭，或是使用 JST 接頭的喇叭，例如 [單體封閉式喇叭 - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

若要連接 ReSpeaker 2-Mics Pi Hat，你需要 40 條針對針 (也稱為公對公) 跳線。

> 💁 如果你熟悉焊接，也可以使用 [適用於 Wio Terminal 的 40 針 Raspberry Pi Hat 轉接板](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) 來連接 ReSpeaker。

你也需要一張 SD 卡，用來下載和播放音訊。Wio Terminal 僅支援容量不超過 16GB 的 SD 卡，且必須格式化為 FAT32 或 exFAT。

### 任務 - 連接 ReSpeaker Pi Hat

1. 關閉 Wio Terminal 電源後，使用跳線和 Wio Terminal 背面的 GPIO 插座，將 ReSpeaker 2-Mics Pi Hat 連接到 Wio Terminal：

    針腳需要按照以下方式連接：

    ![針腳配置圖](../../../../../translated_images/zh-TW/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. 將 ReSpeaker 和 Wio Terminal 擺放成 GPIO 插座朝上，且位於左側。

1. 從 ReSpeaker GPIO 插座左上方的插座開始。使用一條針對針跳線，將 ReSpeaker 左上方的插座連接到 Wio Terminal 左上方的插座。

1. 沿著左側的 GPIO 插座一路向下重複此步驟。確認針腳已牢固插入。

    ![ReSpeaker 左側的針腳已連接到 Wio Terminal 左側針腳](../../../../../translated_images/zh-TW/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker 左側的針腳已連接到 Wio Terminal 左側針腳](../../../../../translated_images/zh-TW/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 如果你的跳線連成一束，請讓它們保持成束，這樣更容易確保所有線都依序連接。

1. 使用 ReSpeaker 和 Wio Terminal 右側的 GPIO 插座重複此步驟。這些跳線需要繞過已經接好的跳線。

    ![ReSpeaker 右側的針腳已連接到 Wio Terminal 右側針腳](../../../../../translated_images/zh-TW/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker 右側的針腳已連接到 Wio Terminal 右側針腳](../../../../../translated_images/zh-TW/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 如果你的跳線連成一束，請將它們分成兩束，分別從既有跳線的兩側穿過。

    > 💁 你可以使用膠帶將針腳固定成一組，避免連接時針腳脫落。
    >
    > ![用膠帶固定的針腳](../../../../../translated_images/zh-TW/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. 你需要新增一個喇叭。

    * 如果你使用的是附有 JST 纜線的喇叭，請將它連接到 ReSpeaker 上的 JST 連接埠。

      ![使用 JST 纜線連接到 ReSpeaker 的喇叭](../../../../../translated_images/zh-TW/respeaker-jst-speaker.a441d177809df945.webp)

    * 如果你使用的是附有 3.5 mm 插頭的喇叭或耳機，請將它們插入 3.5 mm 插孔。

      ![透過 3.5 mm 插孔連接到 ReSpeaker 的喇叭](../../../../../translated_images/zh-TW/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### 任務 - 設定 SD 卡

1. 將 SD 卡連接到電腦；如果電腦沒有 SD 卡插槽，請使用外接讀卡機。

1. 使用電腦上適用的工具格式化 SD 卡，並確認使用 FAT32 或 exFAT 檔案系統。

1. 將 SD 卡插入 Wio Terminal 左側、電源按鈕正下方的 SD 卡插槽。確認將卡片完全插入，直到聽見卡入的聲音；你可能需要使用細長工具或另一張 SD 卡，將它推到底。

    ![將 SD 卡插入電源開關下方的 SD 卡插槽](../../../../../translated_images/zh-TW/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 若要退出 SD 卡，請稍微將它往內推，卡片就會彈出。你需要使用細長工具，例如一字螺絲起子或另一張 SD 卡。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->