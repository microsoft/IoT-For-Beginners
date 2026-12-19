# 設定麥克風和喇叭 - Raspberry Pi

在本課程的這個部分，你將為 Raspberry Pi 加上麥克風和喇叭。

## 硬體

Raspberry Pi 需要麥克風。

Pi 沒有內建麥克風，因此你需要外接麥克風。可透過多種方式連接：

* USB 麥克風
* USB 耳機麥克風
* USB 一體式免持裝置
* USB 音訊轉接器和 3.5mm 插孔麥克風
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi 不支援所有藍牙麥克風，因此如果你使用藍牙麥克風或耳機，配對或擷取音訊時可能會遇到問題。

Raspberry Pi 配有 3.5mm 耳機插孔。你可以用它連接耳機、耳機麥克風或喇叭。你也可以透過以下方式連接喇叭：

* 透過螢幕或電視輸出的 HDMI 音訊
* USB 喇叭
* USB 耳機麥克風
* USB 一體式免持裝置
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 並透過 3.5mm 插孔或 JST 連接埠連接喇叭

## 連接並設定麥克風和喇叭

需要連接並設定麥克風和喇叭。

### 工作 - 連接並設定麥克風

1. 使用適當的方式連接麥克風。例如，透過其中一個 USB 連接埠連接。

1. 如果你使用 ReSpeaker 2-Mics Pi HAT，可以取下 Grove base hat，然後將 ReSpeaker hat 裝到原本的位置。

    ![裝有 ReSpeaker hat 的 Raspberry Pi](../../../../../translated_images/zh-TW/pi-respeaker-hat.f00fabe7dd039a93.webp)

    本課稍後會用到 Grove 按鈕，但這個 hat 已內建一個，因此不需要 Grove base hat。

    裝好 hat 後，你需要安裝一些驅動程式。請參閱 [Seeed 入門說明](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) 以取得驅動程式安裝說明。

    > ⚠️ 說明會使用 `git` 來複製存放庫。如果你的 Pi 尚未安裝 `git` ，可以執行以下命令進行安裝：
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. 在 Pi 上的終端機中，或透過 VS Code 和遠端 SSH 工作階段連線後，在終端機中執行以下命令，即可查看已連接麥克風的資訊：

    ```sh
    arecord -l
    ```

    你會看到已連接麥克風的清單。內容會類似如下：

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    假設你只有一支麥克風，應該只會看到一個項目。在 Linux 上設定麥克風可能很麻煩，因此最好只使用一支麥克風，並拔除其他麥克風。

    Note down the card number, as you will need this later. In the output above the card number is 1.

### 工作 - 連接並設定喇叭

1. 使用適當的方式連接喇叭。

1. 在 Pi 上的終端機中，或透過 VS Code 和遠端 SSH 工作階段連線後，在終端機中執行以下命令，即可查看已連接喇叭的資訊：

    ```sh
    aplay -l
    ```

    你會看到已連接喇叭的清單。內容會類似如下：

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

    你一定會看到 `card 0: Headphones` ，因為這是內建的耳機插孔。如果你另外連接了喇叭，例如 USB 喇叭，也會在此列出。

1. 如果你使用的是額外的喇叭，而不是連接到內建耳機插孔的喇叭或耳機，就需要將它設為預設裝置。請執行以下命令：

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    這會在 `nano`中開啟設定檔，這是一個終端機文字編輯器。使用鍵盤上的方向鍵向下捲動，直到找到以下這一行：

    ```output
    defaults.pcm.card 0
    ```

    將值從 `0` 變更為你想使用的音效卡編號；編號來自執行 `aplay -l`後顯示的清單。例如，上方的輸出中有第二張音效卡，名稱為 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`，編號為 1。若要使用這張音效卡，我會將該行改為：

    ```output
    defaults.pcm.card 1
    ```

    將此值設為適當的音效卡編號。你可以使用鍵盤上的方向鍵移至該數字，然後像編輯一般文字檔一樣刪除並輸入新的數字。

1. 按下 `Ctrl+x`即可儲存變更並關閉檔案。按下 `y` 儲存檔案，然後按下 `return` 選取檔案名稱。

### 工作 - 測試麥克風和喇叭

1. 執行以下命令，透過麥克風錄製 5 秒的音訊：

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    執行此命令時，對著麥克風發出聲音，例如說話、唱歌、打節奏口技、演奏樂器，或做任何你喜歡的事。

1. 5 秒後，錄音會停止。執行以下命令播放音訊：

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    你會聽到音訊透過喇叭播放。視需要調整喇叭的輸出音量。

1. 如果你需要調整內建麥克風連接埠的音量，或調整麥克風的增益，可以使用 `alsamixer` 工具。你可以在 [Linux alsamixer man page](https://linux.die.net/man/1/alsamixer)

1. 如果播放音訊時發生錯誤，請確認你在 `defaults.pcm.card` 中設定的音效卡 `alsa.conf` 檔案。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->