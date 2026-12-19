# 使用 IoT 裝置檢查水果品質

![本課程的 sketchnote 概覽](../../../../../translated_images/zh-HK/lesson-16.215daf18b00631fb.webp)

> Sketchnote 由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片可檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## 簡介

上一課你學習了影像分類器，以及如何訓練它們識別優質和劣質水果。要在 IoT 應用程式中使用這個影像分類器，你需要能夠使用某種相機拍攝影像，並將影像傳送到雲端進行分類。

本課程將介紹相機感應器，以及如何將它們與 IoT 裝置配合使用來拍攝影像。你亦會學習如何從 IoT 裝置呼叫影像分類器。

本課程會涵蓋：

* [相機感應器](#camera-sensors)
* [使用 IoT 裝置拍攝影像](#capture-an-image-using-an-iot-device)
* [發佈你的影像分類器](#publish-your-image-classifier)
* [從 IoT 裝置分類影像](#classify-images-from-your-iot-device)
* [改進模型](#Improve-the-model)

## 相機感應器

顧名思義，相機感應器就是可以連接到 IoT 裝置的相機。它們可以拍攝靜態影像，或擷取串流影片。有些會傳回原始影像資料，另一些則會將影像資料壓縮成 JPEG 或 PNG 等影像檔案。一般來說，適用於 IoT 裝置的相機比你可能熟悉的相機細小得多，解像度亦較低，不過你也可以找到媲美頂級手機的高解像度相機。你可以找到各式各樣的可換鏡頭、多相機配置、紅外線熱成像相機或紫外線相機。

![場景中的光線穿過鏡頭，並聚焦在 CMOS 感應器上](../../../../../translated_images/zh-HK/cmos-sensor.75f9cd74decb1371.webp)

大部分相機感應器都使用影像感應器，而每個像素都是一個光電二極管。鏡頭會將影像聚焦到影像感應器上，數千甚至數百萬個光電二極管會偵測照射到各自上的光線，並將其記錄為像素資料。

> 💁 鏡頭會將影像倒轉，然後相機感應器再將影像翻轉回正確方向。你的眼睛也是一樣：你看到的影像會倒轉投射到眼球後方，而你的大腦會將它修正。

> 🎓 影像感應器又稱為主動像素感應器 (APS)，而最普遍的 APS 類型是互補式金屬氧化物半導體感應器，或稱 CMOS。你可能聽過用 CMOS 感應器來稱呼相機感應器。

相機感應器是數碼感應器，會以數碼資料形式傳送影像資料，通常會借助提供通訊功能的程式庫。相機會使用 SPI 等通訊協定連接，以便傳送大量資料——影像的資料量遠大於溫度感應器等感應器所傳送的單一數值。

✅ IoT 裝置在影像大小方面有甚麼限制？請特別考慮微控制器硬件所受的限制。

## 使用 IoT 裝置拍攝影像

你可以使用 IoT 裝置拍攝影像，然後對影像進行分類。

### 工作 — 使用 IoT 裝置拍攝影像

按照相關指南，使用 IoT 裝置拍攝影像：

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [單板電腦 - Raspberry Pi](pi-camera.md)
* [單板電腦 - 虛擬裝置](virtual-device-camera.md)

## 發佈你的影像分類器

你在上一課訓練了影像分類器。在 IoT 裝置上使用模型之前，你需要先發佈模型。

### 模型迭代版本

在上一課訓練模型時，你可能會注意到 <strong>效能</strong> 索引標籤旁邊顯示了迭代版本。首次訓練模型時，你會看到 *迭代版本 1* 正在訓練。使用預測影像改進模型後，你會看到 *迭代版本 2* 正在訓練。

每次訓練模型時，都會產生一個新的迭代版本。這樣你便可以追蹤使用不同資料集訓練的模型版本。進行 <strong>快速測試</strong>, 時，你可以使用下拉式選單選取迭代版本，並比較多個迭代版本的結果。

當你對某個迭代版本感到滿意時，可以將它發佈，讓外部應用程式使用。這樣，你可以讓裝置使用已發佈的版本，同時透過多個迭代版本繼續處理新版本，待你滿意後再將新版本發佈。

### 工作 — 發佈迭代版本

你可以在 Custom Vision 入口網站發佈迭代版本。

1. 前往 Custom Vision 入口網站： [CustomVision.ai](https://customvision.ai) 如果尚未登入，請登入。然後開啟你的 `fruit-quality-detector` 專案。

1. 從頂部的選項中選取 <strong>效能</strong> 索引標籤

1. 從旁邊的 <em>迭代版本</em> 清單中選取最新的迭代版本

1. 選取該迭代版本的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-HK/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設定為你在上一課建立的 `fruit-quality-detector-prediction` 資源。保留名稱 `Iteration2`不變，然後選取 <strong>發佈</strong> 按鈕。

1. 發佈後，選取 **預測 URL** 按鈕。這會顯示預測 API 的詳細資料，你需要這些資料才能從 IoT 裝置呼叫模型。下方部分的標題是 <em>如果你有影像檔案</em>, ，這就是你需要的詳細資料。複製顯示的 URL，它的格式大致如下：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    其中 `<location>` 是你建立自訂視覺資源時所用的位置，而 `<id>` 則是一串由字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-HK/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的迭代版本後，它會有不同的名稱。你認為要如何變更 IoT 裝置正在使用的迭代版本？

## 從 IoT 裝置分類影像

現在你可以使用這些連線詳細資料，從 IoT 裝置呼叫影像分類器。

### 工作 — 從 IoT 裝置分類影像

按照相關指南，使用 IoT 裝置分類影像：

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-classify-image.md)

## 改進模型

你可能會發現，使用連接到 IoT 裝置的相機時，所得結果與預期不符。預測結果未必像使用從電腦上載的影像時那麼準確。這是因為模型的訓練資料與用於預測的資料不同。

要讓影像分類器取得最佳結果，你應使用與預測影像盡可能相似的影像來訓練模型。例如，如果你使用手機相機拍攝訓練影像，其影像質素、銳利度和色彩便會與連接到 IoT 裝置的相機有所不同。

![兩張香蕉圖片：一張由 IoT 裝置拍攝，解像度較低且光線不足；另一張由手機拍攝，解像度較高且光線充足](../../../../../translated_images/zh-HK/banana-picture-compare.174df164dc326a42.webp)

在上圖中，左邊的香蕉圖片是使用 Raspberry Pi Camera 拍攝，右邊的則是在同一地點使用 iPhone 拍攝同一根香蕉。兩張圖片的質素有明顯差異——iPhone 拍攝的圖片更銳利，色彩更鮮明，對比度也更高。

✅ 還有甚麼因素可能會令 IoT 裝置拍攝的影像產生錯誤預測？請考慮 IoT 裝置可能會在甚麼環境中使用，以及哪些因素會影響所拍攝的影像。

要改進模型，你可以使用 IoT 裝置拍攝的影像重新訓練模型。

### 工作 — 改進模型

1. 使用 IoT 裝置，對多張成熟和未成熟水果的影像進行分類。

1. 在 Custom Vision 入口網站中，使用 <em>預測</em> 索引標籤中的影像重新訓練模型。

    > ⚠️ 如有需要，請參閱 [第 1 課中有關重新訓練分類器的指示](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. 如果你的影像與最初用來訓練模型的影像很不相同，可以在 <em>訓練影像</em> 索引標籤中選取所有原始影像，然後選取 <strong>刪除</strong> 按鈕。要選取影像，請將游標移到影像上，然後會出現勾號；選取該勾號即可選取或取消選取影像。

1. 按照上述步驟訓練並發佈模型的新迭代版本。

1. 在程式碼中更新端點 URL，然後重新執行應用程式。

1. 重複以上步驟，直至你對預測結果感到滿意。

---

## 🚀 挑戰

影像解像度或光線對預測有多大影響？

嘗試在裝置程式碼中更改影像解像度，看看影像質素是否有所不同。也試試調整光線。

如果你要製作一部供農場或工廠使用的商用裝置，你會如何確保它始終能提供穩定的結果？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## 重溫及自學

你使用入口網站訓練了自訂視覺模型。這需要有可用的影像——而在現實世界中，你可能無法取得與裝置相機拍攝影像相符的訓練資料。你可以改為直接在裝置上使用訓練 API 進行訓練，利用 IoT 裝置拍攝的影像訓練模型。

* 閱讀有關訓練 API 的資料，參閱 [使用 Custom Vision SDK 的快速入門指南](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## 作業

[回應分類結果](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->