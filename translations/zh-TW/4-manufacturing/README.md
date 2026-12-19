# 製造與加工－運用 IoT 改善食品加工

食品抵達中央集散中心或加工廠後，不一定會直接運送到超市。很多時候，食品會經過多個加工步驟，例如依品質分類。過去這項工作都是人工完成的：採摘人員會在田裡挑選成熟的水果，接著水果在工廠搭乘輸送帶，員工則會人工挑出有瘀傷或腐爛的水果。我曾在暑假打工時親自採摘和分類草莓，可以證明這可不是什麼有趣的工作。

較新型的設備會運用 IoT 進行分類。一些最早期的設備，例如 [Weco](https://wecotek.com) 的分類機，會使用光學感測器判斷農產品的品質，例如剔除綠色番茄。這些設備可以安裝在農場的收割機上，也可以用於加工廠。

隨著人工智慧 (AI) 和機器學習 (ML)的進展，這些機器也能變得更加先進，運用經過訓練的 ML 模型來區分水果與石頭、泥土或昆蟲等異物。這些模型也能接受訓練來判斷水果品質，不只能辨識有瘀傷的水果，還能及早發現疾病或其他作物問題。

> 🎓 術語 *ML 模型* 指的是以一組資料訓練機器學習軟體後所產生的結果。例如，你可以訓練 ML 模型來區分成熟和未成熟的番茄，接著用這個模型分析新的影像，判斷番茄是否成熟。

在這 4 堂課中，你將學習如何訓練以影像為基礎的 AI 模型來偵測水果品質、如何從 IoT 裝置使用這些模型，以及如何在邊緣端執行它們，也就是在 IoT 裝置上，而非雲端執行。

> 這些課程會使用一些雲端資源。如果你沒有完成此專案中的所有課程，請務必 [清理你的專案](../clean-up.md).

## 主題

1. [訓練水果品質偵測器](./lessons/1-train-fruit-detector/README.md)
1. [從 IoT 裝置檢查水果品質](./lessons/2-check-fruit-from-device/README.md)
1. [在邊緣端執行水果偵測器](./lessons/3-run-fruit-detector-edge/README.md)
1. [從感測器觸發水果品質偵測](./lessons/4-trigger-fruit-detector/README.md)

## 致謝

所有課程皆由 [Jen Fox](https://github.com/jenfoxbot) 和 [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->