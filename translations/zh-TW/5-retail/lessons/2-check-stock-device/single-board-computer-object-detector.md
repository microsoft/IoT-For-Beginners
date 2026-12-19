# 從 IoT 裝置呼叫物件偵測器 - 虛擬 IoT 硬體與 Raspberry Pi

發布物件偵測器後，就可以從 IoT 裝置使用它。

## 複製影像分類器專案

庫存偵測器的大部分內容，與你在先前課程中建立的影像分類器相同。

### 工作 - 複製影像分類器專案

1. 建立一個名為 `stock-counter` 的資料夾；如果你使用的是虛擬 IoT 裝置，請在電腦上建立；如果使用 Raspberry Pi，則在 Raspberry Pi 上建立。如果使用虛擬 IoT 裝置，請務必設定虛擬環境。

1. 設定攝影機硬體。

    * 如果你使用 Raspberry Pi，則需要安裝 PiCamera。你可能也會想將攝影機固定在某個位置，例如把線掛在盒子或罐子上，或用雙面膠帶將攝影機固定在盒子上。
    * 如果你使用虛擬 IoT 裝置，則需要安裝 CounterFit 和 CounterFit PyCamera shim。如果你打算使用靜態影像，請擷取一些物件偵測器尚未看過的影像；如果你打算使用網路攝影機，請確認其位置能拍到要偵測的庫存。

1. 重現 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 中的步驟，從攝影機擷取影像。

1. 重現 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 中的步驟，呼叫影像分類器。這段程式碼大部分都會重複用來偵測物件。

## 將程式碼從分類器改為影像偵測器

你用來分類影像的程式碼，與用來偵測物件的程式碼非常相似。主要差異在於呼叫 Custom Vision SDK 的方法，以及呼叫所傳回的結果。

### 工作 - 將程式碼從分類器改為影像偵測器

1. 刪除分類影像並處理預測結果的三行程式碼：

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    移除這三行。

1. 加入以下程式碼來偵測影像中的物件：

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    這段程式碼會呼叫預測器上的 `detect_image` 方法來執行物件偵測器。接著，它會收集所有機率高於閾值的預測結果，並將它們列印到主控台。

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. 執行這段程式碼後，程式會擷取影像、將影像傳送給物件偵測器，並列印偵測到的物件。如果你使用虛擬 IoT 裝置，請確認 CounterFit 中已設定適當的影像，或已選取網路攝影機。如果你使用 Raspberry Pi，請確認攝影機朝向架上的物件。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 你可能需要將 `threshold` 調整為適合你影像的值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-TW/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在 [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) 或 [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的庫存計數程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->