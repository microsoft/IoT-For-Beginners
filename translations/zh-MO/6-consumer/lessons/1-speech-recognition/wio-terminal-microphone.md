# 設定 Wio Terminal 的麥克風和揚聲器

在本部分課程中，您將為 Wio Terminal 加裝揚聲器。Wio Terminal 已內置麥克風，可用來收錄語音。

## 硬件

Wio Terminal 已內置麥克風，可用來收錄音訊以進行語音識別。

![Wio Terminal 上的麥克風](../../../../../translated_images/zh-MO/wio-mic.3f8c843dbe8ad917.webp)

如要加裝揚聲器，可使用 [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)。這是一塊外置電路板，配有 2 個 MEMS 麥克風，以及揚聲器連接器和耳機插孔。

![ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/zh-MO/respeaker.f5d19d1c6b14ab16.webp)

您需要加裝耳機、配備 3.5 毫米插頭的揚聲器，或配備 JST 連接的揚聲器，例如 [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

要連接 ReSpeaker 2-Mics Pi Hat，您需要 40 條針對針 (亦稱為公對公) 跳線。

> 💁 如果您熟悉焊接，可以使用 [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) 來連接 ReSpeaker。

您亦需要一張 SD 卡來下載和播放音訊。Wio Terminal 只支援容量不超過 16GB 的 SD 卡，而且必須格式化為 FAT32 或 exFAT 格式。

### 任務 — 連接 ReSpeaker Pi Hat

1. 關閉 Wio Terminal 電源後，使用跳線和 Wio Terminal 背面的 GPIO 插座，將 ReSpeaker 2-Mics Pi Hat 連接至 Wio Terminal：

    各個針腳需按以下方式連接：

    ![針腳示意圖](../../../../../translated_images/zh-MO/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. 將 ReSpeaker 和 Wio Terminal 擺放好，令 GPIO 插座朝上，並位於左側。

1. 從 ReSpeaker 上 GPIO 插座左上方的插座開始。使用一條針對針跳線，連接 ReSpeaker 左上方的插座和 Wio Terminal 左上方的插座。

1. 沿着左側的 GPIO 插座一路向下重複以上步驟。確保針腳已穩固插入。

    ![ReSpeaker 左側針腳已連接至 Wio Terminal 左側針腳](../../../../../translated_images/zh-MO/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![ReSpeaker 左側針腳已連接至 Wio Terminal 左側針腳](../../../../../translated_images/zh-MO/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 如果您的跳線連成一排，請保持它們連在一起，這樣更容易確保所有跳線按順序連接。

1. 使用 ReSpeaker 和 Wio Terminal 右側的 GPIO 插座重複以上步驟。這些跳線需繞過已連接好的跳線。

    ![ReSpeaker 右側針腳已連接至 Wio Terminal 右側針腳](../../../../../translated_images/zh-MO/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![ReSpeaker 右側針腳已連接至 Wio Terminal 右側針腳](../../../../../translated_images/zh-MO/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 如果您的跳線連成一排，請將它們分成兩排，分別從現有跳線的兩側穿過。

    > 💁 您可以用膠紙將針腳固定成一組，避免連接時針腳脫出。
    >
    > ![用膠紙固定的針腳](../../../../../translated_images/zh-MO/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. 您需要加裝揚聲器。

    * 如果您使用配有 JST 線的揚聲器，請將它連接至 ReSpeaker 上的 JST 接口。

      ![透過 JST 線連接至 ReSpeaker 的揚聲器](../../../../../translated_images/zh-MO/respeaker-jst-speaker.a441d177809df945.webp)

    * 如果您使用配備 3.5 毫米插頭的揚聲器或耳機，請將它們插入 3.5 毫米插孔。

      ![透過 3.5 毫米插孔連接至 ReSpeaker 的揚聲器](../../../../../translated_images/zh-MO/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### 任務 — 設定 SD 卡

1. 將 SD 卡連接至電腦；如果電腦沒有 SD 卡插槽，請使用外置讀卡器。

1. 使用電腦上合適的工具格式化 SD 卡，並確保使用 FAT32 或 exFAT 檔案系統。

1. 將 SD 卡插入 Wio Terminal 左側、電源按鈕正下方的 SD 卡插槽。確保將卡完全插入，直到聽見卡入聲；您可能需要使用細小工具或另一張 SD 卡協助將它完全推入。

    ![將 SD 卡插入電源開關下方的 SD 卡插槽](../../../../../translated_images/zh-MO/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 如要退出 SD 卡，請稍微將卡推入，卡便會彈出。您需要使用扁頭螺絲批或另一張 SD 卡等細小工具來操作。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->