# 清理你的專案

完成每個專案後，最好刪除你的雲端資源。

在各個專案的課程中，你可能建立了以下部分資源：

* 資源群組
* IoT 中樞
* IoT 裝置註冊
* 儲存體帳戶
* Functions 應用程式
* Azure Maps 帳戶
* 自訂視覺專案
* Azure Container Registry
* 認知服務資源

大部分資源都不會產生費用——它們可能完全免費，或者你使用的是免費層。對於需要付費層的服務，你使用的等級會包含在免費額度內，或者只會產生幾仙的費用。

即使費用相對低廉，完成使用後還是值得刪除這些資源。例如，你只能使用一個免費層 IoT 中樞，因此如果想再建立一個，就需要使用付費層。

你的所有服務都是在資源群組內建立的，這樣會更容易管理。你可以刪除資源群組，而該資源群組內的所有服務也會一併刪除。

如要刪除資源群組，請在終端機或命令提示字元中執行以下命令：

```sh
az group delete --name <resource-group-name>
```

將 `<resource-group-name>` 替換為你想操作的資源群組名稱。

系統會顯示確認提示：

```output
Are you sure you want to perform this operation? (y/n): 
```

輸入 `y` 以確認並刪除資源群組。

刪除所有服務需要一些時間。

> 💁 如要進一步了解如何刪除資源群組，請參閱 [Microsoft Docs 上的 Azure Resource Manager 資源群組和資源刪除文件](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->