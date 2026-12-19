# 設定計時器並提供語音回饋

![本課程的手繪筆記總覽](../../../../../translated_images/zh-TW/lesson-23.f38483e1d4df4828.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點選圖片可查看較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## 簡介

智慧助理並非單向通訊裝置。你對它們說話，它們會回應：

「Alexa，設定 3 分鐘計時器」

「好的，已為你設定 3 分鐘計時器」

在前兩堂課中，你學會了如何將語音轉成文字，再從文字中擷取設定計時器的要求。在本課程中，你將學會如何在 IoT 裝置上設定計時器，以語音回覆使用者確認已設定計時器，並在計時結束時通知使用者。

本課程將涵蓋：

* [文字轉語音](#text-to-speech)
* [設定計時器](#set-the-timer)
* [將文字轉為語音](#convert-text-to-speech)

## 文字轉語音

顧名思義，文字轉語音就是將文字轉換成包含文字內容的音訊，也就是以語音唸出文字。基本原理是將文字中的詞語拆解成各自的聲音， (稱為音素)，再將這些聲音的音訊串接起來；音訊可以是預先錄製的，也可以由 AI 模型生成。

![典型文字轉語音系統的三個階段](../../../../../translated_images/zh-TW/tts-overview.193843cf3f5ee09f.webp)

文字轉語音系統通常包含 3 個階段：

* 文字分析
* 語言分析
* 波形生成

### 文字分析

文字分析會處理輸入的文字，並將其轉換成可用來生成語音的詞語。例如，若要轉換「Hello world」，不需要進行文字分析，這兩個詞可以直接轉成語音。但若輸入「1234」，就可能需要視情境轉換成「One thousand, two hundred thirty four」（一千兩百三十四）或「One, two, three, four」（一、二、三、四）。若是「I have 1234 apples」（我有 1234 顆蘋果），就會轉成「One thousand, two hundred thirty four」；但若是「The child counted 1234」（孩子數到了 1234），則會轉成「One, two, three, four」。

產生的詞語不只會因語言而異，也會因該語言使用的地區而異。例如，在美式英文中，120 會說成「One hundred twenty」；在英式英文中則會說成「One hundred and twenty」，在百位數後加上「and」。

✅ 其他需要進行文字分析的例子包括「in」可作為 inch（英吋）的簡寫，而「st」可作為 saint（聖人）和 street（街道）的簡寫。想想看，你的語言中還有哪些詞語在缺乏上下文時會有歧義？

詞語確定後，就會送交語言分析。

### 語言分析

語言分析會將詞語拆解成音素。音素不只取決於使用的字母，也取決於詞語中的其他字母。例如，在英文中，「car」和「care」中的「a」發音不同。英文有 26 個字母，卻有 44 個不同的音素；其中有些音素由不同字母共用，例如「circle」和「serpent」開頭使用相同的音素。

✅ 做點研究：你的語言有哪些音素？

詞語轉換成音素後，還需要加入額外資料來支援語調，依據上下文調整語氣或音長。例如，在英文中，音高上揚可以將陳述句轉換成問句；最後一個詞音高提高，就表示這是一個問題。

例如，句子「You have an apple」是陳述句，表示你有一顆蘋果。如果句尾音高上揚，並在「apple」一詞上提高音調，就會變成問句「You have an apple?」，詢問你是否有一顆蘋果。語言分析需要根據句尾的問號來決定提高音調。

音素生成後，就可以送交波形生成階段，產生音訊輸出。

### 波形生成

早期電子文字轉語音系統會為每個音素使用單一音訊錄音，因此產生的聲音非常單調，聽起來像機器人。語言分析會產生音素，接著從聲音資料庫中載入這些音素，並將它們串接起來形成音訊。

✅ 做點研究：找一些早期語音合成系統的音訊錄音，並與現代語音合成技術比較，例如智慧助理使用的技術。

較新的波形生成技術會使用以深度學習建構的 ML 模型 (也就是以大型神經網路模仿大腦神經元運作方式) 來產生更自然、幾乎與真人無法區別的聲音。

> 💁 有些 ML 模型可以透過遷移學習重新訓練，讓聲音聽起來像真人。這表示將聲音用作安全驗證方式已不再可靠，儘管銀行愈來愈常嘗試這麼做，因為只要有人取得你幾分鐘的錄音，就能冒充你。

這些大型 ML 模型正接受訓練，以結合全部三個步驟，打造端對端語音合成器。

## 設定計時器

若要設定計時器，IoT 裝置需要呼叫你使用無伺服器程式碼建立的 REST 端點，再使用傳回的秒數設定計時器。

### 任務 - 呼叫無伺服器函式取得計時時間

請依照適用的指南，從 IoT 裝置呼叫 REST 端點，並設定所需時間的計時器：

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-set-timer.md)

## 將文字轉為語音

你用來將語音轉成文字的相同語音服務，也可以將文字轉回語音，並透過 IoT 裝置上的喇叭播放。要轉換的文字會連同所需音訊的類型一併傳送給語音服務， (例如取樣率)，然後服務會傳回包含音訊的二進位資料。

傳送此要求時，使用的是 <em>語音合成標記語言</em> (SSML)，這是一種以 XML 為基礎、用於語音合成應用程式的標記語言。它不只定義要轉換的文字，也定義文字的語言和使用的語音，還能用來指定部分或所有詞語的速度、音量和音高。

例如，這段 SSML 定義了將文字「Your 3 minute 5 second time has been set」轉成語音的要求，並使用一種名為 `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 大多數文字轉語音系統都提供多種語言的語音，並搭配相應的口音，例如帶有英格蘭口音的英式英文語音，以及帶有紐西蘭口音的紐西蘭英文語音。

### 任務 - 將文字轉為語音

依照適用的指南，使用 IoT 裝置將文字轉為語音：

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [單板電腦 - Raspberry Pi](pi-text-to-speech.md)
* [單板電腦 - 虛擬裝置](virtual-device-text-to-speech.md)

---

## 🚀 挑戰

SSML 可以改變詞語的唸法，例如強調特定詞語、加入停頓或改變音高。試著從 IoT 裝置傳送不同的 SSML，並比較輸出結果。你可以在以下文件中進一步了解 SSML，包括如何改變詞語的唸法： [語音合成標記語言 (SSML) 全球資訊網協會制定的 1.1 版規格](https://www.w3.org/TR/speech-synthesis11/).

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## 複習與自學

* 在以下頁面閱讀更多關於語音合成的內容： [維基百科上的語音合成頁面](https://wikipedia.org/wiki/Speech_synthesis)
* 在以下文章閱讀更多關於犯罪分子如何利用語音合成行竊的內容： [BBC 新聞報導「假聲音助網路罪犯竊取現金」](https://www.bbc.com/news/technology-48908736)
* 在以下文章了解更多關於合成聲音版本對配音員造成的風險： [Vice 文章「這起 TikTok 訴訟凸顯 AI 如何剝削配音員」](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## 作業

[取消計時器](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->