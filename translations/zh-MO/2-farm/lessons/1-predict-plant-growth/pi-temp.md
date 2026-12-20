# 測量溫度 - Raspberry Pi

在本課程的這部分，您會在 Raspberry Pi 上新增一個溫度感應器。

## 硬件

您將使用的感應器是 [DHT11 濕度及溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將兩個感應器組合在同一個封裝內。這類感應器相當普及，市面上有不少感應器會結合溫度、濕度，有時還會測量大氣壓力。溫度感應器元件是一個負溫度係數 (NTC) 熱敏電阻，即電阻會隨溫度上升而下降的熱敏電阻。

這是一個數碼感應器，因此內置 ADC，可產生包含溫度和濕度資料的數碼訊號，供微控制器讀取。

### 連接溫度感應器

Grove 溫度感應器可連接至 Raspberry Pi。

#### 任務

連接溫度感應器

![Grove 溫度感應器](../../../../../translated_images/zh-MO/grove-dht11.07f8eafceee17004.webp)

1. 將 Grove 線的一端插入濕度及溫度感應器上的插座。它只有一個方向可以插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 線的另一端連接至標示為 **D5** 的數碼插座，該插座位於連接至 Pi 的 Grove Base Hat 上。這個插座是 GPIO 針腳旁邊那排插座中，從左數第二個。

![連接至插座 A0 的 Grove 溫度感應器](../../../../../translated_images/zh-MO/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 編寫溫度感應器程式

現在可以編寫程式，使用已連接的溫度感應器。

### 任務

為裝置編寫程式。

1. 啟動 Pi，並等待它完成開機

1. 在 Pi 上直接啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，請參閱 [第 1 課中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者的主目錄建立一個名為 `temperature-sensor`的資料夾。在此資料夾中建立一個名為 `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. 在 VS Code 中開啟此資料夾

1. 要使用溫度及濕度感應器，必須安裝額外的 Pip 套件。在 VS Code 的終端機中執行以下指令，在 Pi 上安裝此 Pip 套件：

    ```sh
    pip3 install seeed-python-dht
    ```

1. 將以下程式碼加入 `app.py` 檔案，以匯入所需的程式庫：

    ```python
    import time
    from seeed_dht import DHT
    ```

    此 `from seeed_dht import DHT` 陳述式會匯入 `DHT` 感應器類別，以透過 `seeed_dht` 模組與 Grove 溫度感應器互動。

1. 在上述程式碼後加入以下程式碼，以建立一個管理溫度感應器的類別實例：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告一個 `DHT` 類別的實例，用來管理 <strong>D</strong>碼 <strong>H</strong>濕度及 <strong>T</strong>感應器。第一個參數會告知程式所使用的感應器是 *DHT11* 感應器——您使用的程式庫亦支援此感應器的其他型號。第二個參數會告知程式感應器連接至 Grove Base Hat 上的數碼端口 `D5` 。

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在上述程式碼後加入一個無限迴圈，以讀取溫度感應器的數值並將其輸出至主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    對 `sensor.read()` 的呼叫會傳回一個由濕度及溫度組成的元組。您只需要溫度數值，因此會忽略濕度。然後，溫度數值會輸出至主控台。

1. 在 `loop` 結尾加入短暫的十秒休眠，因為毋須持續檢查溫度。休眠可降低裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在 VS Code 終端機中執行以下指令，執行您的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    您應該會看到溫度數值輸出至主控台。可用一些方法讓感應器變暖，例如用拇指按住感應器，或使用風扇，觀察數值如何變化：

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 您可在 [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) 資料夾中找到此程式碼。

😀 您的溫度感應器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->