# 使用 Twilio 傳送通知

## 指示

到目前為止，你的程式碼只記錄了與地理圍欄的距離。在這項作業中，當 GPS 座標位於地理圍欄內時，你需要加入通知，可以是文字訊息或電子郵件。

Azure Functions 提供多種繫結選項，包括繫結至 Twilio 等第三方服務。Twilio 是一個通訊平台。

* 免費註冊帳戶： [Twilio.com](https://www.twilio.com)
* 請參閱有關將 Azure Functions 繫結至 Twilio SMS 的文件： [Microsoft 文件：Azure Functions 的 Twilio 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* 請參閱有關將 Azure Functions 繫結至 Twilio SendGrid 以傳送電子郵件的文件： [Microsoft 文件：Azure Functions 的 SendGrid 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* 將繫結新增至你的 Functions 應用程式，讓你在 GPS 座標位於地理圍欄內或外時收到通知——但不要兩者皆選。

## 評分標準

| 準則 | 優異 | 合格 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 設定 Functions 繫結並接收電子郵件或 SMS | 能夠設定 Functions 繫結，並在座標位於地理圍欄內或外時接收電子郵件或 SMS，但無法兩者皆做到 | 能夠設定繫結，但無法傳送電子郵件或 SMS；或只有在座標同時位於地理圍欄內和外時才能傳送 | 無法設定繫結並傳送電子郵件或 SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->