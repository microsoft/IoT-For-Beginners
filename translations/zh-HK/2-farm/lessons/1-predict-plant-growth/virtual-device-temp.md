# 量度溫度 - 虛擬 IoT 硬件

在本課程的這部分，你會為虛擬 IoT 裝置加入溫度感應器。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬的 Grove 數碼濕度及溫度感應器。這樣一來，本實驗就與使用配備實體 Grove DHT11 感應器的 Raspberry Pi 相同。

這個感應器結合了 <strong>溫度感應器</strong> 和 <strong>濕度感應器</strong>, ，但在本實驗中，你只會使用溫度感應器部分。在實體 IoT 裝置中，溫度感應器會是 [熱敏電阻](https://wikipedia.org/wiki/Thermistor) ，透過感測溫度變化時電阻的變化來量度溫度。溫度感應器通常是數碼感應器，會在內部將量度到的電阻轉換為攝氏溫度 (（或開爾文或華氏度）。).

### 將感應器加入 CounterFit

要使用虛擬濕度及溫度感應器，你需要將這兩個感應器加入 CounterFit 應用程式

#### 工作 - 將感應器加入 CounterFit

將濕度及溫度感應器加入 CounterFit 應用程式。

1. 在電腦上建立一個新的 Python 應用程式，並放在名為 `temperature-sensor` 的資料夾中，當中只包含一個名為 `app.py` 的檔案及一個 Python 虛擬環境，然後加入 CounterFit pip 套件。

    > ⚠️ 如有需要，你可以參考 [第 1 課中建立及設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝額外的 Pip 套件，以安裝 DHT11 感應器的 CounterFit shim。請確保在已啟用虛擬環境的終端機中安裝。

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立濕度感應器：

    1. 在 <em>建立感應器</em> 方格中，於 <em>感應器</em> 窗格內，展開 <em>感應器類型</em> 方格並選擇 <em>濕度</em>.

    1. 將 <em>單位</em> 保留為 <em>百分比</em>

    1. 確保 <em>接腳</em> 設定為 *5*

    1. 選擇 <strong>新增</strong> 按鈕，在接腳 5 上建立濕度感應器

    ![濕度感應器設定](../../../../../translated_images/zh-HK/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    濕度感應器會建立，並顯示在感應器清單中。

    ![已建立的濕度感應器](../../../../../translated_images/zh-HK/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 建立溫度感應器：

    1. 在 <em>建立感應器</em> 方格中，於 <em>感應器</em> 窗格內，展開 <em>感應器類型</em> 方格並選擇 <em>溫度</em>.

    1. 將 <em>單位</em> 保留為 <em>攝氏</em>

    1. 確保 <em>接腳</em> 設定為 *6*

    1. 選擇 <strong>新增</strong> 按鈕，在接腳 6 上建立溫度感應器

    ![溫度感應器設定](../../../../../translated_images/zh-HK/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    溫度感應器會建立，並顯示在感應器清單中。

    ![已建立的溫度感應器](../../../../../translated_images/zh-HK/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 編寫溫度感應器應用程式

現在可以使用 CounterFit 感應器，為溫度感應器應用程式編寫程式。

### 工作 - 為溫度感應器應用程式編寫程式

為溫度感應器應用程式編寫程式。

1. 確保 `temperature-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 頂部加入以下程式碼，讓應用程式連接至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫：

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    這個 `from seeed_dht import DHT` 陳述式會匯入 `DHT` 感應器類別，讓你透過 `counterfit_shims_seeed_python_dht` 模組中的 shim，與虛擬 Grove 溫度感應器互動。

1. 在上述程式碼之後加入以下程式碼，建立一個管理虛擬濕度及溫度感應器的類別實例：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告一個 `DHT` 類別的實例，用來管理虛擬 <strong>數</strong>碼 <strong>濕</strong>度及 <strong>溫</strong>度感應器。第一個參數會告訴程式，所使用的感應器是虛擬 *DHT11* 感應器。第二個參數會告訴程式，感應器連接至連接埠 `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 在上述程式碼之後加入無限迴圈，以讀取溫度感應器的數值並將其輸出至主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    呼叫 `sensor.read()` 會傳回一個包含濕度及溫度的 tuple。你只需要溫度值，因此會忽略濕度。然後會將溫度值輸出至主控台。

1. 在 `loop` 的結尾加入短暫的十秒休眠，因為無須持續檢查溫度。休眠可減少裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在已啟用虛擬環境的 VS Code 終端機中，執行以下指令來執行 Python 應用程式：

    ```sh
    python app.py
    ```

1. 在 CounterFit 應用程式中，變更應用程式會讀取的溫度感應器數值。你可以用以下其中一種方式操作：

    <em> 在溫度感應器的 </em>數值* 方格中輸入數字，然後選擇 <strong>設定</strong> 按鈕。你輸入的數字會是感應器傳回的數值。

    <em> 勾選 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 及 </em>最大值<em> ，然後選擇 <strong>設定</strong> 按鈕。每次感應器讀取數值時，都會讀取介乎 </em>最小值<em> 和 </em>最大值*.

    你應該會在主控台看到你設定的數值。變更 <em>數值</em> 或 <em>隨機</em> 設定，以查看數值變化。

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 你可以在 [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) 資料夾中找到此程式碼。

😀 你的溫度感應器程式已成功運作！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->