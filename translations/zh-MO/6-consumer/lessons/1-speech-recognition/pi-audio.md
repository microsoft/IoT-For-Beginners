# 擷取音訊 - Raspberry Pi

在本部分課程中，你將編寫程式碼，在 Raspberry Pi 上擷取音訊。音訊擷取會由按鈕控制。

## 硬件

Raspberry Pi 需要一個按鈕來控制音訊擷取。

你將使用的按鈕是 Grove 按鈕。這是一種數碼感應器，可開啟或關閉訊號。這些按鈕可以設定為按下時傳送高電平訊號、未按下時傳送低電平訊號；亦可以設定為按下時傳送低電平訊號、未按下時傳送高電平訊號。

如果你使用 ReSpeaker 2-Mics Pi HAT 作為麥克風，便無需連接按鈕，因為這個 HAT 已內置按鈕。請跳至下一部分。

### 連接按鈕

按鈕可以連接到 Grove Base HAT。

#### 任務 - 連接按鈕

![Grove 按鈕](../../../../../translated_images/zh-MO/grove-button.a70cfbb809a85636.webp)

1. 將 Grove 連接線的一端插入按鈕模組上的插座。連接線只有一個方向可以插入。

1. 在 Raspberry Pi 電源關閉時，將 Grove 連接線的另一端連接到標記為 **D5** 的數碼插座。這個插座位於連接到 Pi 的 Grove Base HAT 上，靠近 GPIO 針腳的一排插座中，從左邊數第二個。

![連接到 D5 插座的 Grove 按鈕](../../../../../translated_images/zh-MO/pi-button.c7a1a4f55943341c.webp)

## 擷取音訊

你可以使用 Python 程式碼從麥克風擷取音訊。

### 任務 - 擷取音訊

1. 啟動 Pi，並等待它完成開機

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

1. PyAudio Pip 套件提供錄製和播放音訊的函式。此套件依賴一些必須先安裝的音訊程式庫。在終端機中執行以下指令以安裝這些程式庫：

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. 安裝 PyAudio Pip 套件。

    ```sh
    pip3 install pyaudio
    ```

1. 建立一個名為 `smart-timer` 的資料夾，並在該資料夾中新增一個名為 `app.py` 的檔案。

1. 在此檔案的開首加入以下匯入指令：

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    這會匯入 `pyaudio` 模組、一些用於處理 wave 檔案的標準 Python 模組，以及用來匯入 `grove.factory` 模組，並建立一個 `Factory` 按鈕類別。

1. 在這段程式碼下方，加入建立 Grove 按鈕的程式碼。

    如果你使用 ReSpeaker 2-Mics Pi HAT，請使用以下程式碼：

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    這會在連接埠 **D17**, 建立一個按鈕；按鈕連接到 ReSpeaker 2-Mics Pi HAT 的這個連接埠。此按鈕設定為按下時傳送低電平訊號。

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    這會在連接埠 **D5** 建立一個按鈕，並設定為按下時傳送高電平訊號。

1. 在這段程式碼下方，建立一個 PyAudio 類別的執行個體來處理音訊：

    ```python
    audio = pyaudio.PyAudio()
    ```

1. 宣告麥克風和揚聲器的硬件卡編號。這會是你在本課程較早部分執行 `arecord -l` 和 `aplay -l` 時找到的卡號。

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    將 `<microphone card number>` 替換為你的麥克風卡號。

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. 在這段程式碼下方，宣告音訊擷取和播放所用的取樣率。你可能需要視乎所使用的硬件而修改此值。

    ```python
    rate = 48000 #48KHz
    ```

    如果稍後執行此程式碼時出現取樣率錯誤，請將此值改為 `44100` 或 `16000`。數值越高，音質越好。

1. 在這段程式碼下方，建立一個名為 `capture_audio`的新函式。這個函式會用來從麥克風擷取音訊：

    ```python
    def capture_audio():
    ```

1. 在此函式內加入以下程式碼來擷取音訊：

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

    此程式碼會使用 PyAudio 物件開啟音訊輸入串流。此串流會以 16KHz 從麥克風擷取音訊，並將音訊分成大小為 4096 bytes 的緩衝區。

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. 在此函式的末尾加入以下程式碼：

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

    此程式碼會建立一個二進制緩衝區，並將所有擷取到的音訊以 [WAV 檔案](https://wikipedia.org/wiki/WAV)的形式寫入其中。這是將未壓縮音訊寫入檔案的標準方式。然後會傳回此緩衝區。

1. 加入以下 `play_audio` 函式以播放音訊緩衝區：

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

    此函式會開啟另一個音訊串流，這次是用於輸出音訊。它使用與輸入串流相同的設定。然後會將緩衝區作為 wave 檔案開啟，並以每次 4096 bytes 的區塊寫入輸出串流，從而播放音訊。之後會關閉串流。

1. 在 `capture_audio` 函式下方加入以下程式碼，讓程式持續執行，直至按下按鈕。按下按鈕後，程式會擷取音訊，然後播放音訊。

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. 執行程式碼。按下按鈕並對着麥克風說話。完成後放開按鈕，你便會聽到錄音。

    建立 PyAudio 執行個體時可能會出現一些 ALSA 錯誤。這是因為 Pi 上的音訊裝置設定包含了你沒有的裝置。你可以忽略這些錯誤。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    如果出現以下錯誤：

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    請將 `rate` 改為 44100 或 16000。

> 💁 你可以在 [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) 資料夾中找到此程式碼。

😀 你的音訊錄製程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->