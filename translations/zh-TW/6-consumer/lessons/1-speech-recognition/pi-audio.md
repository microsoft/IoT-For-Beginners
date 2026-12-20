# 擷取音訊 - Raspberry Pi

在本課程的這個部分，您將編寫程式碼，在 Raspberry Pi 上擷取音訊。音訊擷取會由按鈕控制。

## 硬體

Raspberry Pi 需要一個按鈕來控制音訊擷取。

您將使用的按鈕是 Grove 按鈕。這是一種可開啟或關閉訊號的數位感測器。您可以設定這些按鈕，讓按下時傳送高電位訊號、未按下時傳送低電位訊號；也可以設定成按下時傳送低電位訊號、未按下時傳送高電位訊號。

如果您使用 ReSpeaker 2-Mics Pi HAT 作為麥克風，就不需要另外連接按鈕，因為這款 HAT 已內建按鈕。請跳至下一個部分。

### 連接按鈕

可以將按鈕連接到 Grove Base HAT。

#### 任務 - 連接按鈕

![Grove 按鈕](../../../../../translated_images/zh-TW/grove-button.a70cfbb809a85636.webp)

1. 將 Grove 連接線的一端插入按鈕模組上的插座。連接線只能以一個方向插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 連接線的另一端接到標示為 **D5** 的數位插座，該插座位於連接到 Pi 的 Grove Base HAT 上。這個插座位於 GPIO 針腳旁那排插座中，從左數來是第二個。

![連接到 D5 插座的 Grove 按鈕](../../../../../translated_images/zh-TW/pi-button.c7a1a4f55943341c.webp)

## 擷取音訊

您可以使用 Python 程式碼從麥克風擷取音訊。

### 任務 - 擷取音訊

1. 啟動 Pi 並等待它完成開機

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

1. PyAudio Pip 套件提供錄製和播放音訊的函式。此套件依賴一些必須先安裝的音訊程式庫。請在終端機中執行以下命令來安裝這些程式庫：

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. 安裝 PyAudio Pip 套件。

    ```sh
    pip3 install pyaudio
    ```

1. 建立一個名為 `smart-timer` 的資料夾，並新增一個名為 `app.py` 的檔案至此資料夾。

1. 在此檔案頂端加入以下匯入項目：

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    這會匯入 `pyaudio` 模組、一些用來處理 wave 檔案的標準 Python 模組，以及用來匯入 `grove.factory` 的 `Factory` 模組，以建立按鈕類別。

1. 在這段程式碼下方，加入建立 Grove 按鈕的程式碼。

    如果您使用 ReSpeaker 2-Mics Pi HAT，請使用以下程式碼：

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    這會在連接埠 **D17**, 上建立一個按鈕；ReSpeaker 2-Mics Pi HAT 上的按鈕就是連接到這個連接埠。此按鈕設定為按下時傳送低電位訊號。

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    這會在連接埠 **D5** 上建立一個按鈕，並設定為按下時傳送高電位訊號。

1. 在這段程式碼下方，建立 PyAudio 類別的執行個體來處理音訊：

    ```python
    audio = pyaudio.PyAudio()
    ```

1. 宣告麥克風和喇叭的硬體卡號。這是您在本課程稍早執行 `arecord -l` 和 `aplay -l` 找到的卡號。

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    將 `<microphone card number>` 替換為麥克風的卡號。

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. 在這段程式碼下方，宣告音訊擷取和播放所使用的取樣率。您可能需要根據使用的硬體調整此值。

    ```python
    rate = 48000 #48KHz
    ```

    如果稍後執行此程式碼時遇到取樣率錯誤，請將此值改為 `44100` 或 `16000`。值越高，音質越好。

1. 在這段程式碼下方，建立一個名為 `capture_audio`的函式。此函式會用來從麥克風擷取音訊：

    ```python
    def capture_audio():
    ```

1. 在此函式中加入以下程式碼，以擷取音訊：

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

    此程式碼會使用 PyAudio 物件開啟音訊輸入串流。此串流會以 16KHz 從麥克風擷取音訊，並將資料分成大小為 4096 位元組的緩衝區。

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. 在此函式結尾加入以下程式碼：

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

    此程式碼會建立二進位緩衝區，並將所有擷取到的音訊以 [WAV 檔案](https://wikipedia.org/wiki/WAV)的格式寫入其中。這是將未壓縮音訊寫入檔案的標準方式。接著會傳回此緩衝區。

1. 加入以下 `play_audio` 函式，以播放音訊緩衝區：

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

    此函式會開啟另一個音訊串流，這次是輸出串流，用來播放音訊。它使用與輸入串流相同的設定。接著會將緩衝區以 wave 檔案的形式開啟，並以每次 4096 位元組的區塊寫入輸出串流來播放音訊。最後會關閉串流。

1. 在 `capture_audio` 函式下方加入以下程式碼，讓程式持續執行，直到按下按鈕。按下按鈕後，就會擷取音訊並播放。

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. 執行程式碼。按下按鈕並對著麥克風說話。說完後放開按鈕，就會聽到錄音內容。

    建立 PyAudio 執行個體時，您可能會看到一些 ALSA 錯誤。這是因為 Pi 上的音訊裝置設定包含了您沒有的裝置。您可以忽略這些錯誤。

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

> 💁 您可以在 [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) 資料夾中找到這段程式碼。

😀 您的音訊錄製程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->