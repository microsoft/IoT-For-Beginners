# 從 IoT 裝置呼叫物件偵測器 - 虛擬 IoT 硬件及 Raspberry Pi

發佈物件偵測器後，便可以從 IoT 裝置使用它。

## 複製圖像分類器專案

庫存偵測器的大部分內容，與你在之前課堂建立的圖像分類器相同。

### 任務 - 複製圖像分類器專案

1. 建立一個名為 `stock-counter` 的資料夾；如果你使用虛擬 IoT 裝置，請在電腦上建立，如果你使用 Raspberry Pi，則在 Raspberry Pi 上建立。如果你使用虛擬 IoT 裝置，請確保已設定虛擬環境。

1. 設定相機硬件。

    * 如果你使用 Raspberry Pi，便需要安裝 PiCamera。你可能亦想將相機固定在一個位置，例如把纜線掛在盒子或罐子上，或用雙面膠紙將相機固定在盒子上。
    * 如果你使用虛擬 IoT 裝置，便需要安裝 CounterFit 和 CounterFit PyCamera shim。如果你打算使用靜態圖像，請拍攝一些物件偵測器尚未見過的圖像；如果你打算使用網絡攝影機，請確保其位置能拍攝到你要偵測的庫存。

1. 重複 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) 中的步驟，從相機擷取圖像。

1. 重複 [製造專案第 2 課](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 中的步驟，呼叫圖像分類器。這段程式碼的大部分都會重用於物件偵測。

## 將程式碼由分類器改為圖像偵測器

用來分類圖像的程式碼，與用來偵測物件的程式碼非常相似。主要分別在於呼叫 Custom Vision SDK 的方法，以及呼叫的結果。

### 任務 - 將程式碼由分類器改為圖像偵測器

1. 刪除用來分類圖像和處理預測結果的三行程式碼：

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    移除這三行。

1. 加入以下程式碼，以偵測圖像中的物件：

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    這段程式碼會呼叫 `detect_image` 預測器上的方法來執行物件偵測器。然後，它會收集所有機率高於閾值的預測結果，並將它們輸出到主控台。

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. 執行這段程式碼後，它會擷取圖像並傳送到物件偵測器，然後輸出偵測到的物件。如果你使用虛擬 IoT 裝置，請確保已在 CounterFit 中設定合適的圖像，或已選取網絡攝影機。如果你使用 Raspberry Pi，請確保相機正對着架子上的物件。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 你可能需要將 `threshold` 調整為適合你圖像的數值。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/zh-HK/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 你可以在 [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) 或 [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的庫存計算程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->