# 設定麥克風和喇叭 - Raspberry Pi

在本課程的這部分，你會為 Raspberry Pi 加入麥克風和喇叭。

## 硬件

Raspberry Pi 需要麥克風。

Pi 沒有內置麥克風，你需要另接外置麥克風。可以透過多種方式連接：

* USB 麥克風
* USB 耳機
* USB 一體式免提電話
* USB 音效轉接器及配備 3.5mm 插頭的麥克風
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi 並非支援所有藍牙麥克風，因此如果你有藍牙麥克風或耳機，配對或擷取音訊時可能會遇到問題。

Raspberry Pi 配備 3.5mm 耳機插孔。你可以用它連接耳機、耳麥或喇叭。你亦可以透過以下方式連接喇叭：

* 透過螢幕或電視輸出的 HDMI 音訊
* USB 喇叭
* USB 耳機
* USB 一體式免提電話
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 並在其上連接喇叭，可使用 3.5mm 插孔或 JST 連接埠

## 連接並設定麥克風和喇叭

需要連接並設定麥克風和喇叭。

### 任務 - 連接並設定麥克風

1. 使用適當的方法連接麥克風。例如，將它連接到其中一個 USB 連接埠。

1. 如果你使用 ReSpeaker 2-Mics Pi HAT，可以拆下 Grove base hat，然後在原來的位置裝上 ReSpeaker hat。

    ![裝有 ReSpeaker hat 的 Raspberry Pi](../../../../../translated_images/zh-HK/pi-respeaker-hat.f00fabe7dd039a93.webp)

    你稍後會在本課程中用到 Grove 按鈕，不過這個 hat 已內置按鈕，因此不需要 Grove base hat。

    安裝好 hat 後，你需要安裝一些驅動程式。請參閱 [Seeed 入門指南](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) 以取得安裝驅動程式的指示。

    > ⚠️ 指示中會使用 `git` 來複製存放庫。如果你的 Pi 上沒有安裝 `git` ，可以執行以下指令來安裝：
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. 在 Pi 的終端機中，或透過 VS Code 和遠端 SSH 工作階段連線後，在終端機中執行以下指令，以查看已連接麥克風的資訊：

    ```sh
    arecord -l
    ```

    你會看到已連接麥克風的清單，內容大概如下：

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    假設你只有一支麥克風，清單中應該只會有一項。在 Linux 上設定麥克風可能比較麻煩，因此最好只使用一支麥克風，並拔除其他麥克風。

    Note down the card number, as you will need this later. In the output above the card number is 1.

### 任務 - 連接並設定喇叭

1. 使用適當的方法連接喇叭。

1. 在 Pi 的終端機中，或透過 VS Code 和遠端 SSH 工作階段連線後，在終端機中執行以下指令，以查看已連接喇叭的資訊：

    ```sh
    aplay -l
    ```

    你會看到已連接喇叭的清單，內容大概如下：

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

    你一定會看到 `card 0: Headphones` ，因為這是內置的耳機插孔。如果你另外連接了喇叭，例如 USB 喇叭，清單中亦會列出它。

1. 如果你使用的是額外的喇叭，而不是連接到內置耳機插孔的喇叭或耳機，就需要將它設定為預設裝置。請執行以下指令：

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    這會在 `nano`中開啟設定檔。它是一款以終端機為基礎的文字編輯器。使用鍵盤上的方向鍵向下捲動，直到找到以下一行：

    ```output
    defaults.pcm.card 0
    ```

    將值由 `0` 改為你想使用的聲卡編號，編號可在執行 `aplay -l`的結果清單中找到。例如，在上面的輸出中，還有一張名為 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`的聲卡，編號為 1。若要使用這張聲卡，我會將該行更新為：

    ```output
    defaults.pcm.card 1
    ```

    將此值設定為合適的聲卡編號。你可以用鍵盤上的方向鍵移至編號，然後像編輯一般文字檔一樣刪除並輸入新編號。

1. 按 `Ctrl+x`儲存變更並關閉檔案。按 `y` 儲存檔案，然後按 `return` 選擇檔案名稱。

### 任務 - 測試麥克風和喇叭

1. 執行以下指令，透過麥克風錄製 5 秒音訊：

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    執行此指令時，請對着麥克風發出聲音，例如說話、唱歌、用嘴打節拍、演奏樂器，或做任何你喜歡的事。

1. 5 秒後，錄音會停止。執行以下指令播放音訊：

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    你會聽到喇叭播放錄下的音訊。按需要調整喇叭的輸出音量。

1. 如果你需要調整內置麥克風連接埠的音量，或調整麥克風的增益，可以使用 `alsamixer` 工具。你可以在以下頁面閱讀更多有關此工具的資料： [Linux alsamixer 手冊頁](https://linux.die.net/man/1/alsamixer)

1. 如果播放音訊時出現錯誤，請檢查你設定為 `defaults.pcm.card` 的聲卡是否在 `alsa.conf` 檔案中。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->