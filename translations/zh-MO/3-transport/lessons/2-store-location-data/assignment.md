# 調查函數繫結

## 說明

函數繫結讓您的程式碼可透過從 `main` 返回 Blob，將其儲存至 Blob 儲存體。Azure Storage 帳戶、集合及其他詳細資料會在 `function.json` 檔案中設定。

使用 Azure 或其他 Microsoft 技術時，最佳資訊來源是 [docs.com 上的 Microsoft 文件](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)。在此作業中，您需要閱讀 Azure Functions 繫結文件，以了解如何設定輸出繫結。

以下是一些可供入門參考的頁面：

* [Azure Functions 觸發程序和繫結概念](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions 的 Azure Blob 儲存體繫結概覽](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions 的 Azure Blob 儲存體輸出繫結](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## 評分標準

| 評核準則 | 優秀 | 合格 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 設定 Blob 儲存體輸出繫結 | 能夠設定輸出繫結、傳回 Blob，並成功將其儲存至 Blob 儲存體 | 能夠設定輸出繫結或傳回 Blob，但未能成功將其儲存至 Blob 儲存體 |  未能設定輸出繫結 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->