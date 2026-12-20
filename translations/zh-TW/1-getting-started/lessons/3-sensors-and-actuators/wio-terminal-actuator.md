# 打造夜燈 - Wio Terminal

在本課程的這個部分，你會在 Wio Terminal 上新增一顆 LED，並用它打造夜燈。

## 硬體

夜燈現在需要一個致動器。

致動器是 **LED**, 一種 [發光二極體](https://wikipedia.org/wiki/Light-emitting_diode) 通電時會發光。這是一種有兩種狀態（開和關）的數位致動器。傳送值 1 會點亮 LED，傳送 0 則會將它熄滅。這是外接的 Grove 致動器，需要連接至 Wio Terminal。

夜燈的虛擬碼邏輯如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個模組，附有多種 LED，可供你選擇顏色。

#### 任務 - 連接 LED

連接 LED。

![一顆 Grove LED](../../../../../translated_images/zh-TW/grove-led.6c853be93f473cf2.webp)

1. 挑選你喜歡的 LED，並將腳插入 LED 模組上的兩個孔中。

    LED 是發光二極體，而二極體是只能讓電流單向通過的電子元件。這表示 LED 必須以正確方向連接，否則就無法運作。

    LED 的其中一隻腳是正極，另一隻是負極。LED 並非完全圓形，其中一側稍微較平。較平的一側是負極。將 LED 連接至模組時，請確認圓弧側的腳連接到標示 **+** 的插孔（位於模組外側），而較平的一側則連接到較靠近模組中央的插孔。

1. LED 模組上有一個可調整亮度的旋鈕。開始時請將亮度調到最高：使用小型十字螺絲起子，將旋鈕逆時針轉到底。

1. 將 Grove 連接線的一端插入 LED 模組上的插孔。連接線只能以一種方向插入。

1. 確認 Wio Terminal 未連接至電腦或其他電源後，將 Grove 連接線的另一端連接到 Wio Terminal 右側的 Grove 插孔（面向螢幕時）。這是距離電源按鈕最遠的插孔。

    > 💁 右側的 Grove 插孔可搭配類比或數位感測器及致動器使用。左側插孔僅適用於 I<sup>2</sup>C 和數位感測器及致動器。I<sup>2</sup>C 將在之後的課程中介紹。

![連接至右側插孔的 Grove LED](../../../../../translated_images/zh-TW/wio-led.265a1897e72d7f21.webp)

## 編寫夜燈程式

現在可以使用內建的光線感測器和 Grove LED 為夜燈編寫程式。

### 任務 - 為夜燈編寫程式

為夜燈編寫程式。

1. 在 VS Code 中開啟你於本作業前一部分建立的夜燈專案

1. 在 `setup` 函式的最下方新增以下程式碼行：

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    這行程式碼會設定用來透過 Grove 連接埠與 LED 通訊的接腳。

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. 在 `delay` 迴圈函式中的下方程式碼之前，立即新增以下程式碼：

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    這段程式碼會檢查 `light` 的值。如果小於 300，就會傳送一個 `HIGH` 值到 `D0` 數位接腳。這個 `HIGH` 值為 1，會點亮 LED。如果光線值大於或等於 300，就會傳送值 0 `LOW` 到接腳，將 LED 熄滅。

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. 將 Wio Terminal 重新連接至電腦，並如先前一樣上傳新程式碼。

1. 連接序列監控視窗。光線值會輸出至終端機。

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

1. 遮住並露出光線感測器。請注意，光線值為 300 或更低時 LED 會亮起，而光線值大於 300 時則會熄滅。

![連接至 WIO 的 LED 隨著光線變化而亮起和熄滅](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) 資料夾中找到這段程式碼。

😀 你的夜燈程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->