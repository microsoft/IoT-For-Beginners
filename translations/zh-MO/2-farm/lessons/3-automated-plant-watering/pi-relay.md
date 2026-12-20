# 控制繼電器 - Raspberry Pi

在本課程的這部分，您會在 Raspberry Pi 上加入繼電器，以及土壤濕度感應器，並根據土壤濕度控制繼電器。

## 硬件

Raspberry Pi 需要一個繼電器。

您會使用的繼電器是 [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)，一種常開繼電器 (意思是，沒有向繼電器發送訊號時，輸出電路會保持開路（即斷開）) 而且可處理最高 250V、10A 的輸出電路。

這是一個數碼致動器，因此會連接至 Grove Base Hat 上的數碼引腳。

### 連接繼電器

Grove 繼電器可以連接至 Raspberry Pi。

#### 任務

連接繼電器。

![一個 Grove 繼電器](../../../../../translated_images/zh-MO/grove-relay.d426958ca210fbd0.webp)

1. 將 Grove 電線的一端插入繼電器上的插座。它只能以一個方向插入。

1. 先關閉 Raspberry Pi 電源，然後將 Grove 電線的另一端連接至標示為 **D5** 的數碼插座；該插座位於連接至 Pi 的 Grove Base Hat 上。這個插座是最左起第二個，位於 GPIO 引腳旁的一排插座中。讓土壤濕度感應器繼續連接至 **A0** 插座。

![連接至 D5 插座的 Grove 繼電器，以及連接至 A0 插座的土壤濕度感應器](../../../../../translated_images/zh-MO/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 如果上一課尚未將土壤濕度感應器插入泥土，請現在插入。

## 編寫繼電器程式

現在可以為 Raspberry Pi 編寫程式，以使用已連接的繼電器。

### 任務

為裝置編寫程式。

1. 啟動 Pi，然後等待它完成開機

1. 開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟）。您會在這個專案中加入內容。

1. 將以下程式碼加入 `app.py` 檔案中，放在現有匯入項目之下：

    ```python
    from grove.grove_relay import GroveRelay
    ```

    此陳述式會從 Grove Python 程式庫匯入 `GroveRelay` ，以便與 Grove 繼電器互動。

1. 在 `ADC` 類別的宣告之下加入以下程式碼，以建立一個 `GroveRelay` 實例：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用引腳 **D5**, 建立繼電器；這就是您連接繼電器的數碼引腳。

1. 要測試繼電器是否正常運作，請在 `while True:` 迴圈中加入以下內容：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    這段程式碼會開啟繼電器，等待 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器每隔 10 秒便會開啟和關閉一次，兩者之間相隔半秒。您會聽到繼電器先「咔」一聲開啟，再「咔」一聲關閉。繼電器開啟時，Grove 電路板上的 LED 會亮起；繼電器關閉時，LED 則會熄滅。

    ![繼電器開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已能正常運作，您可以根據土壤濕度讀數來控制它。

### 任務

控制繼電器。

1. 刪除您為測試繼電器而加入的 3 行程式碼，並以以下程式碼取代：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    這段程式碼會檢查土壤濕度感應器的土壤濕度讀數。如果讀數高於 450，便會開啟繼電器；讀數低於 450 時，則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。您會看到繼電器根據土壤濕度讀數開啟或關閉。請先在乾燥的泥土中試試，然後加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 您可以在 [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) 資料夾中找到這段程式碼。

😀 您的土壤濕度感應器控制繼電器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->