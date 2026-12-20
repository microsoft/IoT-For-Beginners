# 製作夜燈 - 虛擬 IoT 硬件

在本課程的這個部分，你會在虛擬 IoT 裝置中加入 LED，並用它製作夜燈。

## 虛擬硬件

夜燈需要一個致動器，並在 CounterFit 應用程式中建立。

這個致動器是 **LED**. 在實體 IoT 裝置中，它會是 [發光二極管](https://wikipedia.org/wiki/Light-emitting_diode) 電流流過時便會發光。這是一個有 2 種狀態（開和關）的數碼致動器。傳送數值 1 會令 LED 亮起，傳送 0 則會令它熄滅。

夜燈的虛擬碼邏輯如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 將致動器加入 CounterFit

如要使用虛擬 LED，你需要將它加入 CounterFit 應用程式

#### 工作 - 將致動器加入 CounterFit

將 LED 加入 CounterFit 應用程式。

1. 確保 CounterFit 網頁應用程式仍在執行，這是此作業上一部分的內容。如未執行，請啟動它並重新加入光線感應器。

1. 建立 LED：

    1. 在 <em>建立致動器</em> 方格中，於 <em>致動器</em> 窗格內，打開 <em>致動器類型</em> 方格並選擇 *LED*.

    1. 將 <em>腳位</em> 設為 *5*

    1. 選擇 <strong>新增</strong> 按鈕，在腳位 5 建立 LED

    ![LED 設定](../../../../../translated_images/zh-HK/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED 將會建立，並顯示在致動器清單中。

    ![已建立的 LED](../../../../../translated_images/zh-HK/counterfit-led.c0ab02de6d256ad8.webp)

    建立 LED 後，你可以使用 <em>顏色</em> 選擇器更改顏色。選擇 <strong>設定</strong> 按鈕即可套用所選的顏色。

### 編寫夜燈程式

現在可以使用 CounterFit 光線感應器和 LED 編寫夜燈程式。

#### 工作 - 編寫夜燈程式

編寫夜燈程式。

1. 在 VS Code 中開啟你在此作業上一部分建立的夜燈專案。如有需要，請關閉並重新建立終端機，以確保它使用虛擬環境執行。

1. 開啟 `app.py` 檔案

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫。這段程式碼應加入檔案頂部，放在其他 `import` 行之下。

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    這個 `from counterfit_shims_grove.grove_led import GroveLed` 陳述式會從 CounterFit Grove shim Python 程式庫匯入 `GroveLed` 。此程式庫包含與在 CounterFit 應用程式中建立的 LED 互動所需的程式碼。

1. 在 `light_sensor` 宣告之後加入以下程式碼，以建立一個管理 LED 的類別實例：

    ```python
    led = GroveLed(5)
    ```

    這一行 `led = GroveLed(5)` 會建立 `GroveLed` 類別的實例，並連接到腳位 **5** - LED 所連接的 CounterFit Grove 腳位。

1. 在 `while` 迴圈中，並在 `time.sleep` 之前加入檢查，查看光線亮度並開啟或關閉 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    這段程式碼會檢查 `light` 數值。如果數值小於 300，便會呼叫 `on` 類別的 `GroveLed` 方法，向 LED 傳送數碼值 1，令它亮起。如果光線數值大於或等於 300，便會呼叫 `off` 方法，傳送數碼值 0，令 LED 熄滅。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. 在 VS Code 終端機中執行以下指令，以執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線數值會輸出到主控台。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. 更改 <em>數值</em> 或 <em>隨機</em> 設定，令光線亮度在 300 以上和以下變化。LED 會隨之亮起和熄滅。

![CounterFit 應用程式中的 LED 隨光線亮度變化而亮起和熄滅](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 你可以在 [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) 資料夾中找到這段程式碼。

😀 你的夜燈程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->