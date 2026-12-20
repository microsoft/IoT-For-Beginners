# 使用以 IoT Edge 為基礎的影像分類器分類影像 - 虛擬 IoT 硬體和 Raspberry Pi

在本課程的這個部分，您將使用在 IoT Edge 裝置上執行的影像分類器。

## 使用 IoT Edge 分類器

您可以重新導向 IoT 裝置，改用 IoT Edge 影像分類器。影像分類器的 URL 為 `http://<IP address or name>/image`，將 `<IP address or name>` 替換為執行 IoT Edge 的電腦 IP 位址或主機名稱。

Custom Vision 的 Python 程式庫僅適用於裝載在雲端的模型，不適用於裝載在 IoT Edge 上的模型。這表示您需要使用 REST API 呼叫分類器。

### 工作 - 使用 IoT Edge 分類器

1. 在 VS Code 中開啟 `fruit-quality-detector` 專案（如果尚未開啟）。如果您使用的是虛擬 IoT 裝置，請確認已啟用虛擬環境。

1. 開啟 `app.py` 檔案，並移除 `azure.cognitiveservices.vision.customvision.prediction` 和 `msrest.authentication`.

1. 在檔案頂端加入以下匯入陳述式：

    ```python
    import requests
    ```

1. 在將影像儲存至檔案後，刪除所有程式碼，從 `image_file.write(image.read())` 到檔案結尾。

1. 在檔案結尾加入以下程式碼：

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    將 `<URL>` 替換為分類器的 URL。

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. 讓攝影機對著一些水果或合適的影像集執行程式；如果使用虛擬 IoT 硬體，則讓網路攝影機對著水果。您會在主控台看到輸出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 您可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) 資料夾中找到這段程式碼。

😀 您的水果品質分類器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->