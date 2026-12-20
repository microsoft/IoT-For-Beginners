# 深入了解物聯網

![本課程的概念速覽筆記](../../../../../translated_images/zh-MO/lesson-2.324b0580d620c25e.webp)

> 概念速覽筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片以檢視較大的版本。

本課程是以下系列的一部分 [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主辦。本課程分為兩段影片：一小時的課程，以及一小時的辦公時間，深入探討課程的部分內容並回答問題。

[![第 2 課：深入了解物聯網](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![第 2 課：深入了解物聯網－辦公時間](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## 簡介

本課將深入探討上一課介紹的一些概念。

本課將涵蓋：

* [物聯網應用程式的組成部分](#components-of-an-iot-application)
* [深入了解微控制器](#deeper-dive-into-microcontrollers)
* [深入了解單板電腦](#deeper-dive-into-single-board-computers)

## 物聯網應用程式的組成部分

物聯網應用程式的兩個組成部分是 <em>互聯網</em> 和 <em>物件</em>. 讓我們更詳細地看看這兩個組成部分。

### 物件

![Raspberry Pi 4](../../../../../translated_images/zh-MO/raspberry-pi-4.fd4590d308c3d456.webp)

物聯網中的 <strong>物件</strong> 部分指的是能夠與實體世界互動的裝置。這些裝置通常是體積小、價格低廉的電腦，運作速度較慢且耗電量低，例如只有幾千位元組 RAM 的簡單微控制器 (而個人電腦則有數十億位元組) 運作頻率只有數百兆赫 (而個人電腦則以吉赫運作)，但有時耗電量極低，使用電池便可運作數週、數月甚至數年。

這些裝置會與實體世界互動，方法包括使用感測器收集周圍環境的資料，或控制輸出裝置或致動器來改變實體環境。智能恆溫器就是典型例子：這種裝置配備溫度感測器、用來設定理想溫度的方式（例如旋鈕或觸控螢幕），以及連接供暖或冷卻系統的功能；當偵測到的溫度超出理想範圍時，便可啟動該系統。溫度感測器偵測到室內太冷時，致動器便會啟動供暖。

![示意圖顯示溫度和旋鈕作為物聯網裝置的輸入，而控制暖爐則是輸出](../../../../../translated_images/zh-MO/basic-thermostat.a923217fd1f37e5a.webp)

能夠充當物聯網裝置的物件種類繁多，從只負責感測某一項事物的專用硬件，到多用途裝置，甚至是你的智能手機! 智能手機可以使用感測器偵測周圍環境，並使用致動器與環境互動，例如透過 GPS 感測器偵測你的位置，再透過喇叭提供前往目的地的導航指示。

✅ 想想身邊還有哪些系統會讀取感測器資料並據此作出決定。烤箱上的恆溫器就是一個例子。你還能找到其他例子嗎？

### 互聯網

物聯網應用程式中的 <strong>互聯網</strong> 部分由物聯網裝置可連線以傳送和接收資料的應用程式組成，也包括其他能處理物聯網裝置資料，並協助決定要向物聯網裝置的致動器發出甚麼指令的應用程式。

一種常見的架構是使用某種雲端服務，讓物聯網裝置連線；這項雲端服務負責處理安全性等事宜，接收物聯網裝置傳來的訊息，並向裝置傳送訊息。之後，這項雲端服務會連接其他應用程式，以處理或儲存感測器資料，或結合其他系統的資料來作出決定。

裝置也不一定會透過 WiFi 或有線連線直接連接互聯網。有些裝置會使用網狀網絡，透過 Bluetooth 等技術彼此通訊，並經由連接互聯網的集線器裝置連線。

以智能恆溫器為例，它會透過家居 WiFi 連接至雲端執行的雲端服務，並將溫度資料傳送到這項雲端服務；之後，資料會寫入某種資料庫，讓屋主透過手機應用程式查看目前和過往的溫度。雲端中的另一項服務會記錄屋主設定的溫度，並透過雲端服務向物聯網裝置傳送訊息，指示供暖系統開啟或關閉。

![示意圖顯示溫度和旋鈕作為物聯網裝置的輸入，物聯網裝置與雲端進行雙向通訊，而雲端再與手機進行雙向通訊；控制暖爐則是物聯網裝置的輸出](../../../../../translated_images/zh-MO/mobile-controlled-thermostat.4a994010473d8d6a.webp)

更智能的版本可以在雲端使用 AI，並結合其他物聯網裝置連接的感測器資料，例如偵測哪些房間有人使用的佔用感測器，以及天氣甚至你的日曆等資料，以智能方式決定如何設定溫度。例如，若日曆顯示你正在度假，它可以關閉供暖；也可以根據你使用哪些房間，逐個房間關閉供暖，並從資料中學習，隨時間推移作出越來越準確的判斷。

![示意圖顯示多個溫度感測器和旋鈕作為物聯網裝置的輸入，物聯網裝置與雲端進行雙向通訊，而雲端再與手機、日曆和天氣服務進行雙向通訊；控制暖爐則是物聯網裝置的輸出](../../../../../translated_images/zh-MO/smarter-thermostat.a75855f15d2d9e63.webp)

✅ 還有哪些資料可以讓連接互聯網的恆溫器變得更智能？

### 邊緣上的物聯網

雖然物聯網中的 I 代表 Internet，但這些裝置不一定要連接互聯網。在某些情況下，裝置可以連接至「邊緣」裝置，即在本地網絡上運作的閘道裝置，讓你無須透過互聯網呼叫即可處理資料。當資料量龐大或互聯網連線緩慢時，這種方式會更快；在無法連接互聯網的情況下，例如船上或應對人道危機的災區，也能離線運作；此外，亦有助保障資料私隱。有些裝置會載入使用雲端工具建立的處理程式碼，並在本機執行，以收集和回應資料，無須透過互聯網連線來作出決定。

智能家居裝置就是其中一個例子，例如 Apple HomePod、Amazon Alexa 或 Google Home。這些裝置會使用在雲端訓練、但在裝置本機執行的 AI 模型聆聽你的語音。當有人說出特定喚醒字詞或短語時，裝置便會「喚醒」，然後才透過互聯網傳送你的語音以進行處理。當裝置偵測到你說話中途停頓等適當時機，便會停止傳送語音。在喚醒字詞喚醒裝置之前所說的一切，以及裝置停止聆聽後所說的一切，都不會透過互聯網傳送至裝置供應商，因此會受到私隱保障。

✅ 想想還有哪些情況需要保障私隱，因此最好在邊緣而非雲端處理資料。提示：想想配備攝影機或其他影像裝置的物聯網裝置。

### 物聯網安全

只要涉及互聯網連線，安全性便是重要考量。有個老笑話說：「IoT 中的 S 代表 Security（安全性）」——但 IoT 中根本沒有「S」，暗示物聯網並不安全。

物聯網裝置會連接至雲端服務，因此其安全程度取決於該雲端服務的安全程度：如果你的雲端服務允許任何裝置連線，便可能有人傳送惡意資料或發動病毒攻擊。由於物聯網裝置會與其他裝置互動並控制它們，這可能造成非常實際的後果。例如， [Stuxnet 蠕蟲](https://wikipedia.org/wiki/Stuxnet) 操控離心機中的閥門並造成損壞。黑客亦曾利用 [安全性不足的問題入侵嬰兒監視器](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) 以及其他家居監控裝置。

> 💁 有時物聯網裝置和邊緣裝置會在完全隔離於互聯網的網絡上運作，以保障資料私隱和安全。這稱為 [物理隔離](https://wikipedia.org/wiki/Air_gap_(networking)).

## 深入了解微控制器

上一課我們介紹了微控制器。現在讓我們深入了解它們。

### CPU

CPU 是微控制器的「大腦」。它是執行程式碼的處理器，可以向任何已連接的裝置傳送資料，也可以從這些裝置接收資料。CPU 可以包含一個或多個核心，亦即一個或多個可協同運作以執行程式碼的 CPU。

CPU 依靠時鐘每秒跳動數百萬或數十億次。每次跳動（即一個週期）都會同步 CPU 可執行的操作。每次跳動時，CPU 都可以執行程式中的一項指令，例如從外部裝置擷取資料或進行數學運算。這種規律的週期可確保所有操作都在處理下一項指令之前完成。

時鐘週期越快，每秒可處理的指令就越多，因此 CPU 也越快。CPU 速度以 [赫茲 (Hz)](https://wikipedia.org/wiki/Hertz)表示，這是標準單位，1 Hz 代表每秒一個週期或一次時鐘跳動。

> 🎓 CPU 速度通常以 MHz 或 GHz 表示。1MHz 等於 100 萬 Hz，1GHz 等於 10 億 Hz。

> 💁 CPU 使用 [擷取－解碼－執行週期](https://wikipedia.org/wiki/Instruction_cycle)執行程式。每次時鐘跳動時，CPU 都會從記憶體擷取下一項指令、解碼，然後執行，例如使用算術邏輯單元 (ALU) 來加上兩個數字。有些指令需要多次時鐘跳動才能完成，因此下一個週期會在指令完成後的下一次跳動時執行。

![擷取－解碼－執行週期示意圖：擷取步驟從 RAM 中儲存的程式取得指令，然後由 CPU 解碼並執行](../../../../../translated_images/zh-MO/fetch-decode-execute.2fd6f150f6280392.webp)

微控制器的時鐘速度遠低於桌上型或手提電腦，甚至低於大多數智能手機。例如，Wio Terminal 的 CPU 以 120MHz 運作，即每秒 120,000,000 個週期。

✅ 一般 PC 或 Mac 都配備多核心 CPU，並以數個吉赫運作，代表時鐘每秒跳動數十億次。查一查你電腦的時鐘速度，並比較它比 Wio Terminal 快多少倍。

每個時鐘週期都會耗電並產生熱量。跳動越快，耗電量和產生的熱量就越多。PC 配有散熱器和風扇來散熱，否則會在幾秒內過熱並關機。微控制器通常兩者皆無，因為它們運作時溫度較低，速度也較慢。PC 使用市電或大型電池供電，後者可用數小時；微控制器使用小型電池，則可運作數天、數月甚至數年。微控制器亦可配備以不同速度運作的核心；當 CPU 負載較低時，會切換至速度較慢、耗電較低的核心，以減少耗電量。

> 💁 有些 PC 和 Mac 也開始採用相同的配置，結合高速高耗電核心與較慢的低耗電核心，並透過切換核心節省電池電量。例如，最新 Apple 手提電腦中的 M1 晶片可以在 4 個效能核心和 4 個效率核心之間切換，因應執行的工作最佳化電池續航力或速度。

✅ 做一點資料搜集：閱讀 [Wikipedia 上的 CPU 條目](https://wikipedia.org/wiki/Central_processing_unit)

#### 任務

調查 Wio Terminal。

如果你在這些課程中使用 Wio Terminal，試著找出 CPU。找到 <em>硬件概覽</em> 部分，在 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 中查看內部構造圖片，並試著透過背面的透明塑膠窗找出 CPU。

### 記憶體

微控制器通常有兩種類型的記憶體：程式記憶體和隨機存取記憶體 (RAM).

程式記憶體是非揮發性的，亦即裝置沒有電源時，寫入其中的內容仍會保留。這種記憶體用來儲存程式碼。

RAM 是程式執行時使用的記憶體，包含程式配置的變數，以及從周邊裝置收集的資料。RAM 是揮發性的；電源一旦中斷，內容便會遺失，實際上相當於重設程式。

> 🎓 程式記憶體用來儲存程式碼，並會在沒有電源時保留內容。

> 🎓 RAM 用來執行程式，沒有電源時便會重設

與 CPU 一樣，微控制器的記憶體比 PC 或 Mac 小幾個數量級。一般 PC 可能有 8 Gigabytes (GB) RAM，即 8,000,000,000 個位元組，每個位元組足以儲存一個字母或 0 至 255 之間的數字。微控制器的 RAM 可能只有幾 Kilobytes (KB) ，而一個 kilobyte 等於 1,000 個位元組。上文提到的 Wio terminal 配備 192KB RAM，即 192,000 個位元組，比一般 PC 少逾 40,000 倍!

下圖顯示 192KB 與 8GB 的相對大小差異——中央的小點代表 192KB。

![192KB 與 8GB 的大小比較——後者大逾 40,000 倍](../../../../../translated_images/zh-MO/ram-comparison.6beb73541b42ac6f.webp)

程式儲存空間也比 PC 小。一般 PC 可能有一個 500GB 的硬碟用來儲存程式，而微控制器可能只有幾 kilobytes，甚至只有幾 megabytes (MB) 的儲存空間 (1MB 等於 1,000KB，或 1,000,000 個位元組)。Wio terminal 有 4MB 的程式儲存空間。

✅ 做一點資料搜集：你用來閱讀本文的電腦有多少 RAM 和儲存空間？與微控制器相比又如何？

### 輸入/輸出

微控制器需要輸入和輸出 (I/O) 連接埠，用來讀取感應器的資料及向致動器發送控制訊號。它們通常包含多個通用輸入/輸出 (GPIO) 接腳。這些接腳可透過軟件設定為輸入 (即接收訊號)，或輸出 (即發送訊號).

🧠⬅️ 輸入接腳用來讀取感應器的數值

🧠➡️ 輸出接腳向致動器發送指令

✅ 你會在之後的課堂中進一步了解這些內容。

#### 任務

了解 Wio Terminal。

如果你在這些課堂中使用 Wio Terminal，請找出 GPIO 接腳。到 <em>接腳配置圖</em> 部分的 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 了解各接腳的用途。Wio Terminal 隨附一張貼紙，可貼在背面並標示接腳編號；如果你還未貼上，現在就貼好。

### 實體大小

微控制器通常體積細小，最小的型號之一是 [Freescale Kinetis KL03 MCU，小得足以放進高爾夫球的凹窩內](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/)。單是 PC 的 CPU 尺寸就可達 40mm x 40mm，還未計算確保 CPU 可持續運行、不會在數秒後過熱所需的散熱器和風扇；整體尺寸遠大於一個完整的微控制器。配有微控制器、外殼、屏幕及各種連接埠和元件的 Wio terminal 開發套件，大小與裸露的 Intel i9 CPU 相差不大，並且遠小於裝有散熱器和風扇的 CPU!

| 裝置                          | 尺寸                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU、散熱器及風扇 | 136mm x 145mm x 103mm |

### 框架及作業系統

由於速度較慢、記憶體較小，微控制器不會執行作業系統 (OS) （此處指桌面電腦上的作業系統）。讓電腦運作的作業系統 (Windows、Linux 或 macOS) 需要大量記憶體和運算能力，才能執行對微控制器完全沒有必要的工作。請記住，微控制器通常只會被程式設定來執行一項或多項非常特定的工作，與 PC 或 Mac 等通用電腦不同；通用電腦需要支援使用者介面、播放音樂或影片、提供文件或程式碼編寫工具、執行遊戲，或瀏覽互聯網。

要在沒有 OS 的情況下為微控制器編寫程式，你仍需要一些工具，以便使用可與任何周邊裝置通訊的 API，將程式碼建置成微控制器可執行的形式。每款微控制器都不一樣，因此製造商通常會支援標準框架，讓你按照標準的「步驟」建置程式碼，並在任何支援該框架的微控制器上執行。

你也可以使用 OS 為微控制器編寫程式——這類 OS 通常稱為即時作業系統 (RTOS)，因為它們專為即時處理周邊裝置資料的傳送和接收而設計。這些作業系統非常精簡，並提供以下功能：

* 多執行緒，讓程式碼可同時執行多個區塊，可以在多個核心上執行，或在單一核心上輪流執行
* 網絡功能，讓裝置可透過互聯網安全地通訊
* 圖形使用者介面 (GUI) 元件，用來建構使用者介面 (UI) ，適用於配備屏幕的裝置。

✅ 閱讀有關不同 RTOS 的資料： [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino 標誌](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) 是最受歡迎的微控制器框架之一，尤其深受學生、業餘愛好者和創客歡迎。Arduino 是一個結合軟件與硬件的開源電子平台。你可以向 Arduino 本身或其他製造商購買相容於 Arduino 的開發板，然後使用 Arduino 框架編寫程式。

Arduino 開發板使用 C 或 C++ 編寫程式。使用 C/C++ 可讓程式碼編譯後體積非常小並快速執行，這是微控制器等資源受限裝置所需的特點。Arduino 應用程式的核心稱為 sketch，是以 C/C++ 編寫的程式碼，包含兩個函式—— `setup` 和 `loop`。開發板啟動時，Arduino 框架程式碼會先執行一次 `setup` 函式，然後不斷執行 `loop` 函式，持續運作直至關閉電源。

你可以在 `setup` 函式中編寫設定程式碼，例如連接 WiFi 和雲端服務，或初始化輸入和輸出接腳。接着，你可以在 loop 程式碼中加入處理程式碼，例如讀取感應器資料並將數值傳送至雲端。通常你會在每次 loop 中加入延遲；例如，如果你只想每隔 10 秒傳送一次感應器資料，就可以在 loop 結尾加入 10 秒延遲，讓微控制器進入休眠以節省電力，並在 10 秒後按需要再次執行 loop。

![Arduino sketch 先執行 setup，然後不斷重複執行 loop](../../../../../translated_images/zh-MO/arduino-sketch.79590cb837ff7a7c.webp)

✅ 這種程式架構稱為 <em>事件迴圈</em> 或 <em>訊息迴圈</em>. 許多應用程式都在幕後採用這種架構，也是大多數在 Windows、macOS 或 Linux 等 OS 上執行的桌面應用程式所使用的標準架構。 `loop` 會監聽來自使用者介面元件（例如按鈕）或鍵盤等裝置的訊息，並作出回應。你可以在這篇 [事件迴圈文章](https://wikipedia.org/wiki/Event_loop).

中閱讀更多內容。Arduino 提供標準程式庫，讓你可以與微控制器及其 I/O 接腳互動；這些程式庫在幕後採用不同實作方式，以便在不同微控制器上運作。例如， [`delay` 函式](https://www.arduino.cc/reference/en/language/functions/time/delay/) 會暫停程式指定的一段時間； [`digitalRead` 函式](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) 則會讀取指定接腳的 `HIGH` 或 `LOW` 數值，無論程式在哪款開發板上執行皆然。這些標準程式庫代表，為一款開發板編寫的 Arduino 程式碼，只要接腳相同而且開發板支援相同功能，就可以重新編譯後在其他 Arduino 開發板上執行。

Arduino 有龐大的第三方程式庫生態系統，可讓你為 Arduino 專案加入額外功能，例如使用感應器和致動器，或連接雲端 IoT 服務。

##### 任務

了解 Wio Terminal。

如果你在這些課堂中使用 Wio Terminal，請重新閱讀你在上一課編寫的程式碼。找出 `setup` 和 `loop` 函式。監察序列輸出，確認 loop 函式會重複執行。試着在 `setup` 函式中加入向序列埠輸出的程式碼，並觀察每次重新啟動時，這段程式碼只會執行一次。試着使用裝置側面的電源開關重新啟動裝置，確認每次重新啟動時都會執行這段程式碼。

## 深入了解單板電腦

上一課我們介紹了單板電腦。現在讓我們深入了解它們。

### Raspberry Pi

![Raspberry Pi 標誌](../../../../../translated_images/zh-MO/raspberry-pi-logo.4efaa16605cee054.webp)

「 [Raspberry Pi Foundation](https://www.raspberrypi.org) 」是英國一個於 2009 年成立的慈善機構，旨在推廣電腦科學教育，尤其是在學校的教育。作為這項使命的一部分，他們開發了一款名為 Raspberry Pi 的單板電腦。目前 Raspberry Pi 有 3 種型號：全尺寸版本、較小的 Pi Zero，以及可整合到最終 IoT 裝置中的運算模組。

![Raspberry Pi 4](../../../../../translated_images/zh-MO/raspberry-pi-4.fd4590d308c3d456.webp)

最新一代的全尺寸 Raspberry Pi 是 Raspberry Pi 4B，配備四核心 (4 核心) CPU，時脈為 1.5GHz，並有 2、4 或 8GB RAM、Gigabit Ethernet、WiFi、兩個支援 4K 屏幕的 HDMI 連接埠、音訊及複合視頻輸出連接埠、USB 連接埠 (兩個 USB 2.0、兩個 USB 3.0)、40 個 GPIO 接腳、可連接 Raspberry Pi 攝影機模組的攝影機連接器，以及 SD 卡插槽。所有這些都整合在一塊尺寸為 88mm x 58mm x 19.5mm 的電路板上，並由 3A USB-C 電源供應器供電。售價由 US$35 起，比 PC 或 Mac 便宜得多。

> 💁 另外亦有 Pi400 一體式電腦，將 Pi4 整合在鍵盤內。

![Raspberry Pi Zero](../../../../../translated_images/zh-MO/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero 體積小得多，耗電量也較低。它配備單核心 1GHz CPU、512MB RAM、WiFi (（Zero W 型號）)、一個 HDMI 連接埠、一個 micro-USB 連接埠、40 個 GPIO 接腳、可連接 Raspberry Pi 攝影機模組的攝影機連接器，以及 SD 卡插槽。其尺寸為 65mm x 30mm x 5mm，耗電量非常低。Zero 售價為 US$5；具備 WiFi 的 W 版本售價為 US$10.

> 🎓 這兩款裝置的 CPU 都是 ARM 處理器，與大多數 PC 和 Mac 配備的 Intel/或 AMD x86 或 x64 處理器不同。這些處理器與部分微控制器，以及幾乎所有流動電話、Microsoft Surface X 和新款 Apple Silicon Apple Mac 所採用的 CPU 類似。

所有 Raspberry Pi 型號都會執行名為 Raspberry Pi OS 的 Debian Linux 版本。它提供不含桌面的精簡版，非常適合不需要屏幕的「無頭」專案；也提供完整版本，配備完整桌面環境、網頁瀏覽器、辦公室應用程式、編碼工具和遊戲。由於 OS 是 Debian Linux 的一個版本，你可以安裝任何可在 Debian 上執行，並為 Pi 內的 ARM 處理器編譯的應用程式或工具。

#### 任務

了解 Raspberry Pi。

如果你在這些課堂中使用 Raspberry Pi，請閱讀有關電路板上不同硬件元件的資料。

* 你可以在此了解所使用處理器的詳情： [Raspberry Pi 硬件文件頁面](https://www.raspberrypi.org/documentation/hardware/raspberrypi/)。閱讀你所使用的 Pi 型號所採用的處理器資料。
* 找出 GPIO 接腳，並在此閱讀更多相關資料： [Raspberry Pi GPIO 文件](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md)。使用 [GPIO 接腳用途指南](https://www.raspberrypi.org/documentation/usage/gpio/README.md) 找出 Pi 上各個接腳的用途。

### 為單板電腦編寫程式

單板電腦是完整的電腦，會執行完整的 OS。這代表你可以使用各種程式語言、框架和工具為它們編寫程式；微控制器則不同，它們依賴 Arduino 等框架對開發板的支援。大多數程式語言都有程式庫，可存取 GPIO 接腳，以便向感應器和致動器傳送及接收資料。

✅ 你熟悉哪些程式語言？它們是否支援 Linux？

在 Raspberry Pi 上開發 IoT 應用程式，最常用的程式語言是 Python。Pi 擁有龐大的硬件生態系統，幾乎所有硬件都附有相關程式碼，讓你可透過 Python 程式庫使用。有些生態系統以「hat」為基礎——之所以這樣稱呼，是因為它們像帽子一樣裝在 Pi 上方，並透過大型插座連接 40 個 GPIO 接腳。這些 hat 可提供額外功能，例如屏幕、感應器、遙控車，或讓你透過標準化線材插接感應器的轉接器

### 單板電腦在專業 IoT 部署中的應用

單板電腦用於專業物聯網部署，而不只是開發套件。它們可提供強大的硬件控制能力，並執行機器學習模型等複雜工作。例如，有一款 [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) 具備 Raspberry Pi 4 的全部效能，但採用更小巧、價格更低的外形設計，而且省去了大部分連接埠，專為安裝到自訂硬件中而設。

---

## 🚀 挑戰

上一課的挑戰是，盡可能列出家中、學校或工作場所的物聯網裝置。對於清單中的每一種裝置，你認為它們是以微控制器、單板電腦，還是兩者混合構建的？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## 複習及自學

* 閱讀 [Arduino 入門指南](https://www.arduino.cc/en/Guide/Introduction) 以進一步了解 Arduino 平台。
* 閱讀 [Raspberry Pi 4 簡介](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) 以進一步了解 Raspberry Pi。
* 進一步了解 [《CPU、MPU、MCU 和 GPU 到底是甚麼？》一文中的一些概念和縮寫；該文刊於 Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ 使用這些指南，並參考下方連結所列的成本 [硬件指南](../../../hardware.md) 以決定你想使用哪種硬件平台，或是否更想使用虛擬裝置。

## 作業

[比較微控制器與單板電腦的異同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->