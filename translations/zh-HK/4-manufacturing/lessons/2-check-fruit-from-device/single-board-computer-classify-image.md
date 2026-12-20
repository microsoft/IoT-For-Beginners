# 分類影像 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會將相機拍攝的影像傳送至 Custom Vision 服務進行分類。

## 將影像傳送至 Custom Vision

Custom Vision 服務提供 Python SDK，你可以用它來分類影像。

### 任務 - 將影像傳送至 Custom Vision

1. 開啟 `fruit-quality-detector` 資料夾。請在 VS Code 中開啟它。如果你使用虛擬 IoT 裝置，請確保終端機中的虛擬環境正在執行。

1. 用於將影像傳送至 Custom Vision 的 Python SDK 是一個 Pip 套件。使用以下命令安裝：

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. 在 `app.py` 檔案頂部加入以下匯入陳述式：

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    這會從 Custom Vision 程式庫匯入一些模組，其中一個用於使用預測金鑰進行驗證，另一個則提供可呼叫 Custom Vision 的預測用戶端類別。

1. 將以下程式碼加到檔案末尾：

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    將 `<prediction_url>` 替換為你從 *Prediction URL* 對話方塊中複製的網址。將 `<prediction key>` 替換為你從同一個對話方塊複製的預測金鑰。

1. 由 *Prediction URL* 對話方塊提供的預測網址，是為直接呼叫 REST 端點而設計。Python SDK 會在不同地方使用網址中的各個部分。加入以下程式碼，將這個網址拆分成所需部分：

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    這會拆分網址，並擷取 `https://<location>.api.cognitive.microsoft.com`的端點、專案 ID，以及已發佈反覆項目的名稱。

1. 使用以下程式碼建立預測器物件以進行預測：

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    這個 `prediction_credentials` 會封裝預測金鑰。接着會用它們建立一個指向該端點的預測用戶端物件。

1. 使用以下程式碼將影像傳送至 Custom Vision：

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    這會將影像倒回開頭，然後傳送至預測用戶端。

1. 最後，使用以下程式碼顯示結果：

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    這會逐一查看所有傳回的預測，並在終端機中顯示。傳回的機率是介乎 0 至 1 的浮點數，0 代表影像符合標籤的機會是 0%，而 1 則代表機會是 100%。

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. 將相機對準一些水果、合適的圖片集，或在使用虛擬 IoT 硬件時，將水果放在網絡攝影機可見的範圍內，然後執行程式。你會在主控台看到以下輸出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    你可以在 Custom Vision 的 <strong>預測結果</strong> 索引標籤中看到拍攝的影像和這些數值。

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/zh-HK/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 你可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) 資料夾中找到這段程式碼。

😀 你的水果品質分類器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->