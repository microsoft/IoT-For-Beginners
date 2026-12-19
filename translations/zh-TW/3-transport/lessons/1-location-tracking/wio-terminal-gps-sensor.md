# 讀取 GPS 資料 - Wio Terminal

在本課程的這個部分，您將在 Wio Terminal 上新增 GPS 感測器，並讀取其數值。

## 硬體

Wio Terminal 需要 GPS 感測器。

您將使用的感測器是 [Grove GPS Air530 感測器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。這款感測器可連接多個 GPS 系統，快速且精確地定位。感測器由兩個部分組成：感測器的核心電子元件，以及透過細線連接的外接天線，用來接收衛星的無線電波。

這是 UART 感測器，因此會透過 UART 傳送 GPS 資料。

### 連接 GPS 感測器

Grove GPS 感測器可以連接至 Wio Terminal。

#### 任務 - 連接 GPS 感測器

連接 GPS 感測器。

![Grove GPS 感測器](../../../../../translated_images/zh-TW/grove-gps-sensor.247943bf69b03f0d.webp)

1. 將 Grove 連接線的一端插入 GPS 感測器上的插槽。這個插頭只有一個方向可以插入。

1. 請先將 Wio Terminal 與電腦或其他電源供應器斷開，再將 Grove 連接線的另一端接到 Wio Terminal 左側的 Grove 插槽（面向螢幕時）。這是最靠近電源按鈕的插槽。

    ![Grove GPS 感測器已連接至左側插槽](../../../../../translated_images/zh-TW/wio-gps-sensor.19fd52b81ce58095.webp)

1. 擺放 GPS 感測器，讓連接的天線可以看到天空，最好放在開啟的窗戶旁或室外。天線前方沒有遮擋物時，會更容易接收到清晰的訊號。

1. 現在可以將 Wio Terminal 連接到電腦。

1. GPS 感測器有 2 個 LED：藍色 LED 在傳送資料時會閃爍，綠色 LED 則會在接收衛星資料時每秒閃爍一次。啟動 Wio Terminal 時，請確認藍色 LED 正在閃爍。幾分鐘後，綠色 LED 會開始閃爍；如果沒有，您可能需要重新調整天線的位置。

## 編寫 GPS 感測器程式

現在可以編寫 Wio Terminal 程式，以使用連接的 GPS 感測器。

### 任務 - 編寫 GPS 感測器程式

為裝置編寫程式。

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `gps-sensor`。在 `setup` 函式中新增程式碼，以設定序列埠。

1. 在 `main.cpp` 檔案的開頭新增以下 include 指示詞。這會引入一個標頭檔，其中包含設定左側 Grove 連接埠為 UART 的函式。

    ```cpp
    #include <wiring_private.h>
    ```

1. 在這段程式碼下方，新增以下程式碼行，宣告與 UART 連接埠的序列埠連線：

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. 您需要新增一些程式碼，將部分內部訊號處理常式重新導向至此序列埠。在 `Serial3` 宣告下方新增以下程式碼：

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. 在 `setup` 函式中，位於設定 `Serial` 連接埠的程式碼下方，使用以下程式碼設定 UART 序列埠：

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. 在 `setup` 函式中的這段程式碼下方，新增以下程式碼，將 Grove 接腳連接至序列埠：

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. 在 `loop` 函式之前新增以下函式，將 GPS 資料傳送至序列監控視窗：

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. 在 `loop` 函式中，新增以下程式碼，從 UART 序列埠讀取資料並將輸出內容印出至序列監控視窗：

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    這段程式碼會從 UART 序列埠讀取資料。 `readStringUntil` 函式會讀取資料，直到遇到終止字元為止；在此例中，終止字元是換行字元。這會讀取一整句 NMEA 語句 (NMEA 語句以換行字元作為終止符)。只要 UART 序列埠還有資料可讀取，就會讀取資料，並透過 `printGPSData` 函式傳送至序列監控視窗。讀取不到更多資料後， `loop` 會延遲 1 秒 (1,000 毫秒).

1. 建置程式碼並上傳至 Wio Terminal。

1. 上傳完成後，您可以使用序列監控視窗監看 GPS 資料。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 您可以在 [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) 資料夾中找到這段程式碼。

😀 您的 GPS 感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->