# 訓練水果品質偵測器

![本課堂的速寫筆記概覽](../../../../../translated_images/zh-HK/lesson-15.843d21afdc6fb2bb.webp)

> 速寫筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片以查看較大的版本。

這段影片概述 Azure Custom Vision 服務，這項服務會在本課堂中介紹。

[![Custom Vision – 輕鬆實現機器學習 | Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## 簡介

人工智能 (AI) 和機器學習 (ML) 最近的發展，為現今的開發人員提供了多種能力。ML 模型可以訓練成識別圖像中的不同事物，包括未成熟的水果；這可用於 IoT 裝置，協助在收成時或在工廠、倉庫加工期間分類農產品。

在本課堂中，你會認識圖像分類，即使用 ML 模型區分不同事物的圖像。你會學習如何訓練圖像分類器，分辨品質良好的水果與品質欠佳的水果，包括未熟、過熟、碰傷或腐爛的水果。

本課堂會涵蓋：

* [使用 AI 和 ML 分類食物](#using-ai-and-ml-to-sort-food)
* [透過機器學習進行圖像分類](#image-classification-via-machine-learning)
* [訓練圖像分類器](#train-an-image-classifier)
* [測試圖像分類器](#test-your-image-classifier)
* [重新訓練圖像分類器](#retrain-your-image-classifier)

## 使用 AI 和 ML 分類食物

養活全球人口並不容易，尤其是要以人人都負擔得起的價格提供食物。人力是最大的成本之一，因此農民愈來愈多使用自動化和 IoT 等工具來降低人力成本。人手收割需要大量勞力 (而且往往非常辛苦)，所以正逐漸由機械取代，尤其是在較富裕的國家。雖然使用機械收割可以節省成本，但也有缺點——收割時便無法分類食物。

並非所有農作物都會同時成熟。舉例來說，當大部分番茄已準備好收割時，藤上仍可能有一些綠色的果實。雖然提早收割這些果實會造成浪費，但對農民來說，使用機械一次過收割所有果實，然後再丟棄未成熟的農產品，會更便宜也更容易。

✅ 不妨看看你附近農場或花園種植的不同水果或蔬菜，或到商店看看：它們的成熟程度是否相同？還是有所不同？

自動化收割興起後，農產品的分類工作便由收割現場轉移到工廠。食物會沿著長長的輸送帶運送，由一隊隊工人挑選農產品，移除任何未達所需品質標準的食物。機械令收割成本降低，但人手分類食物仍然需要成本。

![如果偵測到紅色番茄，它就會繼續輸送而不受阻礙。如果偵測到綠色番茄，槓桿就會將它彈進廢料箱](../../../../../translated_images/zh-HK/optical-tomato-sorting.61aa134bdda4e5b1.webp)

下一步發展是使用機器進行分類，這些機器可以安裝在收割機內，或設於加工廠。第一代機器使用光學感應器偵測顏色，並控制致動器以槓桿或噴氣方式將綠色番茄推進廢料箱，讓紅色番茄繼續沿著輸送帶網絡前進。

在這段影片中，番茄從一條輸送帶掉到另一條輸送帶時，機器會偵測綠色番茄，並用槓桿把它們彈進箱內。

✅ 你認為工廠或田野需要具備甚麼條件，光學感應器才能正常運作？

這些分類機器的最新發展運用了 AI 和 ML，透過訓練模型分辨優質和劣質農產品；模型不只會辨識綠色和紅色番茄等明顯的顏色差異，也能辨識可能表示疾病或碰傷的細微外觀差異。

## 透過機器學習進行圖像分類

傳統程式設計是將資料輸入演算法，然後取得輸出結果。舉例來說，在上一個專案中，你輸入 GPS 座標和地理圍欄，套用 Azure Maps 提供的演算法，然後取得該點位於地理圍欄內或外的結果。輸入更多資料，就會取得更多輸出。

![傳統開發會將輸入資料和演算法結合，產生輸出結果。機器學習則使用輸入和輸出資料訓練模型，而模型可以接收新的輸入資料以產生新的輸出](../../../../../translated_images/zh-HK/traditional-vs-ml.5c20c169621fa539.webp)

機器學習則剛好相反——你從資料和已知輸出結果開始，讓機器學習演算法從資料中學習。然後你可以使用這個經訓練的演算法，稱為 <em>機器學習模型</em> 或 <em>模型</em>, 再輸入新資料並取得新的輸出結果。

> 🎓 機器學習演算法從資料中學習的過程稱為 <em>訓練</em>. 輸入資料和已知輸出結果稱為 <em>訓練資料</em>.

舉例來說，你可以將數以百萬計未成熟香蕉的圖片作為輸入訓練資料，並將訓練輸出設定為 `unripe`；再以數以百萬計成熟香蕉的圖片作為訓練資料，並將輸出設定為 `ripe`。ML 演算法接著會根據這些資料建立模型。然後你向模型提供一張新的香蕉圖片，它便會預測新圖片中的香蕉是成熟還是未成熟。

> 🎓 ML 模型的結果稱為 <em>預測</em>

![兩根香蕉，一根成熟香蕉的預測結果為 99.7% 成熟、0.3% 未成熟；另一根未成熟香蕉的預測結果為 1.4% 成熟、98.6% 未成熟](../../../../../translated_images/zh-HK/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML 模型不會提供二元答案，而是會提供機率。舉例來說，向模型提供一張香蕉圖片後，它可能會預測香蕉 `ripe` 成熟的機率為 99.7%，而 `unripe` 未成熟的機率為 0.3%。然後你的程式碼會選取機率最高的預測結果，並判斷香蕉已成熟。

用來偵測這類圖像的 ML 模型稱為 <em>圖像分類器</em> ——向它提供已加上標籤的圖像後，它便會根據這些標籤分類新圖像。

> 💁 這是過度簡化的說法；訓練模型還有許多其他方法，不一定需要已標記的輸出，例如非監督式學習。如果你想進一步了解 ML，請參閱 [ML for beginners：涵蓋機器學習的 24 課程](https://aka.ms/ML-beginners).

## 訓練圖像分類器

要成功訓練圖像分類器，你需要數以百萬計的圖像。事實上，當你使用數以百萬或數十億計的各類圖像訓練好圖像分類器後，就可以重用它，並使用少量圖像重新訓練，取得出色的結果。這個過程稱為 <em>遷移學習</em>.

> 🎓 遷移學習是指將現有 ML 模型的學習成果，轉移至根據新資料建立的新模型。

圖像分類器經過大量不同圖像訓練後，便能很好地識別形狀、顏色和模式。遷移學習讓模型運用已學會辨識圖像不同部分的知識，來識別新圖像。

![學會識別形狀後，就可以將它們組合成不同配置，拼出船或貓](../../../../../translated_images/zh-HK/shapes-to-images.1a309f0ea88dd66f.webp)

你可以把這想像成兒童形狀圖書：學會識別半圓形、長方形和三角形後，就能視乎這些形狀的組合，認出帆船或貓。圖像分類器可以識別形狀，而遷移學習則教它哪些形狀組合代表船、貓，或成熟的香蕉。

有很多工具可以協助你完成這項工作，包括雲端服務；這些服務可以協助你訓練模型，然後透過 Web API 使用模型。

> 💁 訓練這些模型需要大量運算能力，通常會使用圖像處理器（GPU）。讓 Xbox 遊戲畫面變得出色的同一種專用硬件，也可以用來訓練機器學習模型。使用雲端服務，你可以租用配備 GPU 的高效能電腦，訓練這些模型，並按需要使用所需的運算能力。

## Custom Vision

Custom Vision 是一項雲端圖像分類器訓練工具。只需少量圖像便可訓練分類器。你可以透過 Web 入口網站、Web API 或 SDK 上載圖像，並為每張圖像加上 <em>標籤</em> 以標示該圖像的分類。然後訓練模型並測試其效能。對模型感到滿意後，你可以發佈模型的版本，透過 Web API 或 SDK 存取。

![Azure Custom Vision 標誌](../../../../../translated_images/zh-HK/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 每個分類只需最少 5 張圖像便可訓練自訂視覺模型，但圖像愈多愈好。使用至少 30 張圖像可取得更好的結果。

Custom Vision 是 Microsoft 一系列名為 Cognitive Services 的 AI 工具之一。這些 AI 工具可以直接使用，亦可以透過少量訓練後使用。它們包括語音識別和翻譯、語言理解及圖像分析。這些服務在 Azure 提供免費層級。

> 💁 免費層級已足以建立模型、訓練模型，然後用於開發工作。你可以在 [Microsoft 文件中的 Custom Vision 限制和配額頁面](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### 工作 — 建立認知服務資源

要使用 Custom Vision，你首先需要透過 Azure CLI 在 Azure 中建立兩個認知服務資源：一個用於 Custom Vision 訓練，另一個用於 Custom Vision 預測。

1. 為此專案建立名為 `fruit-quality-detector`

1. 的資源群組，使用以下命令建立免費的 Custom Vision 訓練資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 取代為你建立資源群組時使用的位置。

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 如果你已使用任何 Cognitive Services 擁有免費帳戶，請使用 `S0` sku。

1. 使用以下命令建立免費的 Custom Vision 預測資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 取代為你建立資源群組時使用的位置。

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### 工作 — 建立圖像分類器專案

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai)，並使用你 Azure 帳戶所用的 Microsoft 帳戶登入。

1. 按照 Microsoft 文件快速入門中「建置分類器」的 [建立新專案一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) 建立新的 Custom Vision 專案。使用者介面可能會有所變更，而這些文件一向是最新的參考資料。

    將專案命名為 `fruit-quality-detector`.

    建立專案時，請確保使用你先前建立的 `fruit-quality-detector-training` 資源。選擇 <em>分類</em> 專案類型、 <em>多類別</em> 分類類型，以及 <em>食物</em> 網域。

    ![Custom Vision 專案設定：名稱為 fruit-quality-detector，沒有描述，資源為 fruit-quality-detector-training，專案類型為分類，分類類型為多類別，網域為食物](../../../../../translated_images/zh-HK/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 花點時間探索圖像分類器的 Custom Vision 使用者介面。

### 工作 — 訓練圖像分類器專案

要訓練圖像分類器，你需要多張不同水果的圖片，包括品質良好和欠佳的水果，並分別標記為良好和欠佳，例如成熟和過熟的香蕉。

> 💁 這些分類器可以分類任何事物的圖像，所以如果手邊沒有品質不同的水果，可以使用兩種不同的水果，或貓和狗!

理想情況下，每張圖片都應只顯示水果，並使用一致的背景，或各種不同的背景。確保背景中沒有任何只與成熟或未成熟水果相關的物件。

> 💁 背景或與分類對象無關的特定物件不應只出現在某個標籤的圖像中，否則分類器可能只根據背景進行分類。曾有一個用於皮膚癌的分類器，以正常和癌變的痣作訓練，而癌變的痣旁邊都有尺，用來量度大小。結果分類器幾乎能百分百準確地識別圖片中的尺，而不是癌變的痣。

圖像分類器會以非常低的解像度運作。例如，Custom Vision 可以接受最高 10240x10240 的訓練和預測圖像，但會以 227x227 的圖像訓練及執行模型。較大的圖像會縮小至這個尺寸，因此請確保要分類的物件在圖像中佔很大部分，否則在分類器使用的較小圖像中可能會太小。

1. 收集圖像來訓練分類器。每個標籤至少需要 5 張圖像來訓練分類器，但越多越好。你亦需要額外幾張圖像來測試分類器。這些圖像應該全都是同一物件的不同照片。例如：

    * 用 2 隻熟香蕉，從幾個不同角度為每隻香蕉拍照，至少拍 7 張 (5 張用於訓練，2 張用於測試)，但理想情況下應該更多。

        ![兩隻不同香蕉的照片](../../../../../translated_images/zh-HK/banana-training-images.530eb203346d73bc.webp)

    * 用 2 隻未熟香蕉重複相同步驟

    你應該至少有 10 張訓練圖像，其中至少 5 張熟香蕉、5 張未熟香蕉；以及 4 張測試圖像，其中 2 張熟香蕉、2 張未熟香蕉。圖像應為 png 或 jpeg 格式，大小少於 6MB。例如，如果你用 iPhone 建立圖像，它們可能是高解像度 HEIC 圖像，因此需要轉換格式，並可能需要縮小。圖像越多越好，而且熟香蕉和未熟香蕉的數量應該相若。

    如果你沒有熟透和未熟的水果，可以使用不同種類的水果，或任何手邊有的兩種物件。你亦可以在以下 [圖像](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) 資料夾中找到一些熟香蕉和未熟香蕉的示例圖像供你使用。

1. 按照 [Microsoft 文件中建立分類器快速入門的上載及標記圖像部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上載訓練圖像。將熟透的水果標記為 `ripe`，並將未熟的水果標記為 `unripe`.

    ![上載對話方塊，顯示上載熟香蕉和未熟香蕉照片的過程](../../../../../translated_images/zh-HK/image-upload-bananas.0751639f3815e0ec.webp)

1. 按照 [Microsoft 文件中建立分類器快速入門的訓練分類器部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) 使用你上載的圖像訓練圖像分類器。

    系統會讓你選擇訓練類型。選擇 <strong>快速訓練</strong>.

分類器隨即會開始訓練。訓練需要幾分鐘才能完成。

> 🍌 如果你決定在分類器訓練期間吃掉水果，請先確保有足夠的圖像可供測試!

## 測試你的圖像分類器

分類器訓練完成後，你可以提供一張新的圖像來測試分類器。

### 任務 - 測試你的圖像分類器

1. 按照 [Microsoft 文件中的測試模型說明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) 來測試你的圖像分類器。使用你先前建立的測試圖像，而不是任何用於訓練的圖像。

    ![一隻未熟香蕉被預測為未熟的機率為 98.9%，被預測為熟透的機率為 1.1%](../../../../../translated_images/zh-HK/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 試用你能找到的所有測試圖像，並觀察各項機率。

## 重新訓練你的圖像分類器

測試分類器時，結果可能未如你所料。圖像分類器會使用機器學習，根據圖像的特定特徵代表符合某個標籤的機率，來預測圖像中的內容。它並不理解圖像中的內容——它不知道香蕉是甚麼，也不明白香蕉與船有甚麼分別。你可以用分類器判斷錯誤的圖像重新訓練，改善分類器。

每次使用快速測試選項進行預測時，圖像和結果都會儲存下來。你可以使用這些圖像重新訓練模型。

### 任務 - 重新訓練你的圖像分類器

1. 按照 [Microsoft 文件中使用預測圖像進行訓練的說明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) 使用每張圖像的正確標籤重新訓練模型。

1. 模型重新訓練完成後，請用新的圖像進行測試。

---

## 🚀 挑戰

你認為如果使用以香蕉訓練的模型，輸入草莓的照片、充氣香蕉的照片、穿着香蕉裝的人的照片，甚至是《阿森一族》中的黃色卡通人物，會有甚麼結果？

試一試，看看預測結果如何。你可以使用 [Bing 圖像搜尋](https://www.bing.com/images/trending).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 回顧及自學

<em> 訓練分類器時，你應該會看到以下數值： </em>精確度<em>, </em>召回率<em>, 和 </em>AP* 這些數值用來評估所建立的模型。請透過以下資源了解這些數值： [Microsoft 文件中建立分類器快速入門的評估分類器部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* 請透過以下資源了解如何改善分類器： [Microsoft 文件中的如何改善 Custom Vision 模型](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 作業

[訓練分類器來識別多種水果和蔬菜](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->