# 解碼 GPS 資料 - Wio Terminal

在本課程的這部分，你會解碼 Wio Terminal 從 GPS 感測器讀取的 NMEA 訊息，並擷取緯度和經度。

## 解碼 GPS 資料

從序列埠讀取原始 NMEA 資料後，可以使用開源 NMEA 程式庫進行解碼。

### 任務 - 解碼 GPS 資料

編寫程式，讓裝置解碼 GPS 資料。

1. 開啟 `gps-sensor` 應用程式專案（如果尚未開啟）

1. 新增 [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) 程式庫的相依項目至專案的 `platformio.ini` 檔案。此程式庫包含用於解碼 NMEA 資料的程式碼。

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. 在 `main.cpp`中加入 TinyGPSPlus 程式庫的 include 指示詞：

    ```cpp
    #include <TinyGPS++.h>
    ```

1. 在 `Serial3`的宣告下方，宣告一個 TinyGPSPlus 物件以處理 NMEA 句子：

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

    此程式碼會從 UART 序列埠讀取下一個字元，並存入 `gps` NMEA 解碼器。每讀取一個字元後，程式會檢查解碼器是否已讀取有效句子，然後再檢查是否已讀取有效位置。如果位置有效，程式便會將位置連同用於此次定位的衛星數目一併傳送至序列監控視窗。

1. 建置程式碼並上載至 Wio Terminal。

1. 上載完成後，你可以使用序列監控視窗查看 GPS 位置資料。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 你可以在 [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) 資料夾中找到此程式碼。

😀 你的 GPS 感測器程式已成功解碼資料!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->