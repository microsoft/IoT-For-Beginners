# 調查函式繫結

## 說明

函式繫結可讓您的程式碼透過從 `main` 函式傳回 Blob，將 Blob 儲存至 Blob 儲存體。Azure Storage 帳戶、集合及其他詳細資料會在 `function.json` 檔案中設定。

使用 Azure 或其他 Microsoft 技術時，最好的資訊來源是 [docs.com 上的 Microsoft 文件](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)。在這項作業中，您需要閱讀 Azure Functions 繫結文件，了解如何設定輸出繫結。

以下是一些入門參考頁面：

* [Azure Functions 觸發程序與繫結概念](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions 的 Azure Blob 儲存體繫結概觀](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions 的 Azure Blob 儲存體輸出繫結](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## 評分標準

| 評量項目 | 優異 | 合格 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 設定 Blob 儲存體輸出繫結 | 能夠設定輸出繫結、傳回 Blob，並成功將其儲存至 Blob 儲存體 | 能夠設定輸出繫結或傳回 Blob，但無法成功將其儲存至 Blob 儲存體 |  無法設定輸出繫結 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->