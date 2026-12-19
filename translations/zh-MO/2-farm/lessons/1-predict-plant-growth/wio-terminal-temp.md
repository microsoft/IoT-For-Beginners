# 量度溫度 - Wio Terminal

在本課程的這個部分，你會為 Wio Terminal 加上溫度感應器，並讀取溫度值。

## 硬件

Wio Terminal 需要一個溫度感應器。

你將使用的感應器是 [DHT11 濕度及溫度感應器](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)，它將兩個感應器結合在同一個封裝內。這類感應器相當普遍，市面上有不少產品會結合溫度、濕度，有時還有氣壓感應器。溫度感應器的元件是負溫度係數 (NTC) 熱敏電阻，也就是一種電阻值會隨溫度上升而下降的熱敏電阻。

這是一個數碼感應器，因此內置 ADC，可產生包含溫度及濕度數據的數碼訊號，供微控制器讀取。

### 連接溫度感應器

Grove 溫度感應器可以連接至 Wio Terminal 的數碼連接埠。

#### 任務 - 連接溫度感應器

連接溫度感應器。

![一個 Grove 溫度感應器](../../../../../translated_images/zh-MO/grove-dht11.07f8eafceee17004.webp)

1. 將一端 Grove 線插入濕度及溫度感應器上的插座。插頭只有一個方向可以插入。

1. 先將 Wio Terminal 與電腦或其他電源斷開，然後將 Grove 線的另一端連接至 Wio Terminal 右側的 Grove 插座（面向螢幕時）。這是距離電源按鈕最遠的插座。

![連接至右側插座的 Grove 溫度感應器](../../../../../translated_images/zh-MO/wio-temperature-sensor.2934928f38c7f79a.webp)

## 編寫溫度感應器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的溫度感應器。

### 任務：為溫度感應器編寫程式

為裝置編寫程式。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `temperature-sensor`。在 `setup` 函式中加入設定序列埠的程式碼。

    > ⚠️ 如有需要，可參考 [專案 1 第 1 課中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. 在專案的 `platformio.ini` 檔案中加入 Seeed Grove 濕度及溫度感應器程式庫的程式庫依賴項：

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ 如有需要，可參考 [專案 1 第 4 課中將程式庫加入 PlatformIO 專案的指示](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. 在檔案頂部、現有 `#include` 指示下方加入以下 `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    這會匯入與感應器互動所需的檔案。 `DHT.h` 標頭檔包含感應器本身的程式碼，而加入 `SPI.h` 標頭檔可確保編譯應用程式時，會連結與感應器通訊所需的程式碼。

1. 在`setup` 函式之前，宣告 DHT 感應器：

    ```cpp
    DHT dht(D0, DHT11);
    ```

    這會宣告一個 `DHT` 類別的實例，用來管理 <strong>數</strong>碼 <strong>濕</strong>度及 <strong>溫</strong>度感應器。它連接至連接埠 `D0`，即 Wio Terminal 右側的 Grove 插座。第二個參數會告知程式碼所使用的感應器是 *DHT11* 感應器 - 你正在使用的程式庫亦支援此感應器的其他型號。

1. 在 `setup` 函式中加入設定序列連線的程式碼：

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. 在 `setup` 函式的結尾，在最後一個 `delay`之後，加入啟動 DHT 感應器的呼叫：

    ```cpp
    dht.begin();
    ```

1. 在 `loop` 函式中加入呼叫感應器並將溫度輸出至序列埠的程式碼：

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

    這段程式碼會宣告一個包含 2 個浮點數的空陣列，並將此陣列傳入對 `readTempAndHumidity` 的呼叫中，作用於 `DHT` 實例。此呼叫會將 2 個值填入陣列 - 濕度會放在陣列的第 0 個項目 (（請記住，C++ 陣列的索引從 0 開始，因此第 0 個項目就是陣列中的「第一個」項目）)，而溫度則放在第 1 個項目。

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. 建置程式碼並上載至 Wio Terminal。

    > ⚠️ 如有需要，可參考 [專案 1 第 1 課中建立 PlatformIO 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. 上載完成後，你可以使用序列監視器監察溫度：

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

😀 溫度感應器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->