# 深入了解 IoT

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-2.324b0580d620c25e.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點選圖片可檢視較大版本。

本課程是以下系列的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主辦。本課程分為 2 部影片：一堂 1 小時的課程，以及一堂 1 小時的辦公時間，深入探討課程中的部分內容並回答問題。

[![第 2 課：深入了解 IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![第 2 課：深入了解 IoT－辦公時間](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 點選上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## 簡介

本課程將深入探討上一課介紹的一些概念。

本課程將涵蓋：

* [IoT 應用程式的元件](#components-of-an-iot-application)
* [深入了解微控制器](#deeper-dive-into-microcontrollers)
* [深入了解單板電腦](#deeper-dive-into-single-board-computers)

## IoT 應用程式的元件

IoT 應用程式包含兩個元件： <em>網際網路</em> 和 <em>物件</em>. 讓我們更詳細地看看這兩個元件。

### 物件

![Raspberry Pi 4](../../../../../translated_images/zh-TW/raspberry-pi-4.fd4590d308c3d456.webp)

IoT 中的 <strong>物件</strong> 部分指的是能與實體世界互動的裝置。這些裝置通常是小型、低價的電腦，運作速度較慢且耗電量低，例如只有數 KB RAM 的簡易微控制器 (而個人電腦則有數 GB RAM) 運作頻率僅有幾百 MHz (而個人電腦的運作頻率則以 GHz 計)，但有時耗電量極低，可以使用電池運作數週、數月，甚至數年。

這些裝置會與實體世界互動：利用感測器收集周遭環境的資料，或控制輸出裝置或致動器來改變實體環境。智慧型恆溫器就是典型範例：它配備溫度感測器、可用來設定目標溫度的裝置（例如旋鈕或觸控螢幕），以及連接至暖氣或冷氣系統的功能；當偵測到的溫度超出目標範圍時，就能啟動該系統。溫度感測器偵測到室內太冷時，致動器便會啟動暖氣。

![圖示說明溫度感測器和旋鈕如何作為 IoT 裝置的輸入，以及如何以控制暖爐作為輸出](../../../../../translated_images/zh-TW/basic-thermostat.a923217fd1f37e5a.webp)

各式各樣的裝置都能作為 IoT 裝置，從專門感測單一項目的硬體，到一般用途的裝置，甚至是你的智慧型手機! 智慧型手機可以利用感測器偵測周遭環境，並使用致動器與環境互動，例如透過 GPS 感測器偵測你的位置，再用揚聲器提供前往目的地的導航指示。

✅ 想想你周遭有哪些系統會讀取感測器資料，並據此做出決策。例如，烤箱上的恆溫器就是一種。你還能找到其他例子嗎？

### 網際網路

IoT 應用程式中的 <strong>網際網路</strong> 部分包含 IoT 裝置可連線以傳送和接收資料的應用程式，以及其他能處理 IoT 裝置資料，並協助決定要向 IoT 裝置的致動器傳送哪些要求的應用程式。

一種常見的配置是讓 IoT 裝置連線至某種雲端服務，由雲端服務處理安全性等事務、接收 IoT 裝置傳來的訊息，並將訊息傳回裝置。接著，這項雲端服務會連線至其他應用程式，以處理或儲存感測器資料，或結合其他系統的資料來運用感測器資料並做出決策。

裝置也不一定會透過 WiFi 或有線連線直接連上網際網路。有些裝置會使用網狀網路，透過 Bluetooth 等技術彼此通訊，再經由具有網際網路連線的集線器裝置連上網路。

以智慧型恆溫器為例，它會透過家中的 WiFi 連線至雲端執行的服務，並將溫度資料傳送到這項雲端服務，再由服務寫入某種資料庫，讓屋主能透過手機應用程式查看目前和過去的溫度。雲端中的另一項服務會記錄屋主想要的溫度，並透過雲端服務將訊息傳回 IoT 裝置，指示暖氣系統開啟或關閉。

![圖示說明溫度感測器和旋鈕作為 IoT 裝置的輸入，IoT 裝置與雲端進行雙向通訊，雲端再與手機進行雙向通訊，而 IoT 裝置以控制暖爐作為輸出](../../../../../translated_images/zh-TW/mobile-controlled-thermostat.4a994010473d8d6a.webp)

更智慧的版本可以在雲端使用 AI，結合連接至其他 IoT 裝置的感測器資料（例如偵測哪些房間有人使用的佔用感測器），以及天氣甚至你的行事曆等資料，智慧地決定如何設定溫度。例如，如果行事曆顯示你正在度假，它就可以關閉暖氣；也可以依據你使用的房間，逐一關閉各房間的暖氣，並從資料中學習，隨著時間越來越準確。

![圖示說明多個溫度感測器和旋鈕作為 IoT 裝置的輸入，IoT 裝置與雲端進行雙向通訊，雲端再與手機、行事曆和天氣服務進行雙向通訊，而 IoT 裝置以控制暖爐作為輸出](../../../../../translated_images/zh-TW/smarter-thermostat.a75855f15d2d9e63.webp)

✅ 還有哪些資料能讓連網恆溫器變得更智慧？

### 邊緣運算中的 IoT

雖然 IoT 中的 I 代表 Internet（網際網路），但這些裝置不一定要連上網際網路。有時裝置可以連線至「邊緣」裝置，也就是在本機網路上執行的閘道裝置，讓你不必透過網際網路呼叫，就能處理資料。資料量龐大或網際網路連線速度緩慢時，這種方式能加快處理速度；在無法連上網際網路的地方（例如船上，或應對人道危機的災區），也能離線運作，並確保資料隱私。有些裝置會使用雲端工具建立處理程式碼，並在本機執行，以收集和回應資料，不必透過網際網路連線來做出決策。

其中一個例子是智慧家庭裝置，例如 Apple HomePod、Amazon Alexa 或 Google Home。這些裝置會使用以雲端訓練、但在裝置本機執行的 AI 模型聆聽你的語音。當有人說出特定字詞或片語時，裝置就會「喚醒」，只有在這之後才會將你的語音透過網際網路傳送出去處理。當裝置偵測到你說話時停頓等適當時機，就會停止傳送語音。在你說出喚醒詞啟動裝置之前所說的所有內容，以及裝置停止聆聽之後所說的所有內容，都不會透過網際網路傳送給裝置供應商，因此能保有隱私。

✅ 想想還有哪些情境重視隱私，因此最好在邊緣而非雲端處理資料。提示：想想配備攝影機或其他成像裝置的 IoT 裝置。

### IoT 安全性

只要涉及網際網路連線，安全性就是重要的考量。有個老笑話說：「IoT 中的 S 代表安全性（Security）」；但 IoT 裡根本沒有 S，暗示它並不安全。

IoT 裝置會連線至雲端服務，因此安全性只與該雲端服務一樣可靠。如果你的雲端服務允許任何裝置連線，就可能有人傳送惡意資料或發動病毒攻擊。由於 IoT 裝置會與其他裝置互動並加以控制，這可能造成非常實際的後果。例如， [Stuxnet 蠕蟲](https://wikipedia.org/wiki/Stuxnet) 操縱離心機中的閥門，造成離心機損壞。駭客也曾利用 [安全性不足的問題，存取嬰兒監視器](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) 和其他家用監控裝置。

> 💁 有時，IoT 裝置和邊緣裝置會在與網際網路完全隔離的網路上運作，以確保資料隱私和安全。這稱為 [實體隔離](https://wikipedia.org/wiki/Air_gap_(networking)).

## 深入了解微控制器

上一課中，我們介紹了微控制器。現在就來深入了解它們。

### CPU

CPU 是微控制器的「大腦」。它是執行程式碼的處理器，能與任何連接的裝置傳送和接收資料。CPU 可以有一個或多個核心，也就是一個或多個能協同運作以執行程式碼的 CPU。

CPU 依靠時脈，每秒產生數百萬或數十億次訊號。每一次訊號，也就是一個週期，都會同步 CPU 可以執行的動作。每次訊號到來時，CPU 都能執行程式中的一項指令，例如從外部裝置擷取資料或執行數學計算。這種固定週期能確保所有動作在處理下一項指令前完成。

時脈週期越快，每秒能處理的指令就越多，因此 CPU 也越快。CPU 速度以 [赫茲 (Hz)](https://wikipedia.org/wiki/Hertz)為單位，這是標準單位，1 Hz 代表每秒一個週期或時脈訊號。

> 🎓 CPU 速度通常以 MHz 或 GHz 表示。1 MHz 等於 100 萬 Hz，1 GHz 等於 10 億 Hz。

> 💁 CPU 會使用 [擷取－解碼－執行週期](https://wikipedia.org/wiki/Instruction_cycle)來執行程式。每次時脈訊號到來時，CPU 都會從記憶體擷取下一項指令、解碼，然後執行，例如使用算術邏輯單元 (ALU) 將 2 個數字相加。有些指令需要多個時脈週期才能執行完畢，因此下一個週期會在指令完成後的下一次時脈訊號到來時才執行。

![擷取－解碼－執行週期示意圖：先從 RAM 中儲存的程式擷取指令，再由 CPU 解碼並執行](../../../../../translated_images/zh-TW/fetch-decode-execute.2fd6f150f6280392.webp)

微控制器的時脈速度遠低於桌上型或筆記型電腦，甚至低於大多數智慧型手機。例如，Wio Terminal 的 CPU 運作速度為 120 MHz，也就是每秒 120,000,000 個週期。

✅ 一般 PC 或 Mac 的 CPU 都有多個核心，且運作頻率達數 GHz，代表時脈每秒跳動數十億次。查詢你電腦的時脈速度，並比較它比 Wio Terminal 快多少倍。

每個時脈週期都會消耗電力並產生熱能。訊號跳動越快，耗電量越大，產生的熱能也越多。PC 配有散熱片和風扇來散熱，否則會在幾秒內過熱並關機。微控制器通常沒有這些散熱裝置，因為它們運作時溫度較低，速度也較慢。PC 使用市電或大型電池供電，可運作數小時；微控制器使用小型電池，則能運作數天、數月，甚至數年。微控制器也可以有以不同速度運作的核心，在 CPU 負載較低時切換至速度較慢、耗電較低的核心，以降低耗電量。

> 💁 有些 PC 和 Mac 也開始採用相同的配置，混合使用速度快、耗電量高的核心，以及速度較慢、耗電量較低的核心，並透過切換核心來節省電池電量。例如，最新 Apple 筆記型電腦中的 M1 晶片可以在 4 個效能核心和 4 個節能核心之間切換，依據執行中的工作最佳化電池續航力或速度。

✅ 稍微做些研究：閱讀 [Wikipedia 的 CPU 條目](https://wikipedia.org/wiki/Central_processing_unit)

#### 作業

調查 Wio Terminal。

如果你在這些課程中使用 Wio Terminal，試著找出它的 CPU。找到產品頁面上的 <em>硬體概覽</em> 區段，前往 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) 查看內部構造圖片，並試著透過背面的透明塑膠窗找出 CPU。

### 記憶體

微控制器通常有兩種類型的記憶體：程式記憶體和隨機存取記憶體 (RAM).

程式記憶體是非揮發性的，這表示寫入其中的內容在裝置斷電後仍會保留。這種記憶體用來儲存程式碼。

RAM 是程式執行時使用的記憶體，包含程式配置的變數，以及從周邊裝置收集的資料。RAM 是揮發性的；一旦斷電，內容就會遺失，實際上等同於重設程式。

> 🎓 程式記憶體會儲存程式碼，並在斷電後保留內容。

> 🎓 RAM 用來執行程式，斷電後內容就會重設。

與 CPU 一樣，微控制器的記憶體也比 PC 或 Mac 小好幾個數量級。一般的 PC 可能有 8 Gigabytes (GB) 的 RAM，也就是 8,000,000,000 個位元組，每個位元組都足以儲存一個字母或 0 到 255 的數字。微控制器的 RAM 則只有幾 Kilobytes (KB) ，其中一千位元組等於一個千位元組。前面提到的 Wio terminal 有 192KB 的 RAM，也就是 192,000 個位元組，比一般 PC 少了 40,000 多倍!

下圖顯示 192KB 與 8GB 之間的相對大小差異——中央的小點代表 192KB。

![192KB 與 8GB 的大小比較——後者大了 40,000 多倍](../../../../../translated_images/zh-TW/ram-comparison.6beb73541b42ac6f.webp)

程式儲存空間也比 PC 小。一般的 PC 可能有 500GB 硬碟做為程式儲存空間，而微控制器可能只有幾 kilobytes，或最多幾 megabytes (MB) 的儲存空間 (1MB 等於 1,000KB，也就是 1,000,000 個位元組)。Wio terminal 有 4MB 的程式儲存空間。

✅ 稍微查詢一下：你用來閱讀本文的電腦有多少 RAM 和儲存空間？這與微控制器相比如何？

### 輸入/輸出

微控制器需要輸入和輸出 (I/O) 連接埠，以便讀取感測器的資料並向致動器傳送控制訊號。它們通常包含多個通用輸入/輸出 (GPIO) 接腳。這些接腳可透過軟體設定為輸入 (也就是接收訊號)，或是輸出 (也就是傳送訊號).

🧠⬅️ 輸入接腳用來讀取感測器的數值

🧠➡️ 輸出接腳會向致動器傳送指令

✅ 你會在後續課程中進一步了解這個主題。

#### 任務

調查 Wio Terminal。

如果你使用 Wio Terminal 進行這些課程，請找出 GPIO 接腳。前往 <em>接腳配置圖</em> 章節，查看 [Wio Terminal 產品頁面](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ，了解各接腳的用途。Wio Terminal 附有一張貼紙，可貼在背面標示接腳編號；如果你還沒貼，現在就貼上吧。

### 實體尺寸

微控制器通常體積小巧，最小的微控制器之一 [Freescale Kinetis KL03 MCU 小到可以放進高爾夫球的凹洞裡](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/)。PC 的 CPU 本身尺寸就可能達到 40mm x 40mm，還不包括確保 CPU 能運作超過幾秒而不過熱所需的散熱片和風扇；這些都比完整的微控制器大得多。Wio terminal 開發套件包含微控制器、外殼、螢幕，以及各種連接埠和元件，體積只比裸露的 Intel i9 CPU 大一些，遠小於加上散熱片和風扇的 CPU!

| 裝置                          | 尺寸                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU、散熱片和風扇 | 136mm x 145mm x 103mm |

### 框架與作業系統

由於速度和記憶體容量有限，微控制器不會執行桌面環境中的作業系統 (OS) 這個詞在桌面環境中的意思。讓電腦運作的作業系統 (Windows、Linux 或 macOS) 需要大量記憶體和處理能力，才能執行對微控制器而言完全不必要的工作。請記住，微控制器通常會被程式設計來執行一項或多項非常特定的工作，不像 PC 或 Mac 這類通用電腦，需要支援使用者介面、播放音樂或影片、提供撰寫文件或程式碼的工具、執行遊戲，或瀏覽網際網路。

若要在沒有 OS 的情況下為微控制器撰寫程式，你需要一些工具，讓你能以微控制器可執行的方式建置程式碼，並使用可與任何周邊裝置通訊的 API。每種微控制器都不相同，因此製造商通常會支援標準框架，讓你能依照標準的「配方」建置程式碼，並在支援該框架的任何微控制器上執行。

你也可以在 OS 上為微控制器撰寫程式，這類 OS 通常稱為即時作業系統 (RTOS)，因為它們的設計是要即時處理周邊裝置的資料傳送。這些作業系統非常精簡，並提供下列功能：

* 多執行緒，讓程式碼能同時執行多個區塊，可在多個核心上執行，也可在單一核心上輪流執行
* 網路功能，可透過網際網路安全地通訊
* 圖形化使用者介面 (GUI) 元件，用來建構使用者介面 (UI) 適用於有螢幕的裝置。

✅ 閱讀一些不同 RTOS 的資料： [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Arduino 標誌](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) 可能是最受歡迎的微控制器框架，尤其受到學生、業餘愛好者和創客的歡迎。Arduino 是一個結合軟體與硬體的開源電子平台。你可以向 Arduino 官方或其他製造商購買相容於 Arduino 的開發板，然後使用 Arduino 框架撰寫程式碼。

Arduino 開發板使用 C 或 C++ 撰寫程式。使用 C/C++ 可讓程式碼編譯後的體積很小且執行快速，這對微控制器等資源受限的裝置來說很重要。Arduino 應用程式的核心稱為 sketch，是由兩個函式組成的 C/C++ 程式碼—— `setup` 和 `loop`。開發板啟動時，Arduino 框架程式碼會執行 `setup` 函式一次，接著會一再執行 `loop` 函式，持續運作直到電源關閉。

你會在 `setup` 函式中撰寫設定程式碼，例如連線到 WiFi 和雲端服務，或初始化輸入和輸出接腳。接著，你的迴圈程式碼會包含處理程式碼，例如讀取感測器並將數值傳送到雲端。你通常會在每次迴圈中加入延遲，例如，如果你只想每 10 秒傳送一次感測器資料，就可以在迴圈結尾加入 10 秒的延遲，讓微控制器進入休眠以節省電力，並在 10 秒後視需要再次執行迴圈。

![Arduino sketch 先執行 setup，接著不斷重複執行 loop](../../../../../translated_images/zh-TW/arduino-sketch.79590cb837ff7a7c.webp)

✅ 這種程式架構稱為 <em>事件迴圈</em> 或 <em>訊息迴圈</em>. 。許多應用程式在幕後都會使用這種架構，這也是大多數 Windows、macOS 或 Linux 等 OS 上桌面應用程式的標準架構。 `loop` 會監聽來自使用者介面元件（例如按鈕）或鍵盤等裝置的訊息，並對其做出回應。你可以在這篇 [事件迴圈相關文章](https://wikipedia.org/wiki/Event_loop).

中閱讀更多資訊。Arduino 提供標準程式庫，讓你能與微控制器和 I/O 接腳互動；這些程式庫在幕後有不同的實作方式，可在不同的微控制器上執行。例如， [`delay` 函式](https://www.arduino.cc/reference/en/language/functions/time/delay/) 會讓程式暫停指定時間； [`digitalRead` 函式](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) 會讀取指定接腳的 `HIGH` 或 `LOW` 值，無論程式在哪一種開發板上執行都一樣。這些標準程式庫代表，為某一塊開發板撰寫的 Arduino 程式碼可以重新編譯，以在其他 Arduino 開發板上執行，前提是接腳相同，而且開發板支援相同的功能。

Arduino 也有龐大的第三方程式庫生態系，可讓你為 Arduino 專案加入額外功能，例如使用感測器和致動器，或連線至雲端 IoT 服務。

##### 任務

調查 Wio Terminal。

如果你使用 Wio Terminal 進行這些課程，請重新閱讀你在上一課撰寫的程式碼。找出 `setup` 和 `loop` 函式。監看序列輸出，確認 loop 函式會重複呼叫。試著在 `setup` 函式中加入向序列埠寫入資料的程式碼，並觀察這段程式碼是否只會在每次重新啟動時呼叫一次。試著使用側邊的電源開關重新啟動裝置，確認每次裝置重新啟動時都會呼叫這段程式碼。

## 深入了解單板電腦

上一課我們介紹了單板電腦。現在讓我們進一步了解它們。

### Raspberry Pi

![Raspberry Pi 標誌](../../../../../translated_images/zh-TW/raspberry-pi-logo.4efaa16605cee054.webp)

這個 [Raspberry Pi 基金會](https://www.raspberrypi.org) 是英國的一個慈善機構，成立於 2009 年，旨在推廣電腦科學教育，尤其是在學校教育中。為了實踐這項使命，他們開發了一款稱為 Raspberry Pi 的單板電腦。目前 Raspberry Pi 有三種款式：全尺寸版本、較小的 Pi Zero，以及可整合至最終 IoT 裝置中的運算模組。

![Raspberry Pi 4](../../../../../translated_images/zh-TW/raspberry-pi-4.fd4590d308c3d456.webp)

最新一代的全尺寸 Raspberry Pi 是 Raspberry Pi 4B。它配備四核心 (4 核心) CPU，時脈為 1.5GHz，並有 2、4 或 8GB RAM、Gigabit 乙太網路、WiFi、支援 4k 螢幕的 2 個 HDMI 連接埠、音訊與複合視訊輸出連接埠、USB 連接埠 (2 個 USB 2.0、2 個 USB 3.0)、40 個 GPIO 接腳、可連接 Raspberry Pi 相機模組的相機連接器，以及 SD 卡插槽。所有這些元件都裝在一塊尺寸為 88mm x 58mm x 19.5mm 的電路板上，並由 3A USB-C 電源供應器供電。起價為 US$35，比 PC 或 Mac 便宜得多。

> 💁 此外還有 Pi400 一體式電腦，將 Pi4 內建於鍵盤中。

![Raspberry Pi Zero](../../../../../translated_images/zh-TW/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero 體積小得多，耗電量也較低。它配備單核心 1GHz CPU、512MB RAM、WiFi (Zero W 型號)、單一 HDMI 連接埠、micro-USB 連接埠、40 個 GPIO 接腳、可連接 Raspberry Pi 相機模組的相機連接器，以及 SD 卡插槽。它的尺寸為 65mm x 30mm x 5mm，耗電量非常低。Zero 售價為 US$5，具備 WiFi 的 W 版本售價為 US$10.

> 🎓 這兩款產品的 CPU 都是 ARM 處理器，而不是 Intel/或 AMD x86、x64 處理器；後者常見於大多數 PC 和 Mac。這些 ARM 處理器與部分微控制器中的 CPU 類似，也與幾乎所有手機、Microsoft Surface X，以及新款 Apple Silicon 架構 Apple Mac 中的 CPU 類似。

所有款式的 Raspberry Pi 都會執行稱為 Raspberry Pi OS 的 Debian Linux 版本。它提供精簡版，不含桌面環境，非常適合不需要螢幕的「無頭」專案；也提供完整版本，包含完整的桌面環境、網頁瀏覽器、辦公室應用程式、程式設計工具和遊戲。由於這個 OS 是 Debian Linux 的一個版本，你可以安裝任何能在 Debian 上執行且為 Pi 內部 ARM 處理器建置的應用程式或工具。

#### 任務

調查 Raspberry Pi。

如果你使用 Raspberry Pi 進行這些課程，請查閱電路板上不同硬體元件的相關資訊。

* 你可以在以下頁面找到所使用處理器的詳細資訊： [Raspberry Pi 硬體文件頁面](https://www.raspberrypi.org/documentation/hardware/raspberrypi/)。請查閱你所使用的 Pi 型號搭載的處理器相關資訊。
* 找出 GPIO 接腳。你可以在以下文件中進一步了解： [Raspberry Pi GPIO 文件](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md)。使用 [GPIO 接腳用途指南](https://www.raspberrypi.org/documentation/usage/gpio/README.md) 來辨識 Pi 上的不同接腳。

### 為單板電腦撰寫程式

單板電腦是完整的電腦，執行完整的 OS。這表示你可以使用各種程式設計語言、框架和工具為它們撰寫程式；相較之下，微控制器需要依賴 Arduino 等框架提供對開發板的支援。大多數程式設計語言都有程式庫，可存取 GPIO 接腳，以傳送和接收來自感測器與致動器的資料。

✅ 你熟悉哪些程式設計語言？它們是否支援 Linux？

在 Raspberry Pi 上建置 IoT 應用程式，最常見的程式設計語言是 Python。為 Pi 設計的硬體種類非常多，幾乎所有硬體都附有可做為 Python 程式庫使用的相關程式碼。有些生態系以「hat」為基礎——之所以這樣稱呼，是因為它們像帽子一樣安裝在 Pi 上方，並透過大型插座連接到 40 個 GPIO 接腳。這些 hat 可提供額外功能，例如螢幕、感測器、遙控車，或是讓你使用標準化纜線連接感測器的轉接器

### 單板電腦在專業 IoT 部署中的用途

單板電腦不只是開發套件，也用於專業的物聯網部署。它們能有效控制硬體並執行複雜工作，例如執行機器學習模型。舉例來說，有一款 [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) 具備 Raspberry Pi 4 的全部效能，但採用更精巧、價格更低的外型，且省略了大多數連接埠，專為安裝於自訂硬體而設計。

---

## 🚀 挑戰

上一堂課的挑戰是，列出你家中、學校或工作場所裡盡可能多的物聯網裝置。你認為清單中的每個裝置是以微控制器或單板電腦為核心，還是兩者兼有？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## 複習與自學

* 閱讀 [Arduino 入門指南](https://www.arduino.cc/en/Guide/Introduction) 進一步了解 Arduino 平台。
* 閱讀 [Raspberry Pi 4 簡介](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) 進一步了解 Raspberry Pi。
* 深入了解以下文章中的一些概念和縮寫： [《CPU、MPU、MCU 和 GPU 到底是什麼？》—《電機工程期刊》文章](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ 使用這些指南，並參考下方連結中列出的價格， [硬體指南](../../../hardware.md) 決定你想使用哪種硬體平台，或是是否想改用虛擬裝置。

## 作業

[比較並對照微控制器與單板電腦](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->