# 訓練庫存偵測器

![本課程的視覺筆記概覽](../../../../../translated_images/zh-TW/lesson-19.cf6973cecadf080c.webp)

> 視覺筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片可檢視較大的版本。

這部影片概述 Azure Custom Vision 服務中的物件偵測；本課程將介紹這項服務。

[![Custom Vision 2 - 物件偵測輕鬆上手 | Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## 簡介

在上一個專案中，你使用 AI 訓練了影像分類器，也就是能判斷影像是否包含某些內容（例如成熟或未成熟水果）的模型。另一種可用於影像的 AI 模型是物件偵測模型。這些模型不會依標籤為整張影像分類，而是經過訓練來辨識物件，並能在影像中找出物件；它們不只會偵測影像中是否有物件，也會偵測物件在影像中的位置。這讓你能夠計算影像中的物件數量。

在本課程中，你將認識物件偵測，以及它在零售業中的應用方式。你也會學習如何在雲端訓練物件偵測器。

本課程將介紹：

* [物件偵測](#object-detection)
* [在零售業中使用物件偵測](#use-object-detection-in-retail)
* [訓練物件偵測器](#train-an-object-detector)
* [測試物件偵測器](#test-your-object-detector)
* [重新訓練物件偵測器](#retrain-your-object-detector)

## 物件偵測

物件偵測是使用 AI 偵測影像中的物件。與你在上一個專案中訓練的影像分類器不同，物件偵測並非預測整張影像最符合哪個標籤，而是找出影像中的一個或多個物件。

### 物件偵測與影像分類

影像分類是將整張影像分類，也就是計算整張影像符合各標籤的機率。你會取得模型訓練時所用每個標籤的機率。

![腰果與番茄糊的影像分類](../../../../../translated_images/zh-TW/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

在上方範例中，使用經過訓練、可分類腰果罐或番茄糊罐的模型，對兩張影像進行分類。第一張影像是一罐腰果，影像分類器給出兩項結果：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

第二張影像是一罐番茄糊，結果如下：

| 標籤            | 機率 |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

你可以使用這些數值搭配閾值百分比，來預測影像中的物件。但如果影像中有多罐番茄糊，或同時有腰果和番茄糊呢？結果可能就不是你想要的。這時就需要使用物件偵測。

物件偵測會訓練模型辨識物件。你不只是提供包含物件的影像，並告訴模型每張影像屬於某個標籤，而是要標出影像中包含特定物件的區域，並為其加上標籤。你可以為影像中的單一物件或多個物件加上標籤。如此一來，模型就能學會物件本身的外觀，而不只是包含該物件的影像看起來如何。

接著使用模型預測影像時，你取得的不是標籤和百分比清單，而是偵測到的物件清單，以及各物件的邊界框和符合指定標籤的機率。

> 🎓 <em>邊界框</em> 是物件周圍的方框。

![腰果與番茄糊的物件偵測](../../../../../translated_images/zh-TW/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

上方影像中有一罐腰果和三罐番茄糊。物件偵測器偵測到腰果，並傳回包含腰果的邊界框，以及該邊界框包含此物件的機率；本例中為 97.6%。物件偵測器也偵測到三罐番茄糊，並為每個偵測到的罐子提供個別的邊界框，每個框都有其包含一罐番茄糊的機率。

✅ 想一想，你可能會在哪些不同情境中使用影像 AI 模型。哪些情境需要分類，哪些需要物件偵測？

### 物件偵測的運作方式

物件偵測使用複雜的 ML 模型。這些模型會將影像分割成多個儲存格，接著檢查邊界框的中心是否位於影像中與某張訓練影像相符的中心。你可以把它想成是在影像的不同區域執行影像分類器，尋找相符內容。

> 💁 這是大幅簡化後的說明。物件偵測有許多種技術，你可以在 [維基百科的物件偵測頁面](https://wikipedia.org/wiki/Object_detection).

有許多不同模型可以進行物件偵測。其中一個特別知名的模型是 [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/)，它的速度非常快，能偵測 20 種不同類別的物件，例如人、狗、瓶子和汽車。

✅ 閱讀 YOLO 模型的相關資訊： [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

物件偵測模型可以透過遷移學習重新訓練，以偵測自訂物件。

## 在零售業中使用物件偵測

物件偵測在零售業有許多用途，包括：

* <strong>庫存檢查與盤點</strong> —辨識貨架上的庫存是否不足。如果庫存太少，就能通知員工或機器人補貨。
* <strong>口罩偵測</strong> —在公共衛生事件期間要求戴口罩的商店中，物件偵測可以辨識戴口罩和未戴口罩的人。
* <strong>自動結帳</strong> —偵測顧客從自動化商店的貨架上取下的商品，並據此向顧客收費。
* <strong>危險狀況偵測</strong> —辨識地板上的破損物品或潑灑的液體，並通知清潔人員。

✅ 做一些研究：物件偵測在零售業還有哪些應用情境？

## 訓練物件偵測器

你可以使用 Custom Vision 訓練物件偵測器，方式與訓練影像分類器相似。

### 任務 — 建立物件偵測器

1. 為此專案建立一個名為 `stock-detector`

1. 建立免費的 Custom Vision 訓練資源，以及免費的 Custom Vision 預測資源，並將它們放在 `stock-detector` 資源群組中。將它們命名為 `stock-detector-training` 和 `stock-detector-prediction`.

    > 💁 你只能建立一個免費的訓練資源和預測資源，因此請務必清除先前課程專案中的資源。

    > ⚠️ 如有需要，請參閱 [專案 4、課程 1 中建立訓練和預測資源的操作說明](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai)，並使用你 Azure 帳戶所用的 Microsoft 帳戶登入。

1. 依照 [Microsoft 文件中「建立物件偵測器」快速入門的「建立新專案」一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) 建立新的 Custom Vision 專案。使用者介面可能會有所變更，而這些文件一律是最新的參考資料。

    將你的專案命名為 `stock-detector`.

    建立專案時，請務必使用你先前建立的 `stock-detector-training` 資源。使用 <em>物件偵測</em> 專案類型，以及 <em>貨架上的商品</em> 領域。

    ![Custom Vision 專案設定：名稱設為 fruit-quality-detector、未填寫描述、資源設為 fruit-quality-detector-training、專案類型設為分類、分類類型設為多類別，領域設為食品](../../../../../translated_images/zh-TW/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ 貨架上的商品領域專為偵測商店貨架上的庫存而設計。請在 [Microsoft Docs 上的「選取領域」文件中進一步了解不同領域](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ 花些時間熟悉物件偵測器的 Custom Vision 使用者介面。

### 任務 — 訓練物件偵測器

若要訓練模型，你需要一組包含想要偵測之物件的影像。

1. 收集包含要偵測物件的影像。每種要偵測的物件至少需要 15 張影像，影像應包含各種不同角度和光線條件；數量越多越好。此物件偵測器使用 <em>貨架上的商品</em> 領域，因此請嘗試將物件擺放得像是在商店貨架上一樣。你還需要幾張影像來測試模型。如果要偵測一種以上的物件，請準備一些包含所有物件的測試影像。

    > 💁 包含多種不同物件的影像，也會計入影像中所有物件各自至少 15 張的最低數量。

    影像應為 png 或 jpeg 格式，且小於 6MB。舉例來說，如果使用 iPhone 拍攝，影像可能是高解析度的 HEIC 格式，因此需要轉換格式，並可能需要縮小。影像越多越好，而且成熟與未成熟的影像數量應該相近。

    此模型是為貨架上的商品設計，因此請嘗試拍攝擺放在貨架上的物件。

    你可以在以下資料夾中找到一些可供使用的範例影像： [images](../../../../../5-retail/lessons/1-train-stock-detector/images) 資料夾中有腰果和番茄糊的影像，可供你使用。

1. 依照 [Microsoft 文件中「建立物件偵測器」快速入門的「上傳並標記影像」一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上傳訓練影像。請依照想要偵測的物件類型建立適當的標籤。

    ![顯示上傳成熟與未成熟香蕉圖片的上傳對話方塊](../../../../../translated_images/zh-TW/image-upload-object-detector.77c7892c3093cb59.webp)

    為物件繪製邊界框時，請緊貼物件描繪。為所有影像繪製外框可能需要一些時間，但工具會偵測它認為是邊界框的區域，讓這項工作更快完成。

    ![為番茄糊加上標籤](../../../../../translated_images/zh-TW/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 如果每種物件都有超過 15 張影像，你可以先用 15 張影像訓練，接著使用 <strong>建議的標籤</strong> 功能。此功能會使用訓練完成的模型，偵測未標記影像中的物件。接著你可以確認偵測到的物件，或予以拒絕並重新繪製邊界框。這能節省 <em>許多</em> 時間。

1. 依照 [Microsoft 文件中「建立物件偵測器」快速入門的「訓練偵測器」一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) 使用已加上標籤的影像訓練物件偵測器。

    系統會讓你選擇訓練類型。請選取 <strong>快速訓練</strong>.

接著會開始訓練物件偵測器。訓練需要幾分鐘才能完成。

## 測試物件偵測器

物件偵測器訓練完成後，你可以提供新的影像來測試它是否能偵測其中的物件。

### 任務 — 測試物件偵測器

1. 使用 <strong>快速測試</strong> 按鈕上傳測試影像，並確認物件是否已偵測到。請使用你先前建立的測試影像，不要使用任何訓練時用過的影像。

    ![偵測到 3 罐番茄糊，機率分別為 38%、35.5% 和 34.6%](../../../../../translated_images/zh-TW/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. 嘗試使用所有可取得的測試影像，並觀察其機率。

## 重新訓練物件偵測器

測試物件偵測器時，結果可能不如預期，就像上一個專案中的影像分類器一樣。你可以使用模型判斷錯誤的影像重新訓練物件偵測器，藉此改善效果。

每次使用快速測試選項進行預測時，影像和結果都會儲存下來。你可以使用這些影像重新訓練模型。

1. 使用 <strong>預測</strong> 索引標籤，找到你用於測試的影像

1. 確認正確的偵測結果、刪除錯誤的結果，並新增任何遺漏的物件。

1. 重新訓練並再次測試模型。

---

## 🚀 挑戰

如果你使用物件偵測器辨識外觀相似的商品，例如同品牌的番茄糊罐頭和切碎番茄罐頭，會有什麼結果？

如果你有外觀相似的商品，請將它們的影像加入物件偵測器並測試看看。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## 複習與自學

<em> 訓練物件偵測器時，你會看到以下數值： </em>精確率<em>, </em>召回率<em>, 和 </em>mAP* 這些數值用來評估建立的模型。請參閱 [Microsoft 文件中「建立物件偵測器」快速入門的「評估偵測器」一節，了解這些數值的意義](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* 在以下頁面深入了解物件偵測： [維基百科的物件偵測頁面](https://wikipedia.org/wiki/Object_detection)

## 作業

[比較領域](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->