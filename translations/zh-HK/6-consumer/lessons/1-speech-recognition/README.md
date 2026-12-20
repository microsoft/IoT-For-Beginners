# 使用 IoT 裝置識別語音

![本課的圖文筆記概覽](../../../../../translated_images/zh-HK/lesson-21.e34de51354d6606f.webp)

> 圖文筆記由 [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可檢視較大版本。

這段影片概述 Azure 語音服務，這是本課將會介紹的主題：

[![如何開始使用你的 Cognitive Services Speech 資源，影片來自 Microsoft Azure YouTube 頻道](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## 簡介

'Alexa，設定 12 分鐘計時器'

'Alexa，計時器狀態'

'Alexa，設定一個名為蒸西蘭花的 8 分鐘計時器'

智能裝置愈來愈普及。不只包括 HomePod、Echo 和 Google Home 等智能喇叭，還內置於我們的電話、手錶，甚至燈具和恆溫器之中。

> 💁 我家至少有 19 部裝置配備語音助理，而這只是我知道的數目!

語音控制讓行動不便的人士可以與裝置互動，從而提升無障礙程度。無論是天生沒有手臂等永久性殘障、手臂骨折等暫時性殘障，還是雙手拿滿購物袋或抱着年幼子女，只要可以用聲音而非雙手控制家居，就能帶來更多便利。當你正忙着替嬰兒換尿片，又要應付一個不聽話的幼兒時，大叫「嘿 Siri，關上車房門」可以為生活帶來小小但實際的改善。

語音助理其中一個較常見的用途是設定計時器，尤其是廚房計時器。只需用聲音設定多個計時器，對下廚很有幫助——不用停下來搓麵糰、攪拌湯水，也不用先清理手上的餃子餡料才能使用實體計時器。

在本課中，你會了解如何在 IoT 裝置中加入語音識別功能。你會學習把麥克風用作感應器、如何從連接到 IoT 裝置的麥克風擷取音訊，以及如何運用 AI 將聽到的內容轉換成文字。在這個專案其餘部分，你會製作一個智能廚房計時器，讓你可以用多種語言透過語音設定計時器。

本課會涵蓋：

* [麥克風](#microphones)
* [從 IoT 裝置擷取音訊](#capture-audio-from-your-iot-device)
* [語音轉文字](#speech-to-text)
* [將語音轉換成文字](#convert-speech-to-text)

## 麥克風

麥克風是將聲波轉換成電訊號的模擬感應器。空氣中的振動會令麥克風內的組件產生微小移動，從而令電訊號出現細微變化。這些變化之後會被放大，產生電氣輸出。

### 麥克風類型

麥克風有多種類型：

* 動圈式——動圈式麥克風的振膜上連接着磁鐵，振膜移動時會帶動線圈中的磁鐵，產生電流。這與大多數揚聲器的原理相反：揚聲器利用電流令線圈中的磁鐵移動，再帶動振膜產生聲音。這表示揚聲器可以用作動圈式麥克風，而動圈式麥克風也可以用作揚聲器。在對講機等裝置中，使用者會在聆聽和說話之間切換，而不會同時進行，因此同一部裝置可以兼作揚聲器和麥克風。

    動圈式麥克風毋須電源即可運作，電訊號完全由麥克風本身產生。

    ![Patti Smith 對着 Shure SM58 麥克風唱歌 (動圈式心形指向) 麥克風](../../../../../translated_images/zh-HK/dynamic-mic.8babac890a2d80df.webp)

* 鋁帶式——鋁帶式麥克風與動圈式麥克風相似，不過它使用金屬鋁帶而非振膜。鋁帶在磁場中移動時會產生電流。與動圈式麥克風一樣，鋁帶式麥克風毋須電源即可運作。

    ![美國演員 Edmund Lowe 站在電台麥克風前 (標示為 (NBC) Blue Network)，手持劇本，1942 年](../../../../../translated_images/zh-HK/ribbon-mic.eacc8e092c7441ca.webp)

<em> 電容式——電容式麥克風有一片薄金屬振膜和一塊固定的金屬背板。電流會施加到兩者上；當振膜振動時，兩塊板之間的靜電荷會改變，從而產生訊號。電容式麥克風需要電源才能運作，這種電源稱為 </em>幻象電源*.

    ![AKG Acoustics 的 C451B 小振膜電容式麥克風](../../../images/condenser-mic.jpg)

* MEMS——微機電系統麥克風（Microelectromechanical systems microphones），即 MEMS，是設於晶片上的麥克風。它們在矽晶片上刻有對壓力敏感的振膜，運作方式與電容式麥克風相似。這類麥克風體積可以非常細小，並可整合到電路中。

    ![電路板上的 MEMS 麥克風](../../../../../translated_images/zh-HK/mems-microphone.80574019e1f5e4d9.webp)

    在上方圖片中，標示為 **LEFT** 的晶片就是 MEMS 麥克風，其微小振膜的闊度不足一毫米。

✅ 做些資料搜集：看看你身邊有哪些麥克風，例如電腦、電話、耳機或其他裝置內的麥克風。它們屬於哪種類型？

### 數碼音訊

音訊是承載極精細資訊的模擬訊號。要將這個訊號轉換成數碼訊號，就要每秒對音訊取樣數千次。

> 🎓 取樣是將音訊訊號轉換成數碼值，以表示訊號在某個時間點的狀態。

![顯示訊號的折線圖，並以固定間隔標示離散點](../../../../../translated_images/zh-HK/sampling.6f4fadb3f2d9dfe7.webp)

數碼音訊使用脈衝編碼調變（Pulse Code Modulation，PCM）取樣。PCM 會讀取訊號的電壓，然後按照指定的位元大小，選取最接近該電壓的離散值。

> 💁 你可以把 PCM 想像成感應器版的脈衝寬度調變（pulse width modulation，PWM） (PWM 曾在 [入門專案第 3 課](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation))中介紹過。PCM 會將模擬訊號轉換成數碼訊號，而 PWM 則會將數碼訊號轉換成模擬訊號。

例如，大多數串流音樂服務都提供 16 位元或 24 位元音訊。這表示它們會將電壓轉換成可存入 16 位元整數或 24 位元整數的數值。16 位元音訊的數值範圍為 -32,768 至 32,767；24 位元音訊的範圍則為 −8,388,608 至 8,388,607。位元數愈多，取樣就愈接近我們耳朵實際聽到的聲音。

> 💁 你可能聽過 8 位元音訊，通常稱為 LoFi。這種音訊只用 8 個位元取樣，因此數值範圍為 -128 至 127。由於硬件限制，早期電腦音訊只有 8 位元，因此這種音訊常見於復古遊戲。

這些取樣每秒會進行數千次，取樣率以 KHz 為單位表示 (每秒數千次讀數)。串流音樂服務的大部分音訊都使用 48KHz，但有些「無損」音訊的取樣率可達 96KHz，甚至 192KHz。取樣率愈高，音訊就愈接近原始音訊，但提升到某個程度後便不再如此。人類是否能分辨高於 48KHz 的差異，仍有爭議。

✅ 做些資料搜集：如果你使用串流音樂服務，它採用甚麼取樣率和位元深度？如果你使用 CD，CD 音訊的取樣率和位元深度又是多少？

音訊資料有多種不同格式。你可能聽過 mp3 檔案——這種音訊資料經過壓縮，體積較小而不會損失音質。未壓縮音訊通常會以 WAV 檔案儲存；這種檔案有 44 個位元組的標頭資料，後面接着原始音訊資料。標頭包含取樣率等資訊 (例如 16KHz 的 16000) 和取樣大小 (16 代表 16 位元)，以及聲道數目。標頭之後，WAV 檔案便會包含原始音訊資料。

> 🎓 聲道是指構成音訊的不同音訊串流數目。例如，包含左聲道和右聲道的立體聲音訊會有 2 個聲道。家庭影院系統的 7.1 環迴立體聲則會有 8 個聲道。

### 音訊資料大小

音訊資料的體積相當大。例如，以 16 位元、16KHz 擷取未壓縮音訊 (這是語音轉文字模型的適用速率)每秒音訊會佔用 32KB 資料：

* 16 位元即每個樣本 2 個位元組 (1 個位元組等於 8 個位元).
* 16KHz 即每秒 16,000 個樣本。
* 16,000 x 2 個位元組 = 每秒 32,000 個位元組。

這看起來只佔用少量資料，但如果你使用記憶體有限的微控制器，這可能已經很多。例如，Wio Terminal 只有 192KB 記憶體，而且還要用來儲存程式碼和變數。即使你的程式碼非常小，也無法擷取超過 5 秒的音訊。

微控制器可以使用額外儲存空間，例如 SD 卡或快閃記憶體。製作可擷取音訊的 IoT 裝置時，你不但要確保有額外儲存空間，程式碼也要將麥克風擷取的音訊直接寫入該儲存空間；傳送到雲端時，則要從儲存空間串流至網絡請求。這樣就可以避免因嘗試一次把整段音訊資料放進記憶體而耗盡記憶體。

## 從 IoT 裝置擷取音訊

你的 IoT 裝置可以連接麥克風來擷取音訊，以便之後轉換成文字。裝置亦可以連接揚聲器來輸出音訊。在之後的課堂中，揚聲器會用來提供音訊回饋，但現在先設定好揚聲器，有助測試麥克風。

### 工作——設定麥克風和揚聲器

按照相關指南，為你的 IoT 裝置設定麥克風和揚聲器：

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [單板電腦 - Raspberry Pi](pi-microphone.md)
* [單板電腦 - 虛擬裝置](virtual-device-microphone.md)

### 工作——擷取音訊

按照相關指南，在你的 IoT 裝置上擷取音訊：

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [單板電腦 - Raspberry Pi](pi-audio.md)
* [單板電腦 - 虛擬裝置](virtual-device-audio.md)

## 語音轉文字

語音轉文字（亦稱語音識別）是運用 AI 將音訊訊號中的詞語轉換成文字。

### 語音識別模型

要將語音轉換成文字，音訊訊號中的樣本會先組合起來，再輸入以循環神經網絡為基礎的機器學習模型 (RNN)。這類機器學習模型可以利用先前的資料，對新輸入的資料作出判斷。例如，RNN 可能會把一組音訊樣本識別為「Hel」這個聲音；收到另一組它認為是「lo」的樣本時，就可以把它與先前的聲音組合起來，判斷「Hello」是有效詞語，並選擇它作為結果。

機器學習模型每次都只接受相同大小的資料。你在之前課堂中製作的圖像分類器會將圖像調整為固定大小，再進行處理。語音模型也一樣，必須處理固定大小的音訊片段。語音模型必須能夠結合多個預測結果，才能得出答案，並分辨「Hi」和「Highway」，或「flock」和「floccinaucinihilipilification」。

語音模型也已經先進到足以理解語境，並能在處理更多聲音時修正識別出的詞語。例如，如果你說「I went to the shops to get two bananas and an apple too」，當中有三個發音相同但拼法不同的詞語：to、two 和 too。語音模型能理解語境，並使用正確的拼法。

> 💁 有些語音服務可進行自訂，令它們在工廠等嘈雜環境中，或處理化學品名稱等特定行業詞語時有更佳表現。這些自訂功能透過提供音訊樣本和文字稿來訓練，並使用遷移學習；原理與你在之前課堂中只用少量圖像訓練圖像分類器相同。

### 私隱

在消費者 IoT 裝置中使用語音轉文字時，私隱極為重要。這些裝置會持續聆聽音訊，因此作為消費者，你不會希望自己說的所有內容都被傳送到雲端並轉換成文字。這不但會佔用大量互聯網頻寬，也會嚴重影響私隱，尤其是有些智能裝置製造商會隨機挑選音訊，交由 [人手核對生成的文字，以協助改善模型](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

你只希望智能裝置在使用時才將音訊傳送到雲端處理，而不是在它聽到家居音訊時就傳送；這些音訊可能包括私人會議或親密互動。大多數智能裝置的運作方式，是使用 <em>喚醒詞</em>, 這是一句關鍵詞組，例如「Alexa」、「嘿 Siri」或「OK Google」，裝置聽到後便會「醒來」，並聆聽你說的內容，直到偵測到你說話中斷，表示你已經說完為止。

> 🎓 喚醒詞偵測亦稱為 <em>關鍵詞偵測</em> 或 *關鍵詞識別。*.

這些喚醒詞會在裝置上偵測，而非在雲端。這些智能裝置內置小型 AI 模型，會在裝置上運行並聆聽喚醒詞；偵測到喚醒詞後，便會開始將音訊串流至雲端進行辨識。這些模型用途非常專門，只會聆聽喚醒詞。

> 💁 一些科技公司正為裝置加入更多私隱保障，並在裝置上進行部分語音轉文字處理。Apple 宣佈，作為 2021 年 iOS 和 macOS 更新的一部分，將支援在裝置上進行語音轉文字處理，並能夠在無需使用雲端的情況下處理許多要求。這要歸功於裝置內強大的處理器，能夠運行 ML 模型。

✅ 你認為將傳送到雲端的音訊儲存起來，會帶來哪些私隱和道德影響？這些音訊應否儲存？如果應該，又應如何儲存？你認為為執法目的使用錄音，是否值得以犧牲私隱作交換？

喚醒詞偵測通常會使用一種稱為 TinyML 的技術，即轉換 ML 模型，令它們能夠在微控制器上運行。這些模型體積小，運行時耗電量亦很低。

為免訓練和使用喚醒詞模型的過程過於複雜，你在本課程中製作的智能計時器會使用按鈕來啟動語音辨識。

> 💁 如果你想嘗試建立可在 Wio Terminal 或 Raspberry Pi 上運行的喚醒詞偵測模型，請參閱這個 [Edge Impulse 的語音回應教學](https://docs.edgeimpulse.com/docs/responding-to-your-voice)。如果你想用電腦進行這項工作，可以試試 Microsoft 文件上的 [Custom Keyword 入門快速指南](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## 將語音轉換為文字

![Speech services 標誌](../../../../../translated_images/zh-HK/azure-speech-logo.a1f08c4befb0159f.webp)

就像之前的專案中使用的圖像分類一樣，也有預先建置的 AI 服務，可以將語音音訊檔案轉換為文字。其中一項服務是 Speech Service，它是 Cognitive Services 的一部分。Cognitive Services 是一系列可在應用程式中使用的預先建置 AI 服務。

### 任務 - 設定語音 AI 資源

1. 為此專案建立一個名為 `smart-timer`

1. 資源群組。使用以下命令建立免費的語音資源：

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    將 `<location>` 替換為你建立資源群組時使用的位置。

1. 你需要 API 金鑰，才能從程式碼存取語音資源。執行以下命令以取得金鑰：

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    複製其中一個金鑰。

### 任務 - 將語音轉換為文字

按照相關指南，在你的 IoT 裝置上將語音轉換為文字：

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [單板電腦 - Raspberry Pi](pi-speech-to-text.md)
* [單板電腦 - 虛擬裝置](virtual-device-speech-to-text.md)

---

## 🚀 挑戰

語音辨識已經發展多年，並且持續改進。研究現時的功能，並比較這些功能隨時間的演變，包括機器轉錄的準確度與人類相比如何。

你認為語音辨識的未來會是怎樣？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## 複習與自學

* 閱讀有關不同麥克風類型及其運作方式的文章，請參閱 [Musician's HQ 上〈動圈式與電容式麥克風有何分別〉一文](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* 在以下網址進一步了解 Cognitive Services 語音服務： [Microsoft Docs 上的語音服務文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* 閱讀以下有關關鍵詞偵測的資料： [Microsoft Docs 上的關鍵詞識別文件](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## 作業

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->