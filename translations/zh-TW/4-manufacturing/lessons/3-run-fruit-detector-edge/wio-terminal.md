# 使用以 IoT Edge 為基礎的影像分類器分類影像 - Wio Terminal

在本課程中，您將使用在 IoT Edge 裝置上執行的影像分類器。

## 使用 IoT Edge 分類器

IoT 裝置可以重新導向以使用 IoT Edge 影像分類器。影像分類器的 URL 是 `http://<IP address or name>/image`，將 `<IP address or name>` 替換為執行 IoT Edge 的電腦 IP 位址或主機名稱。

### 工作 - 使用 IoT Edge 分類器

1. 開啟 `fruit-quality-detector` 應用程式專案（如果尚未開啟）。

1. 影像分類器是以 HTTP 而非 HTTPS 執行的 REST API，因此呼叫時需要使用僅支援 HTTP 呼叫的 WiFi 用戶端。這表示不需要憑證。請從 `CERTIFICATE` 中刪除 `config.h` 檔案。

1. 中的預測 URL `config.h` 檔案需要更新為新的 URL。您也可以刪除 `PREDICTION_KEY` ，因為不需要它。

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    將 `<URL>` 替換為分類器的 URL。

1. 在 `main.cpp`中，變更 WiFi Client Secure 的 include 指示詞，改為匯入標準 HTTP 版本：

    ```cpp
    #include <WiFiClient.h>
    ```

1. 將 `WiFiClient` 的宣告改為 HTTP 版本：

    ```cpp
    WiFiClient client;
    ```

1. 選取設定 WiFi 用戶端憑證的那一行。移除 `client.setCACert(CERTIFICATE);` 中的 `connectWiFi` 函式。

1. 在 `classifyImage` 函式中，移除 `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` 用來在標頭中設定預測金鑰的那一行。

1. 上傳並執行程式碼。將相機對準一些水果，然後按下 C 按鈕。您會在序列監視器中看到輸出：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 您可以在 [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) 資料夾中找到這段程式碼。

😀 您的水果品質分類器程式已成功執行!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->