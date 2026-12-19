# 新增感測器 - Wio Terminal

在本課程的這個部分，你將使用 Wio Terminal 上的光感測器。

## 硬體

本課程使用的感測器是 <strong>光感測器</strong> ，它使用 [光電二極體](https://wikipedia.org/wiki/Photodiode) 將光線轉換為電訊號。這是一種類比感測器，會傳送 0 到 1,023 的整數值，以表示相對光線量；此數值不對應任何標準測量單位，例如 [lux](https://wikipedia.org/wiki/Lux).

光感測器內建於 Wio Terminal 中，透過背面的透明塑膠視窗即可看見。

![Wio Terminal 背面的光感測器](../../../../../translated_images/zh-TW/wio-light-sensor.b1f529f3c95f5165.webp)

## 編寫光感測器程式

現在可以設定裝置使用內建的光感測器。

### 任務

為裝置編寫程式。

1. 在 VS Code 中開啟你在本作業前一部分建立的夜燈專案

1. 在底部新增以下這一行 `setup` 函式：

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    這一行會設定用於與感測器硬體通訊的接腳。

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. 刪除 `loop` 函式中的內容。

1. 將以下程式碼新增至現在空白的 `loop` 函式。

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    這段程式碼會從 `WIO_LIGHT` 接腳讀取類比值。這會從內建光感測器讀取 0 到 1,023 的值。接著，這個值會傳送至序列埠，讓你在執行此程式碼時，可以在序列監控視窗中讀取。 `Serial.print` 會輸出文字且結尾不換行，因此每一行都會以 `Light value:` 開頭，並以實際的光線值結尾。

1. 在結尾新增一秒的小延遲 (（1,000ms）) 並將其放在 `loop` 中，因為不需要持續檢查光線強度。延遲可以降低裝置的耗電量。

    ```cpp
    delay(1000);
    ```

1. 重新將 Wio Terminal 連接到電腦，並如先前所做的那樣上傳新程式碼。

1. 連接序列監控視窗。光線值會輸出到終端機。遮住和露出 Wio Terminal 背面的光感測器，數值就會改變。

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

> 你可以在 [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) 資料夾中找到這段程式碼。

😀 成功將感測器新增至夜燈程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->