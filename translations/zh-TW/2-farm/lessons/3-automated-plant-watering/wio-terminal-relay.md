# 控制繼電器 - Wio Terminal

在本課程的這個部分，除了土壤濕度感測器之外，你還會在 Wio Terminal 上加裝繼電器，並根據土壤濕度來控制它。

## 硬體

Wio Terminal 需要一個繼電器。

你要使用的繼電器是 [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)，這是一種常開繼電器 (也就是說，沒有訊號傳送到繼電器時，輸出電路會保持開路或斷開) 可處理最高 250V、10A 的輸出電路。

這是數位致動器，因此會連接到 Wio Terminal 上的數位接腳。複合式類比/數位連接埠已經連接土壤濕度感測器，因此繼電器要插入另一個連接埠，也就是複合式 I<sub>2</sub>C 和數位連接埠。

### 連接繼電器

Grove 繼電器可以連接到 Wio Terminal 的數位連接埠。

#### 任務

連接繼電器。

![Grove 繼電器](../../../../../translated_images/zh-TW/grove-relay.d426958ca210fbd0.webp)

1. 將一端 Grove 線材插入繼電器上的插槽。線材只有一個方向可以插入。

1. 先將 Wio Terminal 與電腦或其他電源拔除，再將 Grove 線材的另一端連接到 Wio Terminal 左側的 Grove 插槽（面向螢幕時）。讓土壤濕度感測器保持連接在右側插槽。

![Grove 繼電器連接到左側插槽，土壤濕度感測器連接到右側插槽](../../../../../translated_images/zh-TW/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 如果上一課還沒有將土壤濕度感測器插入土壤，請現在插入。

## 編寫繼電器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的繼電器。

### 任務

為裝置編寫程式。

1. 在 VS Code 中開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟）。你將在這個專案中新增內容。

2. 這個致動器沒有對應的程式庫；它是由高或低訊號控制的數位致動器。若要開啟它，請向接腳傳送高訊號 (3.3V)；若要關閉它，請傳送低訊號 (0V)。你可以使用 Arduino 內建的 [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 函式。首先，在 `setup` 函式中加入以下內容，將複合式 I<sub>2</sub>C/數位連接埠設為輸出接腳，以便向繼電器傳送電壓：

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` 是複合式 I<sub>2</sub>C/數位連接埠的連接埠編號。

1. 若要測試繼電器是否正常運作，請在 `loop` 函式中，最後一個 `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    程式碼會向繼電器連接的接腳寫入高訊號以開啟繼電器，等待 500 毫秒 (半秒)，然後寫入低訊號以關閉繼電器。

1. 建置程式並上傳到 Wio Terminal。

1. 上傳完成後，繼電器會每隔 10 秒開啟和關閉一次，開啟與關閉之間會延遲半秒。你會聽到繼電器先喀一聲開啟，再喀一聲關閉。繼電器開啟時，Grove 板上的 LED 會亮起；繼電器關閉時，LED 會熄滅。

    ![繼電器開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已正常運作，可以根據土壤濕度讀數來控制它。

### 任務

控制繼電器。

1. 刪除你為測試繼電器而加入的 3 行程式碼，並以以下程式碼取代：

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    這段程式碼會檢查土壤濕度感測器讀取到的土壤濕度。如果數值高於 450，就會開啟繼電器；低於 450 時則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 建置程式並上傳到 Wio Terminal。

1. 透過序列監控視窗監控裝置。你會看到繼電器根據土壤濕度開啟或關閉。先在乾燥的土壤中試試，再加一些水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) 資料夾中找到這段程式碼。

😀 你的土壤濕度感測器控制繼電器程式大功告成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->