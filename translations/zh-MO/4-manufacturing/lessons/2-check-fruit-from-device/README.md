# 透過物聯網裝置檢查水果品質

![本課內容概覽手繪筆記](../../../../../translated_images/zh-MO/lesson-16.215daf18b00631fb.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片可查看較大的版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## 簡介

在上一課中，你學會了影像分類器，以及如何訓練它們來偵測好壞水果。若要在物聯網應用程式中使用這個影像分類器，你需要能夠使用某種相機擷取影像，並將影像傳送到雲端進行分類。

在本課中，你將了解相機感應器，以及如何在物聯網裝置上使用它們來擷取影像。你亦會學習如何從物聯網裝置呼叫影像分類器。

本課將涵蓋：

* [相機感應器](#camera-sensors)
* [使用物聯網裝置擷取影像](#capture-an-image-using-an-iot-device)
* [發佈影像分類器](#publish-your-image-classifier)
* [從物聯網裝置分類影像](#classify-images-from-your-iot-device)
* [改進模型](#Improve-the-model)

## 相機感應器

顧名思義，相機感應器就是可以連接到物聯網裝置的相機。它們可以拍攝靜態影像，或擷取串流影片。有些會傳回原始影像資料，其他則會將影像資料壓縮成 JPEG 或 PNG 等影像檔案。一般而言，適用於物聯網裝置的相機比你可能熟悉的相機細小得多，解析度亦較低，不過你也可以找到媲美頂級手機的高解析度相機。你可以選擇各種可更換鏡頭、多相機配置、紅外線熱像相機或紫外線相機。

![場景中的光線穿過鏡頭，聚焦在 CMOS 感應器上](../../../../../translated_images/zh-MO/cmos-sensor.75f9cd74decb1371.webp)

大部分相機感應器使用影像感測器，而每個像素都是一個光電二極管。鏡頭會將影像聚焦到影像感測器上，數千或數百萬個光電二極管會偵測照射到各自上的光線，並將其記錄為像素資料。

> 💁 鏡頭會將影像倒轉，相機感應器隨後會將影像翻轉回正確方向。你的眼睛也是如此——你看到的影像會倒置投射到眼球後方，而大腦會將它校正。

> 🎓 影像感測器稱為主動像素感測器 (APS)，而最常見的 APS 類型是互補式金屬氧化物半導體感測器，亦即 CMOS。你可能聽過相機感測器使用 CMOS 感測器這個說法。

相機感測器是數碼感測器，會以數碼資料形式傳送影像資料，通常會使用提供通訊功能的程式庫。相機會透過 SPI 等協定連接，以便傳送大量資料——影像的資料量遠遠大於溫度感測器等感測器所傳送的單一數值。

✅ 物聯網裝置在影像大小方面有哪些限制？請特別考慮微控制器硬件的限制。

## 使用物聯網裝置擷取影像

你可以使用物聯網裝置擷取影像，以便進行分類。

### 任務——使用物聯網裝置擷取影像

按照相關指南，使用物聯網裝置擷取影像：

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [單板電腦 - Raspberry Pi](pi-camera.md)
* [單板電腦 - 虛擬裝置](virtual-device-camera.md)

## 發佈影像分類器

你在上一課訓練了影像分類器。在物聯網裝置上使用模型之前，你需要先發佈模型。

### 模型迭代版本

在上一課訓練模型時，你可能會留意到 <strong>效能</strong> 索引標籤旁邊會顯示各個迭代版本。首次訓練模型時，你會看到 *第 1 次迭代* 正在訓練。使用預測影像改進模型後，你會看到 *第 2 次迭代* 正在訓練。

每次訓練模型時，都會產生新的迭代版本。這樣可以追蹤使用不同資料集訓練的模型版本。進行 <strong>快速測試</strong>, 時，你可以使用下拉式選單選擇迭代版本，以比較多個迭代版本的結果。

當你對某個迭代版本感到滿意時，可以將它發佈，以供外部應用程式使用。這樣，你可以讓裝置使用已發佈的版本，同時透過多次迭代處理新版本，並在滿意後將其發佈。

### 任務——發佈迭代版本

你可以在 Custom Vision 入口網站發佈迭代版本。

1. 前往 [CustomVision.ai](https://customvision.ai) ，如果尚未登入，請先登入。然後開啟你的 `fruit-quality-detector` 專案。

1. 在頂部的選項中選擇 <strong>效能</strong> 索引標籤

1. 在側邊的 <em>迭代版本</em> 清單中選擇最新的迭代版本

1. 選擇該迭代版本的 <strong>發佈</strong> 按鈕

    ![發佈按鈕](../../../../../translated_images/zh-MO/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. 在 <em>發佈模型</em> 對話方塊中，將 <em>預測資源</em> 設定為你上一課建立的 `fruit-quality-detector-prediction` 資源，並選擇 `Iteration2`，然後按一下 <strong>發佈</strong> 按鈕。

1. 發佈後，選擇 **預測 URL** 按鈕。畫面會顯示預測 API 的詳細資料；你需要這些資料才能從物聯網裝置呼叫模型。下方部分的標籤是 <em>如果你有影像檔案</em>, ，這些就是你需要的詳細資料。複製畫面上顯示的 URL，格式大概如下：

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    其中 `<location>` 會是你建立自訂視覺資源時所使用的位置，而 `<id>` 則會是一串由字母和數字組成的長 ID。

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/zh-MO/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ 發佈新的迭代版本時，它會有不同的名稱。你認為要如何變更物聯網裝置所使用的迭代版本？

## 從物聯網裝置分類影像

現在，你可以使用這些連線詳細資料，從物聯網裝置呼叫影像分類器。

### 任務——從物聯網裝置分類影像

按照相關指南，使用物聯網裝置分類影像：

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [單板電腦 - Raspberry Pi/虛擬物聯網裝置](single-board-computer-classify-image.md)

## 改進模型

你可能會發現，使用連接到物聯網裝置的相機時，所得結果與預期不符。預測結果未必像使用從電腦上載的影像般準確。這是因為模型的訓練資料與用於預測的資料不同。

要讓影像分類器發揮最佳效果，你需要使用與預測影像盡可能相似的影像來訓練模型。例如，如果你使用手機相機擷取訓練影像，影像的品質、銳利度和色彩都會與物聯網裝置相機所擷取的影像不同。

![兩張香蕉圖片：一張由物聯網裝置在光線不足的情況下以低解析度拍攝，另一張由手機在光線充足的情況下以高解析度拍攝](../../../../../translated_images/zh-MO/banana-picture-compare.174df164dc326a42.webp)

在上圖中，左邊的香蕉圖片是使用 Raspberry Pi Camera 拍攝的，右邊的則是在同一地點使用 iPhone 拍攝同一根香蕉所得。兩張圖片的品質有明顯差異——iPhone 拍攝的圖片較清晰，色彩更鮮明，對比度亦更高。

✅ 還有甚麼原因可能導致物聯網裝置擷取的影像出現錯誤預測？請考慮物聯網裝置可能使用的環境，以及哪些因素會影響擷取的影像。

要改進模型，你可以使用物聯網裝置擷取的影像重新訓練模型。

### 任務——改進模型

1. 使用物聯網裝置分類多張成熟和未成熟水果的影像。

1. 在 Custom Vision 入口網站中，使用 <em>預測</em> 索引標籤中的影像重新訓練模型。

    > ⚠️ 如有需要，請參閱 [第 1 課中有關重新訓練分類器的指示](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. 如果你的影像與最初用於訓練的影像差異很大，可以在 <em>訓練影像</em> 索引標籤中選取所有原始影像，再按一下 <strong>刪除</strong> 按鈕將它們刪除。若要選取影像，請將游標移到影像上方，畫面便會出現勾號；按一下該勾號即可選取或取消選取影像。

1. 按照上述步驟訓練新的模型迭代版本並將其發佈。

1. 更新程式碼中的端點 URL，然後重新執行應用程式。

1. 重複這些步驟，直到你對預測結果感到滿意為止。

---

## 🚀 挑戰

影像解析度或光線會對預測造成多大影響？

嘗試在裝置程式碼中變更影像解析度，看看影像品質是否有所不同。亦可嘗試改變光線。

如果你要製作供農場或工廠出售的生產裝置，會如何確保它一直都能提供一致的結果？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## 複習與自學

你使用入口網站訓練了自訂視覺模型。這需要預先準備好影像；在現實環境中，你可能無法取得與裝置相機所擷取影像相符的訓練資料。你可以透過訓練 API 直接從裝置進行訓練，使用物聯網裝置擷取的影像訓練模型，以此解決問題。

* 閱讀有關訓練 API 的資料，請參閱 [使用 Custom Vision SDK 快速入門](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## 作業

[回應分類結果](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->