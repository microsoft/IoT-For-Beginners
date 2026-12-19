# 測量土壤濕度 - 虛擬 IoT 硬體

在本課程的這個部分，你將在虛擬 IoT 裝置中新增電容式土壤濕度感測器，並讀取它傳回的數值。

## 虛擬硬體

虛擬 IoT 裝置將使用模擬的 Grove 電容式土壤濕度感測器。這樣一來，本實驗的操作方式就會與使用搭載實體 Grove 電容式土壤濕度感測器的 Raspberry Pi 相同。

在實體 IoT 裝置中，土壤濕度感測器會是電容式感測器，透過偵測土壤的電容來測量土壤濕度；電容會隨著土壤濕度變化而改變。土壤濕度越高，電壓就越低。

這是類比感測器，因此會使用模擬的 10 位元 ADC 回報 1 到 1,023 之間的數值。

### 將土壤濕度感測器新增至 CounterFit

若要使用虛擬土壤濕度感測器，你需要將它新增至 CounterFit 應用程式。

#### 工作 - 將土壤濕度感測器新增至 CounterFit

將土壤濕度感測器新增至 CounterFit 應用程式。

1. 在電腦上建立新的 Python 應用程式，並放在名為 `soil-moisture-sensor` 的資料夾中，該資料夾內含一個名為 `app.py` 的檔案，並建立 Python 虛擬環境及安裝 CounterFit pip 套件。

    > ⚠️ 如有需要，請參閱 [第 1 課中建立及設定 CounterFit Python 專案的操作說明](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. 確認 CounterFit Web 應用程式正在執行

1. 建立土壤濕度感測器：

    1. 在 <em>建立感測器</em> 方塊中，前往 <em>感測器</em> 窗格，展開 <em>感測器類型</em> 方塊，然後選取 <em>土壤濕度</em>.

    1. 將 <em>單位</em> 保留為 <em>無單位</em>

    1. 確認 <em>接腳</em> 設定為 *0*

    1. 選取 <strong>新增</strong> 按鈕，以在 Pin 0 上建立 <em>土壤濕度</em> 感測器

    ![土壤濕度感測器設定](../../../../../translated_images/zh-TW/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    土壤濕度感測器將會建立，並顯示在感測器清單中。

    ![已建立的土壤濕度感測器](../../../../../translated_images/zh-TW/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## 撰寫土壤濕度感測器應用程式

現在可以使用 CounterFit 感測器來撰寫土壤濕度感測器應用程式。

### 工作 - 撰寫土壤濕度感測器應用程式

撰寫土壤濕度感測器應用程式。

1. 確認 `soil-moisture-sensor` 應用程式已在 VS Code 中開啟

1. 開啟 `app.py` 檔案

1. 在 `app.py` 頂端加入以下程式碼，將應用程式連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在 `app.py` 檔案中加入以下程式碼，以匯入一些必要的程式庫：

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    此 `import time` 陳述式會匯入 `time` 模組，供稍後在本作業中使用。

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. 在下方加入以下程式碼，建立 `ADC` 類別的執行個體：

    ```python
    adc = ADC()
    ```

1. 加入無限迴圈，從接腳 0 上的這個 ADC 讀取數值，並將結果寫入主控台。每次讀取之間，這個迴圈可以休眠 10 秒。

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. 在 CounterFit 應用程式中，變更應用程式要讀取的土壤濕度感測器數值。你可以透過以下兩種方式之一進行：

    <em> 在土壤濕度感測器的 </em>數值* 方塊中輸入數字，然後選取 <strong>設定</strong> 按鈕。你輸入的數字就是感測器回傳的數值。

    <em> 勾選 </em>隨機<em> 核取方塊，並輸入 </em>最小值<em> 和 </em>最大值<em> ，然後選取 <strong>設定</strong> 按鈕。感測器每次讀取數值時，都會讀取介於 </em>最小值<em> 和 </em>最大值*.

1. 之間的隨機數字。執行 Python 應用程式。你會看到土壤濕度測量值寫入主控台。變更 <em>數值</em> 或 <em>隨機</em> 設定，即可查看數值變化。

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 你可以在 [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) 資料夾中找到這段程式碼。

😀 土壤濕度感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->