# 在邊緣執行其他服務

## 說明

可在邊緣執行的不只是圖像分類器，任何可封裝成容器的項目，都可以部署至 IoT Edge 裝置。以 Azure Functions 執行的無伺服器程式碼，例如您在較早課程中建立的觸發程序，都可以在容器中執行，因此亦可在 IoT Edge 上執行。

選擇之前其中一課，並嘗試在 IoT Edge 容器中執行 Azure Functions 應用程式。您可以在以下找到一份指南，示範如何使用另一個 Functions 應用程式專案進行此操作： [教學課程：在 Microsoft 文件中將 Azure Functions 部署為 IoT Edge 模組](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 評分準則

| 準則 | 優異 | 達標 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 將 Azure Functions 應用程式部署至 IoT Edge | 成功將 Azure Functions 應用程式部署至 IoT Edge，並將其與 IoT 裝置搭配使用，以透過 IoT 資料觸發觸發程序 | 成功將 Functions 應用程式部署至 IoT Edge，但未能觸發觸發程序 | 未能將 Functions 應用程式部署至 IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->