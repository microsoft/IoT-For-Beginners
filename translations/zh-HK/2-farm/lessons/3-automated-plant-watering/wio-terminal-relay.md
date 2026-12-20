# 控制繼電器 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加入一個繼電器，以及土壤濕度感應器，並根據土壤濕度控制繼電器。

## 硬件

Wio Terminal 需要一個繼電器。

你會使用的繼電器是 [Grove 繼電器](https://www.seeedstudio.com/Grove-Relay.html)，一個常開式繼電器 (即在沒有訊號傳送至繼電器時，輸出電路會保持開啟或斷開) 可處理高達 250V 和 10A 的輸出電路。

這是一個數碼致動器，因此會連接到 Wio Terminal 的數碼接腳。混合式類比/／數碼連接埠已由土壤濕度感應器使用，因此這個繼電器要插入另一個連接埠，即混合式 I<sub>2</sub>C 和數碼連接埠。

### 連接繼電器

Grove 繼電器可以連接到 Wio Terminal 的數碼連接埠。

#### 任務

連接繼電器。

![Grove 繼電器](../../../../../translated_images/zh-HK/grove-relay.d426958ca210fbd0.webp)

1. 將一條 Grove 線的一端插入繼電器上的插座。它只能以一個方向插入。

1. 先拔掉 Wio Terminal 與電腦或其他電源的連接，然後從螢幕方向看，將 Grove 線的另一端連接到 Wio Terminal 左側的 Grove 插座。讓土壤濕度感應器保持連接在右側插座。

![Grove 繼電器連接到左側插座，而土壤濕度感應器連接到右側插座](../../../../../translated_images/zh-HK/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. 如果上一課後還未將土壤濕度感應器插入泥土，現在請插入。

## 編寫繼電器程式

現在可以編寫程式，讓 Wio Terminal 使用已連接的繼電器。

### 任務

為裝置編寫程式。

1. 在 VS Code 中開啟 `soil-moisture-sensor` 上一課的專案（如果尚未開啟）。你會在這個專案中加入內容。

2. 這個致動器沒有可用的程式庫——它是一個由高或低訊號控制的數碼致動器。要啟動它，請向接腳傳送高訊號 (3.3V)；要關閉它，請傳送低訊號 (0V)。你可以使用內置的 Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) 函式來做到這一點。首先，在 `setup` 函式的末尾加入以下內容，將混合式 I<sub>2</sub>C/數碼連接埠設為輸出接腳，以便向繼電器傳送電壓：

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` 是混合式 I<sub>2</sub>C/數碼連接埠的連接埠編號。

1. 要測試繼電器是否正常運作，請在 `loop` 函式中，最後一個 `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    程式碼會向繼電器所連接的接腳寫入高訊號以啟動繼電器，並等待 500 毫秒 (（半秒）)，然後寫入低訊號以關閉繼電器。

1. 建置程式碼並上載到 Wio Terminal。

1. 上載後，繼電器每 10 秒會開啟和關閉一次，開啟和關閉之間會延遲半秒。你會聽到繼電器先發出開啟的咔嗒聲，然後發出關閉的咔嗒聲。繼電器開啟時，Grove 板上的 LED 會亮起；繼電器關閉時，LED 會熄滅。

    ![繼電器開啟和關閉](../../../../../images/relay-turn-on-off.gif)

## 根據土壤濕度控制繼電器

繼電器現在已能正常運作，你可以根據土壤濕度讀數控制它。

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

    這段程式碼會讀取土壤濕度感應器的土壤濕度。如果讀數高於 450，就會啟動繼電器；讀數低於 450 時則會關閉繼電器。

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. 建置程式碼並上載到 Wio Terminal。

1. 透過序列監視器監察裝置。你會看到繼電器根據土壤濕度讀數開啟或關閉。先在乾燥的泥土中試試，然後加水。

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 你可以在 [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) 資料夾中找到這段程式碼。

😀 你已成功編寫由土壤濕度感應器控制繼電器的程式!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->