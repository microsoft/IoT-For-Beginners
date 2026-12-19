# 建立夜燈 - 虛擬 IoT 硬件

在本課程的這部分，你會在虛擬 IoT 裝置加入光線感應器。

## 虛擬硬件

夜燈需要一個在 CounterFit 應用程式中建立的感應器。

感應器是 <strong>光線感應器</strong>. 在實體 IoT 裝置中，它會是 [光電二極管](https://wikipedia.org/wiki/Photodiode) ，可將光線轉換成電訊號。光線感應器是模擬感應器，會傳送一個整數值，表示相對光線量；這個值不會對應任何標準測量單位，例如 [勒克斯](https://wikipedia.org/wiki/Lux).

### 將感應器加入 CounterFit

如要使用虛擬光線感應器，你需要將它加入 CounterFit 應用程式

#### 任務 - 將感應器加入 CounterFit

將光線感應器加入 CounterFit 應用程式。

1. 確保 CounterFit 網頁應用程式仍在上一部分作業中啟動。如果沒有，請啟動它。

1. 建立光線感應器：

    1. 在 <em>建立感應器</em> 方格中，於 <em>感應器</em> 窗格內，打開 <em>感應器類型</em> 方格，然後選擇 <em>光線</em>.

    1. 讓 <em>單位</em> 維持為 *NoUnits*

    1. 確保 <em>接腳</em> 設定為 *0*

    1. 選擇 <strong>新增</strong> 按鈕，在接腳 0 建立光線感應器

    ![光線感應器設定](../../../../../translated_images/zh-HK/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    光線感應器將會建立，並顯示在感應器清單中。

    ![已建立的光線感應器](../../../../../translated_images/zh-HK/counterfit-light-sensor.5d0f5584df56b90f.webp)

## 編寫光線感應器程式

現在可以為裝置編寫程式，以使用內置光線感應器。

### 任務 - 為光線感應器編寫程式

為裝置編寫程式。

1. 在 VS Code 中開啟你在上一部分作業中建立的夜燈專案。如有需要，請終止並重新建立終端機，確保它在虛擬環境中執行。

1. 開啟 `app.py` 檔案

1. 在 `app.py` 檔案頂部加入以下程式碼，與其餘 `import` 陳述式放在一起，以匯入一些所需的程式庫：

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    這個 `import time` 陳述式會匯入 Python `time` 模組，稍後會在本作業中使用。

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. 在檔案底部加入以下程式碼，建立管理光線感應器的類別執行個體：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    這一行 `light_sensor = GroveLightSensor(0)` 會建立 `GroveLightSensor` 類別的執行個體，並連接至接腳 **0** ——光線感應器所連接的 CounterFit Grove 接腳。

1. 在上述程式碼後加入一個無限迴圈，以讀取光線感應器的值並將其輸出至主控台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    這會使用 `light` 屬性讀取 `GroveLightSensor` 類別的目前光線強度。這個屬性會從接腳讀取模擬值，然後將此值輸出至主控台。

1. 在 `while` 迴圈的結尾加入一秒鐘的短暫休眠，因為無需持續檢查光線強度。休眠可降低裝置的耗電量。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 終端機中執行以下指令，以執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線值會輸出至主控台。起初，這個值會是 0。

1. 在 CounterFit 應用程式中，變更應用程式將讀取的光線感應器值。你可以透過以下其中一種方式進行：

    <em> 在光線感應器的 </em>值* 方格中輸入數字，然後選擇 <strong>設定</strong> 按鈕。你輸入的數字會是感應器傳回的值。

    <em> 選取 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 和 </em>最大值<em> ，然後選擇 <strong>設定</strong> 按鈕。感應器每次讀取數值時，都會讀取介乎 </em>最小值<em> 和 </em>最大值*.

    之間的隨機數字。你設定的值會輸出至主控台。變更 <em>值</em> 或 <em>隨機</em> 設定，讓數值有所變化。

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 你可以在 [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) 資料夾中找到這段程式碼。

😀 你的夜燈程式成功運作！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->