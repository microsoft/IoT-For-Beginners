# 讀取 GPS 資料 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 加入 GPS 感應器，並讀取其數值。

## 硬件

Wio Terminal 需要一個 GPS 感應器。

你會使用的感應器是 [Grove GPS Air530 感應器](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)。這個感應器可以連接多個 GPS 系統，快速而準確地定位。感應器由兩個部分組成：感應器的核心電子元件，以及一個透過幼線連接的外置天線，用來接收衛星發出的無線電波。

這是 UART 感應器，因此會透過 UART 傳送 GPS 資料。

### 連接 GPS 感應器

Grove GPS 感應器可以連接到 Wio Terminal。

#### 任務 - 連接 GPS 感應器

連接 GPS 感應器。

![Grove GPS 感應器](../../../../../translated_images/zh-HK/grove-gps-sensor.247943bf69b03f0d.webp)

1. 將 Grove 線的一端插入 GPS 感應器上的插座。插頭只能以一個方向插入。

1. 先拔掉 Wio Terminal 與電腦或其他電源的連接，然後將 Grove 線的另一端連接到 Wio Terminal 左側的 Grove 插座（面向螢幕時）。這個插座最靠近電源按鈕。

    ![連接到左側插座的 Grove GPS 感應器](../../../../../translated_images/zh-HK/wio-gps-sensor.19fd52b81ce58095.webp)

1. 擺放 GPS 感應器，讓所連接的天線可以接收天空訊號；最好放在打開的窗戶旁或室外。天線前方沒有遮擋物，會較容易接收到清晰的訊號。

1. 現在可以將 Wio Terminal 連接到電腦。

1. GPS 感應器有兩個 LED：藍色 LED 會在傳送資料時閃爍；綠色 LED 會在接收衛星資料時每秒閃爍一次。開啟 Wio Terminal 電源時，請確保藍色 LED 正在閃爍。幾分鐘後，綠色 LED 便會閃爍；如果沒有閃爍，你可能需要重新擺放天線。

## 編寫 GPS 感應器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的 GPS 感應器。

### 任務 - 編寫 GPS 感應器程式

為裝置編寫程式。

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `gps-sensor`。在 `setup` 函式中加入程式碼，以設定序列埠。

1. 在 `main.cpp` 檔案頂部加入以下 include 指示詞。這會引入一個標頭檔，其中包含設定左側 Grove 連接埠以使用 UART 的函式。

    ```cpp
    #include <wiring_private.h>
    ```

1. 在下方加入以下程式碼，以宣告連接到 UART 連接埠的序列埠連線：

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. 你需要加入程式碼，將部分內部訊號處理常式重新導向至此序列埠。在 `Serial3` 宣告下方加入以下程式碼：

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

1. 在 `setup` 函式中、設定 `Serial` 連接埠的位置，使用以下程式碼設定 UART 序列埠：

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. 在這段程式碼下方的 `setup` 函式中，加入以下程式碼，將 Grove 接腳連接到序列埠：

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. 在 `loop` 函式之前加入以下函式，將 GPS 資料傳送到序列監控視窗：

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. 在 `loop` 函式中加入以下程式碼，從 UART 序列埠讀取資料，並將輸出內容列印到序列監控視窗：

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    這段程式碼會從 UART 序列埠讀取資料。 `readStringUntil` 函式會一直讀取，直到遇到終止字元；在此例中，終止字元是換行符號。這會讀取完整的 NMEA 句子 (NMEA 句子會以換行符號作為結尾)。只要仍可從 UART 序列埠讀取資料，便會讀取資料，並透過 `printGPSData` 函式傳送到序列監控視窗。沒有更多資料可讀取時， `loop` 會延遲 1 秒 (1,000 毫秒).

1. 建置程式碼並上載到 Wio Terminal。

1. 上載完成後，你可以使用序列監控視窗監察 GPS 資料。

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

> 💁 你可以在 [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) 資料夾中找到這段程式碼。

😀 你的 GPS 感應器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->