# 支援多種語言

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-24.4246968ed058510a.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。點擊圖片以查看較大版本。

這段影片概述 Azure 語音服務，涵蓋之前課程中介紹的語音轉文字和文字轉語音，以及本課程將介紹的語音翻譯：

[![在 Microsoft Build 2020 中，只用幾行 Python 程式碼識別語音](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## 簡介

在過去 3 課中，你學習了如何運用人工智能將語音轉換為文字、理解語言，以及將文字轉換為語音。人工智能還可以協助人類溝通的另一個領域是語言翻譯，即將一種語言轉換成另一種語言，例如由英文翻譯成法文。

在本課中，你將學習如何使用人工智能翻譯文字，讓你的智能計時器能以多種語言與使用者互動。

本課將涵蓋：

* [翻譯文字](#translate-text)
* [翻譯服務](#translation-services)
* [建立翻譯工具資源](#create-a-translator-resource)
* [透過翻譯在應用程式中支援多種語言](#support-multiple-languages-in-applications-with-translations)
* [使用人工智能服務翻譯文字](#translate-text-using-an-ai-service)

> 🗑 這是本專案的最後一課，因此完成本課和作業後，別忘了清理你的雲端服務。你需要這些服務來完成作業，所以請確保先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 以了解如何操作。

## 翻譯文字

文字翻譯一直是電腦科學研究的問題，研究歷時超過 70 年。直到現在，受惠於人工智能和電腦運算能力的進步，這個問題才接近解決，翻譯效果幾乎可媲美人類譯者。

> 💁 其起源甚至可以追溯到更早以前，當時 [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi)是一位 9 世紀的阿拉伯密碼學家，曾發展語言翻譯技術

### 機器翻譯

文字翻譯最初是一種稱為機器翻譯的技術 (MT)，可在不同語言組合之間進行翻譯。MT 的運作方式是以另一種語言的詞語取代原文詞語，並加入一些方法，在逐字翻譯不通順時選出適當的詞句或句子片段譯法。

> 🎓 支援一種語言翻譯成另一種語言的翻譯工具，稱為 <em>語言組合</em>. 不同工具支援不同的語言組合，而且支援未必完整。例如，某翻譯工具可能支援英文譯西班牙文，以及西班牙文譯意大利文，但不支援英文譯意大利文。

例如，將英文的「Hello world」翻譯成法文，可以透過替換詞語來完成：「Hello」譯作「Bonjour」，「world」譯作「le monde」，從而得到正確譯文「Bonjour le monde」。

當不同語言以不同方式表達相同意思時，詞語替換便行不通。例如，英文句子「My name is Jim」翻譯成法文是「Je m'appelle Jim」，字面意思是「我稱呼自己為 Jim」。「Je」是法文的「I」，「moi」是「me」，但由於後接以母音開首的動詞，兩者會連寫並縮寫成「m'」；「appelle」是「稱呼」，而「Jim」是人名，不是可翻譯的詞語，因此不會翻譯。詞序也會帶來問題：簡單地將「Je m'appelle Jim」替換成英文詞語，會變成「I myself call Jim」，詞序與英文不同。

> 💁 有些詞語永遠不會翻譯——無論用哪種語言介紹我，我的名字都是 Jim。翻譯成使用不同字母表，或以不同字母表示不同發音的語言時，詞語可以 <em>音譯</em>, 也就是選用能發出相應聲音的字母或字符，令讀音與原詞相同。

習語也是翻譯的一大難題。習語是一些有約定俗成含義的詞組，其意思與詞語的直接解讀不同。例如，英文習語「I've got ants in my pants」並不是指衣服裏真的有螞蟻，而是指坐立不安。如果將這句話翻譯成德文，聽者可能會感到困惑，因為德文版本的意思是「我的屁股裏有大黃蜂」。

> 💁 不同地區的用語會帶來不同的複雜之處。以習語「ants in your pants」為例，在美式英文中，「pants」指外褲；在英式英文中，「pants」則指內褲。

✅ 如果你懂多種語言，想想有哪些詞句無法直接翻譯

機器翻譯系統依賴大型規則資料庫，當中描述如何翻譯特定詞句和習語，並運用統計方法，從可能的選項中挑選合適的譯文。這些統計方法會使用大量由人類翻譯成多種語言的作品資料庫，選出最有可能的譯文。這種技術稱為 <em>統計機器翻譯</em>. 其中一些方法會使用語言的中介表示，先將一種語言翻譯成中介表示，再由中介表示翻譯成另一種語言。這樣一來，加入更多語言時，只需進行與中介表示之間的翻譯，而不必與所有其他語言逐一互譯。

### 神經網絡翻譯

神經網絡翻譯運用人工智能的能力進行翻譯，通常會使用單一模型翻譯完整句子。這些模型以大量由人類翻譯的資料集訓練，例如網頁、書籍和聯合國文件。

神經網絡翻譯模型通常比機器翻譯模型小，因為它們不需要大型詞句和習語資料庫。提供翻譯功能的現代人工智能服務往往會混合多種技術，包括統計機器翻譯和神經網絡翻譯

任何語言組合都沒有一對一的翻譯。不同的翻譯模型會因訓練資料不同而產生略有差異的結果。翻譯也不一定具有對稱性：將句子由一種語言翻譯成另一種語言，再翻回原來的語言，所得句子可能會略有不同。

✅ 試用不同的網上翻譯工具，例如 [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com)，或 Apple 翻譯 app。比較幾個句子的不同譯文。也可以先用一個工具翻譯，再用另一個工具翻回原文。

## 翻譯服務

有多種人工智能服務可供應用程式使用，以翻譯語音和文字。

### 認知服務語音服務

![語音服務標誌](../../../../../translated_images/zh-MO/azure-speech-logo.a1f08c4befb0159f.webp)

你在過去幾課使用的語音服務，具備語音識別翻譯功能。識別語音時，你除了可以要求取得相同語言的語音文字內容，亦可以要求取得其他語言的譯文。

> 💁 這項功能只適用於語音 SDK，REST API 並無內置翻譯功能。

### 認知服務翻譯工具服務

![翻譯工具服務標誌](../../../../../translated_images/zh-MO/azure-translator-logo.c6ed3a4a433edfd2.webp)

翻譯工具服務是專門的翻譯服務，可將文字翻譯成一種或多種目標語言。除了翻譯之外，它還支援多種額外功能，包括遮蔽粗俗用語。你亦可以為特定詞語或句子指定譯文，以便處理不希望翻譯的用語，或指定某個已廣泛使用的譯法。

例如，將句子「I have a Raspberry Pi」翻譯成法文時，這裏的 Raspberry Pi 指單板電腦。你會希望保留「Raspberry Pi」這個名稱，不作翻譯，因此譯文應為「J’ai un Raspberry Pi」，而非「J’ai une pi aux framboises」。

## 建立翻譯工具資源

本課需要使用翻譯工具資源。你將使用 REST API 翻譯文字。

### 任務——建立翻譯工具資源

1. 在終端機或命令提示字元中執行以下命令，在你的 `smart-timer` 資源群組中建立翻譯工具資源。

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為你建立 Resource Group 時使用的位置。

1. 取得翻譯工具服務的金鑰：

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    複製其中一個金鑰。

## 透過翻譯在應用程式中支援多種語言

理想情況下，你的整個應用程式應該盡可能理解多種語言，從語音識別、語言理解到語音回應都包括在內。這需要投入大量工作，因此翻譯服務可以加快應用程式的交付。

![智能計時器架構：將日文翻譯成英文，以英文處理後再翻譯回日文](../../../../../translated_images/zh-MO/translated-smart-timer.08ac20057fdc5c37.webp)

假設你正在建構一個全程使用英文的智能計時器：它能理解英文語音並將其轉換為文字，以英文進行語言理解、用英文組織回應，並以英文語音作答。如果你想加入日文支援，可以先將日語語音翻譯成英文文字，讓應用程式的核心部分維持不變，再於說出回應前將回應文字翻譯成日文。這樣便能迅速加入日文支援，之後亦可擴展至全面支援日文。

> 💁 依賴機器翻譯的缺點是，不同語言和文化表達相同意思的方式各有不同，因此譯文可能不符合你預期的說法。

機器翻譯亦為應用程式和裝置開拓了新可能，讓它們能在使用者建立內容時即時翻譯。科幻作品經常出現「通用翻譯器」，這類裝置能將外星語言翻譯成 (通常是) 美式英文。如果不計外星語言這一點，這些裝置已不再只是科幻，而是科學實況。現時已有應用程式和裝置結合語音及翻譯服務，即時翻譯語音和文字。

其中一個例子是 [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) 手機 app，影片中示範了它的功能：

[![Microsoft Translator 即時翻譯功能示範](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 點擊上方圖片觀看影片

試想像你擁有這類裝置，尤其是在旅行或與不懂其語言的人交流時。在機場或醫院使用自動翻譯裝置，將能大幅提升無障礙服務。

✅ 做一些資料搜集：市面上有沒有可購買的物聯網翻譯裝置？智能裝置又有沒有內置翻譯功能？

> 👽 雖然目前沒有真正能讓我們與外星人交談的通用翻譯器，但 [Microsoft Translator 確實支援克林貢語](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn)。Qapla’!

## 使用人工智能服務翻譯文字

你可以使用人工智能服務，為智能計時器加入這項翻譯功能。

### 任務——使用人工智能服務翻譯文字

按照相關指南，在你的物聯網裝置上翻譯文字：

* [Arduino——Wio Terminal](wio-terminal-translate-speech.md)
* [單板電腦——Raspberry Pi](pi-translate-speech.md)
* [單板電腦——虛擬裝置](virtual-device-translate-speech.md)

---

## 🚀 挑戰

除了智能裝置之外，機器翻譯還能如何讓其他物聯網應用程式受益？想想翻譯可以如何發揮作用，不只翻譯口語，也包括文字。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## 複習及自學

* 在以下頁面深入了解機器翻譯： [維基百科的機器翻譯頁面](https://wikipedia.org/wiki/Machine_translation)
* 在以下頁面深入了解神經機器翻譯： [維基百科的神經機器翻譯頁面](https://wikipedia.org/wiki/Neural_machine_translation)
* 在以下頁面查看 Microsoft 語音服務支援的語言清單： [Microsoft Docs 上語音服務的語言和語音支援文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## 作業

[建構通用翻譯器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->