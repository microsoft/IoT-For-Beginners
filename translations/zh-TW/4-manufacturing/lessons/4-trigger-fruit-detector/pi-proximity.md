# 偵測接近物體 - Raspberry Pi

在本課程的這個部分，您將為 Raspberry Pi 加上接近感測器，並讀取距離。

## 硬體

Raspberry Pi 需要一個接近感測器。

您將使用的感測器是 [Grove 飛時測距感測器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。此感測器使用雷射測距模組來偵測距離。此感測器的測距範圍為 10 mm 至 2000 mm (1 公分 - 2 公尺)，並會相當準確地回報此範圍內的數值；距離超過 1000 mm 時，回報值會是 8109 mm。

雷射測距儀位於感測器背面，也就是 Grove 插座的另一側。

這是一個 I<sup>2</sup>C 感測器。

### 連接飛時測距感測器

Grove 飛時測距感測器可以連接到 Raspberry Pi。

#### 任務 - 連接飛時測距感測器

連接飛時測距感測器。

![Grove 飛時測距感測器](../../../../../translated_images/zh-TW/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 纜線的一端插入飛時測距感測器上的插座。纜線只有一種方向可以插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 纜線的另一端連接到其中一個標示為 I<sup>2</sup>C 的插座 **I<sup>2</sup>C** ，這些插座位於連接到 Pi 的 Grove Base HAT 底部。插座位於底部那一排，與 GPI 針腳相對的一端，並且在相機纜線插槽旁邊。

![連接到 I²C 插座的 Grove 飛時測距感測器](../../../../../translated_images/zh-TW/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## 為飛時測距感測器編寫程式

現在可以為 Raspberry Pi 編寫程式，以使用已連接的飛時測距感測器。

### 任務 - 為飛時測距感測器編寫程式

為裝置編寫程式。

1. 啟動 Pi，並等待它完成開機。

1. 開啟 `fruit-quality-detector` 程式碼，使用 VS Code 操作；您可以直接在 Pi 上操作，或透過 Remote SSH 擴充功能連線。

1. 安裝 rpi-vl53l0x Pip 套件，這是一個可與 VL53L0X 飛時測距感測器互動的 Python 套件。使用以下 pip 指令安裝

    ```sh
    pip install rpi-vl53l0x
    ```

1. 在此專案中建立一個新檔案，並命名為 `distance-sensor.py`.

    > 💁 模擬多個 IoT 裝置的簡單方法，是將每個裝置放在不同的 Python 檔案中，然後同時執行這些檔案。

1. 將以下程式碼加入此檔案：

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    這會匯入 Grove I<sup>2</sup>C 匯流排函式庫，以及 Grove 飛時測距感測器內建核心感測器硬體的感測器函式庫。

1. 在此下方加入以下程式碼，以存取感測器：

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    這段程式碼會透過 Grove I<sup>2</sup>C 匯流排宣告距離感測器，然後啟動感測器。

1. 最後，加入無限迴圈來讀取距離：

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    這段程式碼會等待感測器準備好讀取數值，然後將數值印到主控台。

1. 執行這段程式碼。

    > 💁 別忘了這個檔案名為 `distance-sensor.py`! 請務必使用 Python 執行，而不是 `app.py`.

1. 您會在主控台看到距離測量值。將物體放在感測器附近，就會看到測得的距離：

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感測器背面，因此測量距離時，請確認使用正確的一側。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-TW/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 您可以在 [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) 資料夾中找到這段程式碼。

😀 您的接近感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->