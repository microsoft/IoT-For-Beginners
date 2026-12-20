# 製作夜燈 - Raspberry Pi

在本部分課程中，你會在 Raspberry Pi 加入 LED，並用它製作夜燈。

## 硬件

夜燈現在需要一個執行器。

這個執行器是 **LED**, 即 [發光二極管](https://wikipedia.org/wiki/Light-emitting_diode) ，電流流過時便會發光。這是一個有兩種狀態（開和關）的數碼執行器。傳送數值 1 會開啟 LED，而 0 則會將它關閉。LED 是外置的 Grove 執行器，需要連接到 Raspberry Pi 上的 Grove Base Hat。

夜燈的偽代碼如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個模組，內有多種 LED 可供選擇顏色。

#### 任務 - 連接 LED

連接 LED。

![Grove LED](../../../../../translated_images/zh-HK/grove-led.6c853be93f473cf2.webp)

1. 選擇你喜歡的 LED，並將引腳插入 LED 模組上的兩個孔。

    LED 是發光二極管，而二極管是一種只容許電流單向流動的電子元件。這表示 LED 必須以正確方向連接，否則便無法運作。

    LED 的其中一隻引腳是正極，另一隻是負極。LED 並非完全呈圓形，其中一邊會稍為扁平。較扁平的一邊是負極。將 LED 連接到模組時，請確保圓弧一邊的引腳連接到標示 **+** 的插座，而較扁平一邊則連接到較靠近模組中央的插座。

1. LED 模組有一個旋鈕，可用來控制亮度。開始時將亮度調至最高：用小型十字螺絲批將旋鈕盡量逆時針轉動。

1. 將 Grove 電線的一端插入 LED 模組上的插座。電線只有一個方向可以插入。

1. 關閉 Raspberry Pi 電源，然後將 Grove 電線的另一端連接到標示 **D5** 的數碼插座上，該插座位於連接到 Pi 的 Grove Base Hat 上。這個插座是 GPIO 引腳旁邊那排插座中，由左數第二個。

![連接到插座 D5 的 Grove LED](../../../../../translated_images/zh-HK/pi-led.97f1d474981dc35d.webp)

## 編寫夜燈程式

現在可以使用 Grove 光線感應器和 Grove LED 編寫夜燈程式。

### 任務 - 編寫夜燈程式

編寫夜燈程式。

1. 開啟 Pi 電源，並等待它啟動

1. 在 VS Code 中開啟你在本作業上一部分建立的夜燈專案。你可以直接在 Pi 上執行 VS Code，或使用 Remote SSH 擴充功能連線。

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫。請將它加在頂部，並放在其他 `import` 行之下。

    ```python
    from grove.grove_led import GroveLed
    ```

    這個 `from grove.grove_led import GroveLed` 陳述式會從 Grove Python 程式庫匯入 `GroveLed` 。這個程式庫包含與 Grove LED 互動的程式碼。

1. 在 `light_sensor` 宣告之後加入以下程式碼，以建立管理 LED 的類別實例：

    ```python
    led = GroveLed(5)
    ```

    這行 `led = GroveLed(5)` 會建立一個 `GroveLed` 類別的實例，並連接到引腳 **D5** - 即 LED 所連接的 Grove 數碼引腳。

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在 `while` 迴圈內，並在 `time.sleep` 之前加入檢查，以檢查光線強度並開啟或關閉 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    這段程式碼會檢查 `light` 數值。如果數值小於 300，便會呼叫 `on` 類別的函式，向 LED 傳送數碼值 1，將它開啟。如果光線數值大於或等於 300，便會呼叫 `GroveLed` 函式，向 LED 傳送數碼值 0，將它關閉。 `off` 函式，向 LED 傳送數碼值 0，將它關閉。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. 在 VS Code 終端機中執行以下指令，以執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線數值會輸出到主控台。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 遮住和揭開光線感應器。留意當光線強度為 300 或以下時，LED 會亮起；當光線強度大於 300 時，LED 便會熄滅。

    > 💁 如果 LED 沒有亮起，請確保它的連接方向正確，並將旋鈕調至最亮。

![連接到 Pi 的 LED 隨光線強度變化而亮起和熄滅](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) 資料夾中找到這段程式碼。

😀 你的夜燈程式成功運作了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->