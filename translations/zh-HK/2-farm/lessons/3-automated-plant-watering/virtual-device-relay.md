# 控制繼電器 - 虛擬 IoT 硬件

本課程中，你會在虛擬 IoT 裝置中加入繼電器，以及土壤濕度感應器，並根據土壤濕度控制繼電器。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬 Grove 繼電器。這樣本實驗便與使用 Raspberry Pi 配合實體 Grove 繼電器時保持一致。

在實體 IoT 裝置中，繼電器會是常開繼電器 (即是沒有訊號傳送至繼電器時，輸出電路會保持開路，或中斷連接)。這類繼電器可處理最高 250V、10A 的輸出電路。

### 將繼電器加入 CounterFit

如要使用虛擬繼電器，你需要將它加入 CounterFit 應用程式

#### 任務

將繼電器加入 CounterFit 應用程式。

1. 開啟 `soil-moisture-sensor` 如果上堂的專案尚未在 VS Code 中開啟，請開啟它。你會在這個專案中加入內容。

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立繼電器：

    1. 在 <em>建立致動器</em> 方格中，在 <em>致動器</em> 窗格內，打開 <em>致動器類型</em> 方格並選取 <em>繼電器</em>.

    1. 將 <em>接腳</em> 設定為 *5*

    1. 選取 <strong>新增</strong> 按鈕，在 Pin 5 上建立繼電器

    ![繼電器設定](../../../../../translated_images/zh-HK/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    繼電器會建立並顯示在致動器清單中。

    ![已建立的繼電器](../../../../../translated_images/zh-HK/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## 編寫繼電器程式

現在可以編寫土壤濕度感應器應用程式，令它使用虛擬繼電器。

### 任務

編寫虛擬裝置的程式。

1. 開啟 `soil-moisture-sensor` 如果上堂的專案尚未在 VS Code 中開啟，請開啟它。你會在這個專案中加入內容。

1. 在以下位置加入以下程式碼 `app.py` 檔案中現有匯入指令的下方：

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    這個陳述式會從 Grove Python shim 程式庫匯入 `GroveRelay` ，以便與虛擬 Grove 繼電器互動。

1. 在以下類別的宣告下方加入以下程式碼 `ADC` 類別，以建立 `GroveRelay` 執行個體：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用接腳建立繼電器 **5**, ，即你連接繼電器的接腳。

1. 如要測試繼電器是否正常運作，請在以下位置加入以下程式碼 `while True:` 迴圈：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    程式碼會開啟繼電器，等候 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器會每隔 10 秒開啟和關閉一次，開啟和關閉之間會延遲半秒。繼電器開啟和關閉時，你會在 CounterFit 應用程式中看到虛擬繼電器閉合和打開。

    ![虛擬繼電器開啟和關閉](../../../../../images/virtual-relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已正常運作，可以根據土壤濕度讀數控制它。

### 任務

控制繼電器。

1. 刪除你加入以測試繼電器的 3 行程式碼，並以以下程式碼取代：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    此程式碼會檢查土壤濕度感應器的土壤濕度值。如果高於 450，便會開啟繼電器；如果低於 450，則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。你會看到繼電器根據土壤濕度水平開啟或關閉。更改 <em>數值</em> 或 <em>隨機</em> 土壤濕度感應器的設定，以查看數值變化。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) 資料夾中找到這段程式碼。

😀 你成功完成了由虛擬土壤濕度感應器控制繼電器的程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->