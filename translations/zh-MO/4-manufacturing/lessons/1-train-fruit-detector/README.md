# 訓練水果質素檢測器

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-15.843d21afdc6fb2bb.webp)

> 手繪筆記： [Nitya Narasimhan](https://github.com/nitya)。按一下圖片以檢視較大版本。

這段影片概述 Azure Custom Vision 服務；本課程將會介紹這項服務。

[![Custom Vision – 讓機器學習變得簡單 | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## 簡介

人工智能 (AI) 和機器學習 (ML) 近期人工智能（AI）和機器學習（ML）的興起，為現今的開發人員帶來各式各樣的功能。ML 模型可以經過訓練，識別圖片中的不同事物，包括未成熟的水果；這可應用於 IoT 裝置，協助在收割時或於工廠、倉庫加工期間分類農產品。

在本課程中，你會學習影像分類——使用 ML 模型區分不同事物的圖片。你會學習如何訓練影像分類器，區分品質良好的水果，以及品質欠佳的水果，例如未熟、過熟、碰傷或腐爛的水果。

本課程將會涵蓋：

* [使用 AI 和 ML 分類食物](#using-ai-and-ml-to-sort-food)
* [透過機器學習進行影像分類](#image-classification-via-machine-learning)
* [訓練影像分類器](#train-an-image-classifier)
* [測試影像分類器](#test-your-image-classifier)
* [重新訓練影像分類器](#retrain-your-image-classifier)

## 使用 AI 和 ML 分類食物

供應全球人口所需的食物並不容易，尤其是要以人人都負擔得起的價格供應。最大的成本之一是人手，因此農民越來越多使用自動化技術和 IoT 等工具，以降低人手成本。人手收割需要大量勞動 (而且往往十分艱辛)，因此正逐漸由機械取代，尤其是在較富裕的國家。使用機械收割雖然可以節省成本，但也有缺點——無法在收割時分類食物。

並非所有農作物都會同時成熟。以番茄為例，當大部分番茄已適合收割時，藤上仍可能有一些綠色的番茄。雖然提早收割這些番茄會造成浪費，但對農民來說，使用機械一次過收割所有番茄，之後才處理未成熟的農產品，成本較低，也較容易。

✅ 留意一下你附近農場、花園或商店裡的水果或蔬菜。它們的成熟程度是否都一樣？還是有所不同？

自動化收割的興起，令農產品分類工作由收割現場轉移至工廠。食物會沿著長長的輸送帶運送，由一隊人員檢查農產品，並挑走任何未達所需品質標準的產品。機械令收割成本降低，但人手分類食物仍然需要成本。

![如果偵測到紅色番茄，它便會不受阻礙地繼續前進。如果偵測到綠色番茄，槓桿便會將它撥進廢料箱](../../../../../translated_images/zh-MO/optical-tomato-sorting.61aa134bdda4e5b1.webp)

接下來的發展是使用機器進行分類，這些機器可以安裝在收割機內，或設於加工廠。第一代機器使用光學感應器偵測顏色，並控制致動器，透過槓桿或噴氣將綠色番茄推進廢料箱，讓紅色番茄繼續沿着輸送帶網絡前進。

在這段影片中，番茄從一條輸送帶落到另一條輸送帶時，機器會偵測到綠色番茄，並用槓桿將它們撥進箱子。

✅ 你需要在工廠或田地中具備甚麼條件，才能讓這些光學感應器正常運作？

這些分類機器的最新發展善用 AI 和 ML，透過經過訓練的模型區分品質良好和欠佳的農產品。模型不只依靠綠色和紅色番茄等明顯的顏色差異，也能識別外觀上較細微的差異，從而判斷農產品是否有疾病或碰傷。

## 透過機器學習進行影像分類

傳統程式設計是指取得資料、對資料套用演算法，然後取得輸出結果。例如，在上一個專案中，你使用 GPS 座標和地理圍欄，套用 Azure Maps 提供的演算法，並取得該點位於地理圍欄內或外的結果。輸入更多資料，就會得到更多輸出結果。

![傳統開發會將輸入資料和演算法結合，產生輸出結果。機器學習則使用輸入和輸出資料訓練模型，而模型可以接收新的輸入資料，以產生新的輸出結果](../../../../../translated_images/zh-MO/traditional-vs-ml.5c20c169621fa539.webp)

機器學習則反其道而行——你由資料和已知輸出結果開始，讓機器學習演算法從資料中學習。之後，你可以使用這個經過訓練的演算法，稱為 <em>機器學習模型</em> 或 <em>模型</em>, 再輸入新資料，取得新的輸出結果。

> 🎓 機器學習演算法從資料中學習的過程稱為 <em>訓練</em>. 輸入資料和已知輸出結果稱為 <em>訓練資料</em>.

例如，你可以提供數百萬張未成熟香蕉的圖片作為輸入訓練資料，並將訓練輸出結果設定為 `unripe`，再提供數百萬張成熟香蕉的圖片作為訓練資料，並將輸出結果設定為 `ripe`。ML 演算法接着會根據這些資料建立模型。然後，你可以將一張新的香蕉圖片交給模型，模型會預測這張圖片中的香蕉是成熟還是未成熟。

> 🎓 ML 模型的結果稱為 <em>預測</em>

![兩根香蕉：一根的預測結果為成熟 99.7%、未成熟 0.3%；另一根的預測結果為成熟 1.4%、未成熟 98.6%](../../../../../translated_images/zh-MO/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML 模型不會提供二元答案，而是會提供機率。例如，模型可能會取得一張香蕉圖片，並預測它 `ripe` 的機率為 99.7%，而 `unripe` 的機率為 0.3%。你的程式碼接着會選取機率最高的預測結果，並判斷這根香蕉已成熟。

用來偵測這類圖片的 ML 模型稱為 <em>影像分類器</em> ——它會取得已加上標籤的圖片，然後根據這些標籤分類新圖片。

> 💁 這只是過度簡化的說法。訓練模型還有很多其他方法，不一定需要已標記的輸出結果，例如非監督式學習。若想深入了解 ML，請參閱 [ML for beginners：一套共 24 節的機器學習課程](https://aka.ms/ML-beginners).

## 訓練影像分類器

要成功訓練影像分類器，你需要數百萬張圖片。事實上，當你擁有一個以數百萬甚至數十億張各類圖片訓練而成的影像分類器後，就可以重用它，並使用一小組圖片重新訓練，取得出色的結果；這個過程稱為 <em>遷移學習</em>.

> 🎓 遷移學習是指將現有 ML 模型的學習成果，轉移至一個根據新資料建立的新模型。

影像分類器經過大量不同圖片的訓練後，其內部結構便能有效識別形狀、顏色和圖案。遷移學習讓模型運用已學會識別圖片各部分的知識，來識別新的圖片。

![識別形狀後，便可以用不同組合拼成船或貓](../../../../../translated_images/zh-MO/shapes-to-images.1a309f0ea88dd66f.webp)

你可以將這個過程想像成兒童形狀圖書：當你能識別半圓形、長方形和三角形後，就可以根據這些形狀的組合，認出帆船或貓。影像分類器可以識別形狀，而遷移學習則教它哪些組合代表船、貓，或成熟的香蕉。

有各種工具可以協助你完成這項工作，包括雲端服務。這些服務可以協助你訓練模型，然後透過 Web API 使用模型。

> 💁 訓練這些模型需要大量運算能力，通常會使用圖形處理器（GPU）。讓 Xbox 遊戲畫面精彩絕倫的同一種專用硬件，也可以用來訓練機器學習模型。使用雲端服務，你可以租用配備 GPU 的高效能電腦來訓練模型，按需要使用所需的運算能力。

## Custom Vision

Custom Vision 是一項雲端影像分類器訓練工具，只需少量圖片便可訓練分類器。你可以透過 Web 入口網站、Web API 或 SDK 上載圖片，並為每張圖片加上代表其分類的 <em>標籤</em> 。然後，你可以訓練模型並測試其效能。對模型感到滿意後，就可以發佈不同版本，並透過 Web API 或 SDK 存取。

![Azure Custom Vision 標誌](../../../../../translated_images/zh-MO/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 每個分類只需 5 張圖片便可訓練 Custom Vision 模型，但圖片越多越好。至少使用 30 張圖片可獲得更好的結果。

Custom Vision 是 Microsoft 一系列 AI 工具的一部分，這些工具稱為認知服務。這些 AI 工具無需訓練或只需少量訓練便可使用，涵蓋語音識別和翻譯、語言理解及影像分析。這些服務在 Azure 上均提供免費層級。

> 💁 免費層級足以建立模型、訓練模型，並用於開發工作。你可以在 [Microsoft 文件中的 Custom Vision 限制和配額頁面](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### 工作——建立認知服務資源

要使用 Custom Vision，你首先需要使用 Azure CLI 在 Azure 中建立兩個認知服務資源，一個用於 Custom Vision 訓練，另一個用於 Custom Vision 預測。

1. 為此專案建立一個名為 `fruit-quality-detector`

1. 的資源群組。使用以下命令建立免費的 Custom Vision 訓練資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    請將 `<location>` 替換為你建立資源群組時所使用的位置。

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 如果你已使用任何認知服務建立免費帳戶，請使用 `S0` SKU。

1. 使用以下命令建立免費的 Custom Vision 預測資源：

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    請將 `<location>` 替換為你建立資源群組時所使用的位置。

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### 工作——建立影像分類器專案

1. 前往 Custom Vision 入口網站 [CustomVision.ai](https://customvision.ai)，並使用你用於 Azure 帳戶的 Microsoft 帳戶登入。

1. 按照 Microsoft 文件中「建立分類器快速入門」的 [建立新專案一節](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) 建立新的 Custom Vision 專案。使用者介面可能會有所變更，而這些文件會一直是最新的參考資料。

    將專案命名為 `fruit-quality-detector`.

    。建立專案時，請確保使用你之前建立的 `fruit-quality-detector-training` 資源。選擇 <em>分類</em> 專案類型、 <em>多類別</em> 分類類型，以及 <em>食物</em> 網域。

    ![Custom Vision 專案設定：名稱為 fruit-quality-detector，沒有描述，資源為 fruit-quality-detector-training，專案類型為分類，分類類型為多類別，網域為食物](../../../../../translated_images/zh-MO/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 花些時間探索影像分類器的 Custom Vision 使用者介面。

### 工作——訓練影像分類器專案

要訓練影像分類器，你需要多張不同水果的圖片，並為品質良好和欠佳的水果加上相應標籤，例如成熟和過熟的香蕉。

> 💁 這些分類器可以分類任何事物的圖片。因此，如果你手邊沒有品質不同的水果，可以使用兩種不同的水果，或使用貓和狗!

理想情況下，每張圖片都應只包含水果，並採用一致的背景或各種不同的背景。確保背景中沒有任何只會出現在成熟或未成熟水果圖片中的事物。

> 💁 每個標籤的圖片中，不應有特定背景或與分類對象無關的特定物品，否則分類器可能只會根據背景進行分類。曾有一個用於偵測皮膚癌的分類器，以正常和癌變的痣進行訓練；所有癌變痣旁邊都放有用來量度大小的尺。結果發現，分類器幾乎能以 100% 的準確度識別圖片中的尺，而不是癌變的痣。

影像分類器會以非常低的解像度運作。例如，Custom Vision 可接受最高 10240x10240 的訓練及預測影像，但會以 227x227 的影像訓練及執行模型。較大的影像會縮小至這個尺寸，因此請確保要分類的物件在影像中佔很大部分，否則在分類器使用的較小影像中，物件可能會太小。

1. 為分類器收集圖片。你需要每個標籤至少有 5 張圖片來訓練分類器，但圖片愈多愈好。你亦需要額外準備幾張圖片來測試分類器。這些圖片應該都是同一物件的不同影像。例如：

    * 使用 2 隻熟香蕉，從幾個不同角度為每隻香蕉拍攝一些圖片，至少拍攝 7 張 (5 張用於訓練，2 張用於測試)，但最好更多。

        ![兩隻不同香蕉的照片](../../../../../translated_images/zh-MO/banana-training-images.530eb203346d73bc.webp)

    * 使用 2 隻未熟香蕉重複相同步驟

    你應至少有 10 張訓練影像，包括至少 5 張熟香蕉及 5 張未熟香蕉的影像；另有 4 張測試影像，包括 2 張熟香蕉及 2 張未熟香蕉的影像。影像應為 png 或 jpeg 格式，大小少於 6MB。例如，若使用 iPhone 拍攝，影像可能是高解像度的 HEIC 格式，因此需要轉換格式，並可能需要縮小。影像愈多愈好，而且熟香蕉和未熟香蕉的影像數量應該相若。

    如果你沒有熟果和未熟果兩種水果，可以使用不同水果，或任何兩種手邊有的物件。你亦可以在以下資料夾找到一些範例圖片： [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) 其中有熟香蕉和未熟香蕉的圖片可供使用。

1. 按照 [Microsoft 文件中「建立分類器快速入門」的上載及標記影像部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) 上載你的訓練影像。將熟果標記為 `ripe`，並將未熟果標記為 `unripe`.

    ![上載熟香蕉和未熟香蕉圖片的上載對話方塊](../../../../../translated_images/zh-MO/image-upload-bananas.0751639f3815e0ec.webp)

1. 按照 [Microsoft 文件中「建立分類器快速入門」的訓練分類器部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) 使用你上載的影像訓練影像分類器。

    系統會讓你選擇訓練類型。選取 <strong>快速訓練</strong>.

之後分類器便會開始訓練。完成訓練需要幾分鐘。

> 🍌 如果你決定在分類器訓練期間吃掉水果，請先確保有足夠的影像可供測試!

## 測試你的影像分類器

分類器訓練完成後，你可以提供一張新的影像來測試分類器。

### 任務 - 測試你的影像分類器

1. 按照 [Microsoft 文件中的「測試模型」說明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) 測試你的影像分類器。請使用你之前建立的測試影像，而不要使用任何用於訓練的影像。

    ![一隻未熟香蕉被預測為未熟，機率為 98.9%；被預測為熟，機率為 1.1%](../../../../../translated_images/zh-MO/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 試用你能找到的所有測試影像，並留意各項機率。

## 重新訓練你的影像分類器

測試分類器時，結果可能與預期不同。影像分類器會使用機器學習，根據影像中的特定特徵符合某個標籤的可能性，預測影像中有甚麼。它並不理解影像中的內容——它不知道香蕉是甚麼，也不明白香蕉與船有何不同。你可以使用分類器判斷錯誤的影像重新訓練，從而改善分類器。

每次使用快速測試選項進行預測時，影像和結果都會被儲存。你可以使用這些影像重新訓練模型。

### 任務 - 重新訓練你的影像分類器

1. 按照 [Microsoft 文件中「使用預測影像進行訓練」的說明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) 使用每張影像的正確標籤重新訓練模型。

1. 模型重新訓練完成後，請使用新影像進行測試。

---

## 🚀 挑戰

你認為，如果使用以香蕉訓練的模型，輸入一張士多啤梨的圖片、充氣香蕉的圖片、穿着香蕉服的人物圖片，甚至是像《阿森一族》角色那樣的黃色卡通人物圖片，會有甚麼結果？

試試看，並查看預測結果。你可以使用 [Bing 圖片搜尋](https://www.bing.com/images/trending).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 複習及自學

<em> 訓練分類器時，你會看到以下數值： </em>精確率<em>, </em>召回率<em>, 及 </em>AP* 這些數值用來評估建立的模型。請參閱 [Microsoft 文件中「建立分類器快速入門」的評估分類器部分](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* 閱讀 [Microsoft 文件中「如何改善 Custom Vision 模型」的說明](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 作業

[訓練你的分類器，以識別多種水果和蔬菜](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->