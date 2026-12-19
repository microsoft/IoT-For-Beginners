# 偵測接近程度 - Wio Terminal

在本課程的這部分，你會在 Wio Terminal 上加入接近感應器，並讀取距離。

## 硬件

Wio Terminal 需要一個接近感應器。

你會使用的感應器是 [Grove 飛行時間距離感應器](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)。這個感應器使用激光測距模組偵測距離。它的測量範圍為 10 mm 至 2000 mm (1 cm 至 2 m)，並會相當準確地回報此範圍內的數值；距離超過 1000 mm 時，則會回報為 8109 mm。

激光測距儀位於感應器背面，即與 Grove 插座相反的一面。

這是一個 I<sup>2</sup>C 感應器。

### 連接飛行時間感應器

Grove 飛行時間感應器可以連接到 Wio Terminal。

#### 任務 - 連接飛行時間感應器

連接飛行時間感應器。

![Grove 飛行時間感應器](../../../../../translated_images/zh-HK/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. 將 Grove 線的一端插入飛行時間感應器上的插座。它只有一個方向可以插入。

1. 先拔除 Wio Terminal 與電腦或其他電源的連接，然後將 Grove 線的另一端連接到 Wio Terminal 左側的 Grove 插座（面向屏幕時）。這個插座最靠近電源按鈕。這是一個結合數碼和 I<sup>2</sup>C 的插座。

![已連接到左側插座的 Grove 飛行時間感應器](../../../../../translated_images/zh-HK/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. 現在可以將 Wio Terminal 連接到電腦。

## 編寫飛行時間感應器程式

現在可以為 Wio Terminal 編寫程式，以使用已連接的飛行時間感應器。

### 任務 - 編寫飛行時間感應器程式

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `distance-sensor`。在 `setup` 函數中加入程式碼，以設定序列埠。

1. 在專案的 `platformio.ini` 檔案中加入 Seeed Grove 飛行時間距離感應器程式庫的程式庫相依項目：

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. 在 `main.cpp`中，在現有的 include 指示行下方加入以下內容，以宣告一個 `Seeed_vl53l0x` 類別的執行個體，用來與飛行時間感應器互動：

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. 在 `setup` 函數的底部加入以下內容，以初始化感應器：

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. 在 `loop` 函數中讀取感應器的數值：

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    這段程式碼會初始化一個用來讀取資料的資料結構，然後將它傳入 `PerformSingleRangingMeasurement` 方法；距離測量值會填入其中。

1. 在此下方輸出距離測量值，然後延遲 1 秒：

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. 建置、上載並執行這段程式碼。你可以在序列監視器中看到距離測量值。將物件放在感應器附近，就會看到距離測量值：

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    測距儀位於感應器背面，因此測量距離時，請確保使用正確的一面。

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/zh-HK/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 你可以在 [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) 資料夾中找到這段程式碼。

😀 你的接近感應器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->