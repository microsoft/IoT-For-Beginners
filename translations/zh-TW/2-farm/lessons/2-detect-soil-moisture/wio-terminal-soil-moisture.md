# 測量土壤濕度 - Wio Terminal

在本課程的這個部分中，您將在 Wio Terminal 上新增一個電容式土壤濕度感測器，並讀取其數值。

## 硬體

Wio Terminal 需要一個電容式土壤濕度感測器。

您將使用的感測器是 [電容式土壤濕度感測器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它會透過偵測土壤的電容來測量土壤濕度。電容是土壤的一種特性，會隨著土壤濕度變化。土壤濕度增加時，電壓會降低。

這是類比感測器，因此要連接到 Wio Terminal 的類比接腳，並使用內建的 ADC 將讀值轉換為 0 到 1,023 之間的數值。

### 連接土壤濕度感測器

Grove 土壤濕度感測器可以連接到 Wio Terminal 可設定的類比/數位連接埠。

#### 工作 - 連接土壤濕度感測器

連接土壤濕度感測器。

![Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 連接線的一端插入土壤濕度感測器上的插槽。插頭只能以一個方向插入。

1. 先拔除 Wio Terminal 與電腦或其他電源的連接，再將 Grove 連接線的另一端插入 Wio Terminal 右側的 Grove 插槽（面對螢幕時）。這個插槽距離電源按鈕最遠。

![連接至右側插槽的 Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 將土壤濕度感測器插入土壤中。感測器上有一條「最高位置線」——一條橫跨感測器的白線。將感測器插入土壤，但不要超過這條線。

![插入土壤中的 Grove 土壤濕度感測器](../../../../../translated_images/zh-TW/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. 現在可以將 Wio Terminal 連接到電腦。

## 編寫土壤濕度感測器程式

現在可以為 Wio Terminal 編寫程式，使用已連接的土壤濕度感測器。

### 工作 - 編寫土壤濕度感測器程式

為裝置編寫程式。

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `soil-moisture-sensor`。在 `setup` 函式中新增程式碼以設定序列埠。

    > ⚠️ 如有需要，請參考 [專案 1、課程 1 中建立 PlatformIO 專案的說明](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 這個感測器沒有專用的程式庫，您可以改用內建的 Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 函式從類比接腳讀取資料。首先，將類比接腳設定為輸入，讓程式可以讀取其數值；請在 `setup` 函式中加入以下程式碼。

    ```cpp
    pinMode(A0, INPUT);
    ```

    這會將 `A0` 接腳，也就是結合類比/數位功能的接腳，設定為輸入接腳，以便讀取電壓。

1. 在 `loop` 函式中加入以下程式碼，以讀取此接腳的電壓：

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. 在這段程式碼下方新增以下程式碼，將數值輸出到序列埠：

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 最後，在結尾加入 10 秒的延遲：

    ```cpp
    delay(10000);
    ```

1. 建置程式碼並上傳至 Wio Terminal。

    > ⚠️ 如有需要，請參考 [專案 1、課程 1 中建立 PlatformIO 專案的說明](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上傳完成後，您可以使用序列監控視窗監測土壤濕度。向土壤加一些水，或將感測器從土壤中取出，觀察數值變化。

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

    從上方的範例輸出可以看到，加入水後電壓會下降。

> 💁 您可以在 [code/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) 資料夾中找到這段程式碼。

😀 土壤濕度感測器程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->