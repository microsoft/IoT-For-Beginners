# 深入了解 IoT

![本課程的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-2.324b0580d620c25e.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片即可檢視較大的版本。

本課程是以下活動的一部分 [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)舉辦。本課程分為兩段影片：一小時的課程，以及一小時的辦公時間，深入探討課程的部分內容並解答問題。

[![課程 2：深入了解 IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![課程 2：深入了解 IoT－辦公時間](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 按一下上方的圖片即可觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## 簡介

本課程會深入探討上一課介紹的一些概念。

本課程會涵蓋：

* [IoT 應用程式的組成部分](#components-of-an-iot-application)
* [深入了解微控制器](#deeper-dive-into-microcontrollers)
* [深入了解單板電腦](#deeper-dive-into-single-board-computers)

## IoT 應用程式的組成部分

IoT 應用程式的兩個組成部分是 <em>互聯網</em> 和 <em>物件</em>. 讓我們進一步了解這兩個組成部分。

### 物件

![Raspberry Pi 4](../../../../../translated_images/zh-HK/raspberry-pi-4.fd4590d308c3d456.webp)

IoT 的 <strong>物件</strong> 部分是指能夠與物理世界互動的裝置。這些裝置通常是小型、價格低廉的電腦，以低速運作並使用低功耗，例如只有幾 KB RAM 的簡單微控制器 (而個人電腦則有數 GB RAM) 運作速度只有數百 MHz (而個人電腦則以 GHz 運作)，但耗電量有時極低，使用電池便可運作數星期、數月甚至數年。

這些裝置會與物理世界互動，可以使用感應器收集周遭環境的資料，也可以控制輸出或致動器以改變物理環境。智能恆溫器就是典型例子：這種裝置配備溫度感應器、用來設定目標溫度的方式（例如旋鈕或觸控螢幕），以及連接暖氣或冷氣系統的功能；當偵測到的溫度超出所需範圍時，便可啟動該系統。溫度感應器偵測到房間太冷，致動器便會啟動暖氣。

![圖示顯示溫度和旋鈕作為 IoT 裝置的輸入，而暖爐的控制則是輸出](../../../../../translated_images/zh-HK/basic-thermostat.a923217fd1f37e5a.webp)

各式各樣的裝置都可以充當 IoT 裝置，從只負責感測一種事物的專用硬件，到通用裝置，甚至是你的智能手機! 智能手機可以使用感應器偵測周遭環境，並透過致動器與環境互動，例如使用 GPS 感應器偵測你的位置，再透過揚聲器提供前往目的地的導航指示。

✅ 想想你身邊還有哪些系統會讀取感應器資料，並據此作出決定。焗爐的恆溫器就是一個例子。你還能找到其他例子嗎？

### 互聯網

IoT 應用程式的 <strong>互聯網</strong> 部分由應用程式組成，IoT 裝置可連接這些應用程式以傳送和接收資料；此外，其他應用程式也可以處理來自 IoT 裝置的資料，並協助決定要向 IoT 裝置的致動器發出哪些指令。

一種常見的設定方式是讓 IoT 裝置連接至某種雲端服務，由該服務處理安全等事項、接收 IoT 裝置傳來的訊息，以及向裝置傳送訊息。接着，這項雲端服務會連接至其他應用程式，以處理或儲存感應器資料，或結合其他系統的資料來作出決定。

裝置也不一定會透過 WiFi 或有線連線直接連接互聯網。有些裝置會使用網狀網絡，透過 Bluetooth 等技術互相通訊，再經由已連接互聯網的集線器裝置連線。

以智能恆溫器為例，它會透過家居 WiFi 連接至雲端執行的雲端服務，並將溫度資料傳送至該服務，然後寫入某種資料庫，讓住戶可使用手機應用程式查看目前和過往的溫度。雲端中的另一項服務會記錄住戶設定的溫度，並透過雲端服務向 IoT 裝置傳送訊息，指示暖氣系統開啟或關閉。

![圖示顯示溫度和旋鈕作為 IoT 裝置的輸入，IoT 裝置與雲端進行雙向通訊，雲端再與手機進行雙向通訊，而 IoT 裝置的輸出則是控制暖爐](../../../../../translated_images/zh-HK/mobile-controlled-thermostat.4a994010473d8d6a.webp)

更智能的版本可以在雲端使用 AI，結合其他 IoT 裝置所連接的感應器資料（例如偵測哪些房間有人使用的佔用感應器），以及天氣甚至你的日曆等資料，智能地決定如何設定溫度。例如，如果日曆顯示你正在度假，它可以關掉暖氣；也可以根據你使用哪些房間，逐個房間關掉暖氣，並從資料中學習，隨時間推移作出更準確的決定。

![圖示顯示多個溫度感應器和旋鈕作為 IoT 裝置的輸入，IoT 裝置與雲端進行雙向通訊，雲端再與手機、日曆和天氣服務進行雙向通訊，而 IoT 裝置的輸出則是控制暖爐](../../../../../translated_images/zh-HK/smarter-thermostat.a75855f15d2d9e63.webp)

✅ 還有哪些資料可以令連接互聯網的恆溫器更智能？

### 邊緣上的 IoT

雖然 IoT 中的 I 代表 Internet，但這些裝置不一定要連接互聯網。有些情況下，裝置可以連接至「邊緣」裝置，也就是在本地網絡上運作的閘道裝置，讓你無須透過互聯網呼叫便可處理資料。如果資料量很大或互聯網連線速度很慢，這樣做會更快；當無法連接互聯網時，例如在船上，或在災區應對人道危機時，也可以離線運作，並有助保護資料私隱。有些裝置會包含使用雲端工具建立的處理程式碼，並在本機執行，以收集資料和作出回應，無須連接互聯網便可作出決定。

其中一個例子是 Apple HomePod、Amazon Alexa 或 Google Home 等智能家居裝置。這些裝置會使用在雲端訓練的 AI 模型聆聽你的聲音，但模型會在裝置本機執行。當你說出特定字詞或短語時，裝置便會「喚醒」，然後才把你的語音傳送至互聯網處理。裝置會在適當時候停止傳送語音，例如偵測到你停頓時。在喚醒裝置的喚醒詞之前說的所有話，以及裝置停止聆聽後說的所有話，都不會透過互聯網傳送給裝置供應商，因此能夠保護私隱。

✅ 想想還有哪些情況需要保護私隱，因此最好在邊緣而非雲端處理資料。提示：想想配備攝影機或其他影像裝置的 IoT 裝置。

### IoT 安全性

只要連接互聯網，安全性就是重要考量。從前有個笑話說：「IoT 中的 S 代表 Security（安全性）」——但 IoT 裏根本沒有「S」，暗示它並不安全。

IoT 裝置會連接至雲端服務，因此安全程度只及該雲端服務；如果雲端服務允許任何裝置連接，便可能有人傳送惡意資料或發動病毒攻擊。由於 IoT 裝置會與其他裝置互動並控制它們，這可能造成非常實際的後果。例如， [Stuxnet 蠕蟲](https://wikipedia.org/wiki/Stuxnet) 操控離心機中的閥門，破壞離心機。黑客亦曾利用 [安全性不足入侵嬰兒監視器](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) 和其他家居監控裝置。

> 💁 有時 IoT 裝置和邊緣裝置會在完全與互聯網隔離的網絡上運作，以確保資料私隱和安全。這稱為 [實體隔離](https://wikipedia.org/wiki/Air_gap_(networking)).

## 深入了解微控制器

上一課我們介紹了微控制器。現在讓我們深入了解它們。

### CPU

CPU 是微控制器的「大腦」。它是執行程式碼的處理器，可以向任何已連接的裝置傳送資料，並從中接收資料。CPU 可以包含一個或多個核心——本質上就是一個或多個可以協同運作以執行程式碼的 CPU。

CPU 依靠時鐘每秒跳動數百萬或數十億次。每次跳動（或稱週期）都會同步 CPU 可以執行的動作。每次跳動時，CPU 都可以執行程式中的一條指令，例如從外部裝置取得資料，或進行數學運算。這種固定週期能確保所有動作在處理下一條指令前完成。

時鐘週期越快，每秒可處理的指令就越多，因此 CPU 也越快。CPU 的速度以 [赫茲 (Hz)](https://wikipedia.org/wiki/Hertz)計算；這是標準單位，1 Hz 代表每秒一個週期或一次時鐘跳動。

> 🎓 CPU 速度通常以 MHz 或 GHz 表示。1MHz 等於 1 百萬 Hz，1GHz 等於 10 億 Hz。

> 💁 CPU 使用 [取指－解碼－執行週期](https://wikipedia.org/wiki/Instruction_cycle)來執行程式。每次時鐘跳動時，CPU 都會從記憶體中擷取下一條指令、解碼，然後執行，例如使用算術邏輯單元 (ALU) 將兩個數字相加。有些指令需要多次跳動才能完成，因此下一個週期會在指令完成後的下一次跳動才開始。

![取指－解碼－執行週期示意圖：從儲存在 RAM 的程式擷取指令，然後由 CPU 解碼和執行](../../../../../translated_images/zh-HK/fetch-decode-execute.2fd6f150f6280392.webp)

微控制器的時鐘速度遠低於桌上型或手提電腦，甚至低於大多數智能手機。例如，Wio Terminal 的 CPU 以 120MHz 運作，即每秒 120,000,000 個週期。

✅ 一般 PC 或 Mac 都配備多核心 CPU，並以數 GHz 的速度運作，代表每秒跳動數十億次。查一查你的電腦時鐘速度，並比較它比 Wio Terminal 快多少倍。

每個時鐘週期都會消耗電力並產生熱量。跳動越快，耗電越多，產生的熱量也越多。PC 配有散熱器和風扇來散熱，否則幾秒內就會過熱並關機。微控制器通常兩者皆無，因為它們運作時較涼，速度也較慢。PC 使用市電，或使用可維持數小時的大型電池；微控制器使用小型電池便可運作數天、數月甚至數年。微控制器也可以配備以不同速度運作的核心，當 CPU 負載較低時切換至速度較慢、功耗較低的核心，以減少耗電量。

> 💁 有些 PC 和 Mac 也開始採用高速高功耗核心和較慢低功耗核心的組合，並透過切換核心來節省電池電量。例如，最新 Apple 手提電腦中的 M1 晶片可在 4 個效能核心和 4 個效率核心之間切換，視乎執行的工作來優化電池續航力或速度。

✅ 做一些資料搜集：閱讀以下有關 CPU 的資料： [Wikipedia 的 CPU 文章](https://wikipedia.org/wiki/Central_processing_unit)

#### 任務

研究 Wio Terminal。

如果你在這些課程中使用 Wio Terminal，試着找出它的 CPU。找出 <em>硬件概覽</em> 部分，並查看 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 上的內部構造圖片，再試着透過背面的透明塑膠窗口找出 CPU。

### 記憶體

微控制器通常有兩種記憶體：程式記憶體和隨機存取記憶體 (RAM).

程式記憶體是非揮發性的，這表示裝置沒有電源時，寫入其中的內容仍會保留。這種記憶體用來儲存程式碼。

RAM 是程式執行時使用的記憶體，包含程式配置的變數，以及從周邊裝置收集的資料。RAM 是揮發性的；電源中斷時，當中的內容便會遺失，實際上等同重設程式。

> 🎓 程式記憶體用來儲存程式碼，即使沒有電源，內容仍會保留。

> 🎓 RAM 用來執行程式，沒有電源時內容便會重設。

與 CPU 一樣，微控制器的記憶體比 PC 或 Mac 小幾個數量級。一般 PC 可能有 8 Gigabytes (GB) 的 RAM，即 8,000,000,000 bytes，每個 byte 的空間足以儲存一個字母或 0 至 255 的數字。微控制器則只有幾 Kilobytes (KB) 的 RAM，而一 kilobyte 等於 1,000 bytes。上文提到的 Wio Terminal 有 192KB RAM，即 192,000 bytes，比一般 PC 少超過 40,000 倍!

下圖展示 192KB 與 8GB 的相對大小差異——中央的小點代表 192KB。

![192KB 與 8GB 的大小比較——後者大超過 40,000 倍](../../../../../translated_images/zh-HK/ram-comparison.6beb73541b42ac6f.webp)

程式儲存空間也比 PC 小。一般 PC 可能有 500GB 硬碟用來儲存程式，而微控制器可能只有數 Kilobytes，或最多數 Megabytes (MB) 的儲存空間 (1MB 等於 1,000KB，或 1,000,000 bytes)。Wio Terminal 有 4MB 程式儲存空間。

✅ 做點資料搜集：你用來閱讀本文的電腦有多少 RAM 和儲存空間？這與微控制器相比如何？

### 輸入/輸出

微控制器需要輸入和輸出 (I/O) 連接，以便讀取感應器的資料，並向致動器傳送控制訊號。它們通常有多個通用輸入/輸出 (GPIO) 接腳。這些接腳可透過軟件設定為輸入 (即接收訊號)，或輸出 (即傳送訊號).

🧠⬅️ 輸入接腳用來讀取感應器的數值

🧠➡️ 輸出接腳會向致動器傳送指令

✅ 你會在之後的課堂中進一步了解這些內容。

#### 任務

研究 Wio Terminal。

如果你在這些課堂中使用 Wio Terminal，請找出 GPIO 接腳。請查閱 <em>接腳排列圖</em> 部分，位置在 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ，了解各個接腳的用途。Wio Terminal 隨附一張貼紙，可貼在背面標示接腳編號；如果你還未貼上，現在就貼好。

### 實體大小

微控制器通常體積細小，其中最小的型號之一是 [Freescale Kinetis KL03 MCU，小得足以放進高爾夫球表面的凹窩](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/)。單是 PC 的 CPU 尺寸就可能達到 40mm x 40mm，還未計算確保 CPU 可運作多於幾秒而不會過熱所需的散熱器和風扇；這比整個微控制器大得多。Wio Terminal 開發套件包含微控制器、外殼、螢幕，以及各種連接和元件，體積只比沒有散熱器的 Intel i9 CPU 稍大，並且比配有散熱器和風扇的 CPU 小得多!

| 裝置                          | 大小                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio Terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU、散熱器和風扇 | 136mm x 145mm x 103mm |

### 框架和作業系統

由於速度和記憶體容量有限，微控制器不會執行桌面環境所指的作業系統 (OS) 。令電腦運作的作業系統，例如 (Windows、Linux 或 macOS) ，需要大量記憶體和運算能力，才能執行對微控制器來說完全不必要的工作。請記住，微控制器通常會被編程來執行一項或多項非常特定的工作；一般用途電腦（例如 PC 或 Mac）則需要支援使用者介面、播放音樂或電影、提供撰寫文件或程式碼的工具、玩遊戲或瀏覽互聯網。

要在沒有 OS 的情況下為微控制器編程，你需要一些工具，以便按照微控制器可執行的方式建置程式碼，並使用能與任何周邊裝置通訊的 API。每款微控制器各有不同，因此製造商通常會支援標準框架，讓你可以依照標準「配方」建置程式碼，並在任何支援該框架的微控制器上執行。

你也可以使用 OS 為微控制器編程；這類 OS 通常稱為即時作業系統 (RTOS)，因為它們專為即時處理與周邊裝置之間的資料傳送而設計。這些作業系統非常輕巧，並提供以下功能：

* 多線程，讓程式碼可以同時執行多個程式碼區塊，可以使用多個核心，或在單一核心上輪流執行
* 網絡功能，讓你可以安全地透過互聯網通訊
* 圖形使用者介面 (GUI) 元件，用來建立使用者介面 (UI) ，適用於配備螢幕的裝置。

✅ 了解一些不同的 RTOS： [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino 標誌](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) 可能是最受歡迎的微控制器框架，尤其受到學生、業餘愛好者和創客歡迎。Arduino 是結合軟件和硬件的開源電子平台。你可以向 Arduino 官方或其他製造商購買相容的電路板，然後使用 Arduino 框架編寫程式碼。

Arduino 電路板使用 C 或 C++ 編寫程式。使用 C/C++ 可讓程式碼編譯後體積非常小並快速執行，這是微控制器等資源有限裝置所需的特性。Arduino 應用程式的核心稱為 sketch，是以 C/C++ 編寫的程式碼，包含 2 個函式—— `setup` 和 `loop`。電路板啟動時，Arduino 框架程式碼會先執行 `setup` 函式一次，然後反覆執行 `loop` 函式，持續運作直至電源關閉。

你會在 `setup` 函式中編寫設定程式碼，例如連接 WiFi 和雲端服務，或初始化輸入和輸出接腳。接着，loop 程式碼會包含處理程式碼，例如讀取感應器並將數值傳送到雲端。通常你會在每次迴圈中加入延遲；例如，如果你只想每 10 秒傳送一次感應器資料，就可以在迴圈結尾加入 10 秒延遲，讓微控制器進入睡眠狀態以節省電力，然後在需要時於 10 秒後再次執行迴圈。

![Arduino sketch 先執行 setup，然後不斷重複執行 loop](../../../../../translated_images/zh-HK/arduino-sketch.79590cb837ff7a7c.webp)

✅ 這種程式架構稱為 <em>事件迴圈</em> 或 <em>訊息迴圈</em>. 。許多應用程式都在底層使用這種架構，而它也是大部分在 Windows、macOS 或 Linux 等 OS 上執行的桌面應用程式的標準架構。 `loop` 會監聽來自使用者介面元件（例如按鈕）或鍵盤等裝置的訊息，並作出回應。你可以在這篇 [事件迴圈文章](https://wikipedia.org/wiki/Event_loop).

中閱讀更多內容。Arduino 提供標準程式庫，讓你與微控制器及 I/O 接腳互動；底層會以不同方式實作，讓程式可在不同微控制器上執行。例如， [`delay` 函式](https://www.arduino.cc/reference/en/language/functions/time/delay/) 會暫停程式一段指定時間； [`digitalRead` 函式](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) 會讀取指定接腳的數值，無論是 `HIGH` 或 `LOW` 。這些標準程式庫代表，為一款電路板編寫的 Arduino 程式碼可以重新編譯，並在任何其他 Arduino 電路板上執行，前提是接腳相同，而且電路板支援相同功能。

Arduino 亦有大量第三方程式庫，可為你的 Arduino 專案加入額外功能，例如使用感應器和致動器，或連接雲端 IoT 服務。

##### 任務

研究 Wio Terminal。

如果你在這些課堂中使用 Wio Terminal，請重新閱讀你在上一課編寫的程式碼。找出 `setup` 和 `loop` 函式。監察序列輸出，看看 loop 函式是否不斷重複呼叫。嘗試在 `setup` 函式中加入向序列埠輸出的程式碼，並觀察每次重新啟動時，這段程式碼只會呼叫一次。試試使用側面的電源開關重新啟動裝置，看看每次裝置重新啟動時是否都會呼叫這段程式碼。

## 深入了解單板電腦

上一課我們介紹了單板電腦。現在讓我們深入了解它們。

### Raspberry Pi

![Raspberry Pi 標誌](../../../../../translated_images/zh-HK/raspberry-pi-logo.4efaa16605cee054.webp)

這個 [Raspberry Pi Foundation](https://www.raspberrypi.org) 是英國一間於 2009 年成立的慈善機構，旨在推廣電腦科學教育，尤其是在學校層面。為了實現這個使命，他們開發了一款名為 Raspberry Pi 的單板電腦。現時 Raspberry Pi 有 3 種型號：全尺寸版本、體積較小的 Pi Zero，以及可整合到最終 IoT 裝置中的運算模組。

![Raspberry Pi 4](../../../../../translated_images/zh-HK/raspberry-pi-4.fd4590d308c3d456.webp)

最新一代的全尺寸 Raspberry Pi 是 Raspberry Pi 4B。它配備四核心 (4 核心) CPU，時脈為 1.5GHz，並有 2、4 或 8GB RAM、Gigabit Ethernet、WiFi、支援 4k 螢幕的 2 個 HDMI 連接埠、音訊和複合視像輸出連接埠，以及 USB 連接埠 (2 個 USB 2.0、2 個 USB 3.0)、40 個 GPIO 接腳、用於連接 Raspberry Pi 相機模組的相機連接器，以及 SD 卡插槽。所有這些都配置在一塊尺寸為 88mm x 58mm x 19.5mm 的電路板上，並由 3A USB-C 電源供應器供電。售價由 US$35 起，比 PC 或 Mac 便宜得多。

> 💁 此外還有 Pi400 一體式電腦，將 Pi4 整合在鍵盤之中。

![Raspberry Pi Zero](../../../../../translated_images/zh-HK/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero 體積小得多，耗電量也較低。它配備單核心 1GHz CPU、512MB RAM、WiFi (（Zero W 型號）)、單一 HDMI 連接埠、micro-USB 連接埠、40 個 GPIO 接腳、用於連接 Raspberry Pi 相機模組的相機連接器，以及 SD 卡插槽。尺寸為 65mm x 30mm x 5mm，耗電量非常低。Zero 售價為 US$5；配備 WiFi 的 W 版本售價為 US$10.

> 🎓 這兩款裝置的 CPU 都是 ARM 處理器，與大部分 PC 和 Mac 所用的 Intel/AMD x86 或 x64 處理器不同。這些處理器與部分微控制器所用的 CPU 類似，也與幾乎所有流動電話、Microsoft Surface X，以及新款 Apple Silicon Apple Mac 所用的 CPU 類似。

所有 Raspberry Pi 型號都執行稱為 Raspberry Pi OS 的 Debian Linux 版本。它提供不含桌面的精簡版，非常適合不需要螢幕的「無頭」專案；也提供完整版本，配備完整桌面環境、網頁瀏覽器、辦公室應用程式、編程工具和遊戲。由於 OS 是 Debian Linux 的一個版本，你可以安裝任何能在 Debian 上執行，並為 Pi 內的 ARM 處理器編譯的應用程式或工具。

#### 任務

研究 Raspberry Pi。

如果你在這些課堂中使用 Raspberry Pi，請了解電路板上不同硬件元件的資料。

* 你可以在以下頁面找到所用處理器的詳細資料： [Raspberry Pi 硬件說明文件頁面](https://www.raspberrypi.org/documentation/hardware/raspberrypi/)。了解你所使用的 Pi 型號採用哪款處理器。
* 找出 GPIO 接腳。請在以下頁面深入了解： [Raspberry Pi GPIO 說明文件](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md)。使用 [GPIO 接腳用途指南](https://www.raspberrypi.org/documentation/usage/gpio/README.md) ，識別 Pi 上各個接腳。

### 為單板電腦編程

單板電腦是可執行完整 OS 的完整電腦。這代表你可以使用各種編程語言、框架和工具為它們編寫程式；微控制器則不同，它們依賴 Arduino 等框架對電路板的支援。大部分編程語言都有程式庫，可存取 GPIO 接腳，與感應器和致動器收發資料。

✅ 你熟悉哪些編程語言？它們是否支援 Linux？

在 Raspberry Pi 上開發 IoT 應用程式，最常用的編程語言是 Python。為 Pi 設計的硬件生態系統非常龐大，幾乎所有硬件都包含所需程式碼，讓你可以透過 Python 程式庫使用它們。部分生態系統以「帽子」（hat）為基礎，之所以這樣稱呼，是因為它們像帽子一樣安裝在 Pi 上方，並透過大型插座連接到 40 個 GPIO 接腳。這些帽子可提供額外功能，例如螢幕、感應器、遙控車，或讓你透過標準化電線連接感應器的轉接器

### 單板電腦在專業 IoT 部署中的用途

單板電腦不僅用作開發套件，亦用於專業 IoT 部署。它們能提供強大的方式來控制硬件，以及執行複雜工作，例如運行機器學習模型。例如，有一款 [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) 可提供 Raspberry Pi 4 的全部效能，但採用更小巧、成本更低的外形規格，並省略大部分連接埠，專為安裝到自訂硬件而設。

---

## 🚀 挑戰

上一課的挑戰是列出你家中、學校或工作場所盡可能多的 IoT 裝置。對於清單中的每部裝置，你認為它們是以微控制器或單板電腦為核心構建，還是兩者混合使用？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## 複習與自學

* 閱讀 [Arduino 入門指南](https://www.arduino.cc/en/Guide/Introduction) 以進一步了解 Arduino 平台。
* 閱讀 [Raspberry Pi 4 介紹](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) 以進一步了解 Raspberry Pi。
* 深入了解以下文章中的一些概念和縮寫： [Electrical Engineering Journal 中〈CPU、MPU、MCU 和 GPU 到底是甚麼？〉一文](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ 使用這些指南，並參考瀏覽以下 [硬件指南](../../../hardware.md) 中的連結所示的成本，來決定你想使用哪個硬件平台，或者是否寧願使用虛擬裝置。

## 作業

[比較微控制器與單板電腦，並說明兩者的異同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->