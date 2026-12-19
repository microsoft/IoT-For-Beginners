# 設定麥克風和揚聲器 - Raspberry Pi

在本課程的這部分，你會為 Raspberry Pi 加上麥克風和揚聲器。

## 硬件

Raspberry Pi 需要一個麥克風。

Pi 沒有內置麥克風，你需要另外接上外置麥克風。你可以透過多種方式連接：

* USB 麥克風
* USB 耳機麥克風
* USB 一體式會議電話
* USB 音效轉接器和帶有 3.5 毫米插頭的麥克風
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Raspberry Pi 並不支援所有藍牙麥克風，因此如果你有藍牙麥克風或耳機，配對或擷取音訊時可能會遇到問題。

Raspberry Pi 配備 3.5 毫米耳機插孔。你可以用它連接耳機、耳機麥克風或揚聲器。你也可以透過以下方式連接揚聲器：

* 透過顯示器或電視輸出的 HDMI 音訊
* USB 揚聲器
* USB 耳機麥克風
* USB 一體式會議電話
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) 並連接揚聲器，可使用 3.5 毫米插孔或 JST 連接埠

## 連接並設定麥克風和揚聲器

麥克風和揚聲器需要連接並完成設定。

### 任務 - 連接並設定麥克風

1. 使用合適的方式連接麥克風。例如，透過其中一個 USB 連接埠連接。

1. 如果你使用 ReSpeaker 2-Mics Pi HAT，可以取下 Grove base hat，然後將 ReSpeaker hat 裝在它原來的位置。

    ![裝有 ReSpeaker hat 的 Raspberry Pi](../../../../../translated_images/zh-MO/pi-respeaker-hat.f00fabe7dd039a93.webp)

    你稍後會在本課程中用到 Grove 按鈕，不過這個 hat 已內置按鈕，因此不需要 Grove base hat。

    裝好 hat 後，你需要安裝一些驅動程式。請參閱 [Seeed 入門指南](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) 以了解驅動程式的安裝指示。

    > ⚠️ 指示會使用 `git` 來複製儲存庫。如果你的 Pi 上沒有安裝 `git` ，可以執行以下指令來安裝：
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. 在 Pi 上的終端機，或透過 VS Code 和遠端 SSH 工作階段連線的終端機中執行以下指令，以查看已連接麥克風的資訊：

    ```sh
    arecord -l
    ```

    你會看到已連接麥克風的清單，內容大致如下：

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    假設你只有一個麥克風，清單中應該只會顯示一項。在 Linux 上設定麥克風可能比較麻煩，因此最簡單的方法是只使用一個麥克風，並拔掉其他麥克風。

    Note down the card number, as you will need this later. In the output above the card number is 1.

### 任務 - 連接並設定揚聲器

1. 使用合適的方式連接揚聲器。

1. 在 Pi 上的終端機，或透過 VS Code 和遠端 SSH 工作階段連線的終端機中執行以下指令，以查看已連接揚聲器的資訊：

    ```sh
    aplay -l
    ```

    你會看到已連接揚聲器的清單，內容大致如下：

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

    你一定會看到 `card 0: Headphones` ，因為這是內置的耳機插孔。如果你另外接上了揚聲器，例如 USB 揚聲器，清單中也會顯示它。

1. 如果你使用的是額外的揚聲器，而不是連接到內置耳機插孔的揚聲器或耳機，就需要將它設為預設裝置。請執行以下指令：

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    這會在 `nano`中開啟設定檔；這是一個以終端機為基礎的文字編輯器。使用鍵盤上的方向鍵向下捲動，直至找到以下一行：

    ```output
    defaults.pcm.card 0
    ```

    將值從 `0` 改為你想使用的聲卡編號；該編號來自呼叫 `aplay -l`後顯示的清單。例如，上面的輸出中有一個名為 `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`的第二張聲卡，編號為 1。要使用它，我會將該行改為：

    ```output
    defaults.pcm.card 1
    ```

    將此值設為適當的聲卡編號。你可以使用鍵盤上的方向鍵移至該編號，然後像編輯一般文字檔一樣，刪除舊編號並輸入新編號。

1. 按下 `Ctrl+x`儲存變更並關閉檔案。按 `y` 儲存檔案，然後按 `return` 選擇檔案名稱。

### 任務 - 測試麥克風和揚聲器

1. 執行以下指令，透過麥克風錄製 5 秒音訊：

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    執行此指令期間，請對着麥克風發出聲音，例如說話、唱歌、打節拍、演奏樂器，或做任何你喜歡的事。

1. 5 秒後，錄音會停止。執行以下指令播放音訊：

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    你會聽到音訊透過揚聲器播放。請按需要調整揚聲器的輸出音量。

1. 如果你需要調整內置麥克風連接埠的音量，或調整麥克風的增益，可以使用 `alsamixer` 工具。你可以在以下頁面閱讀更多有關此工具的資料： [Linux alsamixer 手冊頁](https://linux.die.net/man/1/alsamixer)

1. 如果播放音訊時出現錯誤，請檢查你設定為 `defaults.pcm.card` 的聲卡是否在 `alsa.conf` 檔案中。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->