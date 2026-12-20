# 從 IoT 裝置檢查庫存

![本課程的圖解筆記概覽](../../../../../translated_images/zh-MO/lesson-20.0211df9551a8abb3.webp)

> 圖解筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大的版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## 簡介

在上一課中，你學習了物件偵測在零售業中的不同用途，也學習了如何訓練物件偵測器來識別庫存。在本課中，你將學習如何在 IoT 裝置上使用物件偵測器來清點庫存。

本課將涵蓋以下內容：

* [清點庫存](#stock-counting)
* [從 IoT 裝置呼叫物件偵測器](#call-your-object-detector-from-your-iot-device)
* [邊界框](#bounding-boxes)
* [重新訓練模型](#retrain-the-model)
* [清點庫存](#count-stock)

> 🗑 這是本專案的最後一課，因此完成本課和作業後，別忘了清理你的雲端服務。你需要這些服務來完成作業，請確保先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 以了解如何操作。

## 清點庫存

物件偵測器可用於檢查庫存，例如清點庫存，或確保商品放在應有的位置。配備攝影機的 IoT 裝置可以部署在商店各處監察庫存，首先可從需要補貨的重點區域着手，例如存放少量高價值商品的地方。

例如，假設攝影機對着一組可放置 8 罐番茄膏的貨架，而物件偵測器只偵測到 7 罐，便表示少了一罐，需要補貨。

![貨架上有 7 罐番茄膏，上層有 4 罐，頂部有 3 罐](../../../../../translated_images/zh-MO/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

在上圖中，物件偵測器在一個可放置 8 罐番茄膏的貨架上偵測到 7 罐。IoT 裝置不但可以發出需要補貨的通知，還可以指出缺少商品的位置；如果你使用機械人補貨，這是重要的資料。

> 💁 視乎商店和商品的受歡迎程度，只少了一罐時可能不會補貨。你需要建立一個演算法，根據商品、顧客和其他準則判斷何時補貨。

✅ 在哪些其他情境中，你可以結合物件偵測和機械人？

有時貨架上會放着錯誤的商品。這可能是補貨時的人為錯誤，也可能是顧客改變購買決定，把商品放回第一個找到的位置。如果這是罐頭等非易腐商品，問題不大。但如果是冷凍或冷藏食品等易腐商品，便可能無法再出售，因為可能無法判斷商品離開冷凍櫃多久。

物件偵測可用來偵測意料之外的商品，並在偵測到時通知人員或機械人盡快將商品放回原處。

![番茄膏貨架上混入了一罐玉米筍](../../../../../translated_images/zh-MO/stock-rogue-corn.be1f3ada8c457854.webp)

在上圖中，一罐玉米筍被放在番茄膏旁邊的貨架上。物件偵測器偵測到了這罐商品，讓 IoT 裝置可以通知人員或機械人將它放回正確的位置。

## 從 IoT 裝置呼叫物件偵測器

你在上一課訓練的物件偵測器可以從 IoT 裝置呼叫。

### 工作 - 發佈物件偵測器的反覆項目

反覆項目可從 Custom Vision 入口網站發佈。

1. 前往 [CustomVision.ai](https://customvision.ai) 開啟 Custom Vision 入口網站；如果尚未登入，請先登入。然後開啟你的 `stock-detector` 專案。

1. 從頂端的選項中選取 <strong>效能</strong> 索引標籤

1. 從側邊的 <em>反覆項目</em> 清單中選取最新的反覆項目

1. 選取該反覆項目的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-MO/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設定為你在上一課建立的 `stock-detector-prediction` 資源。保留名稱 `Iteration2`不變，然後選取 <strong>發佈</strong> 按鈕。

1. 發佈後，選取 **預測 URL** 按鈕。這會顯示預測 API 的詳細資料；你需要這些資料才能從 IoT 裝置呼叫模型。下方區段的標題是 <em>如果你有影像檔案</em>, ，而這就是你要的詳細資料。複製顯示的 URL，它應該會類似以下內容：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    其中 `<location>` 會是你建立 Custom Vision 資源時所用的位置，而 `<id>` 會是一個由字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-MO/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的反覆項目時，它會有不同的名稱。你認為要如何變更 IoT 裝置所使用的反覆項目？

### 工作 - 從 IoT 裝置呼叫物件偵測器

按照以下相關指南，在 IoT 裝置上使用物件偵測器：

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-object-detector.md)

## 邊界框

使用物件偵測器時，除了會取得偵測到的物件及其標籤和機率外，也會取得物件的邊界框。這些邊界框會界定物件偵測器以指定機率偵測到物件的位置。

> 💁 邊界框是界定已偵測物件所在區域的方框，也就是物件邊界的框線。

Custom Vision 中 <strong>預測</strong> 索引標籤內的預測結果，會在提交預測的影像上繪出邊界框。

![貨架上有 4 罐番茄膏，4 個偵測結果的預測機率分別為 35.8%、33.5%、25.7% 和 16.6%](../../../../../translated_images/zh-MO/custom-vision-stock-prediction.942266ab1bcca341.webp)

在上圖中，偵測到 4 罐番茄膏。結果中，每個偵測到的物件上都疊加了一個紅色方框，標示出該物件的邊界框。

✅ 在 Custom Vision 中開啟預測結果，查看邊界框。

邊界框由 4 個值定義：上方、左側、高度和寬度。這些值的範圍是 0 至 1，代表相對於影像尺寸的百分比位置。原點 (即 0,0 位置) 位於影像左上角，因此上方值是與頂部的距離，而邊界框的底部位置是上方值加上高度。

![番茄膏罐上的邊界框](../../../../../translated_images/zh-MO/bounding-box.1420a7ea0d3d15f7.webp)

上圖的寬度為 600 像素，高度為 800 像素。邊界框從頂部往下 320 像素處開始，因此上方座標為 0.4 (800 x 0.4 = 320)。從左側量起，邊界框從橫向 240 像素處開始，因此左側座標為 0.4 (600 x 0.4 = 240)。邊界框的高度為 240 像素，因此高度值為 0.3 (800 x 0.3 = 240)。邊界框的寬度為 120 像素，因此寬度值為 0.2 (600 x 0.2 = 120).

| 座標 | 值 |
| ---------- | ----: |
| 上方        | 0.4   |
| 左側       | 0.4   |
| 高度     | 0.3   |
| 寬度      | 0.2   |

使用 0 至 1 的百分比值，代表無論影像縮放至甚麼尺寸，邊界框都會從橫向及縱向 0.4 的位置開始，高度為影像的 0.3，寬度為影像的 0.2。

你可以結合邊界框和機率來評估偵測的準確度。例如，物件偵測器可能會偵測到多個互相重疊的物件，例如偵測到一罐罐頭在另一罐內。你的程式碼可以檢查邊界框，判斷這種情況不可能發生，並忽略與其他物件大幅重疊的物件。

![兩個邊界框在一罐番茄膏上重疊](../../../../../translated_images/zh-MO/overlap-object-detection.d431e03cae75072a.webp)

在上面的例子中，一個邊界框以 78.3% 的機率標示出預測到的番茄膏罐。第二個邊界框稍小，位於第一個邊界框內，機率為 64.3%。你的程式碼可以檢查邊界框，發現它們完全重疊，並忽略機率較低的結果，因為一罐罐頭不可能在另一罐內。

✅ 你能想到在哪種情況下，偵測到一個物件在另一個物件內是合理的嗎？

## 重新訓練模型

與影像分類器一樣，你可以使用 IoT 裝置擷取的資料重新訓練模型。使用這些真實環境資料，可確保模型在 IoT 裝置上使用時運作良好。

與影像分類器不同，你不能只為影像加上標籤。相反，你需要檢查模型偵測到的每個邊界框。如果方框框住了錯誤的物件，就需要刪除；如果位置錯誤，就需要調整。

### 工作 - 重新訓練模型

1. 確保你已使用 IoT 裝置擷取各種影像。

1. 在 <strong>預測</strong> 索引標籤中選取一張影像。你會看到紅色方框，表示已偵測物件的邊界框。

1. 逐一檢查每個邊界框。先選取邊界框，你會看到顯示標籤的快顯視窗。如有需要，可使用邊界框角落的控制點調整大小。如果標籤錯誤，請使用 **X** 按鈕移除標籤，並加入正確的標籤。如果邊界框內沒有物件，請使用垃圾桶按鈕將其刪除。

1. 完成後關閉編輯器，影像便會從 <strong>預測</strong> 索引標籤移至 <strong>訓練影像</strong> 索引標籤。對所有預測結果重複此程序。

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型。訓練完成後，請發佈該反覆項目，並更新 IoT 裝置，讓它使用新反覆項目的 URL。

1. 重新部署程式碼並測試 IoT 裝置。

## 清點庫存

結合偵測到的物件數量和邊界框，你便可以清點貨架上的庫存。

### 工作 - 清點庫存

按照以下相關指南，使用 IoT 裝置上物件偵測器的結果清點庫存：

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-count-stock.md)

---

## 🚀 挑戰

你能偵測到錯誤的庫存嗎？使用多種物件訓練模型，然後更新應用程式，在偵測到錯誤的庫存時發出警示。

你甚至可以進一步偵測同一貨架上並排放置的庫存，並透過為邊界框設定範圍，查看是否有商品放錯位置。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## 複習與自學

* 透過以下指南，進一步了解如何設計端對端庫存偵測系統： [Microsoft Docs 上的邊緣裝置缺貨偵測模式指南](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* 觀看以下影片，了解結合多種 IoT 和雲端服務來建置端對端零售解決方案的其他方法： [零售解決方案幕後直擊 - 實作示範! YouTube 影片](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## 作業

[在邊緣裝置上使用物件偵測器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->