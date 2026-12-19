# 打造夜燈 - Raspberry Pi

在本課程的這個部分，你將為 Raspberry Pi 加上光線感測器。

## 硬體

本課程使用的感測器是 <strong>光線感測器</strong> 它使用 [光電二極體](https://wikipedia.org/wiki/Photodiode) 將光線轉換為電訊號。這是一種類比感測器，會傳送介於 0 到 1,000 的整數值，表示相對光線量，且不對應任何標準測量單位，例如 [勒克斯](https://wikipedia.org/wiki/Lux).

光線感測器是 Grove 外接式感測器，需要連接至 Raspberry Pi 上的 Grove Base Hat。

### 連接光線感測器

用來偵測光線亮度的 Grove 光線感測器需要連接至 Raspberry Pi。

#### 任務 - 連接光線感測器

連接光線感測器

![Grove 光線感測器](../../../../../translated_images/zh-TW/grove-light-sensor.b8127b7c434e632d.webp)

1. 將 Grove 連接線的一端插入光線感測器模組上的插座。連接線只能以一個方向插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 連接線的另一端接到 Grove Base Hat 上標示為 **A0** 的類比插座。這個插座位於 GPIO 接腳旁那排插座中，從右邊數來第二個。

![連接至 A0 插座的 Grove 光線感測器](../../../../../translated_images/zh-TW/pi-light-sensor.66cc1e31fa48cd7d.webp)

## 撰寫光線感測器程式

現在可以使用 Grove 光線感測器來撰寫裝置程式。

### 任務 - 撰寫光線感測器程式

為裝置撰寫程式。

1. 開啟 Pi 電源並等待它啟動

1. 在 VS Code 中開啟你在本作業前一個部分建立的夜燈專案。你可以直接在 Pi 上執行 VS Code，或使用 Remote SSH 擴充功能連線。

1. 開啟 `app.py` 檔案並移除其中的所有程式碼

1. 將以下程式碼新增至 `app.py` 檔案，以匯入一些必要的程式庫：

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    這個 `import time` 陳述式會匯入 `time` 模組，供本作業稍後使用。

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. 在上述程式碼後新增以下程式碼，建立一個管理光線感測器的類別執行個體：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    這一行 `light_sensor = GroveLightSensor(0)` 會建立一個 `GroveLightSensor` 類別的執行個體，並連接至接腳 **A0** ，也就是光線感測器所連接的 Grove 類比接腳。

1. 在上述程式碼後新增一個無限迴圈，持續讀取光線感測器的值並將其印出到主控台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    這會使用 `light` 類別的 `GroveLightSensor` 屬性，以 0 到 1,023 的刻度讀取目前的光線亮度。這個屬性會讀取接腳的類比值，然後將此值印出到主控台。

1. 在 `loop` 的結尾加入一秒的短暫休眠，因為不需要持續檢查光線亮度。休眠可以降低裝置的耗電量。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 終端機中執行以下指令，以執行 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線值會輸出到主控台。遮住並露出光線感測器，數值就會改變：

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 你可以在 [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) 資料夾中找到這段程式碼。

😀 成功在夜燈程式中加入感測器!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->