# 偵測接近程度 - Wio Terminal

在本課程的這個部分中，您將在 Wio Terminal 上新增一個接近感測器，並讀取距離。

## 硬體

Wio Terminal 需要一個接近感測器。

您將使用的感測器是 [Grove 飛時測距感測器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。這款感測器使用雷射測距模組來偵測距離。其測量範圍為 10 mm 至 2000 mm (1 公分 - 2 公尺)，並且能相當準確地回報此範圍內的數值；距離超過 1000 mm 時，則會回報為 8109 mm。

雷射測距儀位於感測器背面，也就是與 Grove 插槽相反的一側。

這是一個 I<sup>2</sup>C 感測器。

### 連接飛時測距感測器

Grove 飛時測距感測器可以連接到 Wio Terminal。

#### 工作 - 連接飛時測距感測器

連接飛時測距感測器。

![Grove 飛時測距感測器](../../../../../translated_images/zh-TW/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 連接線的一端插入飛時測距感測器上的插槽。連接線只有一種方向可以插入。

1. 在 Wio Terminal 與電腦或其他電源供應器斷開連接的情況下，將 Grove 連接線的另一端接到 Wio Terminal 左側的 Grove 插槽（面向螢幕時）。這是最靠近電源按鈕的插槽。這是一個結合數位與 I<sup>2</sup>C 的插槽。

![連接到左側插槽的 Grove 飛時測距感測器](../../../../../translated_images/zh-TW/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. 現在可以將 Wio Terminal 連接到電腦。

## 編寫飛時測距感測器程式

現在可以為 Wio Terminal 撰寫程式，以使用已連接的飛時測距感測器。

### 工作 - 編寫飛時測距感測器程式

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案。將此專案命名為 `distance-sensor`。在 `setup` 函式中加入程式碼，以設定序列埠。

1. 在專案的 `platformio.ini` 檔案中加入 Seeed Grove 飛時測距感測器程式庫的相依項目：

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. 在 `main.cpp`中，於現有的 include 指示詞下方加入以下內容，宣告一個 `Seeed_vl53l0x` 類別的執行個體，以便與飛時測距感測器互動：

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. 將以下內容加到 `setup` 函式的底部，以初始化感測器：

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. 在 `loop` 函式中，讀取感測器的數值：

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    這段程式碼會初始化一個用來讀取資料的資料結構，接著將它傳入 `PerformSingleRangingMeasurement` 方法，讓該方法填入距離測量值。

1. 在這段程式碼下方輸出距離測量值，然後延遲 1 秒：

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. 建置、上傳並執行此程式碼。您可以透過序列監控視窗查看距離測量值。將物體放在感測器附近，就能看到距離測量值：

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感測器背面，因此測量距離時，請確認使用正確的一側。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-TW/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 您可以在 [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) 資料夾中找到這段程式碼。

😀 您的接近感測器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->