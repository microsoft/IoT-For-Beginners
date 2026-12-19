# 建造夜燈 - Wio Terminal

在本部分課堂中，你會在 Wio Terminal 加入一顆 LED，並用它製作夜燈。

## 硬件

現在，夜燈需要一個致動器。

這個致動器是 **LED**, ，即 [發光二極管](https://wikipedia.org/wiki/Light-emitting_diode) ，電流流經時便會發光。這是一個只有兩種狀態的數碼致動器：開和關。傳送數值 1 會亮起 LED，而 0 則會關掉它。這是一個外置的 Grove 致動器，需要連接至 Wio Terminal。

夜燈的偽代碼邏輯如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個模組，配有多種 LED，讓你選擇顏色。

#### 任務 - 連接 LED

連接 LED。

![一顆 Grove LED](../../../../../translated_images/zh-HK/grove-led.6c853be93f473cf2.webp)

1. 挑選你最喜歡的 LED，並將 LED 的兩隻腳插入 LED 模組的兩個孔內。

    LED 是發光二極管，而二極管是一種只可讓電流單向流動的電子元件。這表示 LED 必須以正確方向連接，否則便無法運作。

    LED 的其中一隻腳是正極，另一隻是負極。LED 並非完全呈圓形，其中一側會稍微扁平一點。較扁平的一側是負極。將 LED 連接至模組時，請確保圓弧一側旁的腳連接至模組外側標示為 **+** 的插座，而較扁平一側則連接至模組中間附近的插座。

1. LED 模組設有一個旋鈕，可讓你調校亮度。開始時先將亮度調至最高：使用小型十字螺絲批，盡可能逆時針轉動旋鈕。

1. 將 Grove 電線的一端插入 LED 模組上的插座。電線只有一個方向可以插入。

1. 在 Wio Terminal 未連接至電腦或其他電源的情況下，將 Grove 電線的另一端連接至 Wio Terminal 螢幕右側的 Grove 插座。這是距離電源按鈕最遠的插座。

    > 💁 右側的 Grove 插座可配合模擬或數碼感應器和致動器使用。左側插座則供 I<sup>2</sup>C 及數碼感應器和致動器使用。I<sup>2</sup>C 會在之後的課堂中介紹。

![連接至右側插座的 Grove LED](../../../../../translated_images/zh-HK/wio-led.265a1897e72d7f21.webp)

## 編寫夜燈程式

現在可以使用內置光線感應器和 Grove LED 編寫夜燈程式。

### 任務 - 編寫夜燈程式

編寫夜燈程式。

1. 在 VS Code 中開啟你在本作業上一部分建立的夜燈專案

1. 在以下項目的底部加入這一行 `setup` 函式：

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    這一行會設定用來透過 Grove 連接埠與 LED 通訊的接腳。

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. 在以下項目之前立即加入以下程式碼 `delay` 於 loop 函式中：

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

    這段程式碼會檢查 `light` 數值。如果低於 300，便會向 `HIGH` 傳送一個數值至 `D0` 數碼接腳。這個 `HIGH` 數值為 1，會亮起 LED。如果光線值大於或等於 300，便會向接腳傳送數值 `LOW` 0，從而關掉 LED。

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. 重新將 Wio Terminal 連接至電腦，並如之前一樣上載新程式碼。

1. 連接序列監視器。光線值會輸出至終端機。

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

1. 遮住及露出光線感應器。留意當光線值為 300 或以下時，LED 會亮起；當光線值大於 300 時，LED 則會熄滅。

![連接至 WIO 的 LED 隨光線值變化而亮起和熄滅](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) 資料夾中找到這段程式碼。

😀 你的夜燈程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->