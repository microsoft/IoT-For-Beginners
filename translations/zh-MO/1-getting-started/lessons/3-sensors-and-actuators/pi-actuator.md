# 製作夜燈 - Raspberry Pi

在本課程的這部分，你會在 Raspberry Pi 上新增一個 LED，並用它製作夜燈。

## 硬件

夜燈現在需要一個致動器。

致動器是一個 **LED**, 即 [發光二極管](https://wikipedia.org/wiki/Light-emitting_diode) 電流流過時便會發光。這是一種有兩種狀態的數碼致動器：開和關。傳送數值 1 會令 LED 亮起，傳送 0 則會令它熄滅。LED 是外接的 Grove 致動器，需要連接至 Raspberry Pi 上的 Grove Base Hat。

夜燈的偽代碼如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 連接 LED

Grove LED 是一個模組，配有多種 LED，可讓你選擇顏色。

#### 任務 - 連接 LED

連接 LED。

![一個 Grove LED](../../../../../translated_images/zh-MO/grove-led.6c853be93f473cf2.webp)

1. 選擇你喜歡的 LED，並將它的兩隻腳插入 LED 模組上的兩個孔內。

    LED 是發光二極管，而二極管是只能讓電流單向流動的電子元件。這表示 LED 必須以正確方向連接，否則便無法運作。

    LED 的其中一隻腳是正極，另一隻是負極。LED 並非完全圓形，其中一側稍為扁平。較扁平的一側是負極。將 LED 連接至模組時，請確保靠近圓弧一側的腳連接至模組外側標示為 **+** 的插座，而較扁平一側則連接至較靠近模組中央的插座。

1. LED 模組設有一個旋鈕，可用來控制亮度。開始時，請使用小型十字螺絲批，將旋鈕盡可能逆時針轉到底，將亮度調至最高。

1. 將 Grove 線的一端插入 LED 模組上的插座。它只能以一個方向插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 線的另一端連接至標示為 **D5** 的數碼插座，該插座位於連接至 Pi 的 Grove Base Hat 上。它是 GPIO 針腳旁一排插座中，從左數第二個。

![連接至 D5 插座的 Grove LED](../../../../../translated_images/zh-MO/pi-led.97f1d474981dc35d.webp)

## 編寫夜燈程式

現在可以使用 Grove 光線感應器和 Grove LED 編寫夜燈程式。

### 任務 - 編寫夜燈程式

編寫夜燈程式。

1. 啟動 Pi，並等待它完成開機

1. 在 VS Code 中開啟你在本作業上一部分建立的夜燈專案；你可以直接在 Pi 上執行 VS Code，亦可以使用 Remote SSH 擴充功能連線。

1. 將以下程式碼加入 `app.py` 檔案中，以匯入所需的程式庫。這段程式碼應加入檔案頂部，放在其他 `import` 行的下方。

    ```python
    from grove.grove_led import GroveLed
    ```

    這個 `from grove.grove_led import GroveLed` 陳述式會從 Grove Python 程式庫匯入 `GroveLed` 。此程式庫包含與 Grove LED 互動的程式碼。

1. 在 `light_sensor` 宣告之後加入以下程式碼，以建立管理 LED 的類別實例：

    ```python
    led = GroveLed(5)
    ```

    這一行 `led = GroveLed(5)` 會建立 `GroveLed` 類別的實例，並連接至針腳 **D5** ——LED 所連接的數碼 Grove 針腳。

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. 在 `while` 迴圈內，並在 `time.sleep` 之前加入檢查，以檢查光線亮度並開啟或關閉 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    此程式碼會檢查 `light` 數值。如果低於 300，便會呼叫 `on` 類別的 `GroveLed` 方法，向 LED 傳送數碼值 1，令它亮起。如果光線數值大於或等於 300，便會呼叫 `off` 方法，傳送數碼值 0，令 LED 熄滅。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. 在 VS Code 終端機中執行以下指令，以執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線數值會輸出至主控台。

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. 遮住光線感應器，然後移開遮擋物。留意當光線亮度為 300 或以下時，LED 會亮起；當光線亮度大於 300 時，LED 便會熄滅。

    > 💁 如果 LED 沒有亮起，請確保它以正確方向連接，並將旋鈕調至最高亮度。

![連接至 Pi 的 LED 會隨光線亮度變化而亮起和熄滅](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) 資料夾中找到此程式碼。

😀 你的夜燈程式成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->