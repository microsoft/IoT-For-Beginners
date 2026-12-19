# 量度土壤濕度 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加入電容式土壤濕度感應器，並讀取它傳回的數值。

## 硬件

Wio Terminal 需要一個電容式土壤濕度感應器。

你將會使用的感應器是 [電容式土壤濕度感應器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它會透過偵測土壤的電容來量度土壤濕度；電容會隨着土壤濕度改變。土壤濕度增加時，電壓會下降。

這是模擬感應器，因此要連接至 Wio Terminal 的模擬引腳，並使用內置 ADC 將讀數轉換為 0 至 1,023 之間的數值。

### 連接土壤濕度感應器

Grove 土壤濕度感應器可連接至 Wio Terminal 上可配置的模擬/／數碼連接埠。

#### 任務 - 連接土壤濕度感應器

連接土壤濕度感應器。

![Grove 土壤濕度感應器](../../../../../translated_images/zh-HK/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 線的一端插入土壤濕度感應器上的插座。插頭只有一個方向可以插入。

1. 確保 Wio Terminal 沒有連接至電腦或其他電源，然後將 Grove 線的另一端連接至 Wio Terminal 右側的 Grove 插座（面向屏幕時）。這是距離電源按鈕最遠的插座。

![連接至右側插座的 Grove 土壤濕度感應器](../../../../../translated_images/zh-HK/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 將土壤濕度感應器插入土壤。感應器上有一條「最高位置線」——即橫跨感應器的白線。插入感應器時，請勿超過這條線。

![插在土壤中的 Grove 土壤濕度感應器](../../../../../translated_images/zh-HK/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. 現在可以將 Wio Terminal 連接至電腦。

## 編寫土壤濕度感應器程式

現在可以編寫程式，讓 Wio Terminal 使用已連接的土壤濕度感應器。

### 任務 - 編寫土壤濕度感應器程式

為裝置編寫程式。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `soil-moisture-sensor`。在 `setup` 函數中加入程式碼，以設定序列埠。

    > ⚠️ 如有需要，請參考 [專案 1 課程 1 中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 這個感應器沒有對應的程式庫，因此你可以使用內置的 Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 函數從模擬引腳讀取資料。首先，將以下內容加入 `setup` 函數，以設定模擬引腳為輸入，從而讀取其數值。

    ```cpp
    pinMode(A0, INPUT);
    ```

    這會將 `A0` 引腳（結合了模擬/及數碼功能的引腳）設定為輸入引腳，以便讀取電壓。

1. 在 `loop` 函數中加入以下內容，以讀取此引腳的電壓：

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. 在這段程式碼下方，加入以下程式碼，將數值輸出至序列埠：

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 最後，在程式碼結尾加入 10 秒的延遲：

    ```cpp
    delay(10000);
    ```

1. 建置程式碼，並上載至 Wio Terminal。

    > ⚠️ 如有需要，請參考 [專案 1 課程 1 中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上載完成後，你可以使用序列監視器監察土壤濕度。向土壤加水，或將感應器從土壤中取出，然後觀察數值如何變化。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    在上方的輸出範例中，你可以看到加水後電壓下降。

> 💁 你可以在 [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) 資料夾中找到這段程式碼。

😀 土壤濕度感應器程式成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->