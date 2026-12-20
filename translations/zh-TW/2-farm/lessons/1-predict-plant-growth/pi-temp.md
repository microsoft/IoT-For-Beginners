# 測量溫度 - Raspberry Pi

在本課程的這個部分，您將為 Raspberry Pi 加上溫度感測器。

## 硬體

您將使用的感測器是 [DHT11 濕度與溫度感測器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將 2 個感測器結合在同一個套件中。這類感測器相當普遍，市面上有許多感測器會結合溫度、濕度，有時還有大氣壓力。溫度感測器元件是負溫度係數 (NTC) 熱敏電阻，也就是電阻值會隨著溫度升高而降低的熱敏電阻。

這是數位感測器，因此內建 ADC，可產生包含溫度和濕度資料的數位訊號，供微控制器讀取。

### 連接溫度感測器

Grove 溫度感測器可以連接到 Raspberry Pi。

#### 任務

連接溫度感測器

![Grove 溫度感測器](../../../../../translated_images/zh-TW/grove-dht11.07f8eafceee17004.webp)

1. 將 Grove 纜線的一端插入濕度與溫度感測器上的插槽。纜線只有一種方向可以插入。

1. 先關閉 Raspberry Pi 電源，再將 Grove 纜線的另一端連接到 **D5** 標示的數位插槽。此插槽位於 GPIO 接腳旁邊那排插槽中，從左數來是第二個。

![連接到插槽 A0 的 Grove 溫度感測器](../../../../../translated_images/zh-TW/pi-temperature-sensor.3ff82fff672c8e56.webp)

## 編寫溫度感測器程式

現在可以編寫裝置程式，使用已連接的溫度感測器。

### 任務

為裝置編寫程式。

1. 開啟 Pi 電源，並等待它啟動

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，您可以參考 [第 1 課中設定及啟動 VS Code 的說明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者的家目錄中建立一個名為 `temperature-sensor`的資料夾。在此資料夾中建立一個名為 `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. 在 VS Code 中開啟此資料夾

1. 若要使用溫度和濕度感測器，必須安裝額外的 Pip 套件。在 VS Code 的終端機中執行以下命令，將此 Pip 套件安裝到 Pi 上：

    ```sh
    pip3 install seeed-python-dht
    ```

1. 將以下程式碼加入 `app.py` 檔案，以匯入所需的程式庫：

    ```python
    import time
    from seeed_dht import DHT
    ```

    此 `from seeed_dht import DHT` 陳述式會匯入 `DHT` 感測器類別，以便透過 `seeed_dht` 模組與 Grove 溫度感測器互動。

1. 在上述程式碼之後加入以下程式碼，建立一個管理溫度感測器的類別執行個體：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告一個 `DHT` 類別的執行個體，用來管理 **D**igital **H**umidity and **T**emperature 感測器。第一個參數會告訴程式碼，使用的感測器是 *DHT11* 感測器——您使用的程式庫也支援此感測器的其他型號。第二個參數會告訴程式碼，感測器連接到 Grove Base HAT 上的數位連接埠 `D5` 。

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在上述程式碼之後加入無限迴圈，以讀取溫度感測器的數值並將其列印到主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    呼叫 `sensor.read()` 會傳回由濕度和溫度組成的元組。您只需要溫度值，因此會忽略濕度。接著會將溫度值列印到主控台。

1. 在 `loop` 結尾加入短暫的十秒暫停，因為不需要持續檢查溫度。暫停可以降低裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在 VS Code 終端機中執行以下命令，啟動 Python 應用程式：

    ```sh
    python3 app.py
    ```

    您應該會看到溫度值輸出到主控台。可以用某種方式讓感測器變暖，例如用拇指按住感測器，或使用風扇，觀察數值變化：

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 您可以在 [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) 資料夾中找到這段程式碼。

😀 您的溫度感測器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->