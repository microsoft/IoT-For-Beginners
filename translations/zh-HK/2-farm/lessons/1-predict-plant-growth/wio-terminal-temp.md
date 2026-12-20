# 測量溫度 - Wio Terminal

在本課程的這部分，你會為 Wio Terminal 加入溫度感應器，並讀取溫度值。

## 硬件

Wio Terminal 需要一個溫度感應器。

你會使用的感應器是 [DHT11 濕度及溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將兩個感應器結合在同一個封裝內。這類感應器相當普遍，市面上有不少產品會結合溫度、濕度，有時還包括大氣壓力感應器。溫度感應器部分是一種負溫度係數 (NTC) 熱敏電阻，即電阻值會隨溫度上升而下降的熱敏電阻。

這是一個數碼感應器，因此內置 ADC，可產生包含溫度和濕度數據的數碼訊號，供微控制器讀取。

### 連接溫度感應器

Grove 溫度感應器可連接到 Wio Terminal 的數碼連接埠。

#### 任務 - 連接溫度感應器

連接溫度感應器。

![Grove 溫度感應器](../../../../../translated_images/zh-HK/grove-dht11.07f8eafceee17004.webp)

1. 將 Grove 線的一端插入濕度及溫度感應器的插座。插頭只有一個方向可以插入。

1. 先將 Wio Terminal 與電腦或其他電源斷開，再將 Grove 線的另一端連接到 Wio Terminal 右側的 Grove 插座（面向屏幕時）。這是距離電源按鈕最遠的插座。

![連接到右側插座的 Grove 溫度感應器](../../../../../translated_images/zh-HK/wio-temperature-sensor.2934928f38c7f79a.webp)

## 編寫溫度感應器程式

現在可以為 Wio Terminal 編寫程式，使用已連接的溫度感應器。

### 任務：編寫溫度感應器程式

為裝置編寫程式。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `temperature-sensor`。 `setup` 函數中加入程式碼以設定序列埠。

    > ⚠️ 如有需要，可參閱 [專案 1 第 1 課中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 在專案的 `platformio.ini` 檔案中加入 Seeed Grove 濕度及溫度感應器程式庫的程式庫相依項目：

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 如有需要，可參閱 [專案 1 第 4 課中將程式庫加入 PlatformIO 專案的指示](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 在檔案頂部，現有項目下方加入以下 `#include` 指示： `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    這會匯入與感應器互動所需的檔案。 `DHT.h` 標頭檔包含感應器本身的程式碼，而加入 `SPI.h` 標頭檔可確保編譯應用程式時，連結與感應器通訊所需的程式碼。

1. 函數之前，`setup` 宣告 DHT 感應器：

    ```cpp
    DHT dht(D0, DHT11);
    ```

    這會宣告一個 `DHT` 類別的實例，該類別負責管理 <strong>數</strong>碼 <strong>濕</strong>度及 <strong>溫</strong>度感應器。它連接到連接埠 `D0`，即 Wio Terminal 右側的 Grove 插座。第二個參數會告知程式所使用的感應器是 *DHT11* 感應器；你使用的程式庫亦支援這款感應器的其他型號。

1. 函數中，加入設定序列連線的程式碼： `setup` ：

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 函數結尾處，在最後一個 `setup` 之後，加入呼叫以啟動 DHT 感應器： `delay`。

    ```cpp
    dht.begin();
    ```

1. 函數中，加入呼叫感應器並將溫度輸出到序列埠的程式碼： `loop` ：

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

    這段程式碼會宣告一個包含 2 個浮點數的空陣列，並將它傳入對 `readTempAndHumidity` 的呼叫，對象是 `DHT` 實例。這個呼叫會將 2 個值填入陣列：濕度會存入陣列的第 0 個項目 (請記住，在 C++ 中陣列以 0 為起始索引，所以第 0 個項目就是陣列的「第一個」項目)，而溫度則會存入第 1 個項目。

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. 將程式碼建置並上載到 Wio Terminal。

    > ⚠️ 如有需要，可參閱 [專案 1 第 1 課中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上載後，你可以使用序列監視器監察溫度：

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

> 💁 你可以在 [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) 資料夾中找到這段程式碼。

😀 你的溫度感應器程式成功運作了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->