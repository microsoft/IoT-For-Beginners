# 在邊緣裝置上執行其他服務

## 指示

不只有圖像分類器可以在邊緣裝置上執行，任何可以封裝成容器的項目都可以部署至 IoT Edge 裝置。以 Azure Functions 執行的無伺服器程式碼，例如你在之前課堂建立的觸發程序，都可以在容器中執行，因此也可以在 IoT Edge 上執行。

選擇之前其中一課，並嘗試在 IoT Edge 容器中執行 Azure Functions 應用程式。你可以在 [教學課程：在 Microsoft 文件中將 Azure Functions 部署為 IoT Edge 模組](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 評分準則

| 準則 | 優異 | 尚可 | 有待改進 |
| -------- | --------- | -------- | ----------------- |
| 將 Azure Functions 應用程式部署至 IoT Edge | 成功將 Azure Functions 應用程式部署至 IoT Edge，並將其與 IoT 裝置搭配使用，根據 IoT 資料執行觸發程序 | 成功將 Functions App 部署至 IoT Edge，但未能觸發觸發程序 | 未能將 Functions App 部署至 IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->