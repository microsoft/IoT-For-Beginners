# 控制繼電器 - Raspberry Pi

在本課程的這個部分，除了土壤濕度感測器之外，您還會將繼電器新增至 Raspberry Pi，並根據土壤濕度控制它。

## 硬體

Raspberry Pi 需要一個繼電器。

您將使用的繼電器是 [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)，這是一種常開繼電器 (（表示輸出電路在沒有訊號傳送至繼電器時會保持開路或斷線）) ，可處理最高 250V 和 10A 的輸出電路。

這是數位致動器，因此要連接至 Grove Base Hat 上的數位腳位。

### 連接繼電器

Grove 繼電器可以連接至 Raspberry Pi。

#### 任務

連接繼電器。

![Grove 繼電器](../../../../../translated_images/zh-TW/grove-relay.d426958ca210fbd0.webp)

1. 將 Grove 纜線的一端插入繼電器上的插槽。它只能以一個方向插入。

1. 在 Raspberry Pi 電源關閉時，將 Grove 纜線的另一端連接至標示 **D5** 的數位插槽，該插槽位於連接到 Pi 的 Grove Base Hat 上。這個插槽是靠近 GPIO 針腳那排插槽中由左數來第二個。讓土壤濕度感測器繼續連接至 **A0** 插槽。

![連接至 D5 插槽的 Grove 繼電器，以及連接至 A0 插槽的土壤濕度感測器](../../../../../translated_images/zh-TW/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. 如果上一課中尚未將土壤濕度感測器插入土壤，請現在插入。

## 撰寫繼電器程式

現在可以為 Raspberry Pi 撰寫程式，使用已連接的繼電器。

### 任務

為裝置撰寫程式。

1. 開啟 Pi 電源並等候它啟動

1. 開啟 `soil-moisture-sensor` 如果上一課的專案尚未在 VS Code 中開啟，請開啟它。您將在這個專案中新增內容。

1. 將下列程式碼新增至 `app.py` 檔案中，放在現有匯入項目下方：

    ```python
    from grove.grove_relay import GroveRelay
    ```

    這個陳述式會從 `GroveRelay` Grove Python 程式庫匯入項目，以便與 Grove 繼電器互動。

1. 在以下宣告下方新增下列程式碼： `ADC` 類別，以建立一個 `GroveRelay` 執行個體：

    ```python
    relay = GroveRelay(5)
    ```

    這會使用針腳 **D5**, 建立繼電器，也就是您連接繼電器的數位針腳。

1. 若要測試繼電器是否正常運作，請將下列內容新增至 `while True:` 迴圈：

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    程式碼會開啟繼電器、等待 0.5 秒，然後關閉繼電器。

1. 執行 Python 應用程式。繼電器每隔 10 秒會開啟和關閉一次，開啟與關閉之間會延遲半秒。您會聽到繼電器先喀噠一聲開啟，再喀噠一聲關閉。繼電器開啟時，Grove 板上的 LED 會亮起；繼電器關閉時，LED 會熄滅。

    ![繼電器開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已正常運作，可以根據土壤濕度讀數控制它。

### 任務

控制繼電器。

1. 刪除您新增用來測試繼電器的 3 行程式碼，並以以下程式碼取代：

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    這段程式碼會檢查土壤濕度感測器的土壤濕度。如果數值高於 450，就會開啟繼電器；低於 450 時則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 執行 Python 應用程式。您會看到繼電器依土壤濕度而開啟或關閉。先在乾燥的土壤中試試，再加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 您可以在 [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) 資料夾中找到這段程式碼。

😀 您成功完成了土壤濕度感測器控制繼電器的程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->