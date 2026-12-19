# 建置夜燈 - 虛擬 IoT 硬體

在本課程的這個部分中，您將在虛擬 IoT 裝置上新增 LED，並使用它來製作夜燈。

## 虛擬硬體

夜燈需要一個致動器，請在 CounterFit 應用程式中建立。

這個致動器是 **LED**. 在實體 IoT 裝置中，它會是 [發光二極體](https://wikipedia.org/wiki/Light-emitting_diode) 電流通過時會發光。這是一種有 2 種狀態的數位致動器：開啟和關閉。傳送值 1 會開啟 LED，傳送值 0 則會將它關閉。

夜燈的虛擬碼如下：

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### 將致動器新增至 CounterFit

若要使用虛擬 LED，您需要先將它新增至 CounterFit 應用程式

#### 工作 - 將致動器新增至 CounterFit

將 LED 新增至 CounterFit 應用程式。

1. 確認 CounterFit 網頁應用程式仍在執行，這是本作業上一部分的操作。若沒有執行，請啟動它並重新新增光線感測器。

1. 建立 LED：

    1. 在 <em>建立致動器</em> 方塊中，於 <em>致動器</em> 窗格中，展開 <em>致動器類型</em> 方塊並選取 *LED*.

    1. 將 <em>腳位</em> 設為 *5*

    1. 選取 <strong>新增</strong> 按鈕，在 Pin 5 上建立 LED

    ![LED 設定](../../../../../translated_images/zh-TW/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED 會建立完成，並顯示在致動器清單中。

    ![建立的 LED](../../../../../translated_images/zh-TW/counterfit-led.c0ab02de6d256ad8.webp)

    建立 LED 後，您可以使用 <em>色彩</em> 選擇器變更顏色。選取 <strong>設定</strong> 按鈕，即可在選取顏色後變更顏色。

### 撰寫夜燈程式

現在可以使用 CounterFit 光線感測器和 LED 為夜燈撰寫程式。

#### 工作 - 撰寫夜燈程式

為夜燈撰寫程式。

1. 在 VS Code 中開啟您於本作業上一部分建立的夜燈專案。如有需要，請終止並重新建立終端機，以確保它是在虛擬環境中執行。

1. 開啟 `app.py` 檔案

1. 將下列程式碼新增至 `app.py` 檔案，以連線並匯入所需的程式庫。請將程式碼新增在頂端，位於其他 `import` 行的下方。

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    此 `from counterfit_shims_grove.grove_led import GroveLed` 陳述式會從 CounterFit Grove shim Python 程式庫匯入 `GroveLed` 。此程式庫包含與在 CounterFit 應用程式中建立的 LED 互動的程式碼。

1. 在 `light_sensor` 宣告後新增下列程式碼，以建立管理 LED 的類別實例：

    ```python
    led = GroveLed(5)
    ```

    這一行 `led = GroveLed(5)` 會建立 `GroveLed` 類別的實例，並連接到 Pin **5** ——也就是 LED 所連接的 CounterFit Grove 腳位。

1. 在 `while` 迴圈內，並在 `time.sleep` 之前新增檢查，以檢查光線強度並開啟或關閉 LED：

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    這段程式碼會檢查 `light` 值。若小於 300，便會呼叫 `on` 類別的 `GroveLed` 方法，將數位值 1 傳送至 LED 以將它開啟。若光線值大於或等於 300，則會呼叫 `off` 方法，傳送數位值 0 至 LED 以將它關閉。

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. 在 VS Code 終端機中執行下列指令，以執行 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線值會輸出至主控台。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. 變更 <em>值</em> 或 <em>隨機</em> 設定，讓光線強度在 300 以上和以下變化。LED 會隨之開啟和關閉。

![CounterFit 應用程式中的 LED 隨著光線強度變化而開啟和關閉](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 您可以在 [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) 資料夾中找到這段程式碼。

😀 夜燈程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->