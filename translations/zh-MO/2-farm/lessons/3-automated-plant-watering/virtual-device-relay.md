# 控制繼電器 - 虛擬 IoT 硬件

在本課程的這部分，你會在虛擬 IoT 裝置中加入繼電器，並根據土壤濕度水平控制它，此外亦會使用土壤濕度感測器。

## 虛擬硬件

虛擬 IoT 裝置會使用模擬的 Grove 繼電器。這樣一來，本實驗與使用 Raspberry Pi 及實體 Grove 繼電器的實驗相同。

在實體 IoT 裝置中，繼電器會是常開繼電器 (即沒有訊號傳送至繼電器時，輸出電路會保持開路或斷開狀態)。這類繼電器可處理最高 250V、10A 的輸出電路。

### 將繼電器加入 CounterFit

要使用虛擬繼電器，你需要將它加入 CounterFit 應用程式

#### 任務

將繼電器加入 CounterFit 應用程式。

1. 開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟），在 VS Code 中開啟。你會在此專案中新增內容。

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立繼電器：

    1. 在 <em>建立致動器</em> 方框中，於 <em>致動器</em> 窗格內，展開 <em>致動器類型</em> 方框並選取 <em>繼電器</em>.

    1. 將 <em>針腳</em> 設為 *5*

    1. 選取 <strong>新增</strong> 按鈕，在針腳 5 上建立繼電器

    ![繼電器設定](../../../../../translated_images/zh-MO/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    繼電器將會建立，並顯示在致動器清單中。

    ![已建立的繼電器](../../../../../translated_images/zh-MO/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## 編寫繼電器程式

現在可以編寫土壤濕度感測器應用程式，讓它使用虛擬繼電器。

### 任務

編寫虛擬裝置的程式。

1. 開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟），在 VS Code 中開啟。你會在此專案中新增內容。

1. 在現有匯入語句下方，將以下程式碼加入 `app.py` 檔案：

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    此陳述式會從 Grove Python shim 程式庫匯入 `GroveRelay` ，以便與虛擬 Grove 繼電器互動。

1. 在 `ADC` 類別宣告下方加入以下程式碼，以建立一個 `GroveRelay` 執行個體：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用針腳 **5**, 建立繼電器，而這就是你連接繼電器的針腳。

1. 要測試繼電器是否正常運作，請在 `while True:` 迴圈中加入以下程式碼：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    程式碼會開啟繼電器，等待 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器會每隔 10 秒開啟和關閉一次，開啟與關閉之間會延遲半秒。繼電器開啟和關閉時，你會看到 CounterFit 應用程式中的虛擬繼電器相應地閉合和斷開。

    ![虛擬繼電器正在開啟和關閉](../../../../../images/virtual-relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已正常運作，可以根據土壤濕度讀數控制它。

### 任務

控制繼電器。

1. 刪除你為測試繼電器而加入的 3 行程式碼，並以以下程式碼取代：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    此程式碼會檢查土壤濕度感測器測得的土壤濕度水平。如果讀數高於 450，便會開啟繼電器；如果低於 450，則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。繼電器會根據土壤濕度水平開啟或關閉。調整土壤濕度感測器的 <em>數值</em> 或 <em>隨機</em> 設定，查看數值如何變化。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) 資料夾中找到此程式碼。

😀 成功完成以虛擬土壤濕度感測器控制繼電器的程式！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->