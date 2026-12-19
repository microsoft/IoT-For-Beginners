# 從 IoT 裝置檢查水果品質

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-16.215daf18b00631fb.webp)

> 手繪筆記作者： [Nitya Narasimhan](https://github.com/nitya)。按一下圖片可檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## 簡介

在上一堂課中，你學到了影像分類器，以及如何訓練它們來偵測好壞水果。若要在 IoT 應用程式中使用這個影像分類器，你需要能使用某種相機擷取影像，並將影像傳送到雲端進行分類。

在本課程中，你將認識相機感測器，以及如何搭配 IoT 裝置使用它們來擷取影像。你也會學到如何從 IoT 裝置呼叫影像分類器。

本課程將涵蓋：

* [相機感測器](#camera-sensors)
* [使用 IoT 裝置擷取影像](#capture-an-image-using-an-iot-device)
* [發佈影像分類器](#publish-your-image-classifier)
* [從 IoT 裝置分類影像](#classify-images-from-your-iot-device)
* [改善模型](#Improve-the-model)

## 相機感測器

顧名思義，相機感測器就是可以連接到 IoT 裝置的相機。它們可以拍攝靜態影像，也可以擷取串流影片。有些會傳回原始影像資料，有些則會將影像資料壓縮成 JPEG 或 PNG 等影像檔案。通常，適用於 IoT 裝置的相機比你可能熟悉的相機小得多，解析度也低得多，不過你也能找到媲美頂級手機的高解析度相機。你可以取得各式各樣的可換式鏡頭、多相機配置、紅外線熱感相機或紫外線相機。

![場景中的光線穿過鏡頭，聚焦在 CMOS 感測器上](../../../../../translated_images/zh-TW/cmos-sensor.75f9cd74decb1371.webp)

大多數相機感測器都使用影像感測器，其中每個像素都是一個光電二極體。鏡頭會將影像聚焦在影像感測器上，數千或數百萬個光電二極體會偵測落在各自位置上的光線，並將其記錄為像素資料。

> 💁 鏡頭會將影像倒轉，相機感測器接著會將影像翻轉回正確方向。你的眼睛也是如此——你看到的影像會倒映在眼球後方，而你的大腦會將它校正回來。

> 🎓 影像感測器又稱為主動像素感測器 (APS)，而最常見的 APS 類型是互補式金屬氧化物半導體感測器，簡稱 CMOS。你可能聽過相機感測器使用 CMOS 感測器這個說法。

相機感測器是數位感測器，會以數位資料形式傳送影像資料，通常會借助提供通訊功能的程式庫。相機會使用 SPI 等通訊協定連線，以便傳送大量資料——影像的資料量遠大於溫度感測器等感測器所產生的單一數值。

✅ IoT 裝置在影像大小方面有哪些限制？請特別思考微控制器硬體所受到的限制。

## 使用 IoT 裝置擷取影像

你可以使用 IoT 裝置擷取影像，以便進行分類。

### 作業 - 使用 IoT 裝置擷取影像

依照適用的指南，使用 IoT 裝置擷取影像：

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [單板電腦 - Raspberry Pi](pi-camera.md)
* [單板電腦 - 虛擬裝置](virtual-device-camera.md)

## 發佈影像分類器

你在上一堂課中訓練了影像分類器。若要從 IoT 裝置使用它，你必須先發佈模型。

### 模型反覆項目

在上一堂課訓練模型時，你可能注意到 <strong>效能</strong> 索引標籤旁邊會顯示反覆項目。第一次訓練模型時，你會看到 *反覆項目 1* 在訓練過程中。使用預測影像改善模型後，你會看到 *反覆項目 2* 在訓練過程中。

每次訓練模型時，都會產生新的反覆項目。這有助於追蹤使用不同資料集訓練的模型版本。執行 <strong>快速測試</strong>, 時，可以使用下拉式選單選取反覆項目，比較不同反覆項目的結果。

如果你對某個反覆項目感到滿意，就可以發佈它，讓外部應用程式能夠使用。如此一來，你可以讓裝置使用已發佈的版本，同時透過多個反覆項目處理新版本，等到滿意後再發佈。

### 作業 - 發佈反覆項目

你可以從 Custom Vision 入口網站發佈反覆項目。

1. 前往 [CustomVision.ai](https://customvision.ai) ，如果尚未登入，請先登入。接著開啟你的 `fruit-quality-detector` 專案。

1. 從上方的選項中選取 <strong>效能</strong> 索引標籤

1. 從側邊的 <em>反覆項目</em> 清單中選取最新的反覆項目

1. 選取該反覆項目的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-TW/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設為 `fruit-quality-detector-prediction` 你在上一堂課中建立的資源。名稱維持不變，並選取 `Iteration2`，然後選取 <strong>發佈</strong> 按鈕。

1. 發佈後，選取 **預測 URL** 按鈕。這會顯示預測 API 的詳細資料，你需要這些資料才能從 IoT 裝置呼叫模型。下方區段的標籤是 <em>如果你有影像檔案</em>, ，這些就是你需要的詳細資料。複製顯示的 URL，它的格式大致如下：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    其中 `<location>` 是你建立 Custom Vision 資源時使用的位置，而 `<id>` 是一串由英文字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-TW/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的反覆項目時，它會有不同的名稱。你認為要如何變更 IoT 裝置所使用的反覆項目？

## 從 IoT 裝置分類影像

現在，你可以使用這些連線詳細資料，從 IoT 裝置呼叫影像分類器。

### 作業 - 從 IoT 裝置分類影像

依照適用的指南，使用 IoT 裝置分類影像：

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-classify-image.md)

## 改善模型

你可能會發現，使用連接到 IoT 裝置的相機時，得到的結果與預期不符。預測結果不一定像上傳電腦影像時那麼準確。這是因為模型訓練時使用的資料，與進行預測時使用的資料不同。

若要讓影像分類器達到最佳效果，你應使用盡可能接近預測影像的影像來訓練模型。例如，如果你使用手機相機擷取訓練影像，其影像品質、銳利度和色彩會與連接到 IoT 裝置的相機有所不同。

![兩張香蕉照片：左圖是 IoT 裝置在光線不佳時拍攝的低解析度照片，右圖是手機在光線良好時拍攝的高解析度照片](../../../../../translated_images/zh-TW/banana-picture-compare.174df164dc326a42.webp)

上圖左側的香蕉照片是使用 Raspberry Pi Camera 拍攝的，右側則是使用 iPhone 在相同地點拍攝的同一根香蕉。兩張照片的品質有明顯差異——iPhone 拍攝的照片更清晰，色彩更明亮，對比也更強。

✅ 還有哪些因素可能導致 IoT 裝置擷取的影像產生錯誤預測？請思考 IoT 裝置可能使用的環境，以及哪些因素會影響擷取到的影像。

若要改善模型，你可以使用 IoT 裝置擷取的影像重新訓練模型。

### 作業 - 改善模型

1. 使用 IoT 裝置分類多張成熟和未成熟水果的影像。

1. 在 Custom Vision 入口網站中，使用 <em>預測</em> 索引標籤中的影像重新訓練模型。

    > ⚠️ 如有需要，請參閱 [第 1 課中重新訓練分類器的指示](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. 如果你的影像與原本用來訓練模型的影像差異很大，可以在 <em>訓練影像</em> 索引標籤中選取所有原始影像，然後選取 <strong>刪除</strong> 按鈕來刪除它們。若要選取影像，請將游標移到影像上，待勾選符號出現後，選取該符號即可選取或取消選取影像。

1. 依照上述步驟訓練新的模型反覆項目並發佈。

1. 更新程式碼中的端點 URL，然後重新執行應用程式。

1. 重複這些步驟，直到你對預測結果感到滿意為止。

---

## 🚀 挑戰

影像解析度或光線對預測結果有多大的影響？

試著在裝置程式碼中變更影像解析度，看看影像品質是否有所不同。也試著調整光線。

如果你要製作供農場或工廠販售的量產裝置，會如何確保它始終能提供一致的結果？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## 複習與自學

你透過入口網站訓練了自訂視覺模型。這需要先備妥影像，而在真實世界中，你可能無法取得符合裝置相機所擷取內容的訓練資料。你可以改用訓練 API，直接從裝置訓練模型，使用 IoT 裝置擷取的影像進行訓練。

* 閱讀訓練 API 的相關資訊： [使用 Custom Vision SDK 快速入門](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## 作業

[回應分類結果](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->