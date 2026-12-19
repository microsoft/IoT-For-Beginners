# 訓練庫存偵測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-19.cf6973cecadf080c.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

這段影片概述 Azure Custom Vision 服務中的物件偵測；本課程將會介紹這項服務。

[![Custom Vision 2 - 輕鬆進行物件偵測 | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## 簡介

在上一個專案中，你使用 AI 訓練了影像分類器，也就是一種能判斷影像是否包含某些內容（例如成熟或未成熟水果）的模型。另一種可用於影像的 AI 模型是物件偵測模型。這些模型不會按標籤分類影像，而是經過訓練以辨識物件，並在影像中找出它們；它們不但能偵測影像中是否存在物件，還能偵測物件在影像中的位置。這讓你可以計算影像中的物件數量。

本課程將介紹物件偵測及其在零售業的用途。你亦會學習如何在雲端訓練物件偵測器。

本課程將涵蓋：

* [物件偵測](#object-detection)
* [在零售業使用物件偵測](#use-object-detection-in-retail)
* [訓練物件偵測器](#train-an-object-detector)
* [測試物件偵測器](#test-your-object-detector)
* [重新訓練物件偵測器](#retrain-your-object-detector)

## 物件偵測

物件偵測是指使用 AI 偵測影像中的物件。與你在上一個專案中訓練的影像分類器不同，物件偵測並非要預測整張影像最符合哪個標籤，而是要在影像中找出一個或多個物件。

### 物件偵測與影像分類

影像分類是將整張影像分類，也就是計算整張影像符合各個標籤的機率。你會取得模型訓練時使用的每個標籤所對應的機率。

![腰果和番茄醬的影像分類](../../../../../translated_images/zh-MO/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

在上面的例子中，使用經訓練的模型對兩張影像進行分類，模型的訓練目標是分類腰果罐或番茄醬罐。第一張影像是腰果罐，影像分類器給出了兩個結果：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

第二張影像是番茄醬罐，結果如下：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

你可以使用這些數值，配合閾值百分比來預測影像中有甚麼。但如果影像中有多罐番茄醬，或同時有腰果和番茄醬，會怎樣？結果可能不符合你的需求。這就是物件偵測的用武之地。

物件偵測是訓練模型辨識物件。你不再只向模型提供包含物件的影像，並告訴它每張影像屬於某個標籤，而是標示影像中包含特定物件的部分，並為該部分加上標籤。你可以為影像中的單一物件或多個物件加上標籤。這樣模型便能學會物件本身的外觀，而不只是包含該物件的影像外觀。

使用模型預測影像時，你取得的不是標籤和百分比清單，而是偵測到的物件清單，以及它們的邊界框和物件符合指定標籤的機率。

> 🎓 <em>邊界框</em> 是物件周圍的方框。

![腰果和番茄醬的物件偵測](../../../../../translated_images/zh-MO/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

上圖同時包含一罐腰果和三罐番茄醬。物件偵測器偵測到腰果，並傳回包含腰果的邊界框，以及該邊界框包含該物件的機率；在此例中為 97.6%。物件偵測器亦偵測到三罐番茄醬，並提供三個獨立的邊界框，每個偵測到的罐子各有一個，而且每個邊界框都有其包含番茄醬罐的機率。

✅ 想想你可能會在哪些不同情境中使用以影像為基礎的 AI 模型。哪些情境需要分類，哪些需要物件偵測？

### 物件偵測的運作方式

物件偵測使用複雜的 ML 模型。這些模型會把影像分割成多個格子，然後檢查邊界框的中心是否位於某個影像的中心，而該影像符合用於訓練模型的其中一張影像。你可以把它想像成在影像的不同部分執行影像分類器，以尋找匹配項。

> 💁 以上說法大幅簡化了實際情況。物件偵測有很多種技術，你可以在 [維基百科的物件偵測頁面](https://wikipedia.org/wiki/Object_detection).

有多種不同模型可以進行物件偵測。其中一個特別知名的模型是 [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/)，它速度非常快，可以偵測 20 種不同類別的物件，例如人、狗、瓶子和汽車。

✅ 在 [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

物件偵測模型可以使用遷移學習重新訓練，以偵測自訂物件。

## 在零售業使用物件偵測

物件偵測在零售業有多種用途，例如：

* <strong>庫存檢查和計算</strong> －辨識貨架上的庫存是否不足。如果庫存太少，可以通知員工或機械人補貨。
* <strong>口罩偵測</strong> －在公共衛生事件期間實施口罩政策的商店中，物件偵測可以辨識佩戴口罩和沒有佩戴口罩的人。
* <strong>自動結帳</strong> －偵測顧客從貨架上取走的商品，並在無人商店中向顧客收取相應費用。
* <strong>危險狀況偵測</strong> －辨識地板上的破損物品或濺出的液體，並通知清潔人員。

✅ 做些研究：物件偵測在零售業還有哪些用途？

## 訓練物件偵測器

你可以使用 Custom Vision 訓練物件偵測器，方法與訓練影像分類器相似。

### 工作 — 建立物件偵測器

1. 為這個專案建立一個名為 `stock-detector`

1. 的資源群組，並在 `stock-detector` 資源群組中建立免費的 Custom Vision 訓練資源和免費的 Custom Vision 預測資源。將它們命名為 `stock-detector-training` 和 `stock-detector-prediction`.

    > 💁 你只能擁有一個免費的訓練資源和預測資源，因此請確保已清理先前課程中的專案。

    > ⚠️ 如有需要，你可以參閱 [專案 4、課程 1 中建立訓練和預測資源的指示](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai)，並使用你 Azure 帳戶所用的 Microsoft 帳戶登入。

1. 按照 Microsoft 文件中物件偵測器快速入門的 [建立新專案](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) 一節，建立新的 Custom Vision 專案。使用者介面可能會有所變更，而這些文件始終是最新的參考資料。

    將你的專案命名為 `stock-detector`.

    建立專案時，請確保使用你先前建立的 `stock-detector-training` 資源。請使用 <em>物件偵測</em> 專案類型，以及 <em>貨架上的產品</em> 網域。

    ![Custom Vision 專案設定：名稱為 fruit-quality-detector，沒有描述，資源設定為 fruit-quality-detector-training，專案類型設定為分類，分類類型設定為多類別，網域設定為食品](../../../../../translated_images/zh-MO/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ 貨架上的產品網域是專為偵測商店貨架上的庫存而設。請在 Microsoft Docs 的 [選擇網域文件](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

了解不同網域的更多資訊。✅ 花點時間探索物件偵測器的 Custom Vision 使用者介面。

### 工作 — 訓練物件偵測器

要訓練模型，你需要一組包含想要偵測之物件的影像。

1. 收集包含要偵測物件的影像。每種要偵測的物件至少需要 15 張影像，影像應來自不同角度及不同光線條件；數量越多越好。此物件偵測器使用 <em>貨架上的產品</em> 網域，因此請嘗試把物件擺放成貨架上的樣子。你亦需要幾張影像來測試模型。如果要偵測多種物件，測試影像中最好包含所有物件。

    > 💁 包含多種不同物件的影像，可計入影像中所有物件各自所需的 15 張最低影像數量。

    影像應為 png 或 jpeg 格式，且小於 6MB。例如，若使用 iPhone 拍攝，影像可能是高解像度的 HEIC 格式，因此需要轉換格式，並可能需要縮小。影像越多越好，而且成熟和未成熟的影像數量應相若。

    此模型是為貨架上的產品而設，因此請嘗試拍攝擺放在貨架上的物件。

    你可以在腰果和番茄醬的 [images](../../../../../5-retail/lessons/1-train-stock-detector/images) 資料夾中找到一些可供使用的範例影像。

1. 按照 Microsoft 文件中物件偵測器快速入門的 [上載和標記影像](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 一節，上載訓練影像。根據想要偵測的物件類型建立相關標籤。

    ![上載對話方塊，顯示正在上載成熟和未成熟香蕉的圖片](../../../../../translated_images/zh-MO/image-upload-object-detector.77c7892c3093cb59.webp)

    為物件繪製邊界框時，請緊貼物件繪製。為所有影像勾畫輪廓可能需要一些時間，但這個工具會偵測它認為是邊界框的部分，讓過程更快。

    ![為一些番茄醬加上標籤](../../../../../translated_images/zh-MO/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 如果每種物件的影像超過 15 張，你可以先使用 15 張影像訓練，然後使用 <strong>建議標籤</strong> 功能。此功能會使用已訓練的模型，在未加標籤的影像中偵測物件。接着你可以確認偵測到的物件，或拒絕並重新繪製邊界框。這樣可以節省 <em>大量</em> 時間。

1. 按照 Microsoft 文件中物件偵測器快速入門的 [訓練偵測器](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) 一節，使用已加標籤的影像訓練物件偵測器。

    系統會讓你選擇訓練類型。請選擇 <strong>快速訓練</strong>.

物件偵測器隨後便會開始訓練。訓練需時數分鐘。

## 測試物件偵測器

物件偵測器訓練完成後，你可以提供新影像來測試它能否在其中偵測物件。

### 工作 — 測試物件偵測器

1. 使用 <strong>快速測試</strong> 按鈕上載測試影像，並確認物件是否已偵測到。請使用你先前建立的測試影像，而非用於訓練的影像。

    ![偵測到 3 罐番茄醬，機率分別為 38%、35.5% 和 34.6%](../../../../../translated_images/zh-MO/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. 試用你能取得的所有測試影像，並觀察機率。

## 重新訓練物件偵測器

與上一個專案中的影像分類器一樣，測試物件偵測器時，它可能無法給出你預期的結果。你可以使用模型判斷錯誤的影像重新訓練，以改善物件偵測器。

每次使用快速測試選項進行預測時，影像和結果都會儲存下來。你可以使用這些影像重新訓練模型。

1. 使用 <strong>預測</strong> 索引標籤，找出你用於測試的影像

1. 確認所有準確的偵測結果，刪除錯誤的結果，並加入遺漏的物件。

1. 重新訓練並再次測試模型。

---

## 🚀 挑戰

如果你使用物件偵測器偵測外觀相似的物品，例如同一品牌的番茄醬罐和番茄粒罐，會有甚麼結果？

如果你有任何外觀相似的物品，可以把它們的影像加入物件偵測器，試試看。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## 複習與自修

<em> 訓練物件偵測器時，你會看到以下數值： </em>精確率<em>, </em>召回率<em>, 以及 </em>mAP* 這些數值用來評估所建立的模型。請參閱 Microsoft 文件中物件偵測器快速入門的 [評估偵測器](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* 一節，了解這些數值的意義。請在維基百科的 [物件偵測頁面](https://wikipedia.org/wiki/Object_detection)

## 閱讀更多關於物件偵測的內容。作業

[比較網域](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->