# 訓練水果品質偵測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-15.843d21afdc6fb2bb.webp)

> 手繪筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可檢視較大版本。

這部影片概覽 Azure Custom Vision 服務，這項服務將在本課程中介紹。

[![Custom Vision－讓機器學習變簡單 | Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## 簡介

人工智慧的近期興起 (AI) 與機器學習 (ML) 為現今的開發人員提供了各式各樣的功能。機器學習模型可以訓練成辨識影像中的不同事物，包括未成熟的水果；這項技術可用於 IoT 裝置，協助在採收時或工廠、倉庫的處理過程中分類農產品。

在本課程中，您將了解影像分類，也就是運用機器學習模型區分不同事物的影像。您將學習如何訓練影像分類器，辨識品質良好的水果，以及品質不佳的水果，例如尚未成熟、過熟、瘀傷或腐爛的水果。

本課程將介紹：

* [運用 AI 和機器學習分類食物](#using-ai-and-ml-to-sort-food)
* [透過機器學習進行影像分類](#image-classification-via-machine-learning)
* [訓練影像分類器](#train-an-image-classifier)
* [測試影像分類器](#test-your-image-classifier)
* [重新訓練影像分類器](#retrain-your-image-classifier)

## 運用 AI 和機器學習分類食物

養活全球人口並不容易，尤其還要讓所有人都能以負擔得起的價格取得食物。人力是最大的成本之一，因此農民日益採用自動化和 IoT 等工具來降低人力成本。人工採收相當耗費人力 (而且往往是非常吃力的工作)，因此正逐漸由機械取代，特別是在較富裕的國家。使用機械採收雖然可以節省成本，但也有缺點：採收時無法分類食物。

並非所有作物都會同時成熟。以番茄為例，藤蔓上可能還有一些青綠色的果實，而大多數番茄已經可以採收。雖然提早採收這些果實很浪費，但對農民來說，使用機械一次採收所有果實，再於之後處理掉未成熟的農產品，反而更便宜也更容易。

✅ 不妨看看附近農場或自家菜園裡種植的水果或蔬菜，或是商店裡販售的水果蔬菜：它們的成熟度都一樣嗎？還是有所不同？

自動化採收的興起，讓農產品的分類工作從採收現場轉移到工廠。食物會沿著長長的輸送帶移動，由一群人檢查農產品，挑出不符合品質標準的部分。機械讓採收成本降低了，但人工分類食物仍然需要成本。

![如果偵測到紅色番茄，就會讓它繼續前進，不受干擾。如果偵測到青綠色番茄，槓桿就會把它撥進廢棄物箱](../../../../../translated_images/zh-TW/optical-tomato-sorting.61aa134bdda4e5b1.webp)

下一步的演進是使用機器分類，這些機器可以安裝在採收機上，也可以設置在加工廠。第一代機器使用光學感測器偵測顏色，並控制致動器利用槓桿或氣流將青綠色番茄推進廢棄物箱，讓紅色番茄繼續沿著輸送帶網絡前進。

在這部影片中，番茄從一條輸送帶落到另一條輸送帶時，機器會偵測青綠色番茄，並用槓桿將它們撥進箱子。

✅ 在工廠或田地中，需要具備哪些條件，光學感測器才能正常運作？

這些分類機器的最新演進運用了 AI 和機器學習，使用經過訓練的模型來區分品質良好和不佳的農產品。模型不只會根據番茄青綠或紅色等明顯的顏色差異來判斷，也能辨識外觀上較細微的差異，從而發現病害或瘀傷。

## 透過機器學習進行影像分類

傳統程式設計是將資料交給演算法處理，再取得輸出結果。舉例來說，在上一個專案中，您使用 GPS 座標和地理圍欄，套用 Azure Maps 提供的演算法，並取得該座標點位於地理圍欄內或外的結果。輸入更多資料，就會得到更多輸出。

![傳統開發會將輸入資料交給演算法，並產生輸出結果。機器學習則使用輸入和輸出資料來訓練模型，而模型可以接收新的輸入資料，產生新的輸出結果](../../../../../translated_images/zh-TW/traditional-vs-ml.5c20c169621fa539.webp)

機器學習則反其道而行：您從資料和已知的輸出結果開始，讓機器學習演算法從資料中學習。接著，您可以使用這個訓練完成的演算法，也就是所謂的 <em>機器學習模型</em> 或 <em>模型</em>, 輸入新資料，並取得新的輸出結果。

> 🎓 機器學習演算法從資料中學習的過程稱為 <em>訓練</em>. 輸入資料和已知的輸出結果稱為 <em>訓練資料</em>.

舉例來說，您可以將數百萬張未成熟香蕉的圖片作為訓練輸入資料，並將訓練輸出設定為 `unripe`；再將數百萬張成熟香蕉的圖片作為訓練資料，並將輸出設定為 `ripe`。接著，機器學習演算法會根據這些資料建立模型。然後，您將一張新的香蕉圖片交給模型，模型就會預測這張圖片中的香蕉是成熟還是未成熟。

> 🎓 機器學習模型的結果稱為 <em>預測</em>

![兩根香蕉：一根預測為成熟的機率是 99.7%、未成熟的機率是 0.3%；另一根預測為成熟的機率是 1.4%、未成熟的機率是 98.6%](../../../../../translated_images/zh-TW/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

機器學習模型不會給出二元答案，而是提供機率。舉例來說，模型收到一張香蕉圖片後，可能會預測香蕉成熟的機率是 `ripe` 99.7%，未成熟的機率是 `unripe` 0.3%。接著，您的程式會選擇機率最高的預測結果，並判定香蕉已經成熟。

用來偵測這類影像的機器學習模型稱為 <em>影像分類器</em> 它會接收已標記的影像，再根據這些標籤為新影像分類。

> 💁 這是簡化過的說明；訓練模型還有許多其他方法，不一定都需要已標記的輸出，例如非監督式學習。若想進一步了解機器學習，請參閱 [機器學習入門：一套共 24 堂課的機器學習課程](https://aka.ms/ML-beginners).

## 訓練影像分類器

若要成功訓練影像分類器，需要數百萬張影像。事實上，當您擁有一個使用數百萬或數十億張各類影像訓練完成的影像分類器後，就可以重複使用它，並透過稱為 <em>遷移式學習</em>.

> 🎓 遷移式學習是將現有機器學習模型所學到的內容，轉移到根據新資料建立的新模型中。

影像分類器經過多種類影像的訓練後，其內部結構就能有效辨識形狀、顏色和模式。遷移式學習讓模型運用已學會的影像組成元素辨識能力，來辨識新的影像。

![一旦能辨識各種形狀，就能透過不同的排列組合，拼出船或貓](../../../../../translated_images/zh-TW/shapes-to-images.1a309f0ea88dd66f.webp)

您可以把這想成兒童的形狀圖鑑：認得半圓形、長方形和三角形後，就能根據這些形狀的排列方式辨識帆船或貓。影像分類器能辨識形狀，而遷移式學習則教它哪些形狀組合代表船、貓或成熟的香蕉。

有許多工具可以協助您完成這項工作，包括雲端服務，能協助您訓練模型，並透過 Web API 使用模型。

> 💁 訓練這些模型需要大量運算能力，通常會使用圖形處理器，也就是 GPU。讓 Xbox 遊戲畫面如此精美的專用硬體，也能用來訓練機器學習模型。使用雲端服務，您可以租用配備 GPU 的高效能電腦來訓練模型，只在需要的時間使用所需的運算能力。

## Custom Vision

Custom Vision 是一項以雲端為基礎的影像分類器訓練工具。您只需少量影像就能訓練分類器。您可以透過 Web 入口網站、Web API 或 SDK 上傳影像，並為每張影像加上 <em>標籤</em> 指出該影像的分類。接著，您可以訓練模型並測試其效能。對模型感到滿意後，就可以發佈模型版本，並透過 Web API 或 SDK 存取。

![Azure Custom Vision 標誌](../../../../../translated_images/zh-TW/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 每個分類只要 5 張影像就能訓練自訂視覺模型，但影像越多越好。至少使用 30 張影像，效果會更佳。

Custom Vision 是 Microsoft 多種 AI 工具之一，這些工具統稱為 Cognitive Services。部分工具不需訓練即可使用，部分則只需要少量訓練。工具包括語音辨識與翻譯、語言理解和影像分析。這些服務在 Azure 上提供免費層級。

> 💁 免費層級已足以建立模型、訓練模型，並用於開發工作。您可以在下列頁面查看免費層級的使用限制： [Microsoft 文件中的 Custom Vision 限制與配額頁面](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### 工作－建立認知服務資源

若要使用 Custom Vision，您首先需要在 Azure 中使用 Azure CLI 建立兩個認知服務資源，一個用於 Custom Vision 訓練，另一個用於 Custom Vision 預測。

1. 為此專案建立名為 `fruit-quality-detector`

1. 的資源群組。使用下列命令建立免費的 Custom Vision 訓練資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為建立資源群組時所使用的位置。

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 如果您已使用任何認知服務建立免費帳戶，請使用 `S0` sku。

1. 使用下列命令建立免費的 Custom Vision 預測資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為建立資源群組時所使用的位置。

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### 工作－建立影像分類器專案

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai)，並使用您 Azure 帳戶所用的 Microsoft 帳戶登入。

1. 依照 Microsoft 文件快速入門指南中「建立分類器」的 [「建立新專案」一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) 建立新的 Custom Vision 專案。使用者介面可能會變更，而這些文件永遠是最新的參考資料。

    將專案命名為 `fruit-quality-detector`.

    建立專案時，請務必使用先前建立的 `fruit-quality-detector-training` 資源。請選擇 <em>分類</em> 專案類型、 <em>多類別</em> 分類類型，以及 <em>食物</em> 網域。

    ![Custom Vision 專案設定：名稱設為 fruit-quality-detector，沒有描述，資源設為 fruit-quality-detector-training，專案類型設為分類，分類類型設為多類別，網域設為食物](../../../../../translated_images/zh-TW/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 花點時間探索影像分類器的 Custom Vision 使用者介面。

### 工作－訓練影像分類器專案

若要訓練影像分類器，您需要多張品質良好和不佳的水果圖片，並將它們標記為良好或不佳，例如成熟和過熟的香蕉。

> 💁 這些分類器可以分類任何事物的影像，所以如果您手邊沒有品質各異的水果，可以改用兩種不同的水果，或是貓和狗。!

理想情況下，每張圖片都應只包含水果，並使用一致的背景，或涵蓋各種不同背景。請確保背景中沒有任何與水果成熟或未成熟狀態有關的特定事物。

> 💁 請勿使用特定背景，或使用與各標籤所分類事物無關的特定物品，否則分類器可能只根據背景進行分類。曾有一個用來偵測皮膚癌的分類器，它使用正常和癌變的痣進行訓練，而癌變的痣旁邊都放著用來測量大小的尺。結果發現，分類器幾乎能以 100% 的準確率辨識圖片中的尺，而非癌變的痣。

影像分類器會以非常低的解析度執行。例如，Custom Vision 可接受最高 10240x10240 的訓練和預測影像，但會以 227x227 的影像訓練及執行模型。較大的影像會縮小至這個尺寸，因此請確保要分類的物體在影像中占很大一部分，否則在分類器使用的較小影像中可能會太小。

1. 為分類器收集圖片。你至少需要為每個標籤準備 5 張圖片來訓練分類器，但越多越好。你還需要另外準備幾張圖片來測試分類器。這些圖片都應該是同一物體的不同影像。例如：

    * 使用 2 根熟香蕉，從幾個不同角度各拍一些照片，至少拍 7 張 (5 張用於訓練，2 張用於測試)，但理想情況下應該更多。

        ![2 根不同香蕉的照片](../../../../../translated_images/zh-TW/banana-training-images.530eb203346d73bc.webp)

    * 使用 2 根未熟香蕉重複相同的步驟

    你應該至少有 10 張訓練影像，其中至少 5 張熟香蕉、5 張未熟香蕉；以及 4 張測試影像，其中 2 張熟香蕉、2 張未熟香蕉。影像應為 png 或 jpeg 格式，且小於 6MB。例如，如果你使用 iPhone 拍攝，影像可能是高解析度的 HEIC 格式，因此需要轉換，並可能需要縮小。影像越多越好，而且熟香蕉和未熟香蕉的數量應該相近。

    如果你沒有熟果和未熟果，可以使用不同的水果，或任何手邊有的兩種物品。你也可以在以下資料夾中找到一些範例影像： [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) 資料夾中有熟香蕉和未熟香蕉的圖片可供使用。

1. 依照 [Microsoft 文件中建置分類器快速入門的上傳及標記影像一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上傳訓練影像。將熟果標記為 `ripe`，未熟果則標記為 `unripe`.

    ![顯示上傳熟香蕉和未熟香蕉圖片的上傳對話方塊](../../../../../translated_images/zh-TW/image-upload-bananas.0751639f3815e0ec.webp)

1. 依照 [Microsoft 文件中建置分類器快速入門的訓練分類器一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) 使用你上傳的影像訓練影像分類器。

    系統會讓你選擇訓練類型。請選取 <strong>快速訓練</strong>.

接著分類器就會開始訓練。訓練需要幾分鐘才能完成。

> 🍌 如果你決定在分類器訓練期間吃掉水果，請先確認有足夠的影像可供測試!

## 測試影像分類器

分類器訓練完成後，你可以提供一張新的影像來測試分類器。

### 任務－測試影像分類器

1. 依照 [Microsoft 文件中的測試模型文件](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) 測試影像分類器。請使用先前建立的測試影像，而不是用於訓練的影像。

    ![一根未熟香蕉被預測為未熟，機率為 98.9%；被預測為熟，機率為 1.1%](../../../../../translated_images/zh-TW/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 嘗試使用所有可取得的測試影像，並觀察預測機率。

## 重新訓練影像分類器

測試分類器時，結果可能不如預期。影像分類器使用機器學習，根據影像中特定特徵符合特定標籤的機率，來預測影像中的內容。它並不了解影像中的內容——它不知道香蕉是什麼，也不理解香蕉為什麼是香蕉而不是船。你可以使用分類器判斷錯誤的影像重新訓練，藉此改善分類器。

每次使用快速測試選項進行預測時，影像和結果都會儲存下來。你可以使用這些影像重新訓練模型。

### 任務－重新訓練影像分類器

1. 依照 [Microsoft 文件中使用預測影像進行訓練的文件](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) 使用每張影像的正確標籤重新訓練模型。

1. 模型重新訓練完成後，請使用新的影像進行測試。

---

## 🚀 挑戰

你認為，如果使用以香蕉訓練的模型，輸入草莓圖片、充氣香蕉圖片、穿著香蕉裝的人物圖片，甚至是《辛普森家庭》中的黃色卡通人物圖片，會發生什麼事？

試試看，看看預測結果如何。你可以使用以下工具尋找圖片來測試： [Bing 圖片搜尋](https://www.bing.com/images/trending).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 複習與自學

<em> 訓練分類器時，你會看到以下數值： </em>精確率<em>, </em>召回率<em>, 和 </em>AP* 這些數值可用來評估建立的模型。請使用以下資源了解這些數值： [Microsoft 文件中建置分類器快速入門的評估分類器一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* 請參閱以下內容，了解如何改善分類器： [Microsoft 文件中如何改善 Custom Vision 模型](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 作業

[訓練分類器辨識多種水果和蔬菜](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->