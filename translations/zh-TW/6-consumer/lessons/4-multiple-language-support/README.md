# 支援多種語言

![本課程的速寫筆記概覽](../../../../../translated_images/zh-TW/lesson-24.4246968ed058510a.webp)

> 速寫筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可查看較大的版本。

這部影片概述 Azure 語音服務，涵蓋先前課程介紹的語音轉文字和文字轉語音，以及本課程將介紹的語音翻譯：

[![Microsoft Build 2020：用幾行 Python 程式碼辨識語音](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## 簡介

在過去 3 堂課中，你學會了如何使用 AI 將語音轉換成文字、理解語言，以及將文字轉換成語音。AI 還能協助人類溝通的另一個領域是語言翻譯，也就是將一種語言轉換成另一種語言，例如將英文翻譯成法文。

在本課程中，你將學習如何使用 AI 翻譯文字，讓智慧計時器能以多種語言與使用者互動。

本課程將涵蓋：

* [翻譯文字](#translate-text)
* [翻譯服務](#translation-services)
* [建立翻譯工具資源](#create-a-translator-resource)
* [在應用程式中透過翻譯支援多種語言](#support-multiple-languages-in-applications-with-translations)
* [使用 AI 服務翻譯文字](#translate-text-using-an-ai-service)

> 🗑 這是此專案的最後一課，因此完成本課程和作業後，別忘了清除雲端服務。你需要這些服務來完成作業，請務必先完成作業。
>
> 如有需要，請參閱 [清除專案指南](../../../clean-up.md) ，了解如何進行清除。

## 翻譯文字

文字翻譯是電腦科學領域研究了 70 多年的問題。如今，多虧 AI 和運算能力的進步，這個問題才接近解決，翻譯品質也幾乎能媲美人工翻譯。

> 💁 翻譯的起源甚至可以追溯到更早以前的 [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi)，他是 9 世紀的阿拉伯密碼學家，曾發展語言翻譯的技術

### 機器翻譯

文字翻譯最初是一種稱為機器翻譯的技術 (MT)，可在不同語言配對之間進行翻譯。機器翻譯會將一種語言中的詞彙替換成另一種語言中的詞彙，並加入一些技術，在單純逐字翻譯不通順時，選擇正確的片語或句子片段翻譯方式。

> 🎓 支援在兩種語言之間互相翻譯的翻譯工具，稱為 <em>語言配對</em>. 不同工具支援不同的語言配對，而且支援範圍可能不完整。例如，翻譯工具可能支援英文到西班牙文，以及西班牙文到義大利文的語言配對，卻不支援英文到義大利文。

例如，將英文的「Hello world」翻譯成法文，可以透過詞彙替換完成：以「Bonjour」對應「Hello」，以「le monde」對應「world」，就能得到正確的翻譯「Bonjour le monde」。

當不同語言使用不同方式表達相同意思時，詞彙替換就行不通。例如，英文句子「My name is Jim」翻譯成法文是「Je m'appelle Jim」，字面意思是「我稱自己為 Jim」。「Je」是法文的「I」，「moi」是「me」，但因為後面接著以母音開頭的動詞，所以會合併成「m'」；「appelle」是「稱呼」，而「Jim」是名字，不是可以翻譯的詞，因此不會翻譯。詞序也會造成問題：若將「Je m'appelle Jim」簡單替換成英文詞彙，就會變成「I myself call Jim」，詞序與英文不同。

> 💁 有些詞永遠不會翻譯——無論用哪種語言介紹我，我的名字都是 Jim。若翻譯成使用不同字母系統，或以不同字母表示不同發音的語言，詞語就可以 <em>音譯</em>, 也就是選擇能呈現適當讀音的字母或字元，讓它們聽起來與原詞相同。

成語也會造成翻譯上的問題。成語是指其公認含義與字面解讀不同的片語。例如，英文成語「I've got ants in my pants」字面上並不是指衣服裡有螞蟻，而是形容坐立難安。若將它翻譯成德文，聽者可能會感到困惑，因為德文版本的字面意思是「我的屁股裡有大黃蜂」。

> 💁 不同地區也會增加翻譯的複雜度。以「ants in your pants」這個成語為例，美式英文中的「pants」是外穿的長褲，英式英文中的「pants」則是內褲。

✅ 如果你會說多種語言，想想有哪些片語無法直接翻譯

機器翻譯系統依賴大型規則資料庫，描述特定片語和成語的翻譯方式，並運用統計方法，從可能的選項中挑選合適的翻譯。這些統計方法會使用大量由人工翻譯成多種語言的作品資料庫，選出最有可能的翻譯。這種技術稱為 <em>統計式機器翻譯</em>. 其中一些方法會使用語言的中介表示法，先將一種語言翻譯成中介語言，再從中介語言翻譯成另一種語言。如此一來，新增語言時只需新增與中介語言之間的翻譯，而不必新增與所有其他語言之間的翻譯。

### 神經機器翻譯

神經機器翻譯運用 AI 的能力進行翻譯，通常使用單一模型翻譯整個句子。這些模型會以大量人工翻譯的資料集訓練，例如網頁、書籍和聯合國文件。

神經機器翻譯模型通常比機器翻譯模型小，因為不需要龐大的片語和成語資料庫。現代提供翻譯功能的 AI 服務通常會混合多種技術，結合統計式機器翻譯和神經機器翻譯。

任何語言配對都無法做到一對一的完美翻譯。不同的翻譯模型會根據訓練資料產生略有差異的結果。翻譯也不一定對稱——將句子從一種語言翻譯成另一種語言，再翻回原本的語言，結果可能會與原句略有不同。

✅ 試試不同的線上翻譯工具，例如 [Bing 翻譯](https://www.bing.com/translator), [Google 翻譯](https://translate.google.com)或 Apple 翻譯 App。比較幾個句子的翻譯版本。也可以試著先用一種工具翻譯，再用另一種工具翻回原文。

## 翻譯服務

有許多 AI 服務可供應用程式使用，以翻譯語音和文字。

### 認知服務語音服務

![語音服務標誌](../../../../../translated_images/zh-TW/azure-speech-logo.a1f08c4befb0159f.webp)

過去幾堂課使用的語音服務具備語音辨識翻譯功能。辨識語音時，你不只能取得相同語言的語音文字，也可以要求取得其他語言的翻譯。

> 💁 這項功能僅適用於語音 SDK，REST API 沒有內建翻譯功能。

### 認知服務翻譯工具服務

![翻譯工具服務標誌](../../../../../translated_images/zh-TW/azure-translator-logo.c6ed3a4a433edfd2.webp)

翻譯工具服務是專用的翻譯服務，可將文字從一種語言翻譯成一種或多種目標語言。除了翻譯之外，它還支援多種額外功能，包括遮蔽不雅用語。你也可以指定特定詞語或句子的翻譯方式，以處理不希望翻譯的詞語，或指定廣為人知的特定譯法。

例如，將句子「I have a Raspberry Pi」翻譯成另一種語言（如法文）時，若句中的 Raspberry Pi 指的是單板電腦，你會希望保留「Raspberry Pi」這個名稱，不要翻譯，譯文應為「J’ai un Raspberry Pi」，而不是「J’ai une pi aux framboises」。

## 建立翻譯工具資源

本課程需要翻譯工具資源。你將使用 REST API 翻譯文字。

### 工作：建立翻譯工具資源

1. 在終端機或命令提示字元中執行以下命令，在你的 `smart-timer` 資源群組中建立翻譯工具資源。

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換成建立資源群組時使用的位置。

1. 取得翻譯工具服務的金鑰：

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    複製其中一個金鑰。

## 在應用程式中透過翻譯支援多種語言

理想情況下，整個應用程式都應盡可能支援多種語言，從語音聆聽、語言理解到語音回應皆然。這需要投入大量工作，因此翻譯服務可以縮短應用程式的交付時間。

![智慧計時器架構：將日文翻譯成英文，以英文處理後再翻譯回日文](../../../../../translated_images/zh-TW/translated-smart-timer.08ac20057fdc5c37.webp)

假設你正在打造一個全程使用英文的智慧計時器，它可以理解英文語音並將語音轉換成文字，以英文執行語言理解、產生英文回應，並以英文語音作答。若要新增日文支援，可以先將日文語音翻譯成英文文字，讓應用程式的核心部分維持不變，再於說出回應前將回應文字翻譯成日文。這樣就能快速新增日文支援，之後也可以進一步提供全程使用日文的支援。

> 💁 依賴機器翻譯的缺點是，不同語言和文化表達相同意思的方式各不相同，因此翻譯結果可能與你預期的表達方式不一致。

機器翻譯也為應用程式和裝置帶來新的可能性，讓它們能在使用者建立內容時即時翻譯。科幻作品中經常出現「通用翻譯器」，這種裝置可以將外星語言翻譯成 (通常) 是美式英文。如果不考慮外星人這部分，這些裝置就不再只是科幻，而是科學事實。現在已有應用程式和裝置結合語音與翻譯服務，即時翻譯口語和書面文字。

其中一個例子是 [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) 手機 App，影片中示範了它的功能：

[![Microsoft Translator 即時翻譯功能實際操作](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 點擊上方圖片觀看影片

想像一下，尤其是在旅行或與不懂其語言的人互動時，若能使用這樣的裝置會有多方便。在機場或醫院提供自動翻譯裝置，將能大幅提升無障礙服務。

✅ 做些研究：市面上有哪些可購買的翻譯物聯網裝置？智慧型裝置是否內建翻譯功能？

> 👽 雖然目前還沒有真正能讓我們與外星人交談的通用翻譯器，但 [Microsoft Translator 確實支援克林貢語](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn)。Qapla’!

## 使用 AI 服務翻譯文字

你可以使用 AI 服務，為智慧計時器新增翻譯功能。

### 工作：使用 AI 服務翻譯文字

依照相關指南，在 IoT 裝置上翻譯文字：

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [單板電腦 - Raspberry Pi](pi-translate-speech.md)
* [單板電腦 - 虛擬裝置](virtual-device-translate-speech.md)

---

## 🚀 挑戰

除了智慧型裝置之外，機器翻譯還能如何造福其他物聯網應用程式？想想翻譯能以哪些方式提供幫助，不只是翻譯口語，也包括文字。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## 複習與自學

* 在以下頁面深入了解機器翻譯： [維基百科上的機器翻譯頁面](https://wikipedia.org/wiki/Machine_translation)
* 在以下頁面深入了解神經機器翻譯： [維基百科上的神經機器翻譯頁面](https://wikipedia.org/wiki/Neural_machine_translation)
* 查看 Microsoft 語音服務支援的語言清單，請參閱 [Microsoft Docs 上的語音服務語言和語音支援文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## 作業

[打造通用翻譯器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->