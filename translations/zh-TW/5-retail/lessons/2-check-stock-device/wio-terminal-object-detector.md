# 從 IoT 裝置呼叫物件偵測器 - Wio Terminal

物件偵測器發布後，就能從 IoT 裝置使用。

## 複製影像分類器專案

庫存偵測器的大部分內容，與你在先前課程中建立的影像分類器相同。

### 任務 - 複製影像分類器專案

1. 將 ArduCam 連接至 Wio Terminal，請按照 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    你也可以將相機固定在某個位置，例如把纜線掛在箱子或罐子上，或用雙面膠帶將相機固定在箱子上。

1. 使用 PlatformIO 建立全新的 Wio Terminal 專案，並將此專案命名為 `stock-counter`.

1. 依照 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 的步驟，從相機擷取影像。

1. 依照 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 的步驟呼叫影像分類器。這段程式碼大部分將重複用於物件偵測。

## 將分類器程式碼改為影像偵測器

你用來分類影像的程式碼，與用來偵測物件的程式碼非常相似。主要差異在於呼叫的 URL（取自 Custom Vision），以及呼叫所傳回的結果。

### 任務 - 將分類器程式碼改為影像偵測器

1. 在下列 `main.cpp` 檔案的頂端加入下列 include 指示詞：

    ```cpp
    #include <vector>
    ```

1. 將 `classifyImage` 函式重新命名為 `detectStock`，並同時修改函式名稱，以及 `buttonPressed` 函式中的呼叫。

1. 在 `detectStock` 函式上方，宣告一個閾值，以篩除機率較低的偵測結果：

    ```cpp
    const float threshold = 0.3f;
    ```

    影像分類器只會為每個標籤傳回一個結果，而物件偵測器會傳回多個結果，因此必須篩除機率較低的結果。

1. 在 `detectStock` 函式上方，宣告一個用來處理預測結果的函式：

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    此函式會接收一份預測結果清單，並將其輸出至序列監視器。

1. 在 `detectStock` 函式中，將 `for` 逐一處理預測結果的迴圈內容替換為以下程式碼：

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    這段程式碼會逐一檢查預測結果，並將機率與閾值比較。所有機率高於閾值的預測結果都會加入 `list` ，並傳遞至 `processPredictions` 函式。

1. 上傳並執行程式碼。將相機對準架上的物品，然後按下 C 按鈕。你會在序列監視器中看到輸出：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 你可能需要將 `threshold` 調整為適合你影像的值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-TW/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在 [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) 資料夾中找到這段程式碼。

😀 你的庫存計數器程式成功了！!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->