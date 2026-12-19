# 測量溫度 - Wio Terminal

在本課程的這個部分，您將在 Wio Terminal 上新增一個溫度感測器，並讀取溫度值。

## 硬體

Wio Terminal 需要一個溫度感測器。

您將使用的感測器是 [DHT11 濕度與溫度感測器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將 2 個感測器整合在同一個封裝中。這種感測器相當普遍，市面上有許多感測器會整合溫度、濕度，有時還有大氣壓力感測器。溫度感測器元件是一種負 (NTC) 熱敏電阻，也就是電阻會隨著溫度上升而降低的熱敏電阻。

這是一種數位感測器，因此內建 ADC，可產生包含溫度與濕度資料的數位訊號，供微控制器讀取。

### 連接溫度感測器

Grove 溫度感測器可連接至 Wio Terminal 的數位連接埠。

#### 任務 - 連接溫度感測器

連接溫度感測器。

![Grove 溫度感測器](../../../../../translated_images/zh-TW/grove-dht11.07f8eafceee17004.webp)

1. 將一端 Grove 纜線插入濕度與溫度感測器上的插座。纜線只能以一種方向插入。

1. 先將 Wio Terminal 從電腦或其他電源拔除，再將 Grove 纜線的另一端連接至 Wio Terminal 右側的 Grove 插座（正面朝向螢幕時）。這是距離電源按鈕最遠的插座。

![連接至右側插座的 Grove 溫度感測器](../../../../../translated_images/zh-TW/wio-temperature-sensor.2934928f38c7f79a.webp)

## 為溫度感測器撰寫程式

現在可以為 Wio Terminal 撰寫程式，以使用已連接的溫度感測器。

### 任務：為溫度感測器撰寫程式

為裝置撰寫程式。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案，並將此專案命名為 `temperature-sensor`。 `setup` 函式中加入程式碼，以設定序列埠。

    > ⚠️ 您可以參考 [專案 1、課程 1 中建立 PlatformIO 專案的說明（如有需要）](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 在專案的 `platformio.ini` 檔案中新增 Seeed Grove Humidity and Temperature sensor library 的程式庫相依項目：

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 您可以參考 [專案 1、課程 4 中將程式庫新增至 PlatformIO 專案的說明（如有需要）](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 在檔案頂端、現有內容下方加入以下 `#include` 指示詞： `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    這會匯入與感測器互動所需的檔案。該 `DHT.h` 標頭檔包含感測器本身的程式碼，而加入 `SPI.h` 標頭檔可確保編譯應用程式時會連結與感測器通訊所需的程式碼。

1. 在`setup` 函式之前，宣告 DHT 感測器：

    ```cpp
    DHT dht(D0, DHT11);
    ```

    這會宣告一個 `DHT` 類別的執行個體，用來管理 **D**igital **H**umidity 和 **T**emperature 感測器。它連接至連接埠 `D0`，也就是 Wio Terminal 右側的 Grove 插座。第二個參數會告訴程式所使用的感測器是 *DHT11* 感測器——您使用的程式庫也支援此感測器的其他型號。

1. 在 `setup` 函式中，加入設定序列連線的程式碼：

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 在 `setup` 函式結尾處，於最後一個 `delay`之後，加入啟動 DHT 感測器的呼叫：

    ```cpp
    dht.begin();
    ```

1. 在 `loop` 函式中，加入呼叫感測器並將溫度輸出至序列埠的程式碼：

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    這段程式碼會宣告一個包含 2 個浮點數的空陣列，並將此陣列傳入對 `readTempAndHumidity` 執行個體的 `DHT` 呼叫。此呼叫會將 2 個值填入陣列：濕度值放在陣列的第 0 個項目中 (請記得，C++ 陣列以 0 為起始索引，因此第 0 個項目就是陣列中的「第一個」項目)，而溫度值則放在第 1 個項目中。

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. 將程式碼建置並上傳至 Wio Terminal。

    > ⚠️ 您可以參考 [專案 1、課程 1 中建立 PlatformIO 專案的說明（如有需要）](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上傳後，您可以使用序列監控視窗監看溫度：

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 您可以在 [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) 資料夾中找到此程式碼。

😀 您的溫度感測器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->