# 將你的裝置連接至互聯網

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-4.7344e074ea68fa54.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可檢視較大的版本。

本課程是以下活動的一部分 [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)主辦。本課程分為兩段影片：一小時的課程，以及一小時的辦公時間，深入探討課程的部分內容並解答問題。

[![第 4 課：將你的裝置連接至互聯網](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 課：將你的裝置連接至互聯網 — 辦公時間](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 簡介

IoT 中的 **I** 代表 <strong>互聯網</strong> ——雲端連線和服務讓 IoT 裝置能夠實現許多功能，從收集連接至裝置的感應器所測得的數值，到傳送訊息以控制執行器。IoT 裝置通常會使用標準通訊協定連接至單一雲端 IoT 服務，而該服務則會連接至 IoT 應用程式的其他部分，例如用於根據資料作出明智決策的 AI 服務，以及用於控制或報告的網頁應用程式。

> 🎓 從感應器收集並傳送至雲端的資料稱為遙測資料。

IoT 裝置可以接收來自雲端的訊息。這些訊息通常包含命令，即執行某項操作的指示，可以在裝置內部執行 (例如重新啟動或更新韌體)，亦可以使用執行器執行 (例如開燈).

本課程會介紹 IoT 裝置可用來連接雲端的部分通訊協定，以及它們可能傳送或接收的資料類型。你亦會親自實踐這些內容，為你的夜燈加入互聯網控制功能，並將 LED 控制邏輯移至本機執行的「伺服器」程式碼。

本課程將涵蓋：

* [通訊協定](#communication-protocols)
* [訊息佇列遙測傳輸 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遙測資料](#telemetry)
* [命令](#commands)

## 通訊協定

IoT 裝置會使用多種常見的通訊協定與互聯網通訊。最常見的協定以發佈/／訂閱訊息為基礎，並透過某種代理程式傳遞。IoT 裝置會連接至代理程式，發佈遙測資料並訂閱命令。雲端服務亦會連接至代理程式，訂閱所有遙測訊息，並向特定裝置或裝置群組發佈命令。

![IoT 裝置會連接至代理程式，發佈遙測資料並訂閱命令。雲端服務會連接至代理程式，訂閱所有遙測資料，並向特定裝置傳送命令。](../../../../../translated_images/zh-MO/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是 IoT 裝置最常用的通訊協定，本課程會介紹此協定。其他協定包括 AMQP 和 HTTP/HTTPS。

## 訊息佇列遙測傳輸 (MQTT)

[MQTT](http://mqtt.org) 是一種輕量、開放標準的訊息傳輸協定，可在裝置之間傳送訊息。此協定於 1999 年設計，最初用於監察輸油管道，15 年後由 IBM 公開為開放標準。

MQTT 使用單一代理程式和多個用戶端。所有用戶端都會連接至代理程式，而代理程式會將訊息路由至相關用戶端。訊息會按具名主題進行路由，而非直接傳送至個別用戶端。用戶端可以向某個主題發佈訊息，任何訂閱該主題的用戶端都會收到訊息。

![在遙測主題上發佈遙測資料的 IoT 裝置，以及訂閱該主題的 /雲端服務](../../../../../translated_images/zh-MO/mqtt.cbf7f21d9adc3e17.webp)

✅ 做些資料搜集。如果你有大量 IoT 裝置，如何確保 MQTT 代理程式能處理所有訊息？

### 將你的 IoT 裝置連接至 MQTT

為夜燈加入互聯網控制功能，第一步是將它連接至 MQTT 代理程式。

#### 工作

將你的裝置連接至 MQTT 代理程式。

在本課程的這部分，你會將 IoT 夜燈連接至互聯網，以便遙距控制。稍後，你的 IoT 裝置會透過 MQTT，將光線亮度遙測訊息傳送至公開的 MQTT 代理程式，然後由你編寫的伺服器程式碼接收。這段程式碼會檢查光線亮度，並向裝置傳回命令訊息，指示它開啟或關閉 LED。

這種設定的實際應用例子，是在體育場等有大量燈具的地方，先收集多個光線感應器的資料，再決定是否開燈。這樣可以避免因只有一個感應器被雲或鳥遮擋，而其他感應器測得的光線仍然充足，便錯誤地開啟燈具。

✅ 還有哪些情況需要先評估多個感應器的資料，然後才傳送命令？

與其在這項作業中處理設定 MQTT 代理程式的複雜程序，你可以使用一個執行 [Eclipse Mosquitto](https://www.mosquitto.org)的公開測試伺服器。它是一個開源 MQTT 代理程式。此測試代理程式可在以下網址公開使用： [test.mosquitto.org](https://test.mosquitto.org)，而且無須建立帳戶，是測試 MQTT 用戶端和伺服器的理想工具。

> 💁 此測試代理程式是公開且不安全的。任何人都可能監聽你發佈的內容，因此不應用於任何需要保密的資料

![作業流程圖，展示讀取及檢查光線亮度，並控制 LED](../../../../../translated_images/zh-MO/assignment-1-internet-flow.3256feab5f052fd2.webp)

按照以下相關步驟，將你的裝置連接至 MQTT 代理程式：

* [Arduino — Wio Terminal](wio-terminal-mqtt.md)
* [單板電腦 — Raspberry Pi/虛擬 IoT 裝置](single-board-computer-mqtt.md)

### 深入了解 MQTT

主題可以有階層，用戶端可以使用萬用字元訂閱階層中的不同層級。例如，你可以將溫度遙測訊息傳送至 `/telemetry/temperature` 主題，而將濕度訊息傳送至 `/telemetry/humidity` 主題，然後在雲端應用程式中訂閱 `/telemetry/*` 主題，以接收溫度和濕度遙測訊息。

訊息可以設定服務品質 (QoS)，以決定訊息送達的保證程度。

* 最多一次 — 訊息只會傳送一次，用戶端和代理程式不會採取額外步驟確認訊息已送達 (發送後不理).
* 至少一次 — 傳送者會多次重新傳送訊息，直至收到確認為止 (確認送達).
* 恰好一次 — 傳送者和接收者會進行兩階段交握，確保只收到一份訊息 (確保送達).

✅ 哪些情況可能需要使用確保送達的訊息，而非發送後不理的訊息？

雖然名稱是訊息佇列 (（MQTT 的名稱縮寫）)，但它實際上並不支援訊息佇列。這表示用戶端中斷連線後再重新連線時，不會收到中斷期間傳送的訊息，但已透過 QoS 程序開始處理的訊息除外。訊息可以設定保留旗標。若設定了此旗標，MQTT 代理程式便會儲存該主題上最後傳送的訊息，並在日後有用戶端訂閱該主題時將訊息傳送給它們。這樣，用戶端便能隨時取得最新訊息。

MQTT 亦支援保持連線功能，可在訊息傳送間隔較長時檢查連線是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供可自行執行的免費 MQTT 代理程式，讓你試用 MQTT；亦提供公開的 MQTT 代理程式供你測試程式碼，網址為 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 連線可以公開開放，也可以透過使用者名稱和密碼或憑證進行加密和保護。

> 💁 MQTT 透過 TCP/IP 通訊，使用與 HTTP 相同的底層網絡協定，但採用不同的連接埠。你亦可以透過 WebSocket 使用 MQTT，與在瀏覽器中執行的網頁應用程式通訊；在防火牆或其他網絡規則封鎖標準 MQTT 連線時，也可以使用此方式。

## 遙測資料

Telemetry 一詞源自希臘語詞根，意指遙距測量。遙測是收集感應器資料並將其傳送至雲端的過程。

> 💁 最早期的遙測裝置之一於 1874 年在法國發明，用實時方式將勃朗峰的天氣和積雪深度資料傳送至巴黎。由於當時尚無無線技術，因此使用實體電線傳送資料。

讓我們回顧第 1 課中的智能恆溫器例子。

![使用多個房間感應器的互聯網連線恆溫器](../../../../../translated_images/zh-MO/telemetry.21e5d8b97649d2eb.webp)

恆溫器配備溫度感應器以收集遙測資料。它很可能內置一個溫度感應器，並可能透過無線協定（例如）連接多個外置溫度感應器 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它可能傳送的遙測資料例子如下：

| 名稱 | 數值 | 說明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 由恆溫器內置的溫度感應器測得的溫度 |
| `livingroom_temperature` | 19°C | 由遙距溫度感應器測得的溫度；該感應器已命名為 `livingroom` ，以識別它所在的房間 |
| `bedroom_temperature` | 21°C | 由遙距溫度感應器測得的溫度；該感應器已命名為 `bedroom` ，以識別它所在的房間 |

雲端服務隨後可以利用這些遙測資料，決定要傳送哪些命令來控制暖氣。

### 從你的 IoT 裝置傳送遙測資料

為夜燈加入互聯網控制功能的下一步，是將光線亮度遙測資料傳送至 MQTT 代理程式的遙測主題。

#### 工作 — 從你的 IoT 裝置傳送遙測資料

將光線亮度遙測資料傳送至 MQTT 代理程式。

資料會以 JSON 編碼——JSON 是 JavaScript Object Notation（JavaScript 物件表示法）的縮寫，是一種使用鍵/值配對，以文字編碼資料的標準。

✅ 如果你未接觸過 JSON，可以在以下網站進一步了解： [JSON.org 文件](https://www.json.org/).

按照以下相關步驟，將遙測資料從你的裝置傳送至 MQTT 代理程式：

* [Arduino — Wio Terminal](wio-terminal-telemetry.md)
* [單板電腦 — Raspberry Pi/虛擬 IoT 裝置](single-board-computer-telemetry.md)

### 從 MQTT 代理程式接收遙測資料

如果沒有接收端來監聽，傳送遙測資料便毫無意義。光線亮度遙測資料需要有程式監聽並處理。這類「伺服器」程式碼通常會作為較大型 IoT 應用程式的一部分，部署至雲端服務；但在這裡，你會在自己的電腦上本機執行這段程式碼 (如果你直接在 Raspberry Pi 上編寫程式，也可以在 Pi 上執行)。伺服器程式碼是一個 Python 應用程式，會透過 MQTT 監聽包含光線亮度的遙測訊息。稍後在本課程中，你會令它傳回命令訊息，指示 LED 開啟或關閉。

✅ 做些資料搜集：如果沒有監聽者，MQTT 訊息會怎樣？

#### 安裝 Python 和 VS Code

如果你的電腦尚未安裝 Python 和 VS Code，便需要安裝兩者以編寫伺服器程式。如果你使用虛擬 IoT 裝置，或在 Raspberry Pi 上操作，則可以略過此步驟，因為你應已安裝並設定好這些工具。

##### 工作 — 安裝 Python 和 VS Code

安裝 Python 和 VS Code。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) 以了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。你將使用這個編輯器以 Python 編寫虛擬裝置程式碼。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) 以了解如何安裝 VS Code。

    > 💁 如果你有慣用的工具，亦可自由使用任何 Python IDE 或編輯器完成本課程；不過，本課程提供的指示會以使用 VS Code 為準。

1. 安裝 VS Code 的 Pylance 擴充功能。此 VS Code 擴充功能可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) 以了解如何在 VS Code 安裝此擴充功能。

#### 設定 Python 虛擬環境

Python 的強大功能之一，是可以安裝 [pip 套件](https://pypi.org) ——這些是由其他人編寫並發佈至互聯網的程式碼套件。你只需使用一個命令便可在電腦上安裝 pip 套件，然後在程式碼中使用該套件。你將使用 pip 安裝一個透過 MQTT 通訊的套件。

預設情況下，安裝套件後，該套件便可在電腦上的任何位置使用；這可能會引起套件版本問題，例如某個應用程式依賴某個版本的套件，而當你為另一個應用程式安裝新版本時，便會導致該套件無法正常運作。要解決這個問題，你可以使用 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，也就是放在專用資料夾中的 Python 副本；安裝 pip 套件時，套件只會安裝到該資料夾中。

##### 工作 - 設定 Python 虛擬環境

設定 Python 虛擬環境並安裝 MQTT pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並進入新的目錄：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 現在執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要明確呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外亦安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 便會使用 Python 2，而非 Python 3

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

    > 💁 這些指令應在你執行建立虛擬環境指令的同一位置執行。你無須進入 `.venv` 資料夾；你應一律在建立虛擬環境時所在的資料夾中執行啟用指令，以及任何安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出結果會與以下內容相似：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 請使用目前仍受支援的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更新版本。如果你的 Python 版本太舊，請安裝受支援的版本，並重新建立此虛擬環境。

1. 執行以下指令，安裝 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)的 pip 套件；這是一個廣受歡迎的 MQTT 程式庫。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 套件只會安裝在虛擬環境中，在虛擬環境以外無法使用。

#### 編寫伺服器端程式碼

現在可以用 Python 編寫伺服器端程式碼。

##### 工作 - 編寫伺服器端程式碼

編寫伺服器端程式碼。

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

1. 在 VS Code 中開啟目前資料夾：

    ![VS Code 啟動時，會啟用 Python 虛擬環境。底部狀態列會顯示相關資訊：](../../../../../translated_images/zh-MO/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code 顯示已選取的虛擬環境 **如果 VS Code 啟動時終端機已在執行，該終端機便不會啟用虛擬環境。最簡單的做法是按下** 終止作用中的終端機執行個體

    ![按鈕：](../../../../../translated_images/zh-MO/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. VS Code「終止作用中的終端機執行個體」按鈕 *選取> 終端機 - `` CTRL+` ``新增終端機，或按下 (`.venv`) 。新終端機會載入虛擬環境，並在終端機中顯示啟用虛擬環境的呼叫指令。虛擬環境的名稱

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 亦會顯示在提示符號中： `app.py` 開啟 VS Code 檔案總管中的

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

    檔案，並加入以下程式碼： `<ID>` 將第 6 行的

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 替換為你建立裝置程式碼時使用的唯一 ID。

    ```sh
    python app.py
    ```

    在 VS Code 終端機中，執行以下指令以執行 Python 應用程式：

1. 應用程式會開始接收 IoT 裝置傳來的訊息。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    請確保你的裝置正在運作並傳送遙測訊息。調整實體或虛擬裝置偵測到的光線強度。接收到的訊息會顯示在終端機中。

> nightlight 虛擬環境中的 app.py 檔案必須正在執行，nightlight-server 虛擬環境中的 app.py 檔案才能接收傳送過來的訊息。 [💁 你可以在/code-server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 資料夾中找到此程式碼。

### 應該多久傳送一次遙測資料？

遙測資料的一項重要考量是應多久測量及傳送一次資料。答案是：視乎情況而定。經常測量可以更快回應測量值的變化，但會消耗更多電力和頻寬、產生更多資料，亦需要更多雲端資源來處理。測量頻率要足夠高，但亦不應過高。

對於恆溫器而言，每隔幾分鐘測量一次可能已綽綽有餘，因為氣溫不會經常變化。如果一天只測量一次，可能會在晴朗的中午仍因夜間的氣溫而為家中供暖；但如果每秒測量一次，便會產生數以千計不必要的重複溫度測量，佔用使用者的網絡速度及頻寬 (這對頻寬計劃有限的使用者來說是個問題)，亦會消耗更多電力，對遙距感測器等電池供電裝置來說可能構成問題，並增加供應商處理及儲存資料所需雲端運算資源的成本。

如果你要監察工廠內的機械設備，而設備一旦故障便可能造成災難性破壞及數以百萬計的收入損失，那麼每秒測量多次或許是必要的。與其錯過顯示機器需要停止運作並進行維修的遙測資料，不如多耗用一些頻寬。

> 💁 在這種情況下，你可以考慮使用邊緣裝置先處理遙測資料，以減少對互聯網的依賴。

### 連線中斷

互聯網連線可能不穩定，斷線亦很常見。在這些情況下，IoT 裝置應如何處理？應丟棄資料，還是先儲存資料，待連線恢復後再傳送？答案同樣是：視乎情況而定。

對於恆溫器而言，一旦取得新的溫度測量值，舊資料大概便可丟棄。如果現在的溫度是 19°C，供暖系統不會在意 20 分鐘前的溫度是 20.5°C；決定是否應該供暖的是目前的溫度。

對於機械設備，你可能會想保留資料，尤其是當資料用於尋找趨勢時。有些機器學習模型會查看一段指定時期內的資料 (例如過去一小時) ，從資料串流中偵測異常。這通常用於預測性維護，尋找設備可能即將故障的跡象，讓你可以在故障發生前維修或更換設備。你可能會希望傳送機器產生的每一筆遙測資料，以便進行異常偵測；因此 IoT 裝置重新連線後，便會傳送互聯網中斷期間產生的所有遙測資料。

IoT 裝置設計人員亦應考慮，在互聯網中斷或因位置而失去訊號時，IoT 裝置是否仍可使用。如果智慧恆溫器因故障而無法向雲端傳送遙測資料，仍應能作出有限的決定來控制供暖。

[![有人嘗試在地下、沒有流動網絡訊號的地方升級這輛 Ferrari，結果令它無法使用](../../../../../translated_images/zh-MO/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

要讓 MQTT 處理連線中斷，裝置和伺服器端程式碼便須負責確保訊息在有需要時能夠送達。例如，可要求每則已傳送的訊息都必須透過回覆主題上的額外訊息得到回覆；如果沒有收到回覆，便手動將訊息排入佇列，以便稍後重新傳送。

## 指令

指令是由雲端傳送至裝置、指示裝置執行某項操作的訊息。大多數情況下，這涉及透過致動器產生某種輸出，但亦可能是給裝置本身的指示，例如重新啟動，或收集額外的遙測資料並將其作為指令的回應傳回。

![已連接互聯網的恆溫器收到開啟供暖的指令](../../../../../translated_images/zh-MO/commands.d6c06bbbb3a02cce.webp)

恆溫器可能會收到雲端傳來的指令，要求開啟供暖。雲端服務根據所有感測器的遙測資料，判斷應該開啟供暖後，便會傳送相關指令。

### 向 MQTT 訊息代理程式傳送指令

我們的互聯網控制夜燈的下一步，是讓伺服器端程式碼向 IoT 裝置傳送指令，根據裝置感測到的光線強度控制燈光。

1. 在 VS Code 中開啟伺服器端程式碼

1. 在 `client_telemetry_topic` 的宣告之後加入以下一行，以指定傳送指令的主題：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函式的結尾加入以下程式碼：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    這會向指令主題傳送 JSON 訊息，並將 `led_on` 的值設為 true 或 false，視乎光線是否低於 300 而定。如果光線低於 300，便會傳送 true，指示裝置開啟 LED。

1. 如之前一樣執行程式碼

1. 調整實體或虛擬裝置偵測到的光線強度。接收到的訊息和傳送中的指令都會顯示在終端機中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遙測資料和指令各自透過單一主題傳送。這表示多個裝置的遙測資料會出現在同一個遙測主題上，而傳送給多個裝置的指令亦會出現在同一個指令主題上。如果你想向特定裝置傳送指令，可以使用多個主題，並以唯一的裝置 ID 命名，例如 `/commands/device1`, `/commands/device2`。這樣，裝置便可以只接收專門傳送給自己的訊息。

> 💁 你可以在 [code-commands/資料夾中找到此程式碼。](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) server

### 在 IoT 裝置上處理指令

現在伺服器已開始傳送指令，你可以在 IoT 裝置上加入程式碼來處理指令並控制 LED。

按照以下相關步驟，監聽 MQTT 訊息代理程式傳來的指令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-commands.md)

編寫並執行此程式碼後，試着改變光線強度。改變光線強度時，留意伺服器和裝置的輸出，以及 LED 的狀態。

### 連線中斷

如果雲端服務需要向離線的 IoT 裝置傳送指令，應該如何處理？答案同樣是：視乎情況而定。

如果最新的指令會取代較早的指令，那麼較早的指令大概可以忽略。例如，雲端服務傳送開啟供暖的指令，之後又傳送關閉供暖的指令，便可以忽略開啟供暖的指令，無須重新傳送。

如果指令必須依次處理，例如先將機械臂向上移動，再合上夾爪，那麼連線恢復後便須依照順序傳送指令。

✅ 如果有需要，裝置或伺服器端程式碼可以如何確保指令透過 MQTT 按順序傳送及處理？

---

## 🚀 挑戰

過去三節課的挑戰，是盡可能列出家中、學校或工作場所的 IoT 裝置，判斷它們是以微控制器、單板電腦，還是兩者混合為基礎，並思考它們使用了哪些感測器和致動器。

對於這些裝置，思考它們可能會傳送或接收甚麼訊息。它們會傳送甚麼遙測資料？可能會接收甚麼訊息或指令？你認為它們安全嗎？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 複習及自學

在以下網站進一步了解 MQTT： [MQTT 維基百科頁面](https://wikipedia.org/wiki/MQTT).

嘗試自行執行 MQTT broker，採用 [Mosquitto](https://www.mosquitto.org) 並從你的 IoT 裝置和伺服器程式碼連線至它。

> 💁 提示：Mosquitto 預設不允許匿名連線 (即不使用使用者名稱和密碼進行連線)，而且不允許從執行所在電腦以外的位置連線。
> 你可以透過一個 [`mosquitto.conf` 設定檔](https://www.mosquitto.org/man/mosquitto-conf-5.html) 來解決此問題，內容如下：
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 作業

[比較 MQTT 與其他通訊協定，並分析其異同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->