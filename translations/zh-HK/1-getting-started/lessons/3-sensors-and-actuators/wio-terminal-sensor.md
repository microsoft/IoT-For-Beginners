# 新增感應器 - Wio Terminal

在本課堂的這部分，你會使用 Wio Terminal 上的光線感應器。

## 硬件

本課堂所用的感應器是 <strong>光線感應器</strong> ，它使用 [光電二極管](https://wikipedia.org/wiki/Photodiode) 將光線轉換成電訊號。這是一種模擬感應器，會傳送介乎 0 至 1,023 的整數值，以表示相對光線量，而這些數值並不對應任何標準測量單位，例如 [勒克斯](https://wikipedia.org/wiki/Lux).

光線感應器內置於 Wio Terminal 中，從背面的透明塑膠窗口便可看見。

![Wio Terminal 背面的光線感應器](../../../../../translated_images/zh-HK/wio-light-sensor.b1f529f3c95f5165.webp)

## 編寫光線感應器程式

現在可以為裝置編寫程式，以使用內置的光線感應器。

### 任務

為裝置編寫程式。

1. 在 VS Code 中開啟你於本作業上一部分建立的夜燈專案

1. 在以下函式底部加入這一行 `setup` 函式：

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    這一行會設定用來與感應器硬件通訊的腳位。

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. 刪除 `loop` 函式中的所有內容。

1. 在現在空白的 `loop` 函式中加入以下程式碼。

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    這段程式碼會從 `WIO_LIGHT` 腳位讀取模擬值。這會從內置光線感應器讀取 0 至 1,023 的值，然後將此值傳送到序列埠，讓你在執行這段程式碼時，可於序列監視器中讀取。 `Serial.print` 會輸出文字而不在末尾加上換行符號，因此每一行都會以 `Light value:` 開頭，並以實際光線值結尾。

1. 在末尾加入一秒的短暫延遲 (1,000 毫秒) 在 `loop` 的末尾，因為無需持續檢查光線水平。延遲可減少裝置的耗電量。

    ```cpp
    delay(1000);
    ```

1. 將 Wio Terminal 重新連接到電腦，並像之前一樣上載新程式碼。

1. 連接序列監視器。光線值會輸出到終端機。遮住並露出 Wio Terminal 背面的光線感應器，數值便會改變。

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 你可以在 [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) 資料夾中找到這段程式碼。

😀 成功在夜燈程式中加入感應器！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->