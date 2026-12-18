# 將您的裝置連線至網際網路

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-4.7344e074ea68fa54.webp)

> 手繪筆記作者： [Nitya Narasimhan](https://github.com/nitya)。點擊圖片可查看較大版本。

本課程是以下系列的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主辦。本課程分為兩部影片：一小時的課程，以及一小時的辦公時間，深入探討課程內容並回答問題。

[![第 4 課：將您的裝置連線至網際網路](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 課：將您的裝置連線至網際網路－辦公時間](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 簡介

IoT 中的 **I** 代表 **Internet（網際網路）** －雲端連線與服務，讓 IoT 裝置具備許多功能，從收集連接至裝置的感測器所測得的數值，到傳送訊息以控制致動器。IoT 裝置通常會使用標準通訊協定連線至單一雲端 IoT 服務，而該服務則會連接至 IoT 應用程式的其他部分，從根據資料做出智慧決策的 AI 服務，到用於控制或產生報告的網頁應用程式。

> 🎓 從感測器收集並傳送至雲端的資料稱為遙測資料。

IoT 裝置可以接收來自雲端的訊息。這些訊息通常包含命令，也就是要執行某個動作的指示，例如在裝置內部 (例如重新啟動或更新韌體)，或是透過致動器 (例如開啟燈具).

本課程將介紹 IoT 裝置可用來連線至雲端的部分通訊協定，以及裝置可能傳送或接收的資料類型。您也會親自操作兩者，為您的夜燈新增網際網路控制功能，並將 LED 控制邏輯移至本機執行的「伺服器」程式碼。

本課程將涵蓋：

* [通訊協定](#communication-protocols)
* [訊息佇列遙測傳輸 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遙測資料](#telemetry)
* [命令](#commands)

## 通訊協定

IoT 裝置會使用多種常見的通訊協定與網際網路通訊。最常見的協定採用以訊息代理程式為基礎的發佈/訂閱式訊息傳遞。IoT 裝置會連線至代理程式，發佈遙測資料並訂閱命令。雲端服務也會連線至代理程式，訂閱所有遙測訊息，並將命令發佈給特定裝置或裝置群組。

![IoT 裝置會連線至代理程式，發佈遙測資料並訂閱命令。雲端服務會連線至代理程式，訂閱所有遙測資料，並將命令傳送給特定裝置。](../../../../../translated_images/zh-TW/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是 IoT 裝置最常用的通訊協定，也是本課程的主題。其他協定包括 AMQP 和 HTTP/HTTPS。

## 訊息佇列遙測傳輸 (MQTT)

[MQTT](http://mqtt.org) 是一種輕量、開放標準的訊息傳遞協定，可在裝置之間傳送訊息。它於 1999 年設計，用於監控輸油管線；15 年後由 IBM 以開放標準的形式發布。

MQTT 採用單一代理程式和多個用戶端。所有用戶端都會連線至代理程式，再由代理程式將訊息轉送給相關用戶端。訊息會透過命名主題轉送，而不是直接傳送給個別用戶端。用戶端可以向某個主題發佈訊息，任何訂閱該主題的用戶端都會收到訊息。

![IoT 裝置將遙測資料發佈至 /遙測主題，而雲端服務則訂閱該主題](../../../../../translated_images/zh-TW/mqtt.cbf7f21d9adc3e17.webp)

✅ 做一些研究。如果您有大量 IoT 裝置，要如何確保 MQTT 代理程式能處理所有訊息？

### 將您的 IoT 裝置連線至 MQTT

為夜燈新增網際網路控制功能的第一步，是將它連線至 MQTT 代理程式。

#### 任務

將您的裝置連線至 MQTT 代理程式。

在本部分課程中，您會將 IoT 夜燈連線至網際網路，以便遠端控制。本課程稍後會讓您的 IoT 裝置透過 MQTT，將光照度遙測訊息傳送至公用 MQTT 代理程式；您撰寫的伺服器程式碼會接收這些訊息。程式碼會檢查光照度，並將命令訊息傳回裝置，指示它開啟或關閉 LED。

這種設定在真實世界中的應用案例，可以是在決定是否開燈之前，先收集多個光線感測器的資料，例如在體育場等有大量燈具的地方。這樣可避免因為只有一個感測器被雲或鳥遮住，而其他感測器偵測到的光線仍足夠時，就開啟燈具。

✅ 還有哪些情況需要先評估多個感測器的資料，才能傳送命令？

您不必在此作業中處理設定 MQTT 代理程式的複雜步驟，而是可以使用執行 [Eclipse Mosquitto](https://www.mosquitto.org)的公用測試伺服器。這個測試代理程式是開放原始碼的 MQTT 代理程式，可在 [test.mosquitto.org](https://test.mosquitto.org)公開使用，而且不需要建立帳戶，是測試 MQTT 用戶端和伺服器的好工具。

> 💁 這個測試代理程式是公開且不安全的。任何人都可能監聽您發佈的內容，因此不應用於任何需要保密的資料

![作業流程圖，顯示如何讀取並檢查光照度，以及控制 LED](../../../../../translated_images/zh-TW/assignment-1-internet-flow.3256feab5f052fd2.webp)

請依照下方相關步驟，將您的裝置連線至 MQTT 代理程式：

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-mqtt.md)

### 深入了解 MQTT

主題可以有階層，用戶端可以使用萬用字元訂閱階層中的不同層級。例如，您可以將溫度遙測訊息傳送至 `/telemetry/temperature` 主題，並將濕度訊息傳送至；接著在雲端應用程式中訂閱 `/telemetry/humidity` 主題，以接收溫度和濕度遙測訊息。 `/telemetry/*` 。

訊息可以設定服務品質 (QoS)，用來決定訊息送達的保證程度。

* 至多一次－訊息只會傳送一次，用戶端和代理程式不會採取其他步驟來確認訊息已送達 (盡力而為).
* 至少一次－傳送端會多次重試傳送訊息，直到收到確認為止 (確認送達).
* 恰好一次－傳送端和接收端會進行兩階段交握，以確保只收到一份訊息 (確保送達).

✅ 在哪些情況下，可能需要確保訊息送達，而不是採用盡力而為的傳送方式？

雖然 MQTT 名稱中的 Message Queueing（訊息佇列） (是 MQTT 的縮寫來源)，但它實際上不支援訊息佇列。這表示用戶端中斷連線後再重新連線時，不會收到中斷期間傳送的訊息，除非它已透過 QoS 程序開始處理那些訊息。訊息可以設定保留旗標。若設定此旗標，MQTT 代理程式便會儲存此主題上最後傳送的訊息，並在日後有用戶端訂閱該主題時傳送給它們。如此一來，用戶端就能隨時取得最新訊息。

MQTT 也支援保持連線功能，可在訊息傳送間隔較長時檢查連線是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供免費的 MQTT 代理程式，您可以自行執行來試用 MQTT；此外也提供公用 MQTT 代理程式供您測試程式碼，架設於 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 連線可以是公開且開放的，也可以使用使用者名稱和密碼或憑證進行加密與保護。

> 💁 MQTT 使用 TCP/IP 通訊，與 HTTP 使用相同的底層網路協定，但連接埠不同。您也可以透過 WebSocket 使用 MQTT，與在瀏覽器中執行的網頁應用程式通訊；或者在防火牆或其他網路規則會封鎖標準 MQTT 連線時使用。

## 遙測資料

Telemetry（遙測）一詞源自希臘語詞根，意指遠端測量。遙測是從感測器收集資料並將資料傳送至雲端的行為。

> 💁 最早的遙測裝置之一於 1874 年在法國發明，可將勃朗峰的即時天氣和積雪深度傳送至巴黎。當時尚無無線技術，因此使用實體線路傳輸。

讓我們回顧第 1 課中的智慧型恆溫器範例。

![使用多個房間感測器的網際網路連線恆溫器](../../../../../translated_images/zh-TW/telemetry.21e5d8b97649d2eb.webp)

恆溫器會使用溫度感測器收集遙測資料。它很可能內建一個溫度感測器，也可能透過無線協定連接多個外部溫度感測器，例如 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它可能傳送的遙測資料範例如下：

| 名稱 | 值 | 說明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 由恆溫器內建的溫度感測器測得的溫度 |
| `livingroom_temperature` | 19°C | 由遠端溫度感測器測得的溫度；該感測器的名稱已設定為 `livingroom` 用來識別所在的房間 |
| `bedroom_temperature` | 21°C | 由遠端溫度感測器測得的溫度；該感測器的名稱已設定為 `bedroom` 用來識別所在的房間 |

接著，雲端服務可以使用這些遙測資料，決定要傳送哪些命令來控制暖氣。

### 從您的 IoT 裝置傳送遙測資料

為夜燈新增網際網路控制功能的下一步，是將光照度遙測資料傳送至 MQTT 代理程式的遙測主題。

#### 任務－從您的 IoT 裝置傳送遙測資料

將光照度遙測資料傳送至 MQTT 代理程式。

資料會以 JSON 編碼；JSON 是 JavaScript Object Notation（JavaScript 物件表示法）的縮寫，是一種使用索引鍵/值配對，以文字編碼資料的標準。

✅ 如果您不熟悉 JSON，可以參閱 [JSON.org 說明文件](https://www.json.org/).

，進一步了解。

* [請依照下方相關步驟，將遙測資料從您的裝置傳送至 MQTT 代理程式：](wio-terminal-telemetry.md)
* [Arduino - Wio Terminal/單板電腦 - Raspberry Pi](single-board-computer-telemetry.md)

### 虛擬 IoT 裝置

從 MQTT 代理程式接收遙測資料 (如果另一端沒有任何裝置接收遙測資料，傳送資料就沒有意義。光照度遙測資料需要有接收端來處理。這種「伺服器」程式碼，就是您在較大型的 IoT 應用程式中會部署到雲端服務的程式碼；不過在這裡，您會在自己的電腦上本機執行)如果您直接在 Raspberry Pi 上編寫程式，也可以在 Pi 上執行

。伺服器程式碼是一個 Python 應用程式，會透過 MQTT 接收包含光照度的遙測訊息。本課程稍後會讓它回覆命令訊息，指示 LED 開啟或關閉。

#### ✅ 做一些研究：如果沒有接收端，MQTT 訊息會發生什麼情況？

安裝 Python 和 VS Code

##### 如果您的本機尚未安裝 Python 和 VS Code，就需要安裝兩者，才能編寫伺服器程式碼。如果您使用虛擬 IoT 裝置，或是在 Raspberry Pi 上作業，則可以略過此步驟，因為應該已經安裝並設定好這些工具。

任務－安裝 Python 和 VS Code

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) ，了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。您將使用此編輯器以 Python 撰寫虛擬裝置程式碼。請參閱 [VS Code 說明文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安裝 VS Code。

    > 💁 如果您有偏好的工具，也可以使用任何 Python IDE 或編輯器來完成這些課程；不過課程中的操作說明將以 VS Code 為準。

1. 安裝 VS Code 的 Pylance 擴充功能。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能說明文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安裝此擴充功能。

#### 設定 Python 虛擬環境

Python 的強大功能之一，是能夠安裝 [pip 套件](https://pypi.org) －這些是其他人撰寫並發布至網際網路的程式碼套件。您只需一個命令，就能在電腦上安裝 pip 套件，然後在程式碼中使用該套件。接下來您會使用 pip 安裝一個用於 MQTT 通訊的套件。

依預設，安裝套件後，整台電腦上的所有位置都能使用它；這可能會造成套件版本問題，例如某個應用程式依賴的套件版本，可能會因為你為另一個應用程式安裝新版本而無法運作。若要解決這個問題，可以使用一個 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，也就是放在專用資料夾中的 Python 副本；安裝 pip 套件時，套件只會安裝到該資料夾。

##### 任務 - 設定 Python 虛擬環境

設定 Python 虛擬環境並安裝 MQTT pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，建立並切換至新的目錄：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 接著執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你必須明確呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外也安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 會使用 Python 2，而不是 Python 3

1. 啟用虛擬環境：

    * 在 Windows 上：
        * 如果你使用命令提示字元，或 Windows Terminal 中的命令提示字元，請執行：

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

    > 💁 這些指令應在你建立虛擬環境時所在的相同位置執行。你不需要切換到 `.venv` 資料夾中；你應一律在建立虛擬環境時所在的資料夾中執行啟用指令，以及安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行建立虛擬環境時所使用的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出結果會類似以下內容：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 請使用目前仍受支援的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更新版本。如果你的 Python 版本太舊，請安裝受支援的版本，並重新建立此虛擬環境。

1. 執行以下指令，安裝 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)的 pip 套件；這是一個熱門的 MQTT 程式庫。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 套件只會安裝在虛擬環境中，在虛擬環境之外無法使用。

#### 撰寫伺服器程式碼

現在可以用 Python 撰寫伺服器程式碼。

##### 任務 - 撰寫伺服器程式碼

撰寫伺服器程式碼。

1. 在終端機或命令列中，於虛擬環境內執行以下指令，建立名為 `app.py`:

    * 的 Python 檔案：

        ```cmd
        type nul > app.py
        ```

    * 在 Windows 上執行：

        ```cmd
        touch app.py
        ```

1. 在 macOS 或 Linux 上執行：

    ```sh
    code .
    ```

1. 在 VS Code 中開啟目前的資料夾：

    ![VS Code 啟動時，會啟用 Python 虛擬環境。底部狀態列會顯示此資訊：](../../../../../translated_images/zh-TW/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code 顯示所選的虛擬環境 **如果 VS Code 啟動時 VS Code 終端機已在執行，該終端機就不會啟用虛擬環境。最簡單的做法是使用** 終止作用中的終端機執行個體

    ![按鈕來關閉終端機：](../../../../../translated_images/zh-TW/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. VS Code「終止作用中的終端機執行個體」按鈕 *選取「終端機 -」> 新增終端機」，或按下 `` CTRL+` ``。新的終端機會載入虛擬環境，並在終端機中顯示啟用環境的呼叫指令。虛擬環境的名稱 (`.venv`) 也會顯示在提示字元中：

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 在 VS Code 檔案總管中開啟 `app.py` 檔案，並加入以下程式碼：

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

    將第 6 行的 `<ID>` 替換為你建立裝置程式碼時使用的唯一 ID。

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 在 VS Code 終端機中執行以下指令，執行 Python 應用程式：

    ```sh
    python app.py
    ```

    應用程式會開始接收 IoT 裝置傳來的訊息。

1. 確認裝置正在執行並傳送遙測訊息。調整實體或虛擬裝置偵測到的光線亮度。收到的訊息會印出在終端機中。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight 虛擬環境中的 app.py 檔案必須保持執行，nightlight-server 虛擬環境中的 app.py 檔案才能接收傳送過來的訊息。

> 💁 你可以在 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 資料夾中找到這段程式碼。

### 遙測應該多久傳送一次？

遙測有一項重要考量：應該多久測量並傳送一次資料？答案是：視情況而定。頻繁測量可以更快回應測量值的變化，但會消耗更多電力和頻寬、產生更多資料，也需要更多雲端資源來處理。測量頻率要足夠高，但也不能太頻繁。

對恆溫器來說，每隔幾分鐘測量一次可能已經綽綽有餘，因為溫度不會常常變化。如果一天只測量一次，你可能會在晴朗的白天，仍因夜間的低溫而加熱房屋；但如果每秒測量一次，就會產生數千筆不必要的重複溫度測量資料，佔用使用者的網際網路速度和頻寬 (這對頻寬方案有限的使用者來說是個問題)，消耗更多電力（這對電池供電的裝置，例如遠端感測器來說，可能是個問題），並增加供應商處理及儲存資料所需的雲端運算資源成本。

如果你要監控工廠中的機械設備，而設備故障可能造成災難性損害和數百萬美元的營收損失，那麼每秒測量多次可能是必要的。寧可浪費頻寬，也不要錯過顯示機器需要停止並維修、以免故障的遙測資料。

> 💁 在這種情況下，你可以考慮使用邊緣裝置先處理遙測資料，以減少對網際網路的依賴。

### 連線中斷

網際網路連線可能不穩定，且經常中斷。在這種情況下，IoT 裝置應該怎麼做？要丟棄資料，還是先儲存資料，等連線恢復後再傳送？答案一樣是：視情況而定。

對恆溫器來說，可能只要取得新的溫度測量值，就可以丟棄舊資料。如果現在的溫度是 19°C，加熱系統不在乎 20 分鐘前的溫度是 20.5°C；現在的溫度才會決定是否應該開啟或關閉暖氣。

對機械設備來說，你可能會想保留資料，尤其是在需要用資料找出趨勢時。有些機器學習模型可以檢視一段指定期間內的資料 (例如最近一小時) ，從資料串流中偵測異常資料。這種做法常用於預測性維護，藉由尋找設備可能即將故障的跡象，在故障發生前進行修理或更換。你可能會希望傳送機器產生的所有遙測資料，以便進行異常偵測；因此，IoT 裝置重新連線後，就會傳送網際網路中斷期間產生的所有遙測資料。

IoT 裝置設計者也應考量，當網際網路中斷或因位置而失去訊號時，IoT 裝置是否仍能使用。如果智慧恆溫器因網路中斷而無法將遙測資料傳送到雲端，仍應能做出一些有限的決策來控制暖氣。

[![這輛法拉利因有人在地下室、沒有手機訊號的地方嘗試升級而變成磚塊](../../../../../translated_images/zh-TW/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

若要讓 MQTT 在連線中斷時仍能處理訊息，裝置和伺服器程式碼必須負責確保訊息在必要時能夠送達。例如，可以要求每則傳送的訊息都必須透過回覆主題上的其他訊息取得回覆；如果沒有收到回覆，就手動將訊息排入佇列，以便稍後重新傳送。

## 命令

命令是由雲端傳送給裝置、指示裝置執行某項動作的訊息。大多數時候，這會透過致動器產生某種輸出；但命令也可能是給裝置本身的指示，例如重新啟動，或收集額外的遙測資料並將其作為命令的回應傳回。

![連上網際網路的恆溫器收到開啟暖氣的命令](../../../../../translated_images/zh-TW/commands.d6c06bbbb3a02cce.webp)

恆溫器可能會收到雲端傳來的開啟暖氣命令。雲端服務會根據所有感測器的遙測資料，判斷是否應該開啟暖氣，然後傳送相應的命令。

### 將命令傳送至 MQTT Broker

我們的網際網路控制夜燈，下一步是讓伺服器程式碼根據 IoT 裝置偵測到的光線亮度，傳送命令回裝置以控制燈光。

1. 在 VS Code 中開啟伺服器程式碼

1. 在 `client_telemetry_topic` 的宣告之後加入以下程式碼行，定義要傳送命令的主題：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函式的結尾加入以下程式碼：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    這會將 JSON 訊息傳送至命令主題，其值為 `led_on` ；如果光線亮度小於 300，值就會是 true，否則為 false。如果光線亮度小於 300，就會傳送 true，指示裝置開啟 LED。

1. 像之前一樣執行程式碼

1. 調整實體或虛擬裝置偵測到的光線亮度。收到的訊息和傳送的命令都會顯示在終端機中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遙測資料和命令各自透過單一主題傳送。這表示來自多個裝置的遙測資料會出現在同一個遙測主題上，而傳送給多個裝置的命令也會出現在同一個命令主題上。如果你想將命令傳送給特定裝置，可以使用多個主題，並以唯一的裝置 ID 命名，例如 `/commands/device1`, `/commands/device2`。如此一來，裝置就能只接收專門傳給自己的訊息。

> 💁 你可以在 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 資料夾中找到這段程式碼。

### 在 IoT 裝置上處理命令

現在伺服器已開始傳送命令，你可以在 IoT 裝置上加入程式碼來處理命令並控制 LED。

按照下方適用的步驟，接收來自 MQTT Broker 的命令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-commands.md)

撰寫並執行這段程式碼後，試著調整光線亮度。觀察伺服器和裝置的輸出，也觀察調整光線亮度時 LED 的變化。

### 連線中斷

如果雲端服務需要向離線的 IoT 裝置傳送命令，應該怎麼做？答案一樣是：視情況而定。

如果最新的命令會取代先前的命令，就可能可以忽略先前的命令。如果雲端服務先傳送開啟暖氣的命令，接著又傳送關閉暖氣的命令，就可以忽略開啟暖氣的命令，不必重新傳送。

如果命令必須依序處理，例如先向上移動機械手臂，再關閉夾爪，那麼連線恢復後就必須依序傳送這些命令。

✅ 如有需要，裝置或伺服器程式碼可以如何確保命令一律透過 MQTT 按順序傳送和處理？

---

## 🚀 挑戰

在過去三堂課的挑戰中，你要盡可能列出家中、學校或工作場所中的 IoT 裝置，並判斷它們是以微控制器、單板電腦為核心，還是兩者兼具；也要思考它們使用了哪些感測器和致動器。

針對這些裝置，思考它們可能會傳送或接收哪些訊息。它們會傳送哪些遙測資料？可能會接收哪些訊息或命令？你認為它們安全嗎？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 複習與自學

閱讀更多 MQTT 相關資訊，請參閱 [MQTT 維基百科頁面](https://wikipedia.org/wiki/MQTT).

試著使用以下工具自行執行 MQTT broker： [Mosquitto](https://www.mosquitto.org) 並從 IoT 裝置和伺服器程式碼連線到它。

> 💁 提示：Mosquitto 預設不允許匿名連線 (也就是不使用使用者名稱和密碼進行連線)，而且不允許從執行它的電腦以外的地方連線。
> 你可以透過一個 [`mosquitto.conf` 設定檔](https://www.mosquitto.org/man/mosquitto-conf-5.html) 來解決這個問題，內容如下：
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 作業

[比較 MQTT 與其他通訊協定的異同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->