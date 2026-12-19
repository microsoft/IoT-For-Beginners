# 偵測接近距離 - Wio Terminal

在本課程的這個部分，您將為 Wio Terminal 加入一個接近感測器，並讀取距離。

## 硬件

Wio Terminal 需要一個接近感測器。

您將使用的感測器是 [Grove 飛行時間距離感測器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。此感測器使用激光測距模組偵測距離。其測量範圍為 10mm 至 2000mm (1cm - 2m)，並會相當準確地回報此範圍內的數值；距離超過 1000mm 時，回報值為 8109mm。

激光測距儀位於感測器背面，與 Grove 插座相反的一側。

這是一個 I<sup>2</sup>C 感測器。

### 連接飛行時間感測器

Grove 飛行時間感測器可以連接至 Wio Terminal。

#### 任務 - 連接飛行時間感測器

連接飛行時間感測器。

![Grove 飛行時間感測器](../../../../../translated_images/zh-MO/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 線纜的一端插入飛行時間感測器上的插座。線纜只能以一個方向插入。

1. 先將 Wio Terminal 與電腦或其他電源拔除連接，再將 Grove 線纜的另一端連接至 Wio Terminal 左側的 Grove 插座（面向螢幕時）。這是最靠近電源按鈕的插座。這是一個兼具數碼和 I<sup>2</sup>C 插座。

![連接至左側插座的 Grove 飛行時間感測器](../../../../../translated_images/zh-MO/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. 現在可以將 Wio Terminal 連接至電腦。

## 編寫飛行時間感測器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的飛行時間感測器。

### 任務 - 為飛行時間感測器編寫程式

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `distance-sensor`。 `setup` 函式中加入程式碼，以設定串列埠。

1. 在專案的 `platformio.ini` 檔案中，加入 Seeed Grove 飛行時間距離感測器程式庫的程式庫依賴項：

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. 在 `main.cpp`中，於現有的 include 指示詞下方加入以下內容，以宣告一個 `Seeed_vl53l0x` 類別的執行個體，用來與飛行時間感測器互動：

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. 在 `setup` 函式的底部加入以下內容，以初始化感測器：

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

    此程式碼會初始化一個用來讀取資料的資料結構，然後將其傳遞至 `PerformSingleRangingMeasurement` 方法；距離測量值會填入其中。

1. 在下方輸出距離測量值，然後延遲 1 秒：

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. 建置、上載並執行此程式碼。您可以在序列監視器中查看距離測量值。將物件放在感測器附近，便會看到距離測量值：

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感測器背面，因此測量距離時，請確保使用正確的一側。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-MO/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 您可以在 [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) 資料夾中找到此程式碼。

😀 您的接近感測器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->