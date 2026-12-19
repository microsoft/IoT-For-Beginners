# 製作夜燈 - Raspberry Pi

在本課程的這部分，你會為 Raspberry Pi 加入一個光線感測器。

## 硬件

本課程使用的感測器是 <strong>光線感測器</strong> 它使用 [光電二極管](https://wikipedia.org/wiki/Photodiode) 將光線轉換成電訊號。這是一種模擬感測器，會傳送介乎 0 至 1,000 的整數值，以表示相對光線量；這個數值不會對應到任何標準測量單位，例如 [勒克斯](https://wikipedia.org/wiki/Lux).

光線感測器是外置 Grove 感測器，需要連接到 Raspberry Pi 上的 Grove Base HAT。

### 連接光線感測器

用來偵測光線強度的 Grove 光線感測器需要連接到 Raspberry Pi。

#### 任務 - 連接光線感測器

連接光線感測器

![Grove 光線感測器](../../../../../translated_images/zh-HK/grove-light-sensor.b8127b7c434e632d.webp)

1. 將 Grove 連接線的一端插入光線感測器模組上的插口。連接線只有一個方向可以插入。

1. 關閉 Raspberry Pi 電源後，將 Grove 連接線的另一端連接到標示為 **A0** 的模擬插座；該插座位於連接到 Pi 的 Grove Base HAT 上。這個插座是 GPIO 針腳旁一排插座中由右數第二個。

![連接到 A0 插座的 Grove 光線感測器](../../../../../translated_images/zh-HK/pi-light-sensor.66cc1e31fa48cd7d.webp)

## 編寫光線感測器程式

現在可以使用 Grove 光線感測器為裝置編寫程式。

### 任務 - 編寫光線感測器程式

為裝置編寫程式。

1. 啟動 Pi，並等待它開機

1. 在 VS Code 中開啟你在本作業上一部分建立的夜燈專案；你可以直接在 Pi 上執行 VS Code，或使用 Remote SSH 擴充功能連線。

1. 開啟 `app.py` 檔案，並移除其中所有程式碼

1. 在 `app.py` 檔案中加入以下程式碼，以匯入所需的程式庫：

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    此 `import time` 陳述式會匯入 `time` 模組，供本作業稍後使用。

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. 在上述程式碼後加入以下程式碼，建立一個管理光線感測器的類別實例：

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    這一行 `light_sensor = GroveLightSensor(0)` 會建立一個 `GroveLightSensor` 類別的實例，並連接到針腳 **A0** ；光線感測器連接的就是這個 Grove 模擬針腳。

1. 在上述程式碼後加入一個無限迴圈，以讀取光線感測器的數值並將其輸出到主控台：

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    這會使用 `light` 類別的 `GroveLightSensor` 屬性，以 0 至 1,023 的刻度讀取目前的光線強度。這個屬性會讀取針腳的模擬值，然後將該值輸出到主控台。

1. 在 `loop` 的結尾加入一秒的短暫停頓，因為不需要持續檢查光線強度。暫停可以減少裝置的耗電量。

    ```python
    time.sleep(1)
    ```

1. 在 VS Code 終端機中執行以下指令，以執行你的 Python 應用程式：

    ```sh
    python3 app.py
    ```

    光線數值會輸出到主控台。遮住及移開光線感測器上的遮擋物，數值就會改變：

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
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->