# 解碼 GPS 資料 - Wio Terminal

在本課程中，您將使用 Wio Terminal 解碼從 GPS 感測器讀取的 NMEA 訊息，並擷取緯度和經度。

## 解碼 GPS 資料

從序列埠讀取原始 NMEA 資料後，即可使用開放原始碼的 NMEA 程式庫進行解碼。

### 任務 - 解碼 GPS 資料

編寫程式，讓裝置解碼 GPS 資料。

1. 開啟 `gps-sensor` 應用程式專案（如果尚未開啟）

1. 為專案新增 [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) 程式庫的相依項目至專案 `platformio.ini` 檔案。此程式庫包含用來解碼 NMEA 資料的程式碼。

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. 在 `main.cpp`中加入 TinyGPSPlus 程式庫的 include 指示詞：

    ```cpp
    #include <TinyGPS++.h>
    ```

1. 在 `Serial3`的宣告下方，宣告一個 TinyGPSPlus 物件來處理 NMEA 句子：

    ```cpp
    TinyGPSPlus gps;
    ```

1. 將 `printGPSData` 函式的內容變更如下：

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    這段程式碼會從 UART 序列埠讀取下一個字元，並將其送入 `gps` NMEA 解碼器。每讀取一個字元後，程式碼就會檢查解碼器是否已讀取到有效的句子，接著再檢查是否已讀取到有效的位置。如果位置有效，就會將位置以及參與此次定位的衛星數量傳送至序列埠監控視窗。

1. 建置程式碼並上傳至 Wio Terminal。

1. 上傳後，您可以使用序列埠監控視窗監看 GPS 位置資料。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 您可以在 [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) 資料夾中找到這段程式碼。

😀 您的 GPS 感測器程式已成功解碼資料!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->