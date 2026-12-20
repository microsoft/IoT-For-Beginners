# 製作夜燈 - Wio Terminal

在本部分課程中，你會在 Wio Terminal 上加裝一個 LED，並用它製作夜燈。

## 硬件

夜燈現在需要一個致動器。

這個致動器是 **LED**, 一種 [發光二極管](https://wikipedia.org/wiki/Light-emitting_diode) 當電流通過時便會發光。這是一種有兩種狀態（開和關）的數碼致動器。傳送數值 1 會點亮 LED，而 0 則會將它熄滅。這是一個外置 Grove 致動器，需要連接至 Wio Terminal。

夜燈的偽代碼邏輯如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個附有多款 LED 的模組，你可以選擇喜歡的顏色。

#### 任務 - 連接 LED

連接 LED。

![一個 Grove LED](../../../../../translated_images/zh-MO/grove-led.6c853be93f473cf2.webp)

1. 選擇你喜歡的 LED，並將 LED 的引腳插入 LED 模組上的兩個孔中。

    LED 是發光二極管，而二極管是只容許電流單方向通過的電子元件。這表示 LED 必須以正確方向連接，否則便無法運作。

    LED 的其中一隻引腳是正極，另一隻是負極。LED 並非完全圓形，其中一側稍為扁平。較扁平的一側是負極。將 LED 連接至模組時，請確保圓弧一側旁的引腳連接至標有 **+** 的插孔（位於模組外側），而較扁平一側則連接至較靠近模組中央的插孔。

1. LED 模組上有一個旋鈕，可用來控制亮度。開始時請將亮度調至最高：使用小型十字螺絲批，將旋鈕逆時針轉到底。

1. 將 Grove 線的一端插入 LED 模組上的插孔。線材只可以一個方向插入。

1. 先將 Wio Terminal 從電腦或其他電源拔掉，然後將 Grove 線的另一端連接至 Wio Terminal 的右側 Grove 插座（面向螢幕時）。這是距離電源按鈕最遠的插座。

    > 💁 右側 Grove 插座可配合模擬或數碼感測器及致動器使用。左側插座只供 I<sup>2</sup>C 及數碼感測器和致動器使用。I<sup>2</sup>C 會在之後的課程中介紹。

![連接至右側插座的 Grove LED](../../../../../translated_images/zh-MO/wio-led.265a1897e72d7f21.webp)

## 編寫夜燈程式

現在可以使用內置光線感測器和 Grove LED 為夜燈編寫程式。

### 任務 - 為夜燈編寫程式

為夜燈編寫程式。

1. 在 VS Code 中開啟你在本作業上一部分建立的夜燈專案

1. 在以下 `setup` 函數的底部新增以下一行：

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    這一行會設定用來透過 Grove 連接埠與 LED 通訊的引腳。

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. 在以下程式碼 `delay` 之前，於 loop 函數中立即新增以下程式碼：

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

    此程式碼會檢查 `light` 值。如果此值小於 300，便會向 `HIGH` 數碼引腳傳送一個 `D0` 值。這個 `HIGH` 的值為 1，會點亮 LED。如果光線值大於或等於 300，便會向引腳傳送值為 0 的 `LOW` ，從而熄滅 LED。

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. 將 Wio Terminal 重新連接至電腦，並像之前一樣上載新程式碼。

1. 連接 Serial Monitor。光線值會顯示在終端機中。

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

1. 遮住及露出光線感測器。留意當光線值為 300 或以下時，LED 會亮起；當光線值大於 300 時，LED 則會熄滅。

![連接至 Wio Terminal 的 LED 隨光線值變化而亮起和熄滅](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) 資料夾中找到此程式碼。

😀 你的夜燈程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->