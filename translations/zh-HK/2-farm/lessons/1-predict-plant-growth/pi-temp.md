# 測量溫度 - Raspberry Pi

在本課程的這部分，你會為 Raspberry Pi 加入一個溫度感應器。

## 硬件

你會使用的感應器是 [DHT11 濕度及溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將兩個感應器結合在同一個封裝內。這類感應器相當普遍，市面上有不少商用感應器會結合溫度、濕度，有時還包括大氣壓力。溫度感應器部分是負溫度係數 (NTC) 熱敏電阻，即一種電阻值會隨溫度上升而下降的熱敏電阻。

這是數碼感應器，因此內置 ADC，可產生包含溫度和濕度數據的數碼訊號，供微控制器讀取。

### 連接溫度感應器

Grove 溫度感應器可以連接到 Raspberry Pi。

#### 任務

連接溫度感應器

![Grove 溫度感應器](../../../../../translated_images/zh-HK/grove-dht11.07f8eafceee17004.webp)

1. 將 Grove 線的一端插入濕度及溫度感應器上的插座。插頭只能以一個方向插入。

1. 在 Raspberry Pi 關機的狀態下，將 Grove 線的另一端連接到標示為 **D5** 的數碼插座。這個插座是連接到 Pi 的 Grove Base Hat 上，GPIO 針腳旁邊一排插座中由左數第二個。

![連接到插座 A0 的 Grove 溫度感應器](../../../../../translated_images/zh-HK/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 編寫溫度感應器程式

現在可以編寫程式，使用已連接的溫度感應器。

### 任務

編寫裝置程式。

1. 啟動 Pi，並等待它完成開機

1. 在 Pi 上直接啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，你可以參閱 [第 1 課中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者的主目錄內建立一個名為 `temperature-sensor`的資料夾。在此資料夾中建立一個名為 `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. 在 VS Code 中開啟此資料夾

1. 要使用溫度及濕度感應器，需要安裝另一個 Pip 套件。在 VS Code 的終端機中執行以下指令，在 Pi 上安裝此 Pip 套件：

    ```sh
    pip3 install seeed-python-dht
    ```

1. 將以下程式碼加入 `app.py` 檔案，以匯入所需的程式庫：

    ```python
    import time
    from seeed_dht import DHT
    ```

    此 `from seeed_dht import DHT` 陳述式會從 `DHT` 匯入感應器類別，以便與來自 `seeed_dht` 模組的 Grove 溫度感應器互動。

1. 在上述程式碼後加入以下程式碼，建立管理溫度感應器的類別實例：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告一個 `DHT` 類別的實例，用來管理 **D**（數碼） **H**（濕度）及 **T**（溫度）感應器。第一個參數會告訴程式碼，所使用的感應器是 *DHT11* 感應器——你使用的程式庫亦支援此感應器的其他型號。第二個參數會告訴程式碼，感應器連接到 Grove Base Hat 上的數碼埠 `D5` 。

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在上述程式碼後加入無限迴圈，讀取溫度感應器的數值並將其輸出到主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    呼叫 `sensor.read()` 會傳回由濕度及溫度組成的元組。你只需要溫度值，因此會忽略濕度。之後會將溫度值輸出到主控台。

1. 在 `loop` 的結尾加入十秒鐘的短暫休眠，因為毋須持續檢查溫度。休眠可降低裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在 VS Code 終端機中執行以下指令，啟動你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    你應該會看到溫度數值輸出到主控台。你可以用拇指按住感應器，或用風扇等方法令感應器變暖，看看數值如何變化：

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 你可以在 [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) 資料夾中找到此程式碼。

😀 你的溫度感應器程式成功運作了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->