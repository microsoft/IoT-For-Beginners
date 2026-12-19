# 使用 IoT Edge 型圖像分類器分類圖像 - Wio Terminal

本課程的這部分會使用在 IoT Edge 裝置上執行的圖像分類器。

## 使用 IoT Edge 分類器

IoT 裝置可以重新導向至使用 IoT Edge 圖像分類器。圖像分類器的 URL 為 `http://<IP address or name>/image`，取代 `<IP address or name>` 為執行 IoT Edge 的電腦 IP 位址或主機名稱。

### 任務 - 使用 IoT Edge 分類器

1. 開啟 `fruit-quality-detector` app 專案（如果尚未開啟）。

1. 圖像分類器以 HTTP（而非 HTTPS）透過 REST API 執行，因此呼叫需要使用只支援 HTTP 呼叫的 WiFi client。這表示不需要憑證。請刪除 `CERTIFICATE` （位於 `config.h` 檔案中）。

1. 中的預測 URL `config.h` 檔案需要更新為新的 URL。你亦可以刪除 `PREDICTION_KEY` ，因為並不需要。

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    將 `<URL>` 替換為你的分類器 URL。

1. 在 `main.cpp`中，將 WiFi Client Secure 的 include 指示詞改為匯入標準 HTTP 版本：

    ```cpp
    #include <WiFiClient.h>
    ```

1. 將 `WiFiClient` 的宣告改為 HTTP 版本：

    ```cpp
    WiFiClient client;
    ```

1. 找出在 WiFi client 上設定憑證的那一行。請從 `client.setCACert(CERTIFICATE);` 函式中刪除 `connectWiFi` 這一行。

1. 在 `classifyImage` 函式中，移除 `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` 這一行；它會在標頭中設定預測金鑰。

1. 上載並執行程式碼。將鏡頭對準一些水果，然後按 C 按鈕。你會在序列埠監視器中看到輸出：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 你可以在 [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) 資料夾中找到這段程式碼。

😀 你的水果品質分類器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->