# 將裝置連接至互聯網

![本課的 sketchnote 概覽](../../../../../translated_images/zh-HK/lesson-4.7344e074ea68fa54.webp)

> Sketchnote 由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片查看較大版本。

本課是以下系列的一部分： [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)舉辦。本課分為兩段影片：一小時課堂，以及一小時的答疑時段，深入探討課堂的部分內容並回答問題。

[![第 4 課：將裝置連接至互聯網](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 課：將裝置連接至互聯網－答疑時段](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 按一下上方的圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 簡介

IoT 中的 **I** 代表 **Internet** （互聯網）——雲端連線和服務讓 IoT 裝置得以實現許多功能，例如收集連接至裝置的感應器所測得的數據，以及傳送訊息以控制致動器。IoT 裝置通常會使用標準通訊協定，連接至單一雲端 IoT 服務；而該服務則會連接至 IoT 應用程式的其他部分，當中包括根據數據作出智能決策的 AI 服務，以及用於控制或報告的網絡應用程式。

> 🎓 從感應器收集並傳送至雲端的數據稱為遙測資料。

IoT 裝置可以接收來自雲端的訊息。這些訊息通常包含命令，即執行某項操作的指示，可以在裝置內部執行 (例如重新啟動或更新韌體)，也可以透過致動器執行 (例如開燈).

本課會介紹 IoT 裝置可用來連接雲端的部分通訊協定，以及它們可能傳送或接收的數據類型。你亦會親自操作這兩者，為夜燈加入互聯網控制功能，並將 LED 控制邏輯移至本機執行的「伺服器」程式碼。

本課將涵蓋以下內容：

* [通訊協定](#communication-protocols)
* [訊息佇列遙測傳輸 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遙測資料](#telemetry)
* [命令](#commands)

## 通訊協定

IoT 裝置會使用多種常見的通訊協定與互聯網通訊。最常用的協定以發佈/訂閱訊息傳遞為基礎，並透過某種訊息代理伺服器運作。IoT 裝置會連接至代理伺服器，發佈遙測資料並訂閱命令。雲端服務亦會連接至代理伺服器，訂閱所有遙測訊息，並向特定裝置或裝置群組發佈命令。

![IoT 裝置會連接至代理伺服器，發佈遙測資料並訂閱命令。雲端服務會連接至代理伺服器，訂閱所有遙測資料並向特定裝置傳送命令。](../../../../../translated_images/zh-HK/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是 IoT 裝置最常用的通訊協定，本課會介紹這種協定。其他協定包括 AMQP 和 HTTP/HTTPS。

## 訊息佇列遙測傳輸 (MQTT)

[MQTT](http://mqtt.org) 是一種輕量、開放標準的訊息傳遞協定，可在裝置之間傳送訊息。它於 1999 年為監察輸油管而設計，15 年後由 IBM 以開放標準形式推出。

MQTT 採用單一代理伺服器和多個用戶端。所有用戶端都會連接至代理伺服器，而代理伺服器會將訊息轉送至相關用戶端。訊息會按具名主題路由，而非直接傳送至個別用戶端。用戶端可以向某個主題發佈訊息，任何訂閱該主題的用戶端都會收到訊息。

![IoT 裝置在 /遙測主題發佈遙測資料，而雲端服務則訂閱該主題](../../../../../translated_images/zh-HK/mqtt.cbf7f21d9adc3e17.webp)

✅ 做些資料搜集。如果你有大量 IoT 裝置，如何確保 MQTT 代理伺服器能處理所有訊息？

### 將 IoT 裝置連接至 MQTT

為夜燈加入互聯網控制功能，第一步是將它連接至 MQTT 代理伺服器。

#### 任務

將裝置連接至 MQTT 代理伺服器。

在本課的這部分，你會將 IoT 夜燈連接至互聯網，以便遙距控制。稍後，你的 IoT 裝置會透過 MQTT 將包含光線亮度的遙測訊息，傳送至公開的 MQTT 代理伺服器；你撰寫的伺服器程式碼會接收該訊息。程式碼會檢查光線亮度，並向裝置傳送命令訊息，指示它開啟或關閉 LED。

這種設定在現實世界中的應用例子，是先收集多個光線感應器的數據，再決定是否開燈，例如在有大量燈具的體育場。這樣可以避免因為只有一個感應器被雲或雀鳥遮擋，而其他感應器偵測到足夠光線時，仍然開燈。

✅ 還有哪些情況需要先評估多個感應器的數據，然後才傳送命令？

由於在本次作業中設定 MQTT 代理伺服器較為複雜，你可以使用一個公開的測試伺服器，它採用 [Eclipse Mosquitto](https://www.mosquitto.org)這個開源 MQTT 代理伺服器。此測試代理伺服器可在以下網址公開使用： [test.mosquitto.org](https://test.mosquitto.org)，而且不需要建立帳戶，因此非常適合用來測試 MQTT 用戶端和伺服器。

> 💁 這個測試代理伺服器是公開且不安全的。任何人都可能監聽你發佈的內容，因此不應用來傳送任何需要保密的數據

![作業流程圖，展示讀取並檢查光線亮度，以及控制 LED](../../../../../translated_images/zh-HK/assignment-1-internet-flow.3256feab5f052fd2.webp)

按照下方相關步驟，將裝置連接至 MQTT 代理伺服器：

* [Arduino－Wio Terminal](wio-terminal-mqtt.md)
* [單板電腦－Raspberry Pi/虛擬 IoT 裝置](single-board-computer-mqtt.md)

### 深入了解 MQTT

主題可以有階層，用戶端亦可以使用萬用字元訂閱階層中的不同層級。例如，你可以將溫度遙測訊息傳送至 `/telemetry/temperature` 主題，並將濕度訊息傳送至 `/telemetry/humidity` 主題，然後在雲端應用程式中訂閱 `/telemetry/*` 主題，以接收溫度和濕度遙測訊息。

訊息可以使用服務品質 (QoS)傳送，這會決定訊息送達的保證程度。

* 最多一次－訊息只會傳送一次，用戶端和代理伺服器不會採取額外步驟確認訊息已送達 (盡力而為).
* 最少一次－發送方會多次重試傳送訊息，直至收到確認為止 (確認送達).
* 剛好一次－發送方和接收方會進行兩階段交握，確保訊息只會被接收一次 (確保送達).

✅ 在甚麼情況下，可能需要使用確保送達的訊息，而非盡力而為的訊息？

雖然名稱是訊息佇列 (MQTT 名稱中的字母)，但它實際上並不支援訊息佇列。這表示用戶端中斷連線後再重新連線時，不會收到斷線期間傳送的訊息；但已開始使用 QoS 流程處理的訊息除外。訊息可以設定保留旗標。如果設定了此旗標，MQTT 代理伺服器便會儲存最近一次在該主題上傳送的訊息，並在之後有用戶端訂閱該主題時傳送給它們。這樣用戶端便能取得最新訊息。

MQTT 亦支援保活功能，可在長時間沒有訊息傳送期間檢查連線是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供免費的 MQTT 代理伺服器，你可以自行執行以試用 MQTT；它亦提供公開的 MQTT 代理伺服器供你測試程式碼，網址為 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 連線可以是公開且開放的，也可以使用使用者名稱和密碼或憑證進行加密和保護。

> 💁 MQTT 使用 TCP/IP 通訊，這與 HTTP 使用相同的底層網絡協定，但連接埠不同。你亦可以透過 websockets 使用 MQTT，與在瀏覽器中執行的網絡應用程式通訊；當防火牆或其他網絡規則封鎖標準 MQTT 連線時，也可以使用這種方式。

## 遙測資料

「遙測」一詞源自希臘語詞根，意思是遙距量度。遙測是指從感應器收集數據並傳送至雲端。

> 💁 其中一種最早期的遙測裝置於 1874 年在法國發明，能將勃朗峰的即時天氣和積雪深度傳送至巴黎。由於當時尚未有無線技術，因此使用實體電線。

讓我們回顧第 1 課中的智能恆溫器例子。

![一個連接互聯網並使用多個房間感應器的恆溫器](../../../../../translated_images/zh-HK/telemetry.21e5d8b97649d2eb.webp)

恆溫器有溫度感應器用來收集遙測資料。它很可能內置一個溫度感應器，亦可能透過無線協定連接多個外置溫度感應器，例如 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它傳送的遙測數據例子如下：

| 名稱 | 值 | 描述 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 由恆溫器內置的溫度感應器量度的溫度 |
| `livingroom_temperature` | 19°C | 由遠端溫度感應器量度的溫度，該感應器的名稱 `livingroom` 用來識別所在房間 |
| `bedroom_temperature` | 21°C | 由遠端溫度感應器量度的溫度，該感應器的名稱 `bedroom` 用來識別所在房間 |

雲端服務之後可以使用這些遙測數據，決定要傳送甚麼命令來控制暖氣。

### 從 IoT 裝置傳送遙測資料

為夜燈加入互聯網控制功能的下一步，是將光線亮度遙測資料傳送至 MQTT 代理伺服器上的遙測主題。

#### 任務－從 IoT 裝置傳送遙測資料

將光線亮度遙測資料傳送至 MQTT 代理伺服器。

數據會以 JSON 編碼傳送；JSON 是 JavaScript Object Notation 的簡稱，是一種使用文字和鍵/值配對編碼數據的標準。

✅ 如果你未接觸過 JSON，可以在以下網站了解更多： [JSON.org 文件](https://www.json.org/).

按照下方相關步驟，從裝置向 MQTT 代理伺服器傳送遙測資料：

* [Arduino－Wio Terminal](wio-terminal-telemetry.md)
* [單板電腦－Raspberry Pi/虛擬 IoT 裝置](single-board-computer-telemetry.md)

### 從 MQTT 代理伺服器接收遙測資料

如果沒有接收端，傳送遙測資料便沒有意義。光線亮度遙測資料需要有接收端來處理。這類「伺服器」程式碼通常會部署至雲端服務，作為大型 IoT 應用程式的一部分；但在這裏，你會在自己的電腦本機執行這段程式碼 (如果你直接在 Raspberry Pi 上編寫程式，也可以在 Pi 上執行)。伺服器程式碼是一個 Python 應用程式，會透過 MQTT 接收包含光線亮度的遙測訊息。本課稍後會教你讓它回覆命令訊息，指示 LED 開啟或關閉。

✅ 做些資料搜集：如果沒有接收端，MQTT 訊息會怎樣？

#### 安裝 Python 和 VS Code

如果你的電腦尚未安裝 Python 和 VS Code，就需要安裝兩者來編寫伺服器程式。如果你使用虛擬 IoT 裝置，或在 Raspberry Pi 上工作，便可以略過此步驟，因為應該已經安裝並設定好。

##### 任務－安裝 Python 和 VS Code

安裝 Python 和 VS Code。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) ，了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。你會使用這個編輯器，以 Python 編寫虛擬裝置程式碼。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安裝 VS Code。

    > 💁 如果你有慣用的工具，可以自由選用任何 Python IDE 或編輯器來完成這些課程；不過，課程中的指示會以使用 VS Code 為準。

1. 安裝 VS Code 的 Pylance 擴充功能。這是 VS Code 的擴充功能，可提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安裝這個擴充功能。

#### 設定 Python 虛擬環境

Python 的強大功能之一，是可以安裝 [pip 套件](https://pypi.org) ——這些是由其他人編寫並發佈到互聯網上的程式碼套件。你只需使用一個命令，便可在電腦上安裝 pip 套件，然後在程式碼中使用該套件。你會使用 pip 安裝一個透過 MQTT 通訊的套件。

預設情況下，安裝套件後，它便會在電腦上的所有位置都可用，這可能會導致套件版本出現問題，例如某個應用程式依賴的套件版本，可能會在你為另一個應用程式安裝新版本後失效。要解決這個問題，你可以使用一個 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，本質上就是放在專用資料夾中的 Python 副本；安裝 pip 套件時，套件只會安裝到該資料夾。

##### 任務 - 設定 Python 虛擬環境

設定 Python 虛擬環境，並安裝 MQTT pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並進入新目錄：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 現在執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要明確呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外也安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 就會使用 Python 2，而不是 Python 3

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

    > 💁 請在建立虛擬環境時所在的位置執行這些指令。你永遠不需要進入 `.venv` 資料夾；你應該始終在建立虛擬環境時所在的資料夾中執行啟用指令，以及安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出會類似以下內容：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 請使用目前仍受支援的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更新版本。如果你的 Python 版本太舊，請安裝受支援的版本，然後重新建立此虛擬環境。

1. 執行以下指令，安裝 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)這個熱門 MQTT 程式庫的 pip 套件。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 套件只會安裝在虛擬環境中，在虛擬環境以外將無法使用。

#### 編寫伺服器程式碼

現在可以用 Python 編寫伺服器程式碼。

##### 任務 - 編寫伺服器程式碼

編寫伺服器程式碼。

1. 在終端機或命令列中，於虛擬環境內執行以下指令，以建立名為 `app.py`:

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

    ![VS Code 啟動時，會啟用 Python 虛擬環境。底部狀態列會顯示此資訊：](../../../../../translated_images/zh-HK/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. VS Code 顯示已選取的虛擬環境 **如果 VS Code 啟動時 VS Code 終端機已在執行，該終端機便不會啟用虛擬環境。最簡單的做法是使用** 終止使用中的終端機執行個體

    ![按鈕終止終端機：](../../../../../translated_images/zh-HK/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. VS Code「終止使用中的終端機執行個體」按鈕 *選取> 終端機 - `` CTRL+` ``新增終端機，或按下 (`.venv`) 。新終端機會載入虛擬環境，並在終端機中顯示啟用環境的指令。虛擬環境的名稱

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. 亦會顯示在提示字元中： `app.py` 開啟 VS Code 檔案總管中的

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

1. 替換為你在建立裝置程式碼時使用的唯一 ID。

    ```sh
    python app.py
    ```

    在 VS Code 終端機中，執行以下指令以執行 Python 應用程式：

1. 應用程式會開始接收來自 IoT 裝置的訊息。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    確保你的裝置正在執行並傳送遙測訊息。調整實體或虛擬裝置偵測到的光線強度。接收到的訊息會顯示在終端機中。

> nightlight 虛擬環境中的 app.py 檔案必須正在執行，nightlight-server 虛擬環境中的 app.py 檔案才能接收傳送過來的訊息。 [💁 你可以在/code-server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 資料夾中找到此程式碼。

### 應該多久傳送一次遙測資料？

遙測資料的一個重要考慮因素，是應該多久測量和傳送一次資料？答案是：視乎情況而定。如果測量得很頻密，你便能更快回應測量值的變化，但耗電量和頻寬用量會增加，產生的資料也會更多，而且需要更多雲端資源來處理。你需要測量得足夠頻密，但也不能過於頻密。

對於恆溫器來說，每隔幾分鐘測量一次可能已經足夠，因為溫度不會經常變化。如果你每天只測量一次，可能會在陽光普照的日間，仍然按照夜間的溫度為家居供暖；相反，如果你每秒測量一次，就會產生數以千計、沒有必要的重複溫度測量資料，佔用用戶的互聯網速度和頻寬 (這對頻寬計劃有限的用戶來說是個問題)，增加耗電量，對遙距感應器等使用電池的裝置尤其成問題，並增加供應商處理和儲存資料所需的雲端運算資源成本。

如果你正在監察工廠內某部機器的資料，而機器故障可能造成災難性損壞和數百萬美元的收入損失，那麼每秒測量多次或許是必要的。與其錯過顯示機器需要停機維修、以免故障的遙測資料，不如多用一些頻寬。

> 💁 在這種情況下，你可以考慮使用邊緣裝置先處理遙測資料，以減少對互聯網的依賴。

### 連線中斷

互聯網連線可能不可靠，服務中斷也很常見。在這種情況下，IoT 裝置應該怎樣做？它應該捨棄資料，還是儲存資料直至連線恢復？答案一樣是：視乎情況而定。

對於恆溫器來說，測量到新的溫度後，之前的資料大概就可以捨棄。如果現在的溫度是 19°C，供暖系統並不在乎 20 分鐘前的溫度是 20.5°C；決定應否開啟或關閉供暖的是目前的溫度。

對於機器，你可能會想保留資料，尤其是當資料用來尋找趨勢時。有些機器學習模型會分析指定時段內的資料 (例如過去一小時) ，藉此從資料串流中偵測異常。這種做法常用於預測性維護，找出可能即將故障的跡象，讓你可以在故障發生前維修或更換機器。你可能會想傳送機器產生的每一筆遙測資料，以便進行異常偵測。因此，IoT 裝置一旦重新連線，就會傳送互聯網中斷期間產生的所有遙測資料。

IoT 裝置設計人員亦應考慮，當互聯網中斷或因所在位置而失去訊號時，IoT 裝置是否仍可使用。如果智能恆溫器因服務中斷而無法將遙測資料傳送到雲端，便應該仍能作出一些有限的決策來控制供暖。

[![有人嘗試在地底升級這部 Ferrari，因為那裏沒有流動網絡訊號，結果令它變成磚頭](../../../../../translated_images/zh-HK/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

要讓 MQTT 處理連線中斷，裝置和伺服器程式碼必須負責確保訊息在有需要時能夠送達。例如，可以要求為每則已傳送的訊息，在回覆主題上以另一則訊息作出回覆；如果沒有收到回覆，便手動將訊息排入佇列，以便稍後重新傳送。

## 指令

指令是由雲端傳送至裝置、要求裝置執行某項操作的訊息。大多數時候，這涉及透過致動器發出某種輸出，但也可以是給裝置本身的指示，例如重新啟動，或收集額外的遙測資料並回覆指令。

![連接互聯網的恆溫器收到開啟供暖的指令](../../../../../translated_images/zh-HK/commands.d6c06bbbb3a02cce.webp)

恆溫器可以從雲端收到開啟供暖的指令。雲端服務會根據所有感應器的遙測資料，判斷是否應該開啟供暖，然後傳送相關指令。

### 向 MQTT broker 傳送指令

我們的互聯網控制夜燈下一步要做的，是讓伺服器程式碼向 IoT 裝置傳送指令，根據裝置偵測到的光線強度控制燈光。

1. 在 VS Code 中開啟伺服器程式碼

1. 在宣告 `client_telemetry_topic` 之後加入以下一行，以定義傳送指令的主題：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函式的末尾加入以下程式碼：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    這會向指令主題傳送一則 JSON 訊息，並將 `led_on` 的值設定為 true 或 false，視乎光線是否低於 300 而定。如果光線低於 300，就會傳送 true，指示裝置開啟 LED。

1. 像之前一樣執行程式碼

1. 調整實體或虛擬裝置偵測到的光線強度。接收到的訊息和傳送的指令會顯示在終端機中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遙測資料和指令各自透過單一主題傳送。這表示多部裝置的遙測資料會出現在同一個遙測主題中，而發送給多部裝置的指令則會出現在同一個指令主題中。如果你想向特定裝置傳送指令，可以使用多個主題，並以唯一的裝置 ID 命名，例如 `/commands/device1`, `/commands/device2`。這樣，裝置便可以只接收專門發送給自己的訊息。

> 💁 你可以在 [code-commands/資料夾中找到此程式碼。](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) server

### 在 IoT 裝置上處理指令

現在伺服器已開始傳送指令，你可以在 IoT 裝置上加入程式碼來處理指令並控制 LED。

按照以下適用的步驟，接收來自 MQTT broker 的指令：

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-commands.md)

編寫並執行程式碼後，試着改變光線強度。觀察伺服器和裝置的輸出，並留意改變光線強度時 LED 的變化。

### 連線中斷

如果雲端服務需要向離線的 IoT 裝置傳送指令，應該怎樣做？答案一樣是：視乎情況而定。

如果最新的指令會取代之前的指令，那麼之前的指令大概可以忽略。如果雲端服務先傳送開啟供暖的指令，然後再傳送關閉供暖的指令，就可以忽略開啟供暖的指令，亦毋須重新傳送。

如果指令必須依次處理，例如先向上移動機械臂，再合上夾爪，那麼連線恢復後便需要按順序傳送指令。

✅ 如有需要，裝置或伺服器程式碼可以怎樣確保指令透過 MQTT 按順序傳送及處理？

---

## 🚀 挑戰

過去三堂課的挑戰，是盡可能列出你家中、學校或工作場所的 IoT 裝置，並判斷它們是以微控制器、單板電腦，還是兩者混合構建，然後思考它們使用了哪些感應器和致動器。

對於這些裝置，思考它們可能會傳送或接收哪些訊息。它們會傳送甚麼遙測資料？可能會接收甚麼訊息或指令？你認為它們安全嗎？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 複習及自學

在以下網頁閱讀更多有關 MQTT 的資料： [MQTT 維基百科頁面](https://wikipedia.org/wiki/MQTT).

試試自行執行 MQTT broker，使用 [Mosquitto](https://www.mosquitto.org) 並從你的 IoT 裝置及伺服器程式碼連接至它。

> 💁 提示 - Mosquitto 預設不允許匿名連線 (即是不使用使用者名稱和密碼進行連線)，而且不允許從執行它的電腦以外的位置連線。
> 你可以使用以下 [`mosquitto.conf` 設定檔](https://www.mosquitto.org/man/mosquitto-conf-5.html) 來解決這個問題：
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## 作業

[比較 MQTT 與其他通訊協定，並分析它們的異同](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->