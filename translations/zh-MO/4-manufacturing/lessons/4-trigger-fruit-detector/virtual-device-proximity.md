# 偵測接近程度 - 虛擬 IoT 硬件

在本課程的這個部分，你會在虛擬 IoT 裝置中加入接近感應器，並讀取距離。

## 硬件

虛擬 IoT 裝置會使用模擬距離感應器。

在實體 IoT 裝置中，你會使用配備雷射測距模組的感應器來偵測距離。

### 將距離感應器加入 CounterFit

要使用虛擬距離感應器，你需要在 CounterFit 應用程式中加入一個

#### 任務 - 將距離感應器加入 CounterFit

將距離感應器加入 CounterFit 應用程式。

1. 在 VS Code 中開啟 `fruit-quality-detector` 程式碼，並確保虛擬環境已啟用。

1. 安裝另一個 Pip 套件，以安裝 CounterFit shim，透過模擬 [rpi-vl53l0x Pip 套件](https://pypi.org/project/rpi-vl53l0x/)，這是一個可與 [VL53L0X 飛行時間距離感應器](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/)互動的 Python 套件。請確保你是在已啟用虛擬環境的終端機中安裝此套件。

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. 確保 CounterFit 網頁應用程式正在執行

1. 建立距離感應器：

    1. 在 <em>建立感應器</em> 方框中，在 <em>感應器</em> 窗格內，展開 <em>感應器類型</em> 方框並選取 <em>距離</em>.

    1. 將 <em>單位</em> 保留為 `Millimeter`

    1. 此感應器是 I<sup>2</sup>C 感應器，因此請將位址設為 `0x29`。如果你使用實體 VL53L0X 感應器，這個位址會是固定的。

    1. 選取 <strong>加入</strong> 按鈕以建立距離感應器

    ![距離感應器設定](../../../../../translated_images/zh-MO/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    距離感應器將會建立，並顯示在感應器清單中。

    ![已建立的距離感應器](../../../../../translated_images/zh-MO/counterfit-distance-sensor.079eefeeea0b68af.webp)

## 編寫距離感應器程式

現在可以為虛擬 IoT 裝置編寫程式，讓它使用模擬距離感應器。

### 任務 - 編寫飛行時間感應器程式

1. 在 `fruit-quality-detector` 專案中建立一個名為 `distance-sensor.py`.

    > 💁 模擬多個 IoT 裝置的簡單方法，是為每個裝置建立不同的 Python 檔案，然後同時執行它們。

1. 使用以下程式碼連線至 CounterFit：

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 在此程式碼下方加入以下程式碼：

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    這會匯入 VL53L0X 飛行時間感應器的感應器程式庫 shim。

1. 在這段程式碼下方，加入以下程式碼以存取感應器：

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    這段程式碼會宣告一個距離感應器，然後啟動感應器。

1. 最後，加入一個無限迴圈來讀取距離：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    這段程式碼會等待感應器準備好讀取數值，然後將數值輸出到主控台。

1. 執行此程式碼。

    > 💁 別忘了這個檔案名為 `distance-sensor.py`! 請使用 Python 執行此程式，而不是 `app.py`.

1. 你會在主控台看到距離測量值。更改 CounterFit 中的數值，即可查看測量值的變化；你也可以使用隨機數值。

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 你可以在 [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) 資料夾中找到此程式碼。

😀 你的接近感應器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->