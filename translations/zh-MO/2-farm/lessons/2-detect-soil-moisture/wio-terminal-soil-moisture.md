# 測量土壤濕度 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加裝電容式土壤濕度感測器，並讀取其數值。

## 硬件

Wio Terminal 需要一個電容式土壤濕度感測器。

你將使用的感測器是 [電容式土壤濕度感測器](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)，它透過偵測土壤的電容來測量土壤濕度；電容會隨着土壤濕度的變化而改變。土壤濕度越高，電壓越低。

這是一個模擬感測器，因此要連接至 Wio Terminal 的模擬埠，並使用板載 ADC 將讀數轉換為 0 至 1,023 的數值。

### 連接土壤濕度感測器

Grove 土壤濕度感測器可連接至 Wio Terminal 上可配置的模擬/數碼埠。

#### 任務 - 連接土壤濕度感測器

連接土壤濕度感測器。

![一個 Grove 土壤濕度感測器](../../../../../translated_images/zh-MO/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. 將 Grove 線的一端插入土壤濕度感測器上的插座。插頭只能以一個方向插入。

1. 先將 Wio Terminal 從電腦或其他電源拔除，然後從螢幕方向看，將 Grove 線的另一端連接至 Wio Terminal 右側的 Grove 插座。這個插座距離電源按鈕最遠。

![已連接至右側插座的 Grove 土壤濕度感測器](../../../../../translated_images/zh-MO/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. 將土壤濕度感測器插入土壤中。感測器上有一條「最高位置線」——一條橫跨感測器的白線。將感測器插入至這條線，但不要超過此線。

![插在土壤中的 Grove 土壤濕度感測器](../../../../../translated_images/zh-MO/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. 現在可以將 Wio Terminal 連接至電腦。

## 編寫土壤濕度感測器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的土壤濕度感測器。

### 任務 - 為土壤濕度感測器編寫程式

為裝置編寫程式。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `soil-moisture-sensor`。在 `setup` 函式中加入程式碼，以設定序列埠。

    > ⚠️ 如有需要，可參閱 [專案 1 第 1 課中建立 PlatformIO 專案的指引](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 這個感測器沒有可用的程式庫，你可以改用內置的 Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) 函式讀取模擬埠。首先，將模擬埠設定為輸入，以便讀取其數值；請在 `setup` 函式中加入以下內容。

    ```cpp
    pinMode(A0, INPUT);
    ```

    這會將 `A0` 埠，即模擬/數碼埠，設定為可讀取電壓的輸入埠。

1. 在 `loop` 函式中加入以下內容，以讀取此埠的電壓：

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. 在這段程式碼下方加入以下程式碼，將數值輸出至序列埠：

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. 最後，在末尾加入 10 秒的延遲：

    ```cpp
    delay(10000);
    ```

1. 建置程式碼並上傳至 Wio Terminal。

    > ⚠️ 如有需要，可參閱 [專案 1 第 1 課中建立 PlatformIO 專案的指引](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上傳後，你可以透過序列監視器監察土壤濕度。向土壤加水，或將感測器從土壤中取出，看看數值如何變化。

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

    在上方的輸出範例中，你可以看到加水時電壓會下降。

> 💁 你可以在 [程式碼/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) 資料夾中找到這段程式碼。

😀 你的土壤濕度感測器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->