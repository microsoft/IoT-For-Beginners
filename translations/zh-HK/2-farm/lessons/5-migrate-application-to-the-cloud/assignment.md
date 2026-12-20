# 新增手動繼電器控制

## 說明

無伺服器程式碼可由許多不同事件觸發，包括 HTTP 要求。你可以使用 HTTP 觸發程序，為繼電器控制加入手動覆寫功能，讓任何人都能透過網頁要求開啟或關閉繼電器。

在這項作業中，你需要在 Functions 應用程式中加入兩個 HTTP 觸發程序，以開啟和關閉繼電器。重用本課所學，向裝置傳送命令。

以下是一些提示：

* 你可以使用以下命令，在現有的 Functions 應用程式中加入 HTTP 觸發程序：

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    將 `<trigger name>` 替換為 HTTP 觸發程序的名稱。可使用例如 `relay_on` 和 `relay_off`

* HTTP 觸發程序可以設定存取控制。預設情況下，執行觸發程序時，必須在 URL 中傳遞專屬於該函式的 API 金鑰。這項作業中，你可以移除這項限制，讓任何人都能執行函式。要這樣做，請將 `authLevel` 設定在 `function.json` 檔案中，並將 HTTP 觸發程序的設定改為以下內容：

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 你可以在以下文件中進一步了解這項存取控制： [函式存取金鑰文件](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP 觸發程序預設支援 GET 和 POST 要求。這表示你可以使用網頁瀏覽器呼叫它們——網頁瀏覽器會發出 GET 要求。

    在本機執行 Functions 應用程式時，你會看到觸發程序的 URL：

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    將 URL 貼到瀏覽器中，然後按下 `return`，或 `Ctrl+click` (`Cmd+click` （在 macOS 上）) VS Code 終端機視窗中的連結，即可在預設瀏覽器中開啟。這樣便會執行觸發程序。

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* 部署 Functions 應用程式後，HTTP 觸發程序的 URL 會是：

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    其中 `<functions app name>` 是你的 Functions 應用程式名稱，而 `<trigger name>` 是你的觸發程序名稱。

## 評分準則

| 準則 | 優異 | 達標 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 建立 HTTP 觸發程序 | 建立了 2 個觸發程序，分別用來開啟和關閉繼電器，且名稱恰當 | 建立了 1 個名稱恰當的觸發程序 | 未能建立任何觸發程序 |
| 透過 HTTP 觸發程序控制繼電器 | 成功將兩個觸發程序連接至 IoT Hub，並恰當地控制繼電器 | 成功將一個觸發程序連接至 IoT Hub，並恰當地控制繼電器 | 未能將觸發程序連接至 IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->