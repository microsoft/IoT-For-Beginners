# 打造夜燈 - 虛擬 IoT 硬體

在本課程的這個部分中，你將為虛擬 IoT 裝置新增光線感測器。

## 虛擬硬體

夜燈需要一個在 CounterFit 應用程式中建立的感測器。

此感測器是 <strong>光線感測器</strong>. 在實體 IoT 裝置中，它會是 [光電二極體](https://wikipedia.org/wiki/Photodiode) 可將光線轉換為電訊號。光線感測器是類比感測器，會傳回一個整數值，表示相對光線量，且不會對應到任何標準測量單位，例如 [lux](https://wikipedia.org/wiki/Lux).

### 將感測器新增至 CounterFit

若要使用虛擬光線感測器，你需要將它新增至 CounterFit 應用程式

#### 工作 - 將感測器新增至 CounterFit

將光線感測器新增至 CounterFit 應用程式。

1. 確認 CounterFit 網頁應用程式仍在上一個作業部分中執行。如果沒有，請啟動它。

1. 建立光線感測器：

    1. 在 <em>建立感測器</em> 方塊中，於 <em>感測器</em> 窗格中，展開 <em>感測器類型</em> 方塊並選取 <em>光線</em>.

    1. 將 <em>單位</em> 保留為 <em>無單位</em>

    1. 確認 <em>接腳</em> 設定為 *0*

    1. 選取 <strong>新增</strong> 按鈕，以在接腳 0 上建立光線感測器

    ![光線感測器設定](../../../../../translated_images/zh-TW/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    光線感測器將會建立，並出現在感測器清單中。

    ![已建立的光線感測器](../../../../../translated_images/zh-TW/counterfit-light-sensor.5d0f5584df56b90f.webp)

## 撰寫光線感測器程式

現在可以為裝置撰寫程式，以使用內建的光線感測器。

### 工作 - 撰寫光線感測器程式

為裝置撰寫程式。

1. 在 VS Code 中開啟你在上一個作業部分建立的夜燈專案。如有需要，請關閉並重新建立終端機，以確保它使用虛擬環境執行。

1. 開啟 `app.py` 檔案

1. 在 `app.py` 檔案頂端新增下列程式碼，與其他 `import` 陳述式放在一起，以匯入一些必要的程式庫：

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    此 `import time` 陳述式會匯入 Python 的 `time` 模組，稍後會在本作業中使用。

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. 在檔案底部新增下列程式碼，以建立管理光線感測器之類別的執行個體：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    此行 `light_sensor = GroveLightSensor(0)` 會建立 `GroveLightSensor` 類別的執行個體，並連接至接腳 **0** —也就是光線感測器所連接的 CounterFit Grove 接腳。

1. 在上述程式碼後方新增無限迴圈，以輪詢光線感測器的值並將其印出到主控台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    這會使用 `light` 屬性讀取目前的光線強度，此屬性屬於 `GroveLightSensor` 類別。這個屬性會讀取接腳的類比值，接著將此值印出到主控台。

1. 在 `while` 迴圈結尾加入一秒的短暫休眠，因為不需要持續檢查光線強度。休眠可降低裝置的耗電量。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 終端機中執行下列命令，以執行 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線值會輸出到主控台。起初此值會是 0。

1. 在 CounterFit 應用程式中，變更應用程式將讀取的光線感測器值。你可以用以下兩種方式之一進行：

    <em> 在光線感測器的 </em>值* 方塊中輸入數字，然後選取 <strong>設定</strong> 按鈕。你輸入的數字會是感測器傳回的值。

    <em> 勾選 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 和 </em>最大值<em> 值，然後選取 <strong>設定</strong> 按鈕。每次感測器讀取值時，都會讀取介於 </em>最小值<em> 和 </em>最大值*.

    你設定的值會輸出到主控台。變更 <em>值</em> 或 <em>隨機</em> 設定，讓數值產生變化。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 你可以在 [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) 資料夾中找到這段程式碼。

😀 你的夜燈程式成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->