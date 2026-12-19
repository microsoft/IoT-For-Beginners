# 偵測接近情況 - Raspberry Pi

在本課程的這個部分，你會為 Raspberry Pi 加入一個接近感測器，並讀取距離。

## 硬件

Raspberry Pi 需要一個接近感測器。

你將使用的感測器是 [Grove 飛行時間距離感測器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。這個感測器使用激光測距模組來偵測距離。其測量範圍為 10 mm 至 2000 mm (1 厘米至 2 米)，並能相當準確地回報此範圍內的數值；距離超過 1000 mm 時，則會回報為 8109 mm。

激光測距儀位於感測器背面，即與 Grove 插座相反的一側。

這是一個 I<sup>2</sup>C 感測器。

### 連接飛行時間感測器

Grove 飛行時間感測器可以連接至 Raspberry Pi。

#### 任務 - 連接飛行時間感測器

連接飛行時間感測器。

![一個 Grove 飛行時間感測器](../../../../../translated_images/zh-MO/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 纜線的一端插入飛行時間感測器的插座。纜線只有一個方向可以插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 纜線的另一端連接至其中一個 I<sup>2</sup>C 插座，這些插座標示為 **I<sup>2</sup>C** ，位於連接到 Pi 的 Grove Base 擴充板上。這些插座位於底排，與 GPI 針腳相反的一端，並在相機纜線插槽旁邊。

![連接到 I²C 插座的 Grove 飛行時間感測器](../../../../../translated_images/zh-MO/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## 編寫飛行時間感測器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的飛行時間感測器。

### 任務 - 編寫飛行時間感測器程式

為裝置編寫程式。

1. 啟動 Pi，並等待它完成開機。

1. 開啟 `fruit-quality-detector` VS Code 中的程式碼；你可以直接在 Pi 上操作，或透過 Remote SSH 擴充功能連線。

1. 安裝 rpi-vl53l0x Pip 套件。這是一個可與 VL53L0X 飛行時間距離感測器互動的 Python 套件。使用以下 pip 指令進行安裝

    ```sh
    pip install rpi-vl53l0x
    ```

1. 在此專案中建立一個名為 `distance-sensor.py`.

    > 💁 模擬多個物聯網裝置的一個簡單方法，是為每個裝置建立不同的 Python 檔案，然後同時執行它們。

1. 在此檔案中加入以下程式碼：

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    這會匯入 Grove I<sup>2</sup>C 匯流排程式庫，以及 Grove 飛行時間感測器內建核心感測器硬件的感測器程式庫。

1. 在這段程式碼下方，加入以下程式碼以存取感測器：

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    這段程式碼透過 Grove I<sup>2</sup>C 匯流排宣告一個距離感測器，然後啟動感測器。

1. 最後，加入一個無限迴圈來讀取距離：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    這段程式碼會等待感測器準備好讀取數值，然後將數值輸出到主控台。

1. 執行此程式碼。

    > 💁 別忘記這個檔案名為 `distance-sensor.py`! 請確保使用 Python 執行此檔案，而不是 `app.py`.

1. 你會看到距離測量值出現在主控台中。將物件放在感測器附近，就會看到距離測量值：

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感測器背面，因此測量距離時，請確保使用正確的一面。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-MO/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 你可以在 [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) 資料夾中找到此程式碼。

😀 你的接近感測器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->