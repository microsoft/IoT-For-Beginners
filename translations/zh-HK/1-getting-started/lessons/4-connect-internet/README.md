# 將你的裝置連接至互聯網

![本課堂的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-4.7344e074ea68fa54.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

本課堂是以下課程的一部分 [Hello IoT 系列](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn)舉辦。本課堂分為兩段影片：一段一小時的課堂，以及一段一小時的辦公時間，深入探討課堂的部分內容並解答問題。

[![第 4 課：將你的裝置連接至互聯網](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![第 4 課：將你的裝置連接至互聯網－辦公時間](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 按一下上方的圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## 簡介

物聯網中的 **I** 代表 **Internet** （互聯網）－雲端連線和服務，讓物聯網裝置具備許多功能，從收集連接至裝置的感應器所測量的數據，到傳送訊息以控制致動器。物聯網裝置通常會使用標準通訊協定連接至單一雲端物聯網服務，而該服務會連接至物聯網應用程式的其他部分，從根據數據作出智能決策的 AI 服務，到用於控制或報告的網頁應用程式。

> 🎓 從感應器收集並傳送至雲端的數據稱為遙測資料。

物聯網裝置可以接收來自雲端的訊息。這些訊息通常包含命令，也就是要執行某項操作的指示，可以在裝置內部執行 (例如重新啟動或更新韌體)，亦可以透過致動器執行 (例如開燈).

本課堂會介紹物聯網裝置可用來連接雲端的一些通訊協定，以及它們可能傳送或接收的數據類型。你亦會親自操作這些內容，為你的夜燈加入互聯網控制功能，並將 LED 控制邏輯移至本機執行的「伺服器」程式碼。

本課堂會涵蓋以下內容：

* [通訊協定](#communication-protocols)
* [訊息佇列遙測傳輸 (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [遙測資料](#telemetry)
* [命令](#commands)

## 通訊協定

物聯網裝置會使用多種常見通訊協定與互聯網通訊。最常見的協定以發布/／訂閱訊息模式為基礎，並透過某種代理程式進行。物聯網裝置會連接至代理程式，發布遙測資料並訂閱命令。雲端服務亦會連接至代理程式，訂閱所有遙測訊息，並向個別裝置或裝置群組發布命令。

![物聯網裝置連接至代理程式，發布遙測資料並訂閱命令。雲端服務連接至代理程式，訂閱所有遙測資料並向指定裝置傳送命令。](../../../../../translated_images/zh-HK/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT 是物聯網裝置最常用的通訊協定，本課堂會介紹此協定。其他協定包括 AMQP 和 HTTP/HTTPS。

## 訊息佇列遙測傳輸 (MQTT)

[MQTT](http://mqtt.org) 是一種輕量級的開放標準訊息協定，可在裝置之間傳送訊息。它於 1999 年設計，用於監察石油管道，並於 15 年後由 IBM 發布為開放標準。

MQTT 採用單一代理程式和多個用戶端。所有用戶端都會連接至代理程式，而代理程式會將訊息轉送至相關用戶端。訊息會透過具名主題進行轉送，而非直接傳送至個別用戶端。用戶端可以向某個主題發布訊息，而任何訂閱該主題的用戶端都會收到該訊息。

![物聯網裝置在 /遙測主題發布遙測資料，而雲端服務訂閱該主題](../../../../../translated_images/zh-HK/mqtt.cbf7f21d9adc3e17.webp)

✅ 做一些資料搜集。如果你有大量物聯網裝置，如何確保你的 MQTT 代理程式能處理所有訊息？

### 將你的物聯網裝置連接至 MQTT

為夜燈加入互聯網控制功能的第一步，是將它連接至 MQTT 代理程式。

#### 任務

將你的裝置連接至 MQTT 代理程式。

在本部分課堂中，你會將物聯網夜燈連接至互聯網，以便遙距控制。稍後，你的物聯網裝置會透過 MQTT 向公開 MQTT 代理程式傳送包含光線亮度的遙測訊息，而你編寫的伺服器程式碼會接收該訊息。程式碼會檢查光線亮度，並向裝置傳回命令訊息，指示它開啟或關閉 LED。

這種設定在現實世界中的應用例子，是在體育場等裝有大量燈具的地方，先收集多個光線感應器的數據，再決定是否開燈。這樣可以避免只因一個感應器被雲或雀鳥遮擋而開燈，同時其他感應器仍偵測到足夠光線。

✅ 還有哪些情況需要先評估多個感應器的數據，才傳送命令？

不用在這項作業中處理設定 MQTT 代理程式的複雜程序，你可以使用一個公開測試伺服器，它運行 [Eclipse Mosquitto](https://www.mosquitto.org)，這是一個開放原始碼的 MQTT 代理程式。此測試代理程式可在以下網址公開使用： [test.mosquitto.org](https://test.mosquitto.org)，而且無須建立帳戶，是測試 MQTT 用戶端和伺服器的好工具。

> 💁 此測試代理程式是公開且不安全的。任何人都可能監聽你發布的內容，因此不應用於任何需要保密的數據

![作業流程圖，顯示讀取和檢查光線亮度，以及控制 LED](../../../../../translated_images/zh-HK/assignment-1-internet-flow.3256feab5f052fd2.webp)

按照以下相關步驟，將你的裝置連接至 MQTT 代理程式：

* [Arduino－Wio Terminal](wio-terminal-mqtt.md)
* [單板電腦－Raspberry Pi/虛擬物聯網裝置](single-board-computer-mqtt.md)

### 深入了解 MQTT

主題可以有階層結構，而用戶端可以使用萬用字元訂閱不同層級的主題。例如，你可以將溫度遙測訊息傳送至 `/telemetry/temperature` 主題，並將濕度訊息傳送至 `/telemetry/humidity` 主題，然後在雲端應用程式中訂閱 `/telemetry/*` 主題，以接收溫度和濕度遙測訊息。

傳送訊息時可以設定服務質素 (QoS)，以決定訊息接收的保證程度。

* 最多一次－訊息只會傳送一次，用戶端和代理程式不會採取額外步驟確認訊息已送達 (盡力而為).
* 至少一次－傳送者會重試傳送訊息多次，直至收到確認為止 (確認送達).
* 剛好一次－傳送者和接收者會進行兩階段交握，以確保只收到一份訊息 (確保送達).

✅ 在甚麼情況下，你可能需要使用確保送達的訊息，而非盡力而為的訊息？

雖然 MQTT 的名稱是「訊息佇列」 (是 MQTT 名稱中的縮寫)，但它實際上並不支援訊息佇列。這表示用戶端中斷連線後再重新連線時，不會收到中斷連線期間傳送的訊息；但如果某些訊息已開始透過 QoS 流程處理，則不在此限。訊息可以設定保留旗標。如果設定了此旗標，MQTT 代理程式就會儲存該主題上最後傳送的訊息，並在日後有用戶端訂閱該主題時將訊息傳送給它們。這樣用戶端就能隨時取得最新訊息。

MQTT 亦支援保持連線功能，可在長時間沒有訊息傳送時檢查連線是否仍然有效。

> 🦟 [Eclipse Foundation 的 Mosquitto](https://mosquitto.org) 提供免費的 MQTT 代理程式，你可以自行執行以試用 MQTT；亦提供公開 MQTT 代理程式供你測試程式碼，網址為 [test.mosquitto.org](https://test.mosquitto.org).

MQTT 連線可以是公開開放的，也可以使用用戶名稱和密碼或憑證進行加密和保護。

> 💁 MQTT 使用 TCP/IP 通訊，這是與 HTTP 相同的底層網絡協定，但使用不同的連接埠。你亦可以透過 websockets 使用 MQTT，與在瀏覽器中執行的網頁應用程式通訊；或者在防火牆或其他網絡規則封鎖標準 MQTT 連線時使用。

## 遙測資料

「遙測」一詞源自希臘語詞根，意思是遙距測量。遙測是從感應器收集數據並傳送至雲端的過程。

> 💁 最早期的遙測裝置之一於 1874 年在法國發明，透過即時傳送天氣和勃朗峰的積雪深度數據至巴黎。當時尚未有無線技術，因此使用實體電線。

讓我們回顧一下第 1 課中的智能恆溫器例子。

![使用多個房間感應器的互聯網連接恆溫器](../../../../../translated_images/zh-HK/telemetry.21e5d8b97649d2eb.webp)

恆溫器配備溫度感應器來收集遙測資料。它很可能內置一個溫度感應器，亦可能透過無線協定連接多個外置溫度感應器，例如 [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

它傳送的遙測資料例子如下：

| 名稱 | 數值 | 說明 |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | 恆溫器內置溫度感應器測得的溫度 |
| `livingroom_temperature` | 19°C | 遙距溫度感應器測得的溫度；該感應器已命名為 `livingroom` ，用以識別其所在的房間 |
| `bedroom_temperature` | 21°C | 遙距溫度感應器測得的溫度；該感應器已命名為 `bedroom` ，用以識別其所在的房間 |

雲端服務之後可以使用這些遙測資料，決定要傳送哪些命令來控制暖氣。

### 從你的物聯網裝置傳送遙測資料

為夜燈加入互聯網控制功能的下一步，是將光線亮度遙測資料傳送至 MQTT 代理程式上的遙測主題。

#### 任務－從你的物聯網裝置傳送遙測資料

將光線亮度遙測資料傳送至 MQTT 代理程式。

數據會以 JSON 編碼傳送；JSON 是 JavaScript Object Notation 的簡稱，是一種使用鍵/值配對以文字編碼數據的標準。

✅ 如果你未接觸過 JSON，可以在以下網站了解更多： [JSON.org 文件](https://www.json.org/).

按照以下相關步驟，從你的裝置向 MQTT 代理程式傳送遙測資料：

* [Arduino－Wio Terminal](wio-terminal-telemetry.md)
* [單板電腦－Raspberry Pi/虛擬物聯網裝置](single-board-computer-telemetry.md)

### 從 MQTT 代理程式接收遙測資料

如果沒有接收端監聽，就沒有傳送遙測資料的意義。光線亮度遙測資料需要由某個監聽程式接收並處理。這種「伺服器」程式碼正是大型物聯網應用程式中會部署至雲端服務的程式碼，但在這裏，你會在自己的電腦上本機執行 (；如果你直接在 Raspberry Pi 上編寫程式，亦可以在 Pi 上執行)。伺服器程式碼是一個 Python 應用程式，會透過 MQTT 監聽包含光線亮度的遙測訊息。稍後在本課堂中，你會讓它回覆一則命令訊息，指示裝置開啟或關閉 LED。

✅ 做一些資料搜集：如果沒有任何監聽程式，MQTT 訊息會怎樣？

#### 安裝 Python 和 VS Code

如果你尚未在本機安裝 Python 和 VS Code，就需要安裝兩者來編寫伺服器程式。如果你使用虛擬物聯網裝置，或在 Raspberry Pi 上工作，則可以略過此步驟，因為應該已經安裝並設定好這些工具。

##### 任務－安裝 Python 和 VS Code

安裝 Python 和 VS Code。

1. 安裝 Python。請參閱 [Python 下載頁面](https://www.python.org/downloads/) ，了解如何安裝最新版本的 Python。

1. 安裝 Visual Studio Code (VS Code)。你會使用這個編輯器以 Python 編寫虛擬裝置程式碼。請參閱 [VS Code 文件](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ，了解如何安裝 VS Code。

    > 💁 如果你有慣用的工具，也可以在本課堂使用任何 Python IDE 或編輯器；不過，課堂指示會以使用 VS Code 為基礎。

1. 安裝 VS Code Pylance 擴充功能。這個 VS Code 擴充功能提供 Python 語言支援。請參閱 [Pylance 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ，了解如何在 VS Code 中安裝此擴充功能。

#### 設定 Python 虛擬環境

Python 的強大功能之一，是可以安裝 [pip 套件](https://pypi.org) －這些是由其他人編寫並發布至互聯網的程式碼套件。你只需使用一個命令，就可以在電腦上安裝 pip 套件，然後在程式碼中使用該套件。你將會使用 pip 安裝一個透過 MQTT 通訊的套件。

預設情況下，安裝套件後，該套件會在電腦上的所有位置都可使用，這可能會導致套件版本方面的問題，例如某個應用程式依賴某個版本的套件，但當你為另一個應用程式安裝新版本時，該套件便會失效。要解決這個問題，你可以使用一個 [Python 虛擬環境](https://docs.python.org/3/library/venv.html)，基本上就是放在專用資料夾中的 Python 副本；安裝 pip 套件時，它們只會安裝到該資料夾。

##### 工作 — 設定 Python 虛擬環境

設定 Python 虛擬環境並安裝 MQTT pip 套件。

1. 在終端機或命令列中，於你選擇的位置執行以下指令，以建立並進入新目錄：

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. 現在執行以下指令，在 `.venv` 資料夾中建立虛擬環境

    ```sh
    python3 -m venv .venv
    ```

    > 💁 你需要明確呼叫 `python3` 來建立虛擬環境，以防你除了 Python 3 之外也安裝了 Python 2 (最新版本)。如果你安裝了 Python2，呼叫 `python` 時會使用 Python 2，而非 Python 3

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

    > 💁 你應在建立虛擬環境時執行建立指令的同一位置執行這些指令。你永遠不需要進入 `.venv` 資料夾；你應一律在建立虛擬環境時所在的資料夾中執行啟用指令，以及任何安裝套件或執行程式碼的指令。

1. 啟用虛擬環境後，預設的 `python` 指令會執行用來建立虛擬環境的 Python 版本。執行以下指令以查看版本：

    ```sh
    python --version
    ```

    輸出結果會類似以下內容：

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 請使用目前仍受支援的 Python 版本。Paho-MQTT 2 需要 Python 3.7 或更新版本。如果你的 Python 版本太舊，請安裝受支援的版本，然後重新建立此虛擬環境。

1. 執行以下指令，以安裝 [Paho-MQTT](https://pypi.org/project/paho-mqtt/)的 pip 套件；這是一個常用的 MQTT 程式庫。

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    此 pip 套件只會安裝在虛擬環境中，在外部無法使用。

#### 編寫伺服器程式碼

現在可以用 Python 編寫伺服器程式碼。

##### 工作 — 編寫伺服器程式碼

編寫伺服器程式碼。

1. 在終端機或命令列中，於虛擬環境內執行以下指令，以建立名為 `app.py`:

    * 在 Windows 上執行：

        ```cmd
        type nul > app.py
        ```

    * 在 macOS 或 Linux 上執行：

        ```cmd
        touch app.py
        ```

1. 在 VS Code 中開啟目前資料夾：

    ```sh
    code .
    ```

1. VS Code 啟動時，會啟用 Python 虛擬環境。底部狀態列會顯示此資訊：

    ![VS Code 顯示已選取的虛擬環境](../../../../../translated_images/zh-HK/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. 如果 VS Code 啟動時 VS Code 終端機已在執行，該終端機便不會啟用虛擬環境。最簡單的方法是使用 <strong>終止目前作用中的終端機執行個體</strong> 按鈕關閉終端機：

    ![VS Code「終止目前作用中的終端機執行個體」按鈕](../../../../../translated_images/zh-HK/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. 選取 *終端機 -> 新增終端機，或按 `` CTRL+` ``，以啟動新的 VS Code 終端機。新終端機會載入虛擬環境，並在終端機中顯示啟用指令。虛擬環境名稱 (`.venv`) 亦會顯示在提示字元中：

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

    將第 6 行的 `<ID>` 替換成你建立裝置程式碼時使用的唯一 ID。

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. 在 VS Code 終端機中執行以下指令，以執行 Python 應用程式：

    ```sh
    python app.py
    ```

    應用程式會開始接收 IoT 裝置傳來的訊息。

1. 確保裝置正在執行並傳送遙測訊息。調整實體或虛擬裝置偵測到的光線級別。接收到的訊息會顯示在終端機中。

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    nightlight 虛擬環境中的 app.py 檔案必須正在執行，nightlight-server 虛擬環境中的 app.py 檔案才能接收傳送過來的訊息。

> 💁 你可以在 [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) 資料夾中找到這段程式碼。

### 遙測資料應該多久傳送一次？

遙測的一個重要考量是，應該多久量度和傳送一次資料？答案是：視乎情況而定。頻繁量度可讓你更快回應讀數變化，但會消耗更多電力、佔用更多頻寬、產生更多資料，並需要更多雲端資源來處理。你需要量度得夠頻繁，但也不應過於頻繁。

對於恆溫器而言，每隔幾分鐘量度一次可能已綽綽有餘，因為溫度不會經常變化。如果你每天只量度一次，可能會在晴朗的日子中午，因為夜間的溫度而為家中供暖；但如果你每秒量度一次，就會產生數以千計不必要的重複溫度讀數，佔用使用者的網絡速度和頻寬 (對於使用有限頻寬方案的人來說，這會造成問題)，增加耗電量，對遙距感應器等使用電池供電的裝置尤其成問題，亦會增加供應商處理和儲存這些資料所需的雲端運算資源成本。

如果你正在監察工廠內的機器，而機器故障可能會造成災難性破壞和數百萬美元的收入損失，那麼每秒量度多次或許是必須的。浪費頻寬總比錯過顯示機器需要停機維修、以免損壞的遙測資料好。

> 💁 在這種情況下，你可以考慮使用邊緣裝置先處理遙測資料，以減少對互聯網的依賴。

### 連線中斷

互聯網連線可能不可靠，故障亦很常見。在這種情況下，IoT 裝置應該怎樣做？應該遺失資料，還是儲存資料，直到連線恢復？答案同樣視乎情況而定。

對於恆溫器而言，每次取得新的溫度讀數後，可能就可以丟棄舊資料。如果目前溫度是 19°C，供暖系統不會在意 20 分鐘前的溫度是 20.5°C；決定應否開啟供暖的是目前的溫度。

對於機器，你可能會想保留資料，尤其是當資料用來尋找趨勢時。有些機器學習模型可以透過查看指定時間段內的資料，偵測資料串流中的異常 (例如最近一小時) ，並找出異常資料。這種方法常用於預測性維護，尋找可能即將發生故障的跡象，讓你可以在故障發生前維修或更換機器。你可能會想傳送機器的所有遙測資料，以供異常偵測處理；因此，IoT 裝置一旦重新連線，就會傳送互聯網中斷期間產生的所有遙測資料。

IoT 裝置設計者亦應考慮，IoT 裝置在互聯網中斷或因所在位置而失去訊號時能否繼續使用。如果智能恆溫器因故障而無法將遙測資料傳送至雲端，它仍應能作出有限的決定來控制供暖。

[![這部 Ferrari 因為有人嘗試在沒有手機訊號的地底升級而變磚](../../../../../translated_images/zh-HK/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

要讓 MQTT 應對連線中斷，裝置和伺服器程式碼便需要負責確保訊息送達（如果有此需要）；例如要求每則已傳送的訊息都必須在回覆主題上收到另一則訊息作回覆，若沒有收到，便手動將訊息排入佇列，以便稍後重新傳送。

## 指令

指令是由雲端傳送至裝置、指示裝置執行某項操作的訊息。大多數情況下，這涉及透過致動器發出某種輸出，但也可以是給裝置本身的指示，例如重新啟動，或收集額外遙測資料並將其作為指令的回應傳回。

![連接互聯網的恆溫器接收到開啟供暖的指令](../../../../../translated_images/zh-HK/commands.d6c06bbbb3a02cce.webp)

恆溫器可能會從雲端接收到開啟供暖的指令。雲端服務會根據所有感應器的遙測資料，決定是否應該開啟供暖，然後傳送相應的指令。

### 向 MQTT broker 傳送指令

我們的互聯網控制夜燈接下來要做的，是讓伺服器程式碼向 IoT 裝置傳送指令，根據裝置偵測到的光線級別控制燈光。

1. 在 VS Code 中開啟伺服器程式碼

1. 在宣告 `client_telemetry_topic` 之後加入以下一行，以定義傳送指令的主題：

    ```python
    server_command_topic = id + '/commands'
    ```

1. 在 `handle_telemetry` 函式末尾加入以下程式碼：

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    這會向指令主題傳送 JSON 訊息，並將 `led_on` 設為 true 或 false，視乎光線是否低於 300 而定。如果光線低於 300，就會傳送 true，指示裝置開啟 LED。

1. 如之前一樣執行程式碼

1. 調整實體或虛擬裝置偵測到的光線級別。接收到的訊息和傳送的指令都會顯示在終端機中：

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 遙測資料和指令各自透過單一主題傳送。這表示來自多個裝置的遙測資料會出現在同一個遙測主題上，而傳送至多個裝置的指令亦會出現在同一個指令主題上。如果你想向特定裝置傳送指令，可以使用多個主題，並以唯一的裝置 ID 命名，例如 `/commands/device1`, `/commands/device2`。這樣，裝置便可以只監聽發送給該裝置的訊息。

> 💁 你可以在 [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) 資料夾中找到這段程式碼。

### 在 IoT 裝置上處理指令

現在伺服器已開始傳送指令，你可以在 IoT 裝置中加入程式碼來處理指令並控制 LED。

按照下方相應的步驟，監聽來自 MQTT broker 的指令：

* [Arduino — Wio Terminal](wio-terminal-commands.md)
* [單板電腦 — Raspberry Pi/虛擬 IoT 裝置](single-board-computer-commands.md)

編寫並執行這段程式碼後，試著改變光線級別。調整光線級別時，觀察伺服器和裝置的輸出，以及 LED 的變化。

### 連線中斷

如果雲端服務需要向離線的 IoT 裝置傳送指令，應該怎樣做？答案同樣視乎情況而定。

如果最新的指令會取代之前的指令，之前的指令可能可以忽略。例如，雲端服務傳送開啟供暖的指令，之後再傳送關閉供暖的指令，那麼開啟供暖的指令便可以忽略，不必重新傳送。

如果指令需要按順序處理，例如先將機械臂向上移動，再關閉抓取器，那麼連線恢復後便需要依次傳送指令。

✅ 如有需要，裝置或伺服器程式碼可以怎樣確保指令透過 MQTT 按順序傳送和處理？

---

## 🚀 挑戰

過去三堂課的挑戰，是盡可能列出你家中、學校或工作場所的 IoT 裝置，並判斷它們是以微控制器、單板電腦，還是兩者混合為基礎，同時思考它們使用了哪些感應器和致動器。

對於這些裝置，想想它們可能會傳送或接收甚麼訊息。它們會傳送甚麼遙測資料？可能會接收甚麼訊息或指令？你認為它們安全嗎？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## 複習及自學

閱讀更多有關 MQTT 的資料，請參閱 [MQTT 維基百科頁面](https://wikipedia.org/wiki/MQTT).

不妨嘗試使用 [Mosquitto](https://www.mosquitto.org) 並從你的 IoT 裝置和伺服器程式碼連線至它。

> 💁 提示：Mosquitto 預設不允許匿名連線 (即不使用使用者名稱和密碼進行連線)，而且不允許從執行它的電腦以外的位置連線。
> 你可以透過以下 [`mosquitto.conf` 設定檔](https://www.mosquitto.org/man/mosquitto-conf-5.html) 來解決這個問題：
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
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->