# 在邊緣端執行其他服務

## 操作說明

能在邊緣端執行的不只有影像分類器，任何可以封裝成容器的項目，都能部署到 IoT Edge 裝置。以 Azure Functions 執行的無伺服器程式碼，例如您在先前課程中建立的觸發程序，也可以在容器中執行，因此也能在 IoT Edge 上執行。

請選擇先前其中一個課程，並嘗試在 IoT Edge 容器中執行 Azure Functions 應用程式。您可以在 Microsoft 文件中的 [教學課程：將 Azure Functions 部署為 IoT Edge 模組](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 評分標準

| 評量標準 | 優異 | 尚可 | 需要改進 |
| -------- | --------- | -------- | ----------------- |
| 將 Azure Functions 應用程式部署至 IoT Edge | 成功將 Azure Functions 應用程式部署至 IoT Edge，並搭配 IoT 裝置使用 IoT 資料觸發觸發程序 | 成功將 Functions 應用程式部署至 IoT Edge，但無法觸發觸發程序 | 無法將 Functions 應用程式部署至 IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->