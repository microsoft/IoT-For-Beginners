# 控制繼電器 - Raspberry Pi

在本課程的這部分，你會在 Raspberry Pi 上除了連接土壤濕度感應器外，再加上繼電器，並根據土壤濕度控制它。

## 硬件

Raspberry Pi 需要一個繼電器。

你會使用的繼電器是 [Grove relay](https://www.seeedstudio.com/Grove-Relay.html)，一種常開繼電器 (意思是沒有訊號傳送到繼電器時，輸出電路會處於開路或斷開狀態) 可處理最高 250V 和 10A 的輸出電路。

這是一個數碼致動器，因此會連接到 Grove Base Hat 上的數碼插腳。

### 連接繼電器

Grove 繼電器可以連接到 Raspberry Pi。

#### 任務

連接繼電器。

![一個 Grove 繼電器](../../../../../translated_images/zh-HK/grove-relay.d426958ca210fbd0.webp)

1. 將 Grove 線的一端插入繼電器上的插座。它只有一個方向可以插入。

1. 在 Raspberry Pi 關機時，將 Grove 線的另一端連接到標有 **D5** 的數碼插座，該插座位於連接到 Pi 的 Grove Base Hat 上。這個插座是 GPIO 插腳旁邊那排插座中，由左起第二個。讓土壤濕度感應器繼續連接到 **A0** 插座。

![Grove 繼電器連接到 D5 插座，而土壤濕度感應器連接到 A0 插座](../../../../../translated_images/zh-HK/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 將土壤濕度感應器插入土壤中；如果你在上一課已經插好，就不用再做。

## 編寫繼電器程式

現在可以編寫程式，讓 Raspberry Pi 使用已連接的繼電器。

### 任務

編寫裝置程式。

1. 啟動 Pi，並等候它完成開機

1. 開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟）。你會在這個專案中加入內容。

1. 在以下位置加入這段程式碼： `app.py` 檔案中，放在現有的匯入語句之後：

    ```python
    from grove.grove_relay import GroveRelay
    ```

    這個陳述式會從 Grove Python 程式庫匯入 `GroveRelay` ，以便控制 Grove 繼電器。

1. 在以下項目的宣告之後加入這段程式碼： `ADC` 類別，以建立一個 `GroveRelay` 執行個體：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用插腳 **D5**, 建立一個繼電器；你已將繼電器連接到這個數碼插腳。

1. 要測試繼電器是否正常運作，請在以下項目中加入這段程式碼： `while True:` 迴圈：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    這段程式碼會啟動繼電器，等待 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器會每隔 10 秒開啟和關閉一次，兩者之間相隔半秒。你會聽到繼電器先咔嗒一聲啟動，再咔嗒一聲關閉。繼電器開啟時，Grove 板上的 LED 會亮起；繼電器關閉時，LED 會熄滅。

    ![繼電器正在開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已能正常運作，可以根據土壤濕度讀數控制它。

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

    這段程式碼會檢查土壤濕度感應器的讀數。如果讀數高於 450，就會啟動繼電器；讀數低於 450 時則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。你會看到繼電器根據土壤濕度開啟或關閉。先在乾燥的土壤中試試，然後加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) 資料夾中找到這段程式碼。

😀 你成功完成了由土壤濕度感應器控制繼電器的程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->