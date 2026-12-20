# 測量土壤濕度 - 虛擬 IoT 硬件

在本課程的這部分，你會在虛擬 IoT 裝置加入電容式土壤濕度感應器，並讀取其數值。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬的 Grove 電容式土壤濕度感應器。這樣一來，本實驗就與使用配備實體 Grove 電容式土壤濕度感應器的 Raspberry Pi 相同。

在實體 IoT 裝置中，土壤濕度感應器會是電容式感應器，透過偵測土壤的電容來測量土壤濕度；電容會隨着土壤濕度變化而改變。土壤濕度增加時，電壓會下降。

這是模擬感應器，因此會使用模擬的 10 位元 ADC，回報 1 至 1,023 之間的數值。

### 將土壤濕度感應器加入 CounterFit

如要使用虛擬土壤濕度感應器，你需要將它加入 CounterFit 應用程式。

#### 工作 - 將土壤濕度感應器加入 CounterFit

將土壤濕度感應器加入 CounterFit 應用程式。

1. 在電腦上建立一個新的 Python 應用程式，並放在名為 `soil-moisture-sensor` 的資料夾中，當中只包含一個名為 `app.py` 的檔案，並建立 Python 虛擬環境，再加入 CounterFit pip 套件。

    > ⚠️ 如有需要，你可以參考 [第 1 課中建立及設定 CounterFit Python 專案的指示](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立土壤濕度感應器：

    1. 在「 <em>建立感應器</em> 」方格中，於「 <em>感應器</em> 」窗格內，展開「 <em>感應器類型</em> 」方格，然後選取 <em>土壤濕度</em>.

    1. 將 <em>單位</em> 設定為 *NoUnits*

    1. 確保 *Pin* 設定為 *0*

    1. 選取 <strong>新增</strong> 按鈕，以建立 <em>土壤濕度</em> 感應器，並將其設於 Pin 0

    ![土壤濕度感應器設定](../../../../../translated_images/zh-HK/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    土壤濕度感應器會建立完成，並顯示在感應器清單中。

    ![已建立的土壤濕度感應器](../../../../../translated_images/zh-HK/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## 編寫土壤濕度感應器應用程式

現在可以使用 CounterFit 感應器來編寫土壤濕度感應器應用程式。

### 工作 - 編寫土壤濕度感應器應用程式

編寫土壤濕度感應器應用程式。

1. 確保 `soil-moisture-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 中加入以下程式碼，以連接應用程式與 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 檔案中加入以下程式碼，以匯入一些所需的程式庫：

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    這個 `import time` 陳述式會匯入 `time` 模組，以便在本作業稍後使用。

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. 在下方加入以下程式碼，建立 `ADC` 類別的執行個體：

    ```python
    adc = ADC()
    ```

1. 加入一個無限迴圈，從這個 ADC 的 pin 0 讀取數值，並將結果輸出到主控台。然後，迴圈可以在兩次讀取之間休眠 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. 在 CounterFit 應用程式中，變更應用程式將會讀取的土壤濕度感應器數值。你可以透過以下兩種方法之一來完成：

    <em> 在土壤濕度感應器的 </em>數值* 方格中輸入一個數字，然後選取 <strong>設定</strong> 按鈕。你輸入的數字會是感應器回傳的數值。

    <em> 選取 </em>隨機<em> 核取方塊，然後輸入 </em>最小值<em> 和 </em>最大值<em> ，再選取 <strong>設定</strong> 按鈕。每次感應器讀取數值時，都會讀取一個介乎 </em>最小值<em> 和 </em>最大值*.

1. 之間的隨機數字。 <em>數值</em> 或 <em>隨機</em> 設定，看看數值如何變化。

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 你可以在以下 [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) 資料夾中找到這段程式碼。

😀 你的土壤濕度感應器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->