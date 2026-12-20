# 新增手動轉送控制

## 操作說明

無伺服器程式碼可以由許多不同事件觸發，包括 HTTP 要求。您可以使用 HTTP 觸發程序，在轉送控制中加入手動覆寫功能，讓使用者透過網頁要求開啟或關閉轉送。

在這項作業中，您需要在 Functions App 中新增兩個 HTTP 觸發程序，以開啟和關閉轉送，並運用本課程學到的知識，將命令傳送至裝置。

提示：

* 您可以使用以下命令，在現有的 Functions App 中新增 HTTP 觸發程序：

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    將 `<trigger name>` 替換為 HTTP 觸發程序的名稱。可以使用類似 `relay_on` 以及 `relay_off`

* HTTP 觸發程序可以設定存取控制。依預設，執行觸發程序時，必須在 URL 中傳入專屬於函式的 API 金鑰。在這項作業中，您可以移除這項限制，讓任何人都能執行函式。若要這麼做，請將 HTTP 觸發程序的 `authLevel` 設定更新為 `function.json` 檔案中的下列內容：

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 您可以在 [函式存取金鑰文件](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP 觸發程序依預設支援 GET 和 POST 要求。這表示您可以使用網頁瀏覽器呼叫觸發程序，因為網頁瀏覽器會發出 GET 要求。

    在本機執行 Functions App 時，您會看到觸發程序的 URL：

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    將 URL 貼到瀏覽器中並按下 `return`，或 `Ctrl+click` (`Cmd+click` （在 macOS 上）) 在 VS Code 的終端機視窗中點選連結，即可在預設瀏覽器中開啟。這會執行觸發程序。

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* 部署 Functions App 後，HTTP 觸發程序的 URL 將會是：

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    其中 `<functions app name>` 是 Functions App 的名稱，而 `<trigger name>` 是觸發程序的名稱。

## 評分標準

| 評量項目 | 優異 | 符合要求 | 仍需改進 |
| -------- | --------- | -------- | ----------------- |
| 建立 HTTP 觸發程序 | 建立了 2 個觸發程序，並使用適當的名稱來開啟和關閉轉送 | 建立了 1 個名稱適當的觸發程序 | 無法建立任何觸發程序 |
| 透過 HTTP 觸發程序控制轉送 | 成功將兩個觸發程序連線至 IoT Hub，並適當地控制轉送 | 成功將一個觸發程序連線至 IoT Hub，並適當地控制轉送 | 無法將觸發程序連線至 IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->