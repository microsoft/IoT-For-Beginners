# 分類影像 - 虛擬 IoT 硬體與 Raspberry Pi

在本課程的這個部分，您會將相機擷取的影像傳送至 Custom Vision 服務進行分類。

## 將影像傳送至 Custom Vision

Custom Vision 服務提供 Python SDK，您可以用它來分類影像。

### 工作 - 將影像傳送至 Custom Vision

1. 在 VS Code 中開啟 `fruit-quality-detector` 資料夾。如果您使用的是虛擬 IoT 裝置，請確認終端機中正在執行虛擬環境。

1. 用來將影像傳送至 Custom Vision 的 Python SDK 是以 Pip 套件提供。請使用以下命令安裝：

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. 在 `app.py` 檔案的頂端加入以下匯入陳述式：

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    這會從 Custom Vision 程式庫匯入一些模組：一個用於使用預測金鑰進行驗證，另一個則提供可呼叫 Custom Vision 的預測用戶端類別。

1. 在檔案末尾加入以下程式碼：

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    將 `<prediction_url>` 替換成您從本課程稍早的 *預測 URL* 對話方塊中複製的 URL。將 `<prediction key>` 替換成您從同一個對話方塊中複製的預測金鑰。

1. 由 *預測 URL* 對話方塊提供的預測 URL，是設計用來直接呼叫 REST 端點的。Python SDK 會在不同位置使用 URL 的各個部分。加入以下程式碼，將此 URL 拆解成所需的部分：

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    這會拆解 URL，擷取 `https://<location>.api.cognitive.microsoft.com`的端點、專案 ID，以及已發佈反覆項目的名稱。

1. 使用以下程式碼建立預測器物件來執行預測：

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    這個 `prediction_credentials` 會包裝預測金鑰。接著會使用這些項目建立指向該端點的預測用戶端物件。

1. 使用以下程式碼將影像傳送至 Custom Vision：

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    這會將影像倒回開頭，接著傳送給預測用戶端。

1. 最後，使用以下程式碼顯示結果：

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    這會逐一查看傳回的所有預測，並在終端機中顯示。傳回的機率是介於 0 到 1 之間的浮點數，其中 0 表示符合標籤的機率為 0%，而 1 表示機率為 100%。

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. 執行程式碼，讓相機對準一些水果或適當的影像集；如果使用虛擬 IoT 硬體，也可以讓網路攝影機拍到水果。您會在主控台中看到輸出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    您可以看到拍攝的影像，以及 Custom Vision 中「 <strong>預測</strong> 」索引標籤中的這些數值。

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/zh-TW/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 您可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) 資料夾中找到這段程式碼。

😀 您的水果品質分類器程式已成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->