# 清理您的專案

完成每個專案後，建議刪除您的雲端資源。

在各個專案的課程中，您可能建立了下列其中一些資源：

* 資源群組
* IoT Hub
* IoT 裝置註冊
* 儲存體帳戶
* Functions App
* Azure Maps 帳戶
* 自訂視覺專案
* Azure Container Registry
* 認知服務資源

大多數這些資源都不會產生費用，因為它們完全免費，或是您使用的是免費層。對於需要付費層的服務，您使用的層級會包含在免費額度內，或只會產生幾分錢的費用。

即使費用相對低廉，完成後仍值得刪除這些資源。例如，您只能有一個使用免費層的 IoT Hub，因此若要建立另一個，就必須使用付費層。

您的所有服務都是在資源群組中建立的，因此管理起來更方便。您可以刪除資源群組，而該資源群組中的所有服務也會一併刪除。

若要刪除資源群組，請在終端機或命令提示字元中執行下列命令：

```sh
az group delete --name <resource-group-name>
```

將 `<resource-group-name>` 替換為您要操作的資源群組名稱。

畫面上會出現確認提示：

```output
Are you sure you want to perform this operation? (y/n): 
```

輸入 `y` 以確認並刪除資源群組。

刪除所有服務需要一些時間。

> 💁 您可以在 [Microsoft Docs 上的 Azure Resource Manager 資源群組和資源刪除文件中，閱讀更多關於刪除資源群組的資訊](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->