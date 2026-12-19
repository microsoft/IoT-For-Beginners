# 測量溫度 - 虛擬 IoT 硬體

在本課程的這個部分中，你將在虛擬 IoT 裝置中新增溫度感測器。

## 虛擬硬體

虛擬 IoT 裝置將使用模擬的 Grove 數位濕度與溫度感測器。這讓本實驗與使用實體 Grove DHT11 感測器的 Raspberry Pi 實驗相同。

此感測器結合了 <strong>溫度感測器</strong> 和 <strong>濕度感測器</strong>, 但在本實驗中，你只會用到溫度感測器元件。在實體 IoT 裝置中，溫度感測器會是 [熱敏電阻](https://wikipedia.org/wiki/Thermistor) 它會在溫度變化時感測電阻的變化，以測量溫度。溫度感測器通常是數位感測器，會在內部將測得的電阻轉換為攝氏溫度 (或克耳文、華氏溫度).

### 將感測器新增至 CounterFit

若要使用虛擬濕度與溫度感測器，你需要將這兩個感測器新增至 CounterFit 應用程式

#### 工作 - 將感測器新增至 CounterFit

將濕度與溫度感測器新增至 CounterFit 應用程式。

1. 在電腦上建立一個新的 Python 應用程式，並放在名為 `temperature-sensor` 的資料夾中，該應用程式包含一個名為 `app.py` 的檔案和 Python 虛擬環境，並新增 CounterFit pip 套件。

    > ⚠️ 如有需要，請參閱 [第 1 課中建立及設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 安裝另一個 Pip 套件，以安裝 DHT11 感測器的 CounterFit shim。請確認你是在已啟用虛擬環境的終端機中安裝此套件。

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. 確認 CounterFit Web 應用程式正在執行

1. 建立濕度感測器：

    1. 在 <em>建立感測器</em> 方塊中，於 <em>感測器</em> 窗格中展開 <em>感測器類型</em> 方塊，並選取 <em>濕度</em>.

    1. 將 <em>單位</em> 維持設定為 <em>百分比</em>

    1. 確認 <em>接腳</em> 設定為 *5*

    1. 選取 <strong>新增</strong> 按鈕，在接腳 5 上建立濕度感測器

    ![濕度感測器設定](../../../../../translated_images/zh-TW/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    濕度感測器將會建立，並顯示在感測器清單中。

    ![已建立的濕度感測器](../../../../../translated_images/zh-TW/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. 建立溫度感測器：

    1. 在 <em>建立感測器</em> 方塊中，於 <em>感測器</em> 窗格中展開 <em>感測器類型</em> 方塊，並選取 <em>溫度</em>.

    1. 將 <em>單位</em> 維持設定為 <em>攝氏</em>

    1. 確認 <em>接腳</em> 設定為 *6*

    1. 選取 <strong>新增</strong> 按鈕，在接腳 6 上建立溫度感測器

    ![溫度感測器設定](../../../../../translated_images/zh-TW/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    溫度感測器將會建立，並顯示在感測器清單中。

    ![已建立的溫度感測器](../../../../../translated_images/zh-TW/counterfit-temperature-sensor.f0560236c96a9016.webp)

## 撰寫溫度感測器應用程式

現在可以使用 CounterFit 感測器來撰寫溫度感測器應用程式。

### 工作 - 撰寫溫度感測器應用程式

撰寫溫度感測器應用程式。

1. 確認 `temperature-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 的頂端新增下列程式碼，以將應用程式連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 檔案中新增下列程式碼，以匯入所需的程式庫：

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    此 `from seeed_dht import DHT` 陳述式會匯入 `DHT` 感測器類別，以透過 shim 與虛擬 Grove 溫度感測器互動；此 shim 來自 `counterfit_shims_seeed_python_dht` 模組。

1. 在上述程式碼後新增下列程式碼，以建立管理虛擬濕度與溫度感測器的類別執行個體：

    ```python
    sensor = DHT("11", 5)
    ```

    這會宣告一個 `DHT` 類別的執行個體，用來管理虛擬 <strong>數</strong>位 <strong>濕</strong>度與 <strong>溫</strong>度感測器。第一個參數會告訴程式碼，使用的感測器是虛擬的 *DHT11* 感測器。第二個參數會告訴程式碼，感測器連接到連接埠 `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. 在上述程式碼後新增無限迴圈，以讀取溫度感測器的值並將其列印到主控台：

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    呼叫 `sensor.read()` 會傳回由濕度與溫度組成的 Tuple。你只需要溫度值，因此會忽略濕度。接著會將溫度值列印到主控台。

1. 在 `loop` 的結尾加入短暫休眠十秒，因為不需要持續檢查溫度。休眠可降低裝置的耗電量。

    ```python
    time.sleep(10)
    ```

1. 在已啟用虛擬環境的 VS Code 終端機中，執行下列指令來執行 Python 應用程式：

    ```sh
    python app.py
    ```

1. 在 CounterFit 應用程式中，變更應用程式將讀取的溫度感測器值。你可以透過以下兩種方式之一進行：

    <em> 在溫度感測器的 </em>值* 方塊中輸入數字，然後選取 <strong>設定</strong> 按鈕。你輸入的數字就是感測器傳回的值。

    <em> 勾選 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 和 </em>最大值<em> 然後選取 <strong>設定</strong> 按鈕。每次感測器讀取數值時，都會讀取介於 </em>最小值<em> 和 </em>最大值*.

    之間的隨機數字。你應該會在主控台看到你設定的值。變更 <em>值</em> 或 <em>隨機</em> 設定，即可查看數值變化。

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 你可以在 [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) 資料夾中找到這段程式碼。

😀 你的溫度感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->