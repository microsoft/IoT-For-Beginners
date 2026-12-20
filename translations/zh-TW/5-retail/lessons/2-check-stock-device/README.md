# 從 IoT 裝置檢查庫存

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-20.0211df9551a8abb3.webp)

> 手繪筆記作者： [Nitya Narasimhan](https://github.com/nitya)。按一下圖片可檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## 簡介

在上一課中，你學到了物件偵測在零售業的各種用途，也學會如何訓練物件偵測器來辨識庫存。在本課中，你將學習如何從 IoT 裝置使用物件偵測器來計算庫存。

本課將涵蓋：

* [計算庫存](#stock-counting)
* [從 IoT 裝置呼叫物件偵測器](#call-your-object-detector-from-your-iot-device)
* [邊界框](#bounding-boxes)
* [重新訓練模型](#retrain-the-model)
* [計算庫存](#count-stock)

> 🗑 這是此專案的最後一課，因此完成本課和作業後，別忘了清除雲端服務。你需要這些服務才能完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清除專案指南](../../../clean-up.md) 以瞭解如何執行。

## 計算庫存

物件偵測器可用於檢查庫存，無論是計算庫存，或是確認庫存是否位於應有的位置。商店各處都可以部署配備攝影機的 IoT 裝置來監控庫存，首先可從需要補貨的熱門區域著手，例如存放少量高價商品的區域。

例如，如果攝影機對著一組可放置 8 罐番茄糊的貨架，而物件偵測器只偵測到 7 罐，就代表少了一罐，需要補貨。

![貨架上有 7 罐番茄糊，上層有 4 罐，頂部有 3 罐](../../../../../translated_images/zh-TW/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

在上圖中，物件偵測器在可放置 8 罐番茄糊的貨架上偵測到 7 罐。IoT 裝置不只能傳送需要補貨的通知，還能指出缺少商品的位置；如果你使用機器人補貨，這項資料就很重要。

> 💁 視商店和商品的熱門程度而定，可能不會只因為少了一罐就補貨。你需要建立一種演算法，根據商品、顧客和其他條件判斷何時補貨。

✅ 還有哪些情境可以結合物件偵測和機器人？

有時貨架上會出現錯誤的庫存。這可能是補貨時的人為疏失，也可能是顧客改變購買主意，把商品放回第一個空位。如果是罐頭等不易腐壞的商品，這只是個小麻煩；但如果是冷凍或冷藏等易腐壞商品，就可能導致商品無法再販售，因為可能無法判斷商品離開冷凍庫多久了。

物件偵測可用來偵測意料之外的商品，並在偵測到時立即通知人員或機器人將商品放回原處。

![番茄糊貨架上有一罐放錯位置的玉米筍](../../../../../translated_images/zh-TW/stock-rogue-corn.be1f3ada8c457854.webp)

在上圖中，一罐玉米筍被放在番茄糊旁邊的貨架上。物件偵測器偵測到了它，因此 IoT 裝置可以通知人員或機器人將罐頭放回正確的位置。

## 從 IoT 裝置呼叫物件偵測器

你在上一課訓練的物件偵測器，可以從 IoT 裝置呼叫。

### 工作 - 發佈物件偵測器的反覆項目

反覆項目會從 Custom Vision 入口網站發佈。

1. 啟動 Custom Vision 入口網站，網址是 [CustomVision.ai](https://customvision.ai) 如果尚未登入，請登入。接著開啟你的 `stock-detector` 專案。

1. 從上方的選項中選取 <strong>效能</strong> 索引標籤

1. 從側邊的 <em>反覆項目</em> 清單中選取最新的反覆項目

1. 選取該反覆項目的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-TW/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設定為 `stock-detector-prediction` 你在上一課建立的資源。名稱維持不變，然後選取 `Iteration2`，並選取 <strong>發佈</strong> 按鈕。

1. 發佈後，選取 **預測 URL** 按鈕。這會顯示預測 API 的詳細資料，你需要這些資料才能從 IoT 裝置呼叫模型。下方區段的標籤是 <em>如果你有影像檔案</em>, 而你需要的就是這些詳細資料。複製畫面上顯示的 URL，格式大致如下：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    其中 `<location>` 是你建立 Custom Vision 資源時使用的位置，而 `<id>` 則是由字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-TW/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的反覆項目時，它會有不同的名稱。你認為要如何變更 IoT 裝置所使用的反覆項目？

### 工作 - 從 IoT 裝置呼叫物件偵測器

請依照下方相關指南，從 IoT 裝置使用物件偵測器：

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-object-detector.md)

## 邊界框

使用物件偵測器時，不僅會取得偵測到的物件及其標籤和機率，也會取得物件的邊界框。這些邊界框會指出物件偵測器在何處以指定機率偵測到物件。

> 💁 邊界框是用來界定偵測到的物件所在區域的方框，也就是標示物件邊界的方框。

在 Custom Vision 的 <strong>預測</strong> 索引標籤中，預測結果會在送去進行預測的影像上繪出邊界框。

![貨架上有 4 罐番茄糊，並顯示 4 個偵測結果的預測值：35.8%、33.5%、25.7% 和 16.6%](../../../../../translated_images/zh-TW/custom-vision-stock-prediction.942266ab1bcca341.webp)

在上圖中，偵測到 4 罐番茄糊。結果中，每個偵測到的物件上都覆疊了一個紅色方框，表示該影像中的邊界框。

✅ 在 Custom Vision 中開啟預測結果，查看邊界框。

邊界框由 4 個值定義：上方、左側、高度和寬度。這些值的範圍是 0 到 1，表示相對於影像大小的百分比位置。原點 (也就是 0,0 位置) 位於影像左上角，因此上方值表示與頂端的距離，而邊界框底部的位置則是上方值加上高度。

![番茄糊罐頭周圍的邊界框](../../../../../translated_images/zh-TW/bounding-box.1420a7ea0d3d15f7.webp)

上圖寬 600 像素、高 800 像素。邊界框從頂端往下 320 像素處開始，因此上方座標為 0.4 (800 x 0.4 = 320)。從左側算起，邊界框從往右 240 像素處開始，因此左側座標為 0.4 (600 x 0.4 = 240)。邊界框高度為 240 像素，因此高度值為 0.3 (800 x 0.3 = 240)。邊界框寬度為 120 像素，因此寬度值為 0.2 (600 x 0.2 = 120).

| 座標 | 值 |
| ---------- | ----: |
| 上方        | 0.4   |
| 左側       | 0.4   |
| 高度     | 0.3   |
| 寬度      | 0.2   |

使用 0 到 1 的百分比值，表示無論影像縮放成什麼尺寸，邊界框都會從上方和左側各 0.4 的位置開始，高度為影像的 0.3，寬度為影像的 0.2。

你可以結合邊界框和機率來評估偵測的準確度。例如，物件偵測器可能會偵測到多個重疊的物件，例如偵測到一個罐頭在另一個罐頭裡。你的程式碼可以檢查邊界框，判斷這種情況不可能發生，並忽略與其他物件大幅重疊的物件。

![兩個邊界框重疊在一罐番茄糊上](../../../../../translated_images/zh-TW/overlap-object-detection.d431e03cae75072a.webp)

在上面的範例中，一個邊界框以 78.3% 的機率標示預測到的番茄糊罐頭。第二個邊界框稍微小一些，位於第一個邊界框內，機率為 64.3%。你的程式碼可以檢查邊界框，發現它們完全重疊，並忽略較低機率的結果，因為一個罐頭不可能位於另一個罐頭內。

✅ 你能想到在哪種情況下，偵測到一個物件位於另一個物件內是合理的嗎？

## 重新訓練模型

和影像分類器一樣，你可以使用 IoT 裝置擷取的資料重新訓練模型。使用這些真實世界的資料，可確保模型從 IoT 裝置使用時運作良好。

與影像分類器不同，你不能只為影像加上標籤。你需要檢查模型偵測到的每個邊界框。如果方框框錯物件，就必須刪除；如果位置不正確，就必須調整。

### 工作 - 重新訓練模型

1. 請確定你已使用 IoT 裝置擷取各種影像。

1. 在 <strong>預測</strong> 索引標籤中，選取一張影像。你會看到紅色方框，表示偵測到物件的邊界框。

1. 逐一檢查每個邊界框。先選取邊界框，就會看到顯示標籤的快顯視窗。必要時，使用邊界框角落的控制點調整大小。如果標籤錯誤，請使用 **X** 按鈕移除標籤並新增正確的標籤。如果邊界框內沒有物件，請使用垃圾桶按鈕刪除它。

1. 完成後關閉編輯器，影像就會從 <strong>預測</strong> 索引標籤移至 <strong>訓練影像</strong> 索引標籤。對所有預測結果重複此流程。

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型。訓練完成後，發佈此反覆項目，並更新 IoT 裝置，使其使用新反覆項目的 URL。

1. 重新部署程式碼並測試 IoT 裝置。

## 計算庫存

結合偵測到的物件數量和邊界框，你就能計算貨架上的庫存。

### 工作 - 計算庫存

請依照下方相關指南，使用 IoT 裝置上的物件偵測器結果計算庫存：

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-count-stock.md)

---

## 🚀 挑戰

你能偵測到錯誤的庫存嗎？使用多種物件訓練模型，然後更新應用程式，在偵測到錯誤庫存時發出警示。

甚至可以更進一步，偵測同一貨架上並排的庫存，並透過定義邊界框的限制，判斷是否有商品被放錯位置。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## 複習與自學

* 透過以下指南，進一步瞭解如何設計端對端庫存偵測系統： [Microsoft Docs 上的邊緣庫存缺貨偵測模式指南](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* 觀看以下影片，瞭解結合各種 IoT 和雲端服務來建置端對端零售解決方案的其他方式： [零售解決方案幕後花絮 - 實作示範! YouTube 影片](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## 作業

[在邊緣裝置上使用物件偵測器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->