# 測量土壤濕度 - Raspberry Pi

在本課程的這個部分，你會在 Raspberry Pi 上連接一個電容式土壤濕度感應器，並讀取其數值。

## 硬件

Raspberry Pi 需要一個電容式土壤濕度感應器。

你將使用的感應器是 [電容式土壤濕度感應器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它透過偵測土壤的電容來測量土壤濕度；電容會隨着土壤濕度變化而改變。土壤濕度增加時，電壓會下降。

這是模擬感應器，因此會使用模擬引腳，以及 Pi 上 Grove Base Hat 的 10 位元 ADC，將電壓轉換為 1 至 1,023 的數碼訊號。然後透過 I<sup>2</sup>C 經由 Pi 上的 GPIO 引腳傳送。

### 連接土壤濕度感應器

Grove 土壤濕度感應器可以連接至 Raspberry Pi。

#### 任務 - 連接土壤濕度感應器

連接土壤濕度感應器。

![Grove 土壤濕度感應器](../../../../../translated_images/zh-MO/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 線的一端插入土壤濕度感應器上的插座。插頭只有一個方向可以插入。

1. 在 Raspberry Pi 關機的情況下，將 Grove 線的另一端連接至標示為 **A0** 的模擬插座。此插座位於靠近 GPIO 引腳那排插座中，從右邊數第二個。

![連接至 A0 插座的 Grove 土壤濕度感應器](../../../../../translated_images/zh-MO/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. 將土壤濕度感應器插入泥土中。感應器上有一條「最高位置線」——一條橫跨感應器的白線。將感應器插入至該線的位置，但不要超過此線。

![插在泥土中的 Grove 土壤濕度感應器](../../../../../translated_images/zh-MO/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## 編寫土壤濕度感應器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的土壤濕度感應器。

### 任務 - 編寫土壤濕度感應器程式

為裝置編寫程式。

1. 啟動 Pi，並等待其完成開機

1. 在 Pi 上直接啟動 VS Code，或透過 Remote SSH 擴充功能連線。

    > ⚠️ 如有需要，你可以參閱 [nightlight 第 1 課中設定及啟動 VS Code 的指示](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. 在終端機中，於 `pi` 使用者主目錄中建立一個名為 `soil-moisture-sensor`的資料夾。請在此資料夾中建立一個名為 `app.py`.

1. 在 VS Code 中開啟此資料夾

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫：

    ```python
    import time
    from grove.adc import ADC
    ```

    此 `import time` 陳述式會匯入 `time` 模組，稍後會在此作業中使用。

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. 在下方加入以下程式碼，建立 `ADC` 類別的實例：

    ```python
    adc = ADC()
    ```

1. 加入一個無限迴圈，從 A0 引腳上的此 ADC 讀取數值，並將結果輸出至主控台。然後讓此迴圈在每次讀取之間休眠 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. 執行 Python 應用程式。你會在主控台看到土壤濕度讀數。向泥土加水，或將感應器從泥土中取出，觀察數值如何變化。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    在上方的範例輸出中，你可以看到加水時電壓下降。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) 資料夾中找到此程式碼。

😀 你的土壤濕度感應器程式成功運作！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->