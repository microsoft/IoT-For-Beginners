# 訓練庫存偵測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-19.cf6973cecadf080c.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可檢視較大版本。

這段影片概述 Azure Custom Vision 服務中的物件偵測；本課程將會介紹這項服務。

[![Custom Vision 2 - Object Detection Made Easy | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## 簡介

在上一個專案中，你使用 AI 訓練了圖像分類器──一種能判斷圖像中是否包含某些東西（例如熟透或未熟透的水果）的模型。另一種可用於圖像的 AI 模型是物件偵測器。這些模型不會按標籤分類整張圖像，而是經過訓練以識別物件，並在圖像中找出它們；不但能偵測圖像中是否有物件，還能偵測物件在圖像中的位置。這讓你可以計算圖像中的物件數量。

本課程會介紹物件偵測，包括它如何應用於零售業。你亦會學習如何在雲端訓練物件偵測器。

本課程將涵蓋：

* [物件偵測](#object-detection)
* [在零售業中使用物件偵測](#use-object-detection-in-retail)
* [訓練物件偵測器](#train-an-object-detector)
* [測試物件偵測器](#test-your-object-detector)
* [重新訓練物件偵測器](#retrain-your-object-detector)

## 物件偵測

物件偵測是指使用 AI 偵測圖像中的物件。與你在上一個專案中訓練的圖像分類器不同，物件偵測並非要預測整張圖像最適合哪個標籤，而是在圖像中找出一個或多個物件。

### 物件偵測與圖像分類

圖像分類是將整張圖像分類──整張圖像符合每個標籤的機率是多少。你會取得用來訓練模型的每個標籤所對應的機率。

![腰果和番茄醬的圖像分類](../../../../../translated_images/zh-HK/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

在上方的例子中，兩張圖像由一個經訓練、用來分類腰果罐或番茄醬罐的模型進行分類。第一張圖像是一罐腰果，圖像分類器得出兩項結果：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

第二張圖像是一罐番茄醬，結果如下：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

你可以使用這些數值，配合百分比閾值來預測圖像中有甚麼。但如果圖像中有多罐番茄醬，或同時有腰果和番茄醬呢？結果可能不會是你想要的。這正是物件偵測的用武之地。

物件偵測是訓練模型識別物件。你不會只提供包含物件的圖像，並告訴模型每張圖像屬於某個標籤；相反，你會標示圖像中包含特定物件的部分，並為它加上標籤。你可以標記圖像中的單一物件或多個物件。這樣模型便會學習物件本身的外觀，而不只是包含該物件的圖像看起來如何。

使用模型預測圖像時，你不會取得標籤和百分比清單，而會取得偵測到的物件清單，以及各物件的邊界框和物件符合指定標籤的機率。

> 🎓 <em>邊界框</em> 就是物件周圍的方框。

![腰果和番茄醬的物件偵測](../../../../../translated_images/zh-HK/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

上方的圖像同時包含一罐腰果和三罐番茄醬。物件偵測器偵測到腰果，並傳回包含腰果的邊界框，以及該邊界框包含此物件的機率；此例中的機率是 97.6%。物件偵測器亦偵測到三罐番茄醬，並提供三個獨立的邊界框，每個偵測到的罐子各有一個；每個邊界框亦有相應機率，表示其中包含一罐番茄醬。

✅ 想想有哪些不同情境會用到以圖像為本的 AI 模型。哪些情境需要分類，哪些需要物件偵測？

### 物件偵測的運作方式

物件偵測使用複雜的 ML 模型。這些模型會將圖像分割成多個格子，然後檢查邊界框的中心是否位於與其中一張訓練圖像相符的圖像中心。你可以把這想像成在圖像的不同部分執行圖像分類器，以尋找相符項目。

> 💁 這是大幅簡化的說法。物件偵測有很多技術，你可以在 [維基百科的物件偵測頁面](https://wikipedia.org/wiki/Object_detection).

有多種不同模型可以執行物件偵測。其中一個特別知名的模型是 [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/)；它速度極快，而且能偵測 20 種不同類別的物件，例如人物、狗、樽和汽車。

✅ 閱讀 YOLO 模型的相關資料： [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

物件偵測模型可透過遷移學習重新訓練，以偵測自訂物件。

## 在零售業中使用物件偵測

物件偵測在零售業有多種用途，包括：

* <strong>庫存檢查與點算</strong> －識別貨架上的庫存是否不足。如果庫存太少，可以通知員工或機械人補貨。
* <strong>口罩偵測</strong> －在公共衛生事件期間設有口罩規定的商店中，物件偵測可以識別佩戴口罩和沒有佩戴口罩的人。
* <strong>自動結帳</strong> －在自動化商店中偵測顧客從貨架拿取的商品，並據此向顧客收費。
* <strong>危險情況偵測</strong> －識別地上的破損物品或溢出的液體，並通知清潔人員。

✅ 做一些研究：物件偵測在零售業還有哪些用途？

## 訓練物件偵測器

你可以使用 Custom Vision 訓練物件偵測器，方法與訓練圖像分類器相似。

### 任務－建立物件偵測器

1. 為此專案建立一個名為 `stock-detector`

1. 的資源群組。建立免費的 Custom Vision 訓練資源，以及免費的 Custom Vision 預測資源，並將它們放在 `stock-detector` 資源群組中。將它們命名為 `stock-detector-training` 和 `stock-detector-prediction`.

    > 💁 你只能擁有一個免費的訓練資源和預測資源，因此請確保已清理之前課程中的專案。

    > ⚠️ 如有需要，請參閱 [專案 4、課程 1 中建立訓練和預測資源的指示](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. 前往 Custom Vision 入口網站： [CustomVision.ai](https://customvision.ai)，並使用你 Azure 帳戶所用的 Microsoft 帳戶登入。

1. 按照 Microsoft 文件中「建立物件偵測器快速入門」的 [建立新專案](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) 一節，建立新的 Custom Vision 專案。使用者介面可能會有所變更，而這些文件亦會持續更新，提供最新參考資料。

    將專案命名為 `stock-detector`.

    建立專案時，請確保使用你先前建立的 `stock-detector-training` 資源。使用 <em>物件偵測</em> 專案類型，以及 <em>貨架上的產品</em> 網域。

    ![Custom Vision 專案的設定：名稱設為 fruit-quality-detector，沒有描述，資源設為 fruit-quality-detector-training，專案類型設為分類，分類類型設為多類別，網域設為食品](../../../../../translated_images/zh-HK/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ 貨架上的產品網域專為偵測商店貨架上的庫存而設。請參閱 [Microsoft Docs 上的「選擇網域」文件，了解不同網域](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ 花點時間探索物件偵測器的 Custom Vision 使用者介面。

### 任務－訓練物件偵測器

要訓練模型，你需要一組包含想要偵測物件的圖像。

1. 收集包含要偵測物件的圖像。每種要偵測的物件至少需要 15 張圖像，並涵蓋不同角度和光線條件；數量越多越好。此物件偵測器使用 <em>貨架上的產品</em> 網域，因此請嘗試將物件擺放成在商店貨架上的樣子。你亦需要幾張圖像來測試模型。如果要偵測多種物件，請準備一些包含所有物件的測試圖像。

    > 💁 一張包含多種不同物件的圖像，可計入圖像中所有物件各自所需的 15 張最低圖像數量。

    圖像應為 png 或 jpeg 格式，大小少於 6MB。例如，如果你用 iPhone 拍攝，圖像可能會是高解像度的 HEIC 格式，因此需要轉換格式，並可能要縮小圖像。圖像越多越好，而且熟透和未熟透的圖像數量應該相若。

    此模型是為貨架上的產品而設，因此請嘗試在貨架上拍攝物件。

    你可以在腰果和番茄醬的 [images](../../../../../5-retail/lessons/1-train-stock-detector/images) 資料夾中找到一些可供使用的範例圖像。

1. 按照 Microsoft 文件中「建立物件偵測器快速入門」的 [上載和標記圖像](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 一節，上載訓練圖像。根據想要偵測的物件類型建立合適的標籤。

    ![上載對話方塊畫面，顯示如何上載熟香蕉和未熟香蕉的圖片](../../../../../translated_images/zh-HK/image-upload-object-detector.77c7892c3093cb59.webp)

    為物件繪製邊界框時，請貼近物件並整齊框好。為所有圖像描繪輪廓可能需要一些時間，但此工具會偵測它認為是邊界框的位置，令操作更快捷。

    ![為一些番茄醬加上標籤](../../../../../translated_images/zh-HK/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 如果每種物件的圖像超過 15 張，你可以先用 15 張圖像訓練，然後使用 <strong>建議標籤</strong> 功能。此功能會使用已訓練的模型偵測未標記圖像中的物件。你可以確認偵測到的物件，或拒絕結果並重新繪製邊界框。這可以節省 <em>大量</em> 時間。

1. 按照 Microsoft 文件中「建立物件偵測器快速入門」的 [訓練偵測器](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) 一節，使用已標記的圖像訓練物件偵測器。

    你可以選擇訓練類型。請選取 <strong>快速訓練</strong>.

物件偵測器隨即會開始訓練。完成訓練需要幾分鐘。

## 測試物件偵測器

物件偵測器訓練完成後，你可以提供新圖像來測試它是否能偵測物件。

### 任務－測試物件偵測器

1. 使用 <strong>快速測試</strong> 按鈕上載測試圖像，並確認是否偵測到物件。請使用你先前建立的測試圖像，而非用於訓練的圖像。

    ![偵測到 3 罐番茄醬，機率分別為 38%、35.5% 和 34.6%](../../../../../translated_images/zh-HK/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. 試用所有可用的測試圖像，並觀察各項機率。

## 重新訓練物件偵測器

測試物件偵測器時，它可能不會得出你預期的結果，情況與上一個專案中的圖像分類器相同。你可以使用模型判斷錯誤的圖像重新訓練，改善物件偵測器。

每次使用快速測試選項進行預測時，圖像和結果都會儲存。你可以使用這些圖像重新訓練模型。

1. 使用 <strong>預測</strong> 索引標籤，找出你用來測試的圖像

1. 確認準確的偵測結果，刪除錯誤的結果，並加入任何遺漏的物件。

1. 重新訓練並再次測試模型。

---

## 🚀 挑戰

如果使用物件偵測器偵測外觀相似的物品，例如同一品牌的番茄醬罐和切碎番茄罐，會有甚麼結果？

如果你有外觀相似的物品，請在物件偵測器中加入它們的圖像並測試。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## 回顧及自學

<em> 訓練物件偵測器時，你應該會看到以下數值： </em>精確率<em>, </em>召回率<em>, 和 </em>mAP* 這些數值用來評估建立的模型。請透過 [Microsoft 文件中「建立物件偵測器快速入門」的「評估偵測器」一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* 進一步了解物件偵測，請參閱 [維基百科的物件偵測頁面](https://wikipedia.org/wiki/Object_detection)

## 作業

[比較網域](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->