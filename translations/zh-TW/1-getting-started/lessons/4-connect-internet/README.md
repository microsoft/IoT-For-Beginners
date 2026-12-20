# 將裝置連線至網際網路

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-4.7344e074ea68fa54.webp)

> 手繪筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可檢視較大的版本。

本課程是 [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 的課程之一，來自 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)。本課程分成兩部影片：一小時的課程，以及一小時的課後討論，深入探討課程中的部分內容並回答問題。

[![第 4 課：將裝置連線至網際網路](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 課：將裝置連線至網際網路－課後討論](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 簡介

「 **I** 」代表 **Internet（網際網路）** ——雲端連線能力與服務，讓 IoT 裝置具備許多功能，從收集連接至裝置的感測器所測得的資料，到傳送訊息來控制致動器。IoT 裝置通常會使用標準通訊協定連線至單一雲端 IoT 服務，而該服務則會連接至 IoT 應用程式的其他部分，從用來根據資料做出智慧決策的 AI 服務，到用於控制或報告的網頁應用程式。

> 🎓 從感測器收集並傳送至雲端的資料稱為遙測資料。

IoT 裝置可以接收來自雲端的訊息。這些訊息通常包含命令，也就是指示裝置執行動作，例如在裝置內部 (重新啟動或更新韌體)，或透過致動器 (例如開啟燈光).

本課程將介紹 IoT 裝置可用來連線至雲端的幾種通訊協定，以及裝置可能傳送或接收的資料類型。你也會實際操作這兩者，為夜燈加入網際網路控制功能，並將 LED 控制邏輯移至本機執行的「伺服器」程式碼中。

本課程將涵蓋：

* [通訊協定](#communication-protocols)
* [訊息佇列遙測傳輸 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遙測資料](#telemetry)
* [命令](#commands)

## 通訊協定

IoT 裝置使用多種常見的通訊協定與網際網路通訊。最常見的通訊協定採用發布/／訂閱訊息傳遞，並透過某種代理程式進行。IoT 裝置會連線至代理程式，發布遙測資料並訂閱命令。雲端服務也會連線至代理程式，訂閱所有遙測訊息，並向特定裝置或裝置群組發布命令。

![IoT 裝置會連線至代理程式，發布遙測資料並訂閱命令。雲端服務則會連線至代理程式，訂閱所有遙測資料，並向特定裝置傳送命令。](../../../../../translated_images/zh-TW/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是 IoT 裝置最常用的通訊協定，本課程將介紹此協定。其他通訊協定包括 AMQP 和 HTTP/HTTPS。

## 訊息佇列遙測傳輸 (MQTT)

[MQTT](http://mqtt.org) 是一種輕量、開放標準的訊息傳遞協定，可在裝置之間傳送訊息。它於 1999 年設計，用於監控輸油管，15 年後由 IBM 發布為開放標準。

MQTT 採用單一代理程式和多個用戶端。所有用戶端都會連線至代理程式，由代理程式將訊息路由至相關用戶端。訊息會透過命名主題進行路由，而不是直接傳送給個別用戶端。用戶端可以向某個主題發布訊息，任何訂閱該主題的用戶端都會收到訊息。

![IoT 裝置在 /遙測主題上發布遙測資料，而雲端服務則訂閱該主題](../../../../../translated_images/zh-TW/mqtt.cbf7f21d9adc3e17.webp)

✅ 做些研究。如果你有大量 IoT 裝置，該如何確保 MQTT 代理程式能處理所有訊息？

### 將 IoT 裝置連線至 MQTT

為夜燈加入網際網路控制功能的第一步，就是將它連線至 MQTT 代理程式。

#### 任務

將裝置連線至 MQTT 代理程式。

在本課程的這個部分，你會將 IoT 夜燈連線至網際網路，以便遠端控制。稍後，你的 IoT 裝置會透過 MQTT 將包含光照程度的遙測訊息傳送至公開的 MQTT 代理程式，接著由你撰寫的伺服器程式碼接收。該程式碼會檢查光照程度，並將命令訊息傳回裝置，指示它開啟或關閉 LED。

這種設定在真實世界中的應用情境，例如在體育場等有大量燈光的場所，先收集多個光線感測器的資料，再決定是否開燈。這樣可以避免因為只有一個感測器被雲或鳥遮住，而其他感測器偵測到足夠光線，卻仍然開燈。

✅ 還有哪些情況需要先評估多個感測器的資料，再傳送命令？

與其在這項作業中處理設定 MQTT 代理程式的複雜程序，你可以使用執行 [Eclipse Mosquitto](https://www.mosquitto.org)的公開測試伺服器。Eclipse Mosquitto 是開放原始碼的 MQTT 代理程式。此測試代理程式可在 [test.mosquitto.org](https://test.mosquitto.org)公開使用，且不需要建立帳戶，因此非常適合用來測試 MQTT 用戶端和伺服器。

> 💁 這個測試代理程式是公開且不安全的。任何人都可能監聽你發布的內容，因此不應用於任何需要保密的資料

![作業流程圖：讀取並檢查光照程度，並控制 LED](../../../../../translated_images/zh-TW/assignment-1-internet-flow.3256feab5f052fd2.webp)

請依照下方相關步驟，將裝置連線至 MQTT 代理程式：

* [Arduino－Wio Terminal](wio-terminal-mqtt.md)
* [單板電腦－Raspberry Pi/虛擬 IoT 裝置](single-board-computer-mqtt.md)

### 深入了解 MQTT

主題可以有階層，用戶端也可以使用萬用字元訂閱不同階層。例如，你可以將溫度遙測訊息傳送至 `/telemetry/temperature` 主題，並將濕度訊息傳送至 `/telemetry/humidity` 主題，然後在雲端應用程式中訂閱 `/telemetry/*` 主題，同時接收溫度和濕度遙測訊息。

訊息可以使用服務品質 (QoS)傳送，這會決定訊息接收的保證程度。

* 至多一次——訊息只會傳送一次，用戶端和代理程式不會採取其他步驟確認是否已送達 (盡力而為).
* 至少一次——傳送端會多次重試傳送訊息，直到收到確認為止 (確認送達).
* 恰好一次——傳送端和接收端會進行兩階段交握，以確保只收到一份訊息 (確保送達).

✅ 哪些情況可能需要使用確保送達的訊息，而不是盡力而為的訊息？

雖然 MQTT 的名稱是 Message Queueing (（訊息佇列）)，但它實際上並不支援訊息佇列。這表示用戶端中斷連線後再重新連線時，不會收到中斷期間傳送的訊息；但若某些訊息已使用 QoS 程序開始處理，則不在此限。訊息可以設定保留旗標。若設定此旗標，MQTT 代理程式就會儲存該主題上最後一則帶有此旗標的訊息，並在日後有用戶端訂閱該主題時傳送給它們。如此一來，用戶端就能隨時取得最新訊息。

MQTT 也支援保持連線功能，可在訊息傳送間隔較長時檢查連線是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供免費的 MQTT 代理程式，可供你自行執行並試用 MQTT；此外也提供公開的 MQTT 代理程式供你測試程式碼，位於 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 連線可以是公開且開放的，也可以使用使用者名稱和密碼或憑證進行加密和保護。

> 💁 MQTT 使用 TCP/IP 通訊，這是與 HTTP 相同的底層網路協定，但使用不同的連接埠。你也可以透過 WebSocket 使用 MQTT，與在瀏覽器中執行的網頁應用程式通訊，或用於防火牆或其他網路規則會封鎖標準 MQTT 連線的情況。

## 遙測資料

「telemetry」（遙測）一詞源自希臘語詞根，意為遠端測量。遙測是收集感測器資料並將資料傳送至雲端的行為。

> 💁 最早的遙測裝置之一於 1874 年在法國發明，能將即時天氣和白朗峰的積雪深度傳送至巴黎。當時尚無無線技術，因此它使用實體線路。

我們回頭看看第 1 課中的智慧型恆溫器範例。

![使用多個房間感測器的網際網路連線恆溫器](../../../../../translated_images/zh-TW/telemetry.21e5d8b97649d2eb.webp)

恆溫器配備溫度感測器以收集遙測資料。它很可能內建一個溫度感測器，也可能透過無線協定連線至多個外部溫度感測器，例如 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它傳送的遙測資料範例如下：

| 名稱 | 值 | 說明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 由恆溫器內建溫度感測器測得的溫度 |
| `livingroom_temperature` | 19°C | 由遠端溫度感測器測得的溫度，該感測器的名稱 `livingroom` 用來辨識所在房間 |
| `bedroom_temperature` | 21°C | 由遠端溫度感測器測得的溫度，該感測器的名稱 `bedroom` 用來辨識所在房間 |

接著，雲端服務可以使用這些遙測資料，決定要傳送哪些命令來控制暖氣。

### 從 IoT 裝置傳送遙測資料

為夜燈加入網際網路控制功能的下一步，是將光照程度遙測資料傳送至 MQTT 代理程式的遙測主題。

#### 任務－從 IoT 裝置傳送遙測資料

將光照程度遙測資料傳送至 MQTT 代理程式。

資料會以 JSON 編碼傳送；JSON 是 JavaScript Object Notation（JavaScript 物件標記法）的縮寫，是一種使用索引/值配對來以文字編碼資料的標準。

✅ 如果你之前沒接觸過 JSON，可以在 [JSON.org 文件](https://www.json.org/).

中進一步了解。請依照下方相關步驟，將遙測資料從裝置傳送至 MQTT 代理程式：

* [Arduino－Wio Terminal](wio-terminal-telemetry.md)
* [單板電腦－Raspberry Pi/虛擬 IoT 裝置](single-board-computer-telemetry.md)

### 從 MQTT 代理程式接收遙測資料

如果沒有任何接收端監聽，傳送遙測資料就沒有意義。光照程度遙測資料需要有接收端監聽並處理資料。這種「伺服器」程式碼通常會部署至雲端服務，做為大型 IoT 應用程式的一部分；但在這裡，你會在自己的電腦上本機執行這段程式碼 (，如果你直接在 Raspberry Pi 上撰寫程式，也可以在 Pi 上執行)。伺服器程式碼是一個 Python 應用程式，會透過 MQTT 監聽包含光照程度的遙測訊息。稍後在本課程中，你會讓它傳回命令訊息，指示裝置開啟或關閉 LED。

✅ 做些研究：如果沒有監聽端，MQTT 訊息會怎麼處理？

#### 安裝 Python 和 VS Code

如果你的本機尚未安裝 Python 和 VS Code，就需要安裝兩者才能撰寫伺服器程式碼。如果你使用虛擬 IoT 裝置或在 Raspberry Pi 上工作，可以略過此步驟，因為應該已經安裝並設定好了。

##### 任務－安裝 Python 和 VS Code

安裝 Python 和 VS Code。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) ，了解如何安裝最新版 Python。

1. 安裝 Visual Studio Code (VS Code)。你將使用這個編輯器以 Python 撰寫虛擬裝置程式碼。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安裝 VS Code。

    > 💁 如果你有偏好的工具，可以自由使用任何 Python IDE 或編輯器來完成這些課程；不過，課程中的操作說明會以使用 VS Code 為準。

1. 安裝 VS Code 的 Pylance 擴充功能。此擴充功能可為 VS Code 提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安裝此擴充功能。

#### 設定 Python 虛擬環境

Python 的強大功能之一，是能夠安裝 [pip 套件](https://pypi.org) ——這些是由其他人撰寫並發布至網際網路的程式碼套件。你可以用一個命令將 pip 套件安裝到電腦上，然後在程式碼中使用該套件。你將使用 pip 安裝一個可透過 MQTT 通訊的套件。

預設情況下，安裝套件後，電腦上的任何位置都可以使用該套件，這可能會造成套件版本問題，例如某個應用程式依賴的套件版本，在你為另一個應用程式安裝新版套件後就無法正常運作。若要避免這個問題，可以使用 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，也就是放在專用資料夾中的 Python 副本；安裝 pip 套件時，套件只會安裝到該資料夾。

##### 工作：設定 Python 虛擬環境

設定 Python 虛擬環境並安裝 MQTT pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並切換至新的目錄：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 接著執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要明確呼叫 `python3` 來建立虛擬環境，以防你的電腦除了 Python 3 之外也安裝了 Python 2 (最新版本)。如果你安裝了 Python 2，呼叫 `python` 會使用 Python 2，而不是 Python 3

1. 啟用虛擬環境：

    * 在 Windows 上：
        * 如果你使用命令提示字元，或透過 Windows Terminal 使用命令提示字元，請執行：

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * 如果你使用 PowerShell，請執行：

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * 在 macOS 或 Linux 上，請執行：

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 這些指令應在你建立虛擬環境時所在的位置執行。你不需要切換到 `.venv` 資料夾中；你應一律在建立虛擬環境時所在的資料夾中，執行啟用指令，以及安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以取得版本：

    ```sh
    python --version
    ```

    輸出結果會類似如下：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 請使用目前仍受支援的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更新版本。如果你的 Python 版本太舊，請安裝受支援的版本，並重新建立此虛擬環境。

1. 執行以下指令，安裝 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)的 pip 套件；這是一個廣受歡迎的 MQTT 程式庫。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    這個 pip 套件只會安裝在虛擬環境中，在虛擬環境之外無法使用。

#### 撰寫伺服器程式碼

現在可以用 Python 撰寫伺服器程式碼。

##### 工作：撰寫伺服器程式碼

撰寫伺服器程式碼。

1. 在終端機或命令列中，於虛擬環境內執行以下指令，建立名為 `app.py`:

    * 在 Windows 上執行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上執行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中開啟目前的資料夾：

    ```sh
    code .
    ```

1. VS Code 啟動時會啟用 Python 虛擬環境。底部狀態列會顯示此資訊：

    ![VS Code 顯示已選取的虛擬環境](../../../../../translated_images/zh-TW/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 啟動時終端機已在執行，該終端機就不會啟用虛擬環境。最簡單的做法是使用 <strong>終止使用中的終端機執行個體</strong> 按鈕終止終端機：

    ![VS Code「終止使用中的終端機執行個體」按鈕](../../../../../translated_images/zh-TW/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. 選取 *終端機 -> 新增終端機，或按下 `` CTRL+` ``，即可啟動新的 VS Code 終端機。新終端機會載入虛擬環境，並在終端機中顯示啟用環境的呼叫指令。虛擬環境名稱 (`.venv`) 也會顯示在提示字元中：

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 開啟 VS Code 檔案總管中的 `app.py` 檔案，並加入以下程式碼：

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    將 `<ID>` 第 6 行的內容替換為你在建立裝置程式碼時使用的唯一 ID。

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 在 VS Code 終端機中執行以下指令，執行 Python 應用程式：

    ```sh
    python app.py
    ```

    應用程式會開始接收 IoT 裝置傳來的訊息。

1. 確認你的裝置正在執行並傳送遙測資料。調整實體或虛擬裝置偵測到的光線亮度。接收到的訊息會列印在終端機中。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight 虛擬環境中的 app.py 檔案必須持續執行，nightlight-server 虛擬環境中的 app.py 檔案才能接收傳送過來的訊息。

> 💁 你可以在 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 資料夾中找到這段程式碼。

### 應該多久傳送一次遙測資料？

遙測資料有一個重要考量：應該多久測量並傳送一次資料？答案是：視情況而定。頻繁測量能讓你更快因應測量值的變化，但也會耗用更多電力、更多頻寬，產生更多資料，並需要更多雲端資源來處理。測量頻率應足夠高，但也不能太頻繁。

對恆溫器來說，每隔幾分鐘測量一次可能就綽綽有餘，因為溫度不會頻繁變化。如果你一天只測量一次，可能會在晴朗的白天，仍因夜間的低溫而為房子加熱；但如果每秒測量一次，就會產生數千筆不必要的重複溫度測量資料，佔用使用者的網際網路速度和頻寬 (這對使用有限流量方案的人來說是個問題)、耗用更多電力（這對電池供電的裝置，例如遠端感測器，可能是個問題），還會增加雲端服務供應商處理及儲存資料的成本。

如果你要監控工廠中的機械設備，而設備故障可能造成災難性損害及數百萬美元的營收損失，那麼每秒測量多次或許是必要的。與其錯過顯示機器需要停機維修、以免故障的遙測資料，不如多耗用一些頻寬。

> 💁 在這種情況下，你可以考慮使用邊緣裝置先處理遙測資料，以降低對網際網路的依賴。

### 連線中斷

網際網路連線可能不可靠，斷線也很常見。遇到這種情況時，IoT 裝置該怎麼做？應該丟棄資料，還是等到連線恢復後再儲存並傳送？答案同樣是：視情況而定。

對恆溫器來說，一旦取得新的溫度測量值，就可以丟棄舊資料。如果現在的溫度是 19°C，暖氣系統可能不在乎 20 分鐘前的溫度是 20.5°C；是否要開啟或關閉暖氣，取決於現在的溫度。

對機械設備而言，你可能會想保留資料，尤其是當資料會用來尋找趨勢時。有些機器學習模型會檢視一段指定時間內的資料，例如 (最近一小時) ，藉此偵測資料串流中的異常資料。這種做法常用於預測性維護，藉由尋找設備可能很快故障的跡象，在故障發生前進行維修或更換。你可能會希望將機器產生的每一筆遙測資料都傳送出去，以便進行異常偵測；因此 IoT 裝置重新連線後，會傳送網際網路中斷期間產生的所有遙測資料。

IoT 裝置設計者也應考慮，在網際網路中斷或因所在位置而失去訊號時，IoT 裝置是否仍可使用。如果智慧型恆溫器因網路中斷而無法將遙測資料傳送到雲端，就應能做出一些有限的判斷來控制暖氣。

[![這輛 Ferrari 因為有人在地下室嘗試升級、而當地沒有行動網路訊號，結果變成了磚塊](../../../../../translated_images/zh-TW/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

若要讓 MQTT 在連線中斷時仍能處理訊息傳遞，裝置和伺服器程式碼必須負責確保訊息能送達（如果有此需求）。例如，可以要求每則傳送的訊息都必須在回覆主題上收到另一則回覆訊息；若未收到，就手動將訊息排入佇列，以便稍後重新傳送。

## 指令

指令是由雲端傳送給裝置的訊息，用來指示裝置執行某項操作。大多數時候，這會透過致動器產生某種輸出；但也可以是對裝置本身下達的指示，例如重新啟動，或收集額外的遙測資料並作為指令的回應傳回。

![連線至網際網路的恆溫器收到開啟暖氣的指令](../../../../../translated_images/zh-TW/commands.d6c06bbbb3a02cce.webp)

恆溫器可能會收到雲端傳來的指令，要求開啟暖氣。雲端服務會根據所有感測器的遙測資料判斷是否應開啟暖氣，並傳送相關指令。

### 向 MQTT 訊息代理程式傳送指令

我們的網際網路控制夜燈接下來要做的步驟，是讓伺服器程式碼將指令傳回 IoT 裝置，根據裝置偵測到的光線亮度控制燈光。

1. 在 VS Code 中開啟伺服器程式碼

1. 在宣告 `client_telemetry_topic` 之後加入以下程式碼行，定義要傳送指令的主題：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函式結尾加入以下程式碼：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    這會將 JSON 訊息傳送至指令主題，並將 `led_on` 設為 true 或 false，取決於光線是否低於 300。如果光線低於 300，就會傳送 true，指示裝置開啟 LED。

1. 像之前一樣執行程式碼

1. 調整實體或虛擬裝置偵測到的光線亮度。接收到的訊息和傳送的指令都會顯示在終端機中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遙測資料和指令各自都透過單一主題傳送。也就是說，多個裝置的遙測資料會出現在同一個遙測主題上，而傳送給多個裝置的指令也會出現在同一個指令主題上。如果你想將指令傳送給特定裝置，可以使用多個主題，並以唯一的裝置 ID 命名，例如 `/commands/device1`, `/commands/device2`。如此一來，裝置就能只接收專屬於自己的訊息。

> 💁 你可以在 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 資料夾中找到這段程式碼。

### 在 IoT 裝置上處理指令

現在伺服器已能傳送指令，你可以在 IoT 裝置上加入程式碼來處理指令並控制 LED。

請依照下方相關步驟，接收來自 MQTT 訊息代理程式的指令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-commands.md)

撰寫並執行這段程式碼後，試著變更光線亮度。觀察伺服器和裝置的輸出，以及光線亮度變化時 LED 的狀態。

### 連線中斷

如果雲端服務需要向離線的 IoT 裝置傳送指令，該怎麼做？答案同樣是：視情況而定。

如果最新的指令會取代先前的指令，那麼先前的指令可能可以忽略。假設雲端服務先傳送開啟暖氣的指令，再傳送關閉暖氣的指令，那麼就可以忽略開啟指令，不必重新傳送。

如果指令必須依序處理，例如先將機械手臂向上移動，再關閉夾具，那麼連線恢復後就必須依序傳送指令。

✅ 如有需要，裝置或伺服器程式碼可以如何確保指令透過 MQTT 一律依序傳送並處理？

---

## 🚀 挑戰

過去三堂課的挑戰，是盡可能列出家中、學校或工作場所中的 IoT 裝置，判斷它們是以微控制器、單板電腦，還是兩者混合為基礎，並思考它們使用了哪些感測器和致動器。

針對這些裝置，思考它們可能會傳送或接收哪些訊息。它們會傳送哪些遙測資料？可能會接收哪些訊息或指令？你認為它們安全嗎？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 複習與自學

閱讀更多 MQTT 相關資訊，請參閱 [MQTT 維基百科頁面](https://wikipedia.org/wiki/MQTT).

試著使用 [Mosquitto](https://www.mosquitto.org) 自行執行 MQTT broker，並從您的 IoT 裝置和伺服器端程式碼連線至該 broker。

> 💁 提示：Mosquitto 預設不允許匿名連線 (（也就是不使用使用者名稱和密碼進行連線）)，而且不允許從執行它的電腦以外的位置連線。
> 您可以使用 [`mosquitto.conf` 設定檔](https://www.mosquitto.org/man/mosquitto-conf-5.html) 透過以下設定來解決：
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 作業

[比較並對照 MQTT 與其他通訊協定](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->