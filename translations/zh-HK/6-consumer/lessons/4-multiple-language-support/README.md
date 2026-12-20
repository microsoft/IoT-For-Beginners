# 支援多種語言

![本課程的速寫筆記概覽](../../../../../translated_images/zh-HK/lesson-24.4246968ed058510a.webp)

> 速寫筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可檢視較大版本。

這段影片概述 Azure 語音服務，涵蓋之前課程介紹的語音轉文字和文字轉語音，以及本課程會介紹的語音翻譯：

[![在 Microsoft Build 2020 中，只需幾行 Python 程式碼即可辨識語音](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## 簡介

在過去 3 節課中，你學會了如何使用 AI 將語音轉換為文字、理解語言，以及將文字轉換為語音。AI 還可以協助人類溝通的另一個範疇，就是語言翻譯——將一種語言轉換成另一種語言，例如由英文轉為法文。

在本課程中，你會學習如何使用 AI 翻譯文字，讓你的智能計時器可以用多種語言與使用者互動。

本課程將涵蓋：

* [翻譯文字](#translate-text)
* [翻譯服務](#translation-services)
* [建立翻譯工具資源](#create-a-translator-resource)
* [透過翻譯功能讓應用程式支援多種語言](#support-multiple-languages-in-applications-with-translations)
* [使用 AI 服務翻譯文字](#translate-text-using-an-ai-service)

> 🗑 這是本專案的最後一課，因此完成本課程和作業後，別忘了清理你的雲端服務。你需要這些服務來完成作業，所以記得先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) ，了解如何進行清理。

## 翻譯文字

文字翻譯一直是電腦科學研究的問題，研究至今已有 70 多年。直到現在，拜 AI 和電腦運算能力的進步所賜，這個問題才快要得到解決，翻譯品質幾乎媲美人類譯者。

> 💁 文字翻譯的起源甚至可以追溯到更早以前， [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi)是一位 9 世紀的阿拉伯密碼學家，他研發了語言翻譯技巧

### 機器翻譯

文字翻譯最初是一種稱為機器翻譯的技術 (MT)，可在不同語言組合之間進行翻譯。MT 會以另一種語言的詞語取代原文詞語，並加入一些技巧，在簡單逐字翻譯不通順時，選擇正確的詞組或句子部分譯法。

> 🎓 翻譯工具若支援在一種語言與另一種語言之間進行翻譯，這些語言組合稱為 <em>語言組合</em>. 不同工具支援的語言組合各有不同，而且未必涵蓋所有組合。例如，某翻譯工具可能支援英文至西班牙文，以及西班牙文至意大利文，但不支援英文至意大利文。

例如，將英文的「Hello world」翻譯成法文，可以透過替換詞語來完成：「Hello」換成「Bonjour」，「world」換成「le monde」，便得出正確譯文「Bonjour le monde」。

當不同語言以不同方式表達相同意思時，單純替換詞語就行不通。例如，英文句子「My name is Jim」翻譯成法文是「Je m'appelle Jim」，字面意思是「我稱自己為 Jim」。「Je」是法文的「I」，「moi」是「me」，但由於後面接着以母音開首的動詞，所以兩者會連在一起，變成「m'」；「appelle」是「稱呼」，而「Jim」是名字，並非可翻譯的詞語，因此不會翻譯。詞序亦會造成問題——如果簡單替換詞語，「Je m'appelle Jim」就會變成「I myself call Jim」，詞序與英文不同。

> 💁 有些詞語永遠不會翻譯——無論用哪種語言介紹我，我的名字都是 Jim。翻譯成使用不同字母表，或用不同字母表示不同發音的語言時，詞語可以 <em>音譯</em>, 即是選用能發出相應讀音的字母或字元，讓讀音與原詞相同。

慣用語也會令翻譯變得困難。慣用語是一些有約定俗成含義的詞組，其意思與字面解讀不同。例如，英文慣用語「I've got ants in my pants」並非真的指衣服裏有螞蟻，而是形容坐立不安。如果將這句話翻譯成德文，聽者便會感到困惑，因為德文版本的字面意思是「我的屁股裏有大黃蜂」。

> 💁 不同地區的用語也會帶來額外複雜之處。以慣用語「ants in your pants」為例，美式英文的「pants」指外褲，英式英文的「pants」則指內褲。

✅ 如果你懂多種語言，試想一些無法直接翻譯的詞句

機器翻譯系統依賴大型規則資料庫，當中描述如何翻譯特定詞組和慣用語，並配合統計方法，從多種可能譯法中選出合適的翻譯。這些統計方法會使用由人類翻譯成多種語言的大量作品資料庫，選出最有可能的譯法；這種技術稱為 <em>統計機器翻譯</em>. 其中一些方法會使用語言的中間表示形式，讓一種語言先翻譯成中間語言，再由中間語言翻譯成另一種語言。這樣一來，加入新語言時，只需設定與中間語言之間的翻譯，而不必設定與所有其他語言之間的翻譯。

### 神經網絡翻譯

神經網絡翻譯運用 AI 的能力進行翻譯，通常使用單一模型翻譯整個句子。這些模型會以大量由人類翻譯的資料集訓練，例如網頁、書籍和聯合國文件。

神經網絡翻譯模型通常比機器翻譯模型小，因為它們不需要大型詞組和慣用語資料庫。現代提供翻譯功能的 AI 服務通常會混合多種技巧，包括統計機器翻譯和神經網絡翻譯

任何語言組合都不存在一對一的翻譯。不同翻譯模型會因應訓練模型所用的資料而產生略有不同的結果。翻譯也不一定對稱——如果你把句子由一種語言翻譯成另一種語言，再翻譯回原來的語言，結果可能會得到略有不同的句子。

✅ 試用不同的網上翻譯工具，例如 [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com)或 Apple 翻譯 app。比較幾個句子的不同譯文。也可以試試先用一個工具翻譯，再用另一個工具把譯文翻回原文。

## 翻譯服務

有多種 AI 服務可供應用程式使用，用來翻譯語音和文字。

### 認知服務語音服務

![語音服務標誌](../../../../../translated_images/zh-HK/azure-speech-logo.a1f08c4befb0159f.webp)

你在過去幾節課使用的語音服務，具備語音辨識翻譯功能。辨識語音時，你可以要求取得語音所用語言的文字，也可以要求取得其他語言的文字。

> 💁 這項功能只可透過語音 SDK 使用，REST API 並沒有內置翻譯功能。

### 認知服務翻譯工具服務

![翻譯工具服務標誌](../../../../../translated_images/zh-HK/azure-translator-logo.c6ed3a4a433edfd2.webp)

翻譯工具服務是一項專用翻譯服務，可將文字由一種語言翻譯成一種或多種目標語言。除了翻譯之外，它亦支援多種額外功能，包括遮蓋粗俗用語。你亦可以為特定詞語或句子指定譯文，以處理不想翻譯的術語，或指定某個廣為人知的譯法。

例如，將句子「I have a Raspberry Pi」翻譯成法文等另一種語言時，如果當中的 Raspberry Pi 指的是單板電腦，你會希望保留「Raspberry Pi」這個名稱，不要翻譯，因此譯文應為「J’ai un Raspberry Pi」，而不是「J’ai une pi aux framboises」。

## 建立翻譯工具資源

本課程需要使用翻譯工具資源。你會使用 REST API 翻譯文字。

### 工作 — 建立翻譯工具資源

1. 在終端機或命令提示字元執行以下命令，在你的 `smart-timer` 資源群組中建立翻譯工具資源。

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為你建立資源群組時所用的位置。

1. 取得翻譯工具服務的金鑰：

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    複製其中一個金鑰。

## 透過翻譯功能讓應用程式支援多種語言

理想情況下，你的整個應用程式都應該盡可能理解多種語言，從語音聆聽、語言理解到語音回應都包括在內。這需要很多工夫，因此翻譯服務可以縮短應用程式的開發時間。

![智能計時器架構：將日文翻譯成英文，以英文處理後再翻譯回日文](../../../../../translated_images/zh-HK/translated-smart-timer.08ac20057fdc5c37.webp)

假設你正在建立一個全程使用英文的智能計時器：它能理解英文語音並將其轉換成文字，以英文進行語言理解、編寫英文回應，並以英文語音作答。如果你想加入日文支援，可以先將日文語音翻譯成英文文字，讓應用程式的核心部分維持不變，再於讀出回應前把回應文字翻譯成日文。這樣便能迅速加入日文支援，之後亦可進一步擴展至全面支援日文。

> 💁 依賴機器翻譯的缺點是，不同語言和文化表達相同意思的方式各異，因此譯文未必符合你預期的表達方式。

機器翻譯亦為應用程式和裝置帶來新可能，讓它們可以在使用者建立內容時即時翻譯。科幻作品經常出現「通用翻譯器」，這種裝置可以把外星語言翻譯成 (一般的) 美式英文。如果不計外星人這個部分，這些裝置與其說是科幻，不如說是科學事實。現時已有應用程式和裝置結合語音與翻譯服務，即時翻譯語音和文字。

其中一個例子是 [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) 手機 app，這段影片展示了它的功能：

[![Microsoft Translator 即時翻譯功能示範](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 按一下上方圖片觀看影片

想像一下，尤其是在旅行或與不懂其語言的人交流時，你可以使用這類裝置。機場或醫院若提供自動翻譯裝置，將能大幅改善無障礙服務。

✅ 做一些資料搜集：市面上有沒有可購買的翻譯 IoT 裝置？智能裝置又內置了哪些翻譯功能？

> 👽 雖然目前還沒有真正能讓我們與外星人交談的通用翻譯器，但 [Microsoft 翻譯工具確實支援克林貢語](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn)。Qapla’!

## 使用 AI 服務翻譯文字

你可以使用 AI 服務，為智能計時器加入這項翻譯功能。

### 工作 — 使用 AI 服務翻譯文字

按照相關指南，將 IoT 裝置上的文字轉換為翻譯文字：

* [Arduino — Wio Terminal](wio-terminal-translate-speech.md)
* [單板電腦 — Raspberry Pi](pi-translate-speech.md)
* [單板電腦 — 虛擬裝置](virtual-device-translate-speech.md)

---

## 🚀 挑戰

除了智能裝置之外，機器翻譯還可以如何讓其他 IoT 應用程式受惠？想想翻譯可以在哪些方面提供協助，不限於語音，也包括文字。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## 複習及自學

* 在維基百科的 [機器翻譯頁面](https://wikipedia.org/wiki/Machine_translation)
* 深入了解維基百科的 [神經網絡機器翻譯頁面](https://wikipedia.org/wiki/Neural_machine_translation)
* 在 Microsoft Docs 的 [語音服務的語言和語音支援文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## 作業

[建立通用翻譯器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->