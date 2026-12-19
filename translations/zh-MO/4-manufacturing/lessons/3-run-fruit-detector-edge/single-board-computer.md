# 使用以 IoT Edge 為基礎的影像分類器分類影像 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會使用在 IoT Edge 裝置上執行的影像分類器。

## 使用 IoT Edge 分類器

你可以將 IoT 裝置重新導向至使用 IoT Edge 影像分類器。影像分類器的 URL 是 `http://<IP address or name>/image`，請將 `<IP address or name>` 替換為執行 IoT Edge 的電腦的 IP 位址或主機名稱。

Custom Vision 的 Python 程式庫只適用於託管在雲端的模型，不適用於託管在 IoT Edge 上的模型。這表示你需要使用 REST API 呼叫分類器。

### 工作 - 使用 IoT Edge 分類器

1. 開啟 `fruit-quality-detector` 專案（如尚未開啟）。如果你使用的是虛擬 IoT 裝置，請確保已啟用虛擬環境。

1. 開啟 `app.py` 檔案，並移除 `azure.cognitiveservices.vision.customvision.prediction` 及 `msrest.authentication`.

1. 在檔案頂部加入以下匯入指令：

    ```python
    import requests
    ```

1. 在影像儲存至檔案後，刪除所有程式碼，即從 `image_file.write(image.read())` 開始直到檔案結尾。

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

1. 執行程式碼，並將相機對準一些水果或合適的影像集；如果使用虛擬 IoT 硬件，則可讓網絡攝影機拍攝到水果。你會在主控台看到以下輸出：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 你可以在 [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) 或 [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) 資料夾中找到此程式碼。

😀 你的水果品質分類器程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->