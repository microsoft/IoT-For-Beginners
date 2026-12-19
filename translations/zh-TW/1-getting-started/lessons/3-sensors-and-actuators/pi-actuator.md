# 建立夜燈－Raspberry Pi

在本課程的這個部分中，你將在 Raspberry Pi 上新增一個 LED，並用它來製作夜燈。

## 硬體

夜燈現在需要一個致動器。

這個致動器是 **LED**, ，也就是 [發光二極體](https://wikipedia.org/wiki/Light-emitting_diode) ，電流流過時會發光。這是一種有 2 種狀態（開啟和關閉）的數位致動器。傳送值 1 會讓 LED 亮起，傳送 0 則會讓它熄滅。LED 是外接的 Grove 致動器，需要連接到 Raspberry Pi 上的 Grove Base hat。

夜燈的邏輯以偽程式碼表示如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個包含多種 LED 的模組，你可以選擇想要的顏色。

#### 任務－連接 LED

連接 LED。

![Grove LED](../../../../../translated_images/zh-TW/grove-led.6c853be93f473cf2.webp)

1. 選擇你喜歡的 LED，並將接腳插入 LED 模組上的兩個孔中。

    LED 是發光二極體，而二極體是只能讓電流單向流動的電子元件。這表示 LED 必須以正確的方向連接，否則就無法運作。

    LED 的其中一隻接腳是正極，另一隻是負極。LED 並非完全圓形，其中一側稍微較平。較平的一側是負極。將 LED 連接到模組時，請確認圓弧側旁的接腳連接到模組外側標示 **+** 的插孔，而較平側則連接到靠近模組中央的插孔。

1. LED 模組上有一個旋鈕，可以控制亮度。開始時，請使用小型十字螺絲起子將旋鈕逆時針轉到底，把亮度調到最亮。

1. 將 Grove 連接線的一端插入 LED 模組上的插孔。它只能以一個方向插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 連接線的另一端接到標示 **D5** 的數位插孔。這個插孔位於連接到 Pi 的 Grove Base hat 上，位置是 GPIO 接腳旁那排插孔中由左數來第二個。

![連接到 D5 插孔的 Grove LED](../../../../../translated_images/zh-TW/pi-led.97f1d474981dc35d.webp)

## 編寫夜燈程式

現在可以使用 Grove 光線感測器和 Grove LED 來編寫夜燈程式。

### 任務－編寫夜燈程式

編寫夜燈程式。

1. 開啟 Pi 電源並等待它啟動。

1. 在 VS Code 中開啟你於本作業前一個部分建立的夜燈專案；你可以直接在 Pi 上執行 VS Code，或使用 Remote SSH 擴充功能連線。

1. 新增以下程式碼到 `app.py` 檔案中，以匯入必要的程式庫。這段程式碼應新增在最上方，位於其他 `import` 行的下方。

    ```python
    from grove.grove_led import GroveLed
    ```

    這個 `from grove.grove_led import GroveLed` 陳述式會從 Grove Python 程式庫匯入 `GroveLed` 。這個程式庫包含與 Grove LED 互動的程式碼。

1. 在 `light_sensor` 宣告後新增以下程式碼，以建立管理 LED 的類別實例：

    ```python
    led = GroveLed(5)
    ```

    這一行 `led = GroveLed(5)` 會建立一個 `GroveLed` 類別的實例，並連接到接腳 **D5** ，也就是 LED 所連接的數位 Grove 接腳。

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在 `while` 迴圈內，並在 `time.sleep` 之前新增檢查，以檢查光線亮度並開啟或關閉 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    這段程式碼會檢查 `light` 值。如果小於 300，就會呼叫 `on` 類別的 `GroveLed` 方法，傳送數位值 1 給 LED，讓它亮起。如果光線值大於或等於 300，就會呼叫 `off` 方法，傳送數位值 0 給 LED，讓它熄滅。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. 在 VS Code 終端機中執行以下指令，執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線值會輸出到主控台。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 遮住再露出光線感測器。請注意，光線亮度為 300 或更低時，LED 會亮起；光線亮度大於 300 時，LED 則會熄滅。

    > 💁 如果 LED 沒有亮起，請確認它的連接方向正確，且旋鈕已轉到最亮的位置。

![連接到 Pi 的 LED 隨著光線亮度變化而亮起和熄滅](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) 資料夾中找到這段程式碼。

😀 你的夜燈程式大功告成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->