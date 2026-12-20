# 使用 Twilio 傳送通知

## 指示

到目前為止，你的程式碼只記錄了與地理圍欄的距離。在這項作業中，當 GPS 座標位於地理圍欄內時，你需要新增通知，可以是短訊或電郵。

Azure Functions 提供多種繫結選項，包括繫結至 Twilio 等第三方服務；Twilio 是一個通訊平台。

* 在以下網站免費註冊帳戶： [Twilio.com](https://www.twilio.com)
* 請閱讀有關將 Azure Functions 繫結至 Twilio SMS 的文件，請參閱 [Microsoft 文件：Azure Functions 的 Twilio 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* 請閱讀有關將 Azure Functions 繫結至 Twilio SendGrid 以傳送電郵的文件，請參閱 [Microsoft 文件：Azure Functions 的 SendGrid 繫結頁面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* 在你的 Functions 應用程式中新增繫結，讓系統在 GPS 座標位於地理圍欄內或外時通知你——不要同時在兩種情況下通知。

## 評分標準

| 評核準則 | 優秀 | 尚可 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 設定 Functions 繫結並接收電郵或短訊 | 能夠設定 Functions 繫結，並在座標位於地理圍欄內或外時接收電郵或短訊，但不能兩者皆可 | 能夠設定繫結，但無法傳送電郵或短訊；或只能在座標同時位於地理圍欄內和外時傳送 | 未能設定繫結並傳送電郵或短訊 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->