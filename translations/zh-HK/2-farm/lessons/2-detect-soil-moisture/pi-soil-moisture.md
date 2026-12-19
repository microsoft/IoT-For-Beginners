# 測量土壤濕度 - Raspberry Pi

在本課程的這部分，你會在 Raspberry Pi 上加裝一個電容式土壤濕度感測器，並讀取它傳回的數值。

## 硬件

Raspberry Pi 需要一個電容式土壤濕度感測器。

你會使用的感測器是 [電容式土壤濕度感測器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它透過偵測土壤的電容來測量土壤濕度；電容這項特性會隨土壤濕度改變。土壤濕度越高，電壓越低。

這是類比感測器，因此會使用類比接腳，以及 Pi 上 Grove Base Hat 的 10 位元 ADC，將電壓轉換為 1 至 1,023 的數碼訊號。然後訊號會透過 I<sup>2</sup>²C，經由 Pi 上的 GPIO 接腳傳送。

### 連接土壤濕度感測器

Grove 土壤濕度感測器可以連接至 Raspberry Pi。

#### 任務 - 連接土壤濕度感測器

連接土壤濕度感測器。

![Grove 土壤濕度感測器](../../../../../translated_images/zh-HK/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 連接線的一端插入土壤濕度感測器的插座。連接線只有一個方向可以插入。

1. 在 Raspberry Pi 關機的情況下，將 Grove 連接線的另一端連接至標示為 **A0** 的類比插座，該插座位於連接到 Pi 的 Grove Base Hat 上。這個插座是 GPIO 接腳旁邊那一排插座中，從右邊數起第二個。

![連接至 A0 插座的 Grove 土壤濕度感測器](../../../../../translated_images/zh-HK/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 將土壤濕度感測器插入土壤中。感測器上有一條「最高位置線」——一條橫過感測器的白線。將感測器插入至這條線，但不要超過它。

![插在土壤中的 Grove 土壤濕度感測器](../../../../../translated_images/zh-HK/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 編寫土壤濕度感測器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的土壤濕度感測器。

### 任務 - 編寫土壤濕度感測器程式

為裝置編寫程式。

1. 開啟 Pi 電源，並等待它啟動

1. 直接在 Pi 上啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，你可以參考 [nightlight - lesson 1 中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者家目錄中建立一個名為 `soil-moisture-sensor`的新資料夾。在這個資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟這個資料夾

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫：

    ```python
    import time
    from grove.adc import ADC
    ```

    這個 `import time` 陳述式會從 Grove Python 程式庫匯入 `time` 模組，稍後會在這項作業中使用。

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 在下方加入以下程式碼，建立 `ADC` 類別的執行個體：

    ```python
    adc = ADC()
    ```

1. 加入一個無限迴圈，從 A0 接腳上的這個 ADC 讀取數值，並將結果寫到主控台。然後讓這個迴圈在每次讀取之間暫停 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. 執行 Python 應用程式。你會在主控台看到土壤濕度測量值。向土壤加水，或將感測器從土壤中取出，看看數值如何改變。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    在上面的輸出範例中，你可以看到加水後電壓下降。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) 資料夾中找到這段程式碼。

😀 你的土壤濕度感測器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->