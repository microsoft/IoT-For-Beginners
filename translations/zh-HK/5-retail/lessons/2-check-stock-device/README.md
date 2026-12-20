# 從 IoT 裝置檢查庫存

![本課堂的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-20.0211df9551a8abb3.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可查看較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## 簡介

在上一課中，你學習了物件偵測在零售業中的不同用途，也學習了如何訓練物件偵測器來識別庫存。在本課中，你將學習如何在 IoT 裝置上使用物件偵測器來計算庫存。

本課堂將涵蓋：

* [計算庫存](#stock-counting)
* [從 IoT 裝置呼叫物件偵測器](#call-your-object-detector-from-your-iot-device)
* [邊界框](#bounding-boxes)
* [重新訓練模型](#retrain-the-model)
* [計算庫存](#count-stock)

> 🗑 這是本專案的最後一課，因此完成本課及作業後，別忘了清理雲端服務。你需要使用這些服務來完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 了解如何進行。

## 計算庫存

物件偵測器可用於檢查庫存，例如計算庫存，或確認貨品是否存放在應有的位置。店內各處都可以安裝配備攝影機的 IoT 裝置來監察庫存，尤其是需要及時補貨的熱點區域，例如存放少量高價值貨品的地方。

例如，如果攝影機對着一組最多可放 8 罐番茄膏的貨架，而物件偵測器只偵測到 7 罐，就代表少了一罐，需要補貨。

![貨架上有 7 罐番茄膏，上排有 4 罐，下排有 3 罐](../../../../../translated_images/zh-HK/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

在上圖中，物件偵測器在一個最多可放 8 罐的貨架上偵測到 7 罐番茄膏。IoT 裝置不但可以發出補貨通知，甚至可以指出缺少貨品的位置；如果你使用機械人補貨，這些資料便十分重要。

> 💁 視乎店舖及貨品的受歡迎程度，即使只少了一罐，也未必會補貨。你需要建立一個演算法，根據貨品、顧客及其他準則來判斷何時補貨。

✅ 你還能在哪些情境中結合物件偵測和機械人？

有時貨架上會放錯貨品。這可能是補貨時的人為錯誤，也可能是顧客改變主意後，把貨品放回最先找到的空位。如果是罐頭等非易腐貨品，這只是令人困擾。但如果是冷凍或冷藏等易腐貨品，便可能無法再出售，因為你或許無法得知貨品離開雪櫃多久。

物件偵測可用來偵測不應出現的貨品，並在偵測到後立即提醒人員或機械人把貨品放回原位。

![番茄膏貨架上有一罐放錯位置的幼粟米](../../../../../translated_images/zh-HK/stock-rogue-corn.be1f3ada8c457854.webp)

在上圖中，一罐幼粟米被放在番茄膏旁邊的貨架上。物件偵測器偵測到這罐貨品後，IoT 裝置便可通知人員或機械人把它放回正確位置。

## 從 IoT 裝置呼叫物件偵測器

你在上一課訓練的物件偵測器可以從 IoT 裝置呼叫。

### 任務 - 發佈物件偵測器的反覆項目

你可以從 Custom Vision 入口網站發佈反覆項目。

1. 前往 [CustomVision.ai](https://customvision.ai) 並在尚未登入的情況下登入。然後開啟你的 `stock-detector` 專案。

1. 從頂部的選項中選取 <strong>效能</strong> 索引標籤

1. 從側邊的 <em>反覆項目</em> 清單中選取最新的反覆項目

1. 選取該反覆項目的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-HK/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設定為你在上一課建立的 `stock-detector-prediction` 資源。保留名稱 `Iteration2`不變，然後選取 <strong>發佈</strong> 按鈕。

1. 發佈後，選取 **預測 URL** 按鈕。畫面會顯示預測 API 的詳細資料；你需要這些資料，才能從 IoT 裝置呼叫模型。下方部分的標籤是 <em>如果你有圖片檔案</em>, ，這就是你需要的詳細資料。複製畫面上顯示的 URL，格式大概如下：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    其中 `<location>` 是你建立 Custom Vision 資源時所用的位置，而 `<id>` 則是一串由英文字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-HK/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的反覆項目時，它會有不同的名稱。你認為要如何更改 IoT 裝置目前使用的反覆項目？

### 任務 - 從 IoT 裝置呼叫物件偵測器

按照下方適用的指南，從 IoT 裝置使用物件偵測器：

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-object-detector.md)

## 邊界框

使用物件偵測器時，你除了會收到偵測到的物件及其標籤和機率外，還會收到物件的邊界框。邊界框會標示物件偵測器以指定機率偵測到物件的位置。

> 💁 邊界框是用來界定偵測到的物件所在區域的方框，也就是界定物件邊界的方框。

在 Custom Vision 的 <strong>預測結果</strong> 索引標籤中，預測結果會在提交預測的圖片上畫出邊界框。

![貨架上有 4 罐番茄膏，預測結果為 4 個偵測框，機率分別是 35.8%、33.5%、25.7% 和 16.6%](../../../../../translated_images/zh-HK/custom-vision-stock-prediction.942266ab1bcca341.webp)

在上圖中，偵測到 4 罐番茄膏。結果中，每個偵測到的物件上都疊加了一個紅色方框，表示該物件的邊界框。

✅ 在 Custom Vision 中開啟預測結果，查看邊界框。

邊界框由 4 個值定義：上方、左方、高度和寬度。這些值的範圍為 0 至 1，代表相對於圖片大小的百分比位置。原點 (即 0,0 位置) 位於圖片左上角，因此上方值表示距離圖片頂部的距離，而邊界框的底部位置則是上方值加上高度。

![番茄膏罐子周圍的邊界框](../../../../../translated_images/zh-HK/bounding-box.1420a7ea0d3d15f7.webp)

上圖寬 600 像素、高 800 像素。邊界框從頂部往下 320 像素開始，因此上方座標為 0.4 (800 x 0.4 = 320)。從左邊起，邊界框向右 240 像素開始，因此左方座標為 0.4 (600 x 0.4 = 240)。邊界框的高度為 240 像素，因此高度值為 0.3 (800 x 0.3 = 240)。邊界框的寬度為 120 像素，因此寬度值為 0.2 (600 x 0.2 = 120).

| 座標 | 值 |
| ---------- | ----: |
| 上方        | 0.4   |
| 左方       | 0.4   |
| 高度     | 0.3   |
| 寬度      | 0.2   |

使用 0 至 1 的百分比值，無論圖片縮放至甚麼大小，邊界框都會從圖片上方和左方各 0.4 的位置開始，並佔圖片高度的 0.3 和寬度的 0.2。

你可以結合邊界框和機率來評估偵測結果的準確度。例如，物件偵測器可能偵測到多個互相重疊的物件，例如偵測到一罐罐頭在另一罐裏面。你的程式碼可以檢查邊界框，判斷這是不可能的情況，並忽略與其他物件大幅重疊的物件。

![兩個邊界框重疊在一罐番茄膏上](../../../../../translated_images/zh-HK/overlap-object-detection.d431e03cae75072a.webp)

在上面的例子中，一個邊界框以 78.3% 的機率預測到一罐番茄膏。第二個邊界框略小，位於第一個邊界框之內，機率為 64.3%。你的程式碼可以檢查邊界框，發現它們完全重疊，並忽略機率較低的結果，因為一罐罐頭不可能在另一罐裏面。

✅ 你能想到在哪些情況下，偵測到一個物件在另一個物件之內是合理的嗎？

## 重新訓練模型

與圖片分類器一樣，你可以使用 IoT 裝置擷取的資料重新訓練模型。使用這些真實環境資料，可確保模型在 IoT 裝置上使用時運作良好。

與圖片分類器不同，你不能只為圖片加上標籤，而是需要檢查模型偵測到的每個邊界框。如果方框圈錯了物件，就需要刪除；如果位置不正確，就需要調整。

### 任務 - 重新訓練模型

1. 確保你已使用 IoT 裝置擷取多張不同的圖片。

1. 在 <strong>預測結果</strong> 索引標籤中選取一張圖片。你會看到紅色方框，表示偵測到的物件邊界框。

1. 逐一檢查每個邊界框。先選取邊界框，你會看到一個顯示標籤的快顯視窗。如有需要，使用邊界框角落的控制點調整大小。如果標籤錯誤，請使用 **X** 按鈕移除標籤並加上正確標籤。如果邊界框內沒有物件，請使用垃圾桶按鈕刪除它。

1. 完成後關閉編輯器，圖片便會從 <strong>預測結果</strong> 索引標籤移至 <strong>訓練圖片</strong> 索引標籤。對所有預測結果重複上述步驟。

1. 使用 <strong>訓練</strong> 按鈕重新訓練模型。訓練完成後，發佈該反覆項目，並更新 IoT 裝置，讓它使用新反覆項目的 URL。

1. 重新部署程式碼並測試 IoT 裝置。

## 計算庫存

結合偵測到的物件數目和邊界框，你便可以計算貨架上的庫存。

### 任務 - 計算庫存

按照下方適用的指南，使用 IoT 裝置上的物件偵測器結果來計算庫存：

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [單板電腦 - Raspberry Pi/虛擬裝置](single-board-computer-count-stock.md)

---

## 🚀 挑戰

你能偵測到放錯的貨品嗎？使用多種物件訓練模型，然後更新應用程式，在偵測到錯誤貨品時發出提示。

你甚至可以進一步偵測同一貨架上並排存放的貨品，並透過為邊界框設定限制，判斷是否有貨品被放錯位置。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## 回顧與自學

* 透過以下指南，進一步了解如何設計端到端庫存偵測系統： [Microsoft Docs 上的邊緣庫存缺貨偵測模式指南](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* 觀看以下影片，了解結合多種 IoT 和雲端服務來建立端到端零售解決方案的其他方法： [零售解決方案幕後花絮 - 實作示範! YouTube 上的影片](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## 作業

[在邊緣裝置上使用物件偵測器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->