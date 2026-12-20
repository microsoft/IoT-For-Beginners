# 控制繼電器 - 虛擬 IoT 硬體

在本課程中，除了土壤濕度感測器之外，您還會在虛擬 IoT 裝置中新增繼電器，並根據土壤濕度來控制它。

## 虛擬硬體

虛擬 IoT 裝置會使用模擬的 Grove 繼電器。這樣一來，本實驗的操作方式就會與使用實體 Grove 繼電器的 Raspberry Pi 相同。

在實體 IoT 裝置中，繼電器會是常開型繼電器 (也就是說，沒有訊號傳送至繼電器時，輸出電路會保持開啟，也就是中斷連接)。這類繼電器可承載最高 250V、10A 的輸出電路。

### 將繼電器新增至 CounterFit

若要使用虛擬繼電器，您必須將它新增至 CounterFit 應用程式

#### 工作

將繼電器新增至 CounterFit 應用程式。

1. 開啟 `soil-moisture-sensor` 如果尚未開啟，請在 VS Code 中開啟上一堂課的專案。您將在此專案中新增內容。

1. 確認 CounterFit 網頁應用程式正在執行

1. 建立繼電器：

    1. 在 <em>建立致動器</em> 方塊中，於 <em>致動器</em> 窗格中，展開 <em>致動器類型</em> 方塊並選取 <em>繼電器</em>.

    1. 將 <em>腳位</em> 設為 *5*

    1. 選取 <strong>新增</strong> 按鈕，在 Pin 5 上建立繼電器

    ![繼電器設定](../../../../../translated_images/zh-TW/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    繼電器會建立並出現在致動器清單中。

    ![已建立的繼電器](../../../../../translated_images/zh-TW/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## 撰寫繼電器程式

現在可以為土壤濕度感測器應用程式撰寫程式，讓它使用虛擬繼電器。

### 工作

為虛擬裝置撰寫程式。

1. 開啟 `soil-moisture-sensor` 如果尚未開啟，請在 VS Code 中開啟上一堂課的專案。您將在此專案中新增內容。

1. 將下列程式碼新增至 `app.py` 檔案中，放在現有的匯入陳述式下方：

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    這個陳述式會從 `GroveRelay` 匯入 Grove Python shim 程式庫中的項目，以便與虛擬 Grove 繼電器互動。

1. 在 `ADC` 類別宣告下方新增下列程式碼，以建立 `GroveRelay` 執行個體：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用腳位 **5**, 來建立繼電器；這就是您連接繼電器的腳位。

1. 若要測試繼電器是否正常運作，請將下列程式碼新增至 `while True:` 迴圈中：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    這段程式碼會開啟繼電器，等待 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器每 10 秒會開啟和關閉一次，開啟與關閉之間會延遲半秒。您會在 CounterFit 應用程式中看到虛擬繼電器隨著繼電器開啟和關閉而閉合及開啟。

    ![虛擬繼電器開啟和關閉](../../../../../images/virtual-relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已可正常運作，可以根據土壤濕度讀數來控制它。

### 工作

控制繼電器。

1. 刪除您新增來測試繼電器的 3 行程式碼，並以以下程式碼取代：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    這段程式碼會檢查土壤濕度感測器的土壤濕度值。如果數值高於 450，就會開啟繼電器；如果低於 450，就會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。您會看到繼電器依土壤濕度值而開啟或關閉。變更 <em>數值</em> 或 <em>隨機</em> 設定，查看數值變化。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 您可以在 [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) 資料夾中找到這段程式碼。

😀 您已成功完成使用虛擬土壤濕度感測器控制繼電器的程式！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->