# 從 IoT 裝置呼叫物件偵測器 - Wio Terminal

發佈物件偵測器後，便可以從 IoT 裝置使用。

## 複製圖像分類器專案

庫存偵測器的大部分內容，與你在之前課程中建立的圖像分類器相同。

### 工作 - 複製圖像分類器專案

1. 按照以下步驟，將 ArduCam 連接至 Wio Terminal，參閱 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    你可能還想將相機固定在一個位置，例如將連接線掛在盒子或罐子上，或用雙面膠帶將相機固定在盒子上。

1. 使用 PlatformIO 建立一個全新的 Wio Terminal 專案。將此專案命名為 `stock-counter`.

1. 重複以下步驟： [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 以從相機擷取圖像。

1. 重複以下步驟： [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 以呼叫圖像分類器。這段程式碼的大部分將會重複使用，以偵測物件。

## 將程式碼由分類器改為圖像偵測器

你用來分類圖像的程式碼，與用來偵測物件的程式碼非常相似。主要差異在於所呼叫的 URL（由 Custom Vision 提供），以及呼叫結果。

### 工作 - 將程式碼由分類器改為圖像偵測器

1. 在 `main.cpp` 檔案的頂部加入以下 include 指示詞：

    ```cpp
    #include <vector>
    ```

1. 重新命名 `classifyImage` 函式為 `detectStock`，包括函式名稱，以及在 `buttonPressed` 函式中的呼叫。

1. 在 `detectStock` 函式上方，宣告一個閾值，以篩除機率較低的偵測結果：

    ```cpp
    const float threshold = 0.3f;
    ```

    圖像分類器每個標籤只會傳回一個結果，而物件偵測器會傳回多個結果，因此需要篩除機率較低的結果。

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

    此函式會接收預測結果清單，並將它們輸出至序列監視器。

1. 在 `detectStock` 函式中，將 `for` 迴圈中遍歷預測結果的部分內容替換為以下程式碼：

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

    這段程式碼會遍歷預測結果，並將機率與閾值比較。所有機率高於閾值的預測結果都會加入 `list` ，並傳遞至 `processPredictions` 函式。

1. 上載並執行程式碼。將相機對準貨架上的物件，然後按 C 按鈕。你會在序列監視器中看到輸出：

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

    > 💁 你可能需要將 `threshold` 調整至適合你圖像的值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-MO/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在以下位置找到這段程式碼： [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) 資料夾。

😀 你的庫存計數器程式大功告成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->