# 使用 Twilio 傳送通知

## 說明

到目前為止，您的程式碼只會記錄與地理圍欄的距離。在這項作業中，您需要新增通知功能，當 GPS 座標位於地理圍欄內時，傳送簡訊或電子郵件。

Azure Functions 提供許多繫結選項，包括 Twilio 這類第三方服務。Twilio 是一個通訊平台。

* 前往以下網址註冊免費帳戶 [Twilio.com](https://www.twilio.com)
* 請參閱 Microsoft 文件中有關將 Azure Functions 繫結至 Twilio SMS 的說明： [Microsoft 文件：Azure Functions 的 Twilio 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* 請參閱 Microsoft 文件中有關將 Azure Functions 繫結至 Twilio SendGrid 以傳送電子郵件的說明： [Microsoft 文件：Azure Functions 的 SendGrid 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* 將繫結新增至您的 Functions 應用程式，讓您在 GPS 座標位於地理圍欄內或外時收到通知，但不能兩者都通知。

## 評分標準

| 評量項目 | 表現優異 | 符合要求 | 需要改進 |
| -------- | --------- | -------- | ----------------- |
| 設定 Functions 繫結，並接收電子郵件或簡訊 | 能夠設定 Functions 繫結，並在座標位於地理圍欄內或外時接收電子郵件或簡訊，但無法在兩種情況下都收到通知 | 能夠設定繫結，但無法傳送電子郵件或簡訊；或只有在座標同時位於地理圍欄內外時才能傳送 | 無法設定繫結並傳送電子郵件或簡訊 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->