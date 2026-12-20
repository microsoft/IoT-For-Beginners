# 測量溫度 - 虛擬 IoT 硬件

在本課程的這部分，你會在虛擬 IoT 裝置中加入溫度感應器。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬的 Grove 數碼濕度及溫度感應器。這樣一來，這個實驗與使用配備實體 Grove DHT11 感應器的 Raspberry Pi 相同。

這個感應器結合了 <strong>溫度感應器</strong> 和 <strong>濕度感應器</strong>, 但在這個實驗中，你只會用到溫度感應器的部分。在實體 IoT 裝置中，溫度感應器會是 [熱敏電阻](https://wikipedia.org/wiki/Thermistor) 它透過感測溫度變化時電阻的變化來測量溫度。溫度感應器通常是數碼感應器，會在內部將測得的電阻轉換為攝氏溫度 (或開爾文、華氏溫度).

### 將感應器加入 CounterFit

如要使用虛擬濕度及溫度感應器，你需要在 CounterFit 應用程式中加入這兩個感應器

#### 任務 - 將感應器加入 CounterFit

將濕度及溫度感應器加入 CounterFit 應用程式。

1. 在電腦上於名為 `temperature-sensor` 的資料夾中建立一個新的 Python 應用程式，並建立一個名為 `app.py` 的檔案和 Python 虛擬環境，然後加入 CounterFit pip 套件。

    > ⚠️ 如有需要，你可以參閱 [第 1 課中建立和設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝額外的 Pip 套件，以安裝 DHT11 感應器的 CounterFit shim。請確保你在已啟用虛擬環境的終端機中進行安裝。

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. 確保 CounterFit 網頁應用程式正在運行

1. 建立濕度感應器：

    1. 在 <em>建立感應器</em> 方框中，在 <em>感應器</em> 窗格內展開 <em>感應器類型</em> 方框並選擇 <em>濕度</em>.

    1. 保持 <em>單位</em> 設定為 <em>百分比</em>

    1. 確保 <em>引腳</em> 設定為 *5*

    1. 選擇 <strong>新增</strong> 按鈕，以在引腳 5 上建立濕度感應器

    ![濕度感應器設定](../../../../../translated_images/zh-MO/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    濕度感應器將會建立，並顯示在感應器清單中。

    ![已建立的濕度感應器](../../../../../translated_images/zh-MO/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 建立溫度感應器：

    1. 在 <em>建立感應器</em> 方框中，在 <em>感應器</em> 窗格內展開 <em>感應器類型</em> 方框並選擇 <em>溫度</em>.

    1. 保持 <em>單位</em> 設定為 <em>攝氏</em>

    1. 確保 <em>引腳</em> 設定為 *6*

    1. 選擇 <strong>新增</strong> 按鈕，以在引腳 6 上建立溫度感應器

    ![溫度感應器設定](../../../../../translated_images/zh-MO/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    溫度感應器將會建立，並顯示在感應器清單中。

    ![已建立的溫度感應器](../../../../../translated_images/zh-MO/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 編寫溫度感應器應用程式

現在可以使用 CounterFit 感應器為溫度感應器應用程式編寫程式。

### 任務 - 為溫度感應器應用程式編寫程式

為溫度感應器應用程式編寫程式。

1. 確保 `temperature-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 頂部加入以下程式碼，以將應用程式連接至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫：

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    這個 `from seeed_dht import DHT` 陳述式會匯入 `DHT` 感應器類別，讓你透過 `counterfit_shims_seeed_python_dht` 模組中的 shim 與虛擬 Grove 溫度感應器互動。

1. 在上述程式碼之後加入以下程式碼，以建立管理虛擬濕度及溫度感應器的類別執行個體：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告 `DHT` 類別的執行個體，用來管理虛擬的 <strong>數碼</strong>式 <strong>濕</strong>度及 <strong>溫</strong>度感應器。第一個參數會告訴程式，使用的感應器是虛擬 *DHT11* 感應器。第二個參數會告訴程式感應器連接到連接埠 `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 在上述程式碼之後加入無限迴圈，以輪詢溫度感應器的數值並將其輸出到主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    對 `sensor.read()` 的呼叫會傳回一個包含濕度和溫度的 tuple。你只需要溫度值，因此會忽略濕度。然後，溫度值會輸出到主控台。

1. 在 `loop` 結尾加入 10 秒的短暫休眠，因為無需持續檢查溫度水平。休眠可降低裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在已啟用虛擬環境的 VS Code 終端機中，執行以下指令來運行 Python 應用程式：

    ```sh
    python app.py
    ```

1. 在 CounterFit 應用程式中，變更應用程式將讀取的溫度感應器數值。你可以透過以下其中一種方法進行：

    <em> 在溫度感應器的 </em>數值* 方框中輸入數字，然後選擇 <strong>設定</strong> 按鈕。你輸入的數字就是感應器傳回的數值。

    <em> 勾選 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 和 </em>最大值<em> 然後選擇 <strong>設定</strong> 按鈕。每次感應器讀取數值時，都會讀取介乎 </em>最小值<em> 和 </em>最大值*.

    之間的隨機數字。 *你應該會看到你設定的數值出現在主控台中。變更* 數值 <em>或</em> 隨機

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 設定，以查看數值變化。 [💁 你可以在/code-temperature](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) virtual-device

資料夾中找到這段程式碼。😀 你的溫度感應器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->