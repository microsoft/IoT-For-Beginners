# 測量土壤濕度 - Raspberry Pi

在本課程的這個部分，你將在 Raspberry Pi 上安裝電容式土壤濕度感測器，並讀取感測器的數值。

## 硬體

Raspberry Pi 需要一個電容式土壤濕度感測器。

你將使用的感測器是 [電容式土壤濕度感測器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它會透過偵測土壤的電容來測量土壤濕度；土壤濕度改變時，電容也會跟著改變。土壤濕度越高，電壓越低。

這是類比感測器，因此會使用類比接腳，並透過 Pi 上 Grove Base Hat 的 10 位元 ADC，將電壓轉換為 1-1,023 的數位訊號。接著會透過 Pi 的 GPIO 接腳，經由 I<sup>2</sup>C 傳送。

### 連接土壤濕度感測器

Grove 土壤濕度感測器可以連接到 Raspberry Pi。

#### 任務 - 連接土壤濕度感測器

連接土壤濕度感測器。

![Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 連接線的一端插入土壤濕度感測器上的插槽。插頭只有一個方向可以插入。

1. 在 Raspberry Pi 關機的狀態下，將 Grove 連接線的另一端連接到 **A0** Pi 上 Grove Base Hat 標示為 A0 的類比插槽。這個插槽位於 GPIO 接腳旁一排插槽中，從右邊數來第二個。

![連接到 A0 插槽的 Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 將土壤濕度感測器插入土壤中。感測器上有一條「最高位置線」——橫跨感測器的白線。將感測器插入土壤，直到這條線為止，但不要超過。

![插入土壤中的 Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 程式化土壤濕度感測器

現在可以編寫程式，使用已連接的土壤濕度感測器。

### 任務 - 程式化土壤濕度感測器

為裝置編寫程式。

1. 開啟 Pi 電源並等待它啟動

1. 在 Pi 上直接啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，你可以參考 [nightlight - 第 1 課中設定及啟動 VS Code 的說明](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者的家目錄中建立一個名為 `soil-moisture-sensor`的資料夾。在此資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟此資料夾

1. 在 `app.py` 檔案中加入以下程式碼，以匯入一些必要的程式庫：

    ```python
    import time
    from grove.adc import ADC
    ```

    此 `import time` 陳述式會從 Grove Python 程式庫匯入 `time` 模組，稍後會在此作業中使用。

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 在下方加入以下程式碼，建立 `ADC` 類別的執行個體：

    ```python
    adc = ADC()
    ```

1. 加入一個無限迴圈，從 A0 接腳讀取此 ADC 的數值，並將結果輸出到主控台。接著可以讓迴圈在每次讀取之間休眠 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. 執行 Python 應用程式。你會看到土壤濕度測量值輸出到主控台。往土壤中加一些水，或將感測器從土壤中取出，觀察數值變化。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    在上方的輸出範例中，你可以看到加水時電壓會下降。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) 資料夾中找到這段程式碼。

😀 你的土壤濕度感測器程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->