# 偵測距離 - 虛擬 IoT 硬體

在本課程的這個部分中，你將在虛擬 IoT 裝置中新增一個距離感測器，並讀取距離。

## 硬體

虛擬 IoT 裝置將使用模擬的距離感測器。

在實體 IoT 裝置中，你會使用搭載雷射測距模組的感測器來偵測距離。

### 將距離感測器新增至 CounterFit

若要使用虛擬距離感測器，你需要將它新增至 CounterFit 應用程式

#### 工作 - 將距離感測器新增至 CounterFit

將距離感測器新增至 CounterFit 應用程式。

1. 開啟 `fruit-quality-detector` 程式碼，並在 VS Code 中確認虛擬環境已啟用。

1. 安裝額外的 Pip 套件，以安裝 CounterFit shim，透過模擬以下套件來與距離感測器通訊： [rpi-vl53l0x Pip 套件](https://pypi.org/project/rpi-vl53l0x/)，這是一個可與 [VL53L0X 飛時測距感測器](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)互動的 Python 套件。請確認你是在已啟用虛擬環境的終端機中安裝此套件。

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. 確認 CounterFit 網頁應用程式正在執行

1. 建立距離感測器：

    1. 在 <em>建立感測器</em> 方塊中的 <em>感測器</em> 窗格內，展開 <em>感測器類型</em> 方塊，並選取 <em>距離</em>.

    1. 將 <em>單位</em> 保持為 `Millimeter`

    1. 這個感測器是 I<sup>2</sup>C 感測器，因此請將位址設為 `0x29`。如果你使用實體 VL53L0X 感測器，這個位址會是硬式編碼的。

    1. 選取 <strong>新增</strong> 按鈕以建立距離感測器

    ![距離感測器設定](../../../../../translated_images/zh-TW/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    距離感測器將會建立，並顯示在感測器清單中。

    ![已建立的距離感測器](../../../../../translated_images/zh-TW/counterfit-distance-sensor.079eefeeea0b68af.webp)

## 編寫距離感測器程式

現在可以為虛擬 IoT 裝置編寫程式，讓它使用模擬的距離感測器。

### 工作 - 為飛時測距感測器編寫程式

1. 在 `fruit-quality-detector` 專案中建立名為 `distance-sensor.py`.

    > 💁 模擬多個 IoT 裝置的一個簡單方法，是將每個裝置放在不同的 Python 檔案中，然後同時執行它們。

1. 使用以下程式碼連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在下方新增以下程式碼：

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    這會匯入 VL53L0X 飛時測距感測器的感測器程式庫 shim。

1. 在下方新增以下程式碼以存取感測器：

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    這段程式碼會宣告一個距離感測器，然後啟動感測器。

1. 最後，新增一個無限迴圈來讀取距離：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    這段程式碼會等待感測器有可讀取的值，然後將它列印到主控台。

1. 執行這段程式碼。

    > 💁 別忘了這個檔案名為 `distance-sensor.py`! 請務必使用 Python 執行，而不是 `app.py`.

1. 你會看到距離測量值出現在主控台中。請在 CounterFit 中變更數值，查看測量值如何改變，或使用隨機值。

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 你可以在 [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的近接感測器程式執行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->