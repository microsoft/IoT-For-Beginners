# 控制繼電器 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加入繼電器，以及土壤濕度感應器，並根據土壤濕度控制繼電器。

## 硬件

Wio Terminal 需要一個繼電器。

你將使用的繼電器是 [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)，即常開式繼電器 (（意思是，沒有訊號傳送至繼電器時，輸出電路會保持開路或斷開）) 它可處理最高 250V、10A 的輸出電路。

這是一個數碼致動器，因此要連接至 Wio Terminal 的數碼引腳。合併的模擬/數碼連接埠已連接土壤濕度感應器，因此要將此裝置插入另一個連接埠，即合併的 I<sub>2</sub>C 及數碼連接埠。

### 連接繼電器

Grove 繼電器可以連接至 Wio Terminal 的數碼連接埠。

#### 任務

連接繼電器。

![一個 Grove 繼電器](../../../../../translated_images/zh-MO/grove-relay.d426958ca210fbd0.webp)

1. 將 Grove 纜線的一端插入繼電器上的插座。纜線只有一個方向可以插入。

1. 在 Wio Terminal 未連接至電腦或其他電源的情況下，將 Grove 纜線的另一端連接至 Wio Terminal 左側的 Grove 插座（面向螢幕時）。讓土壤濕度感應器繼續連接至右側插座。

![Grove 繼電器連接至左側插座，而土壤濕度感應器連接至右側插座](../../../../../translated_images/zh-MO/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 如果你尚未在上一課中將土壤濕度感應器插入土壤，現在請將它插入土壤。

## 編寫繼電器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的繼電器。

### 任務

為裝置編寫程式。

1. 開啟 `soil-moisture-sensor` 上一課的專案（如果尚未在 VS Code 中開啟）。你會在這個專案中加入新內容。

2. 這個致動器沒有可用的程式庫——它是由高或低訊號控制的數碼致動器。要開啟它，請向引腳傳送高訊號 (3.3V)；要關閉它，則傳送低訊號 (0V)。你可以使用內置的 Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 函式來做到這一點。首先，在 `setup` 函式的底部加入以下內容，將合併的 I<sub>2</sub>C/數碼連接埠設定為輸出引腳，以便向繼電器傳送電壓：

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` 是合併的 I<sub>2</sub>C/數碼連接埠的連接埠編號。

1. 要測試繼電器是否正常運作，請在 `loop` 函式中最後一行 `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    程式碼會向連接繼電器的引腳寫入高訊號，以開啟繼電器，然後等待 500 毫秒 (半秒)，再寫入低訊號以關閉繼電器。

1. 編譯程式碼並上載至 Wio Terminal。

1. 上載完成後，繼電器會每隔 10 秒開啟和關閉一次，開啟與關閉之間會延遲半秒。你會聽到繼電器先咔嗒一聲開啟，再咔嗒一聲關閉。繼電器開啟時，Grove 板上的 LED 會亮起；繼電器關閉時，LED 會熄滅。

    ![繼電器正在開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

現在繼電器已正常運作，可以根據土壤濕度讀數控制它。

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

    此程式碼會讀取土壤濕度感應器測得的土壤濕度。如果讀數高於 450，便會開啟繼電器；讀數低於 450 時則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 編譯程式碼並上載至 Wio Terminal。

1. 透過序列監視器監察裝置。你會看到繼電器根據土壤濕度讀數開啟或關閉。可以先在乾燥的土壤中試用，然後再加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) 資料夾中找到此程式碼。

😀 你已成功完成以土壤濕度感應器控制繼電器的程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->