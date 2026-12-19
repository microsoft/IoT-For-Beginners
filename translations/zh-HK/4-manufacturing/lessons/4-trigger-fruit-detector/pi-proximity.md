# 偵測接近程度 - Raspberry Pi

在本課程的這部分，你會在 Raspberry Pi 加入一個接近感應器，並讀取距離。

## 硬件

Raspberry Pi 需要一個接近感應器。

你會使用的感應器是 [Grove 飛行時間距離感應器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。這個感應器使用激光測距模組偵測距離。它的測量範圍為 10 mm 至 2000 mm (1 cm 至 2 m)，在此範圍內回報的數值相當準確；距離超過 1000 mm 時，則會回報為 8109 mm。

激光測距儀位於感應器背面，與 Grove 插座位於相反的一面。

這是一個 I<sup>2</sup>C 感應器。

### 連接飛行時間感應器

Grove 飛行時間感應器可以連接到 Raspberry Pi。

#### 任務 - 連接飛行時間感應器

連接飛行時間感應器。

![Grove 飛行時間感應器](../../../../../translated_images/zh-HK/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 線的一端插入飛行時間感應器的插座。插頭只有一個方向可以插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 線的另一端連接到其中一個標有 I<sup>2</sup>C 的插座 **I<sup>2</sup>C** 上，這些插座位於連接到 Pi 的 Grove Base HAT 底部一排，在 GPI 針腳的相反一端，並且在相機排線插槽旁邊。

![連接到 I²C 插座的 Grove 飛行時間感應器](../../../../../translated_images/zh-HK/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## 編寫飛行時間感應器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的飛行時間感應器。

### 任務 - 編寫飛行時間感應器程式

為裝置編寫程式。

1. 開啟 Pi 電源，並等候它啟動。

1. 開啟 `fruit-quality-detector` ，可直接在 Pi 上使用 VS Code，或透過 Remote SSH 擴充功能連線。

1. 安裝 rpi-vl53l0x Pip 套件。這個 Python 套件可與 VL53L0X 飛行時間距離感應器互動。使用以下 pip 指令安裝：

    ```sh
    pip install rpi-vl53l0x
    ```

1. 在這個專案中建立一個名為 `distance-sensor.py`.

    > 💁 模擬多個 IoT 裝置的簡單方法，是為每個裝置分別建立一個 Python 檔案，然後同時執行它們。

1. 在這個檔案加入以下程式碼：

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    這會匯入 Grove I<sup>2</sup>C 匯流排程式庫，以及 Grove 飛行時間感應器內置核心感應器硬件的感應器程式庫。

1. 在此下方加入以下程式碼，以存取感應器：

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    這段程式碼使用 Grove I<sup>2</sup>C 匯流排宣告一個距離感應器，然後啟動感應器。

1. 最後，加入一個無限迴圈來讀取距離：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    這段程式碼會等候感應器準備好可讀取的數值，然後將數值列印到主控台。

1. 執行這段程式碼。

    > 💁 別忘記這個檔案名為 `distance-sensor.py`! 請確保使用 Python 執行這個檔案，而不是 `app.py`.

1. 你會在主控台看到距離測量結果。將物件放在感應器附近，就會看到測量到的距離：

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感應器背面，因此測量距離時，請確保使用正確的一面。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-HK/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 你可以在 [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) 資料夾中找到這段程式碼。

😀 你的接近感應器程式成功運作了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->