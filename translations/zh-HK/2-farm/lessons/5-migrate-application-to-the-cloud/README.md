# 將應用程式邏輯遷移至雲端

![本課堂的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-9.dfe99c8e891f48e1.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可檢視較大版本。


本課堂是以下課程的一部分 [IoT for Beginners 專題 2：數碼農業系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用無伺服器程式碼控制 IoT 裝置](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## 簡介

在上一課中，你學會如何將植物土壤濕度監測和繼電器控制連接至雲端 IoT 服務。下一步是將控制繼電器計時的伺服器程式碼移至雲端。在本課中，你將學習如何使用無伺服器函式來完成這項工作。

本課將涵蓋：

* [甚麼是無伺服器？](#what-is-serverless)
* [建立無伺服器應用程式](#create-a-serverless-application)
* [建立 IoT Hub 事件觸發程序](#create-an-iot-hub-event-trigger)
* [從無伺服器程式碼傳送直接方法要求](#send-direct-method-requests-from-serverless-code)
* [將無伺服器程式碼部署至雲端](#deploy-your-serverless-code-to-the-cloud)

## 甚麼是無伺服器？

無伺服器（亦稱無伺服器運算）是指建立小型程式碼區塊，並在雲端於不同類型的事件發生時執行。事件發生時，系統會執行你的程式碼，並向它傳遞事件相關資料。這些事件可以來自許多不同來源，包括網絡要求、放入佇列的訊息、資料庫中的資料變更，或 IoT 裝置傳送至 IoT 服務的訊息。

![IoT 服務傳送至無伺服器服務的事件，由多個函式同時處理](../../../../../translated_images/zh-HK/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 如果你曾使用資料庫觸發程序，可以把它想成同一回事：例如插入資料列等事件會觸發程式碼執行。

![同一時間傳送大量事件時，無伺服器服務會擴充規模，同時執行所有事件](../../../../../translated_images/zh-HK/serverless-scaling.f8c769adf0413fd1.webp)

你的程式碼只會在事件發生時執行，其他時間不會有任何東西讓程式碼持續運作。事件發生後，系統會載入並執行你的程式碼。這令無伺服器具有很高的擴充能力：如果同一時間發生大量事件，雲端供應商便可按你的需要，在可用的伺服器上同時執行多個函式。這種方式的缺點是，如果你需要在不同事件之間共用資料，就必須將資料儲存在資料庫等地方，而不是存放在記憶體中。

你的程式碼會寫成一個函式，並以事件的詳細資料作為參數。你可以使用多種程式語言編寫這些無伺服器函式。

> 🎓 無伺服器亦稱為函式即服務 (FaaS) ，因為每個事件觸發程序都會以程式碼中的函式實作。

儘管名稱如此，無伺服器實際上仍會使用伺服器。這個名稱的由來是，作為開發人員，你不必理會執行程式碼所需的伺服器；你只需關心程式碼會否因應事件而執行。雲端供應商會提供無伺服器 <em>執行階段</em> ，負責管理伺服器、網絡、儲存空間、CPU、記憶體，以及執行程式碼所需的一切。由於這種模式下沒有專屬伺服器，因此你無法按伺服器付費。相反，你要按程式碼的執行時間和使用的記憶體量付費。

> 💰 無伺服器是其中一種在雲端執行程式碼最便宜的方式。例如，在撰寫本文時，有一家雲端供應商每月容許你所有無伺服器函式合共執行 1,000,000 次，之後才開始收費；其後每 1,000,000 次執行會收取美元$0.20。程式碼沒有執行時，你無須付費。

對 IoT 開發人員而言，無伺服器模式非常理想。你可以編寫一個函式，讓它在任何連接至雲端 IoT 服務的 IoT 裝置傳送訊息時執行。你的程式碼會處理傳送的所有訊息，但只會在需要時執行。

✅ 回想一下你之前編寫的伺服器程式碼，它會透過 MQTT 監聽訊息。這段程式碼可以如何使用無伺服器方式在雲端執行？你認為要如何修改程式碼，才能支援無伺服器運算？

> 💁 除了用來執行程式碼，無伺服器模式亦正應用於其他雲端服務。例如，雲端提供無伺服器資料庫，採用無伺服器收費模式，按對資料庫發出的要求（例如查詢或插入）收費，通常會根據處理要求所需的工作量定價。例如，按主索引鍵選取單一資料列的費用，會低於連接多個資料表並傳回數千筆資料的複雜操作。

## 建立無伺服器應用程式

Microsoft 的無伺服器運算服務稱為 Azure Functions。

![Azure Functions 標誌](../../../../../translated_images/zh-HK/azure-functions-logo.1cfc8e3204c9c44a.webp)

以下短片簡介 Azure Functions

[![Azure Functions 概覽影片](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 按一下上方圖片觀看影片

✅ 花點時間研究並閱讀 [Microsoft Azure Functions 文件](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

中的 Azure Functions 概覽。若要編寫 Azure Functions，請先使用所選語言建立 Azure Functions 應用程式。Azure Functions 開箱即支援 Python、JavaScript、TypeScript、C#、F#、Java 和 Powershell。本課將教你如何使用 Python 編寫 Azure Functions 應用程式。

> 💁 Azure Functions 亦支援自訂處理常式，因此你可以使用任何支援 HTTP 要求的語言編寫函式，包括 COBOL 等較舊的語言。

Functions 應用程式由一個或多個 <em>觸發程序</em> 組成，即是會對事件作出回應的函式。你可以在一個 Functions 應用程式中加入多個觸發程序，並讓它們共用相同的設定。例如，你可以在 Functions 應用程式的設定檔中加入 IoT Hub 的連線詳細資料，應用程式中的所有函式都可以使用這些資料來連線並監聽事件。

### 工作 - 安裝 Azure Functions 工具

> 在撰寫本文時，Azure Functions 程式碼工具尚未能在 Apple Silicon 上完整支援 Python 專案。你需要改用配備 Intel 處理器的 Mac、Windows PC 或 Linux PC。

Azure Functions 的一大優點是可以在本機執行。雲端使用的相同執行階段也可以在你的電腦上執行，讓你編寫回應 IoT 訊息的程式碼並在本機執行。你甚至可以在處理事件時偵錯程式碼。確認程式碼符合要求後，便可將它部署至雲端。

Azure Functions 工具以 CLI 形式提供，稱為 Azure Functions Core Tools。

1. 按照 [Azure Functions Core Tools 文件](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. 中的指示安裝 Azure Functions Core Tools。安裝 VS Code 的 Azure Functions 擴充功能。此擴充功能支援建立、偵錯及部署 Azure Functions。請參閱 [Azure Functions 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) ，了解如何在 VS Code 中安裝此擴充功能。

將 Azure Functions 應用程式部署至雲端時，需要使用少量雲端儲存空間來儲存應用程式檔案和記錄檔等資料。在本機執行 Functions 應用程式時，你仍需要連接至雲端儲存空間，但可以使用名為 [Azurite](https://github.com/Azure/Azurite)的儲存體模擬器代替實際的雲端儲存空間。它會在本機執行，但運作方式如同雲端儲存空間。

> 🎓 在 Azure 中，Azure Functions 使用的儲存空間稱為 Azure Storage Account。這些帳戶可以儲存檔案、Blob、資料表中的資料或佇列中的資料。多個應用程式可以共用同一個儲存體帳戶，例如 Functions 應用程式和網絡應用程式。

1. Azurite 是 Node.js 應用程式，因此你需要安裝 Node.js。你可以在 [Node.js 網站](https://nodejs.org/)上找到下載及安裝指示。如果你使用 Mac，亦可以透過 [Homebrew](https://formulae.brew.sh/formula/node).

1. 安裝 Azurite。執行以下命令 (`npm` 是安裝 Node.js 時一併安裝的工具):

    ```sh
    npm install -g azurite
    ```

1. 建立一個名為 `azurite` 的資料夾，供 Azurite 用來儲存資料：

    ```sh
    mkdir azurite
    ```

1. 執行 Azurite，並將這個新資料夾傳入：

    ```sh
    azurite --location azurite
    ```

    Azurite 儲存體模擬器會啟動，並準備好讓本機 Functions 執行階段連線。

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### 工作 - 建立 Azure Functions 專案

你可以使用 Azure Functions CLI 建立新的 Functions 應用程式。

1. 為 Functions 應用程式建立一個資料夾，並切換至該資料夾。將它命名為 `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. 在此資料夾中建立 Python 虛擬環境：

    ```sh
    python3 -m venv .venv
    ```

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

    > 💁 這些命令應在你執行建立虛擬環境命令的同一個位置執行。你永遠不需要切換至 `.venv` 資料夾；你應一律在建立虛擬環境時所在的資料夾中執行啟用命令，以及安裝套件或執行程式碼的命令。

1. 執行以下命令，在此資料夾中建立 Functions 應用程式：

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    這會在目前資料夾中建立三個檔案：

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. 此 `local.settings.json` 檔案包含 Functions 應用程式所使用儲存體帳戶的設定。此設定預設為空白，因此你需要設定它。若要連接至 Azurite 本機儲存體模擬器，請將此值設為以下內容：

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. 使用 requirements 檔案安裝所需的 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 所需的 Pip 套件必須列在此檔案中，這樣 Functions 應用程式部署至雲端時，執行階段才能確保安裝正確的套件。

1. 若要測試所有項目是否正常運作，可以啟動 Functions 執行階段。執行以下命令即可：

    ```sh
    func start
    ```

    你會看到執行階段啟動，並顯示找不到任何作業函式 (觸發程序).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ 如果收到防火牆通知，請允許 `func` 應用程式讀取及寫入網絡。

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > 只要 Functions 應用程式能正常啟動並列出正在執行的函式，你便可以忽略這些訊息。如 [Microsoft Docs Q&A 上的這個問題](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) 所述，這些訊息可以忽略。

1. 按下 `ctrl+c`.

1. 停止 Functions 應用程式。你可以開啟 VS Code，再開啟此資料夾；或執行以下命令，將目前資料夾在 VS Code 中開啟：

    ```sh
    code .
    ```

    VS Code 會偵測到你的 Functions 專案，並顯示以下通知：

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![該通知](../../../../../translated_images/zh-HK/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. 確保 Python 虛擬環境正在 VS Code 終端機中運行。如有需要，請終止並重新啟動它。

## 建立 IoT Hub 事件觸發器

Functions 應用程式是無伺服器程式碼的外殼。若要回應 IoT Hub 事件，可以在此應用程式中新增 IoT Hub 觸發器。此觸發器需要連接到傳送至 IoT Hub 的訊息串流並回應訊息。要取得此訊息串流，觸發器需要連接到 IoT Hub 的 *Event Hub 相容端點*.

IoT Hub 建基於另一項名為 Azure Event Hubs 的 Azure 服務。Event Hubs 可讓你傳送及接收訊息，而 IoT Hub 在此基礎上加入了 IoT 裝置功能。連接 IoT Hub 以讀取訊息的方式，與使用 Event Hubs 時相同。

✅ 做些資料搜集：閱讀 [Azure Event Hubs 文件](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)中的 Event Hubs 概覽。其基本功能與 IoT Hub 相比如何？

IoT 裝置要連接到 IoT Hub，必須使用密鑰，以確保只有獲准的裝置才能連接。連接以讀取訊息時亦一樣，你的程式碼需要使用包含密鑰及 IoT Hub 詳細資料的連接字串。

> 💁 你取得的預設連接字串具有 **iothubowner** 權限，因此任何使用該字串的程式碼都擁有 IoT Hub 的完整權限。理想情況下，你應以所需的最低權限連接。下一課將會討論這一點。

觸發器連接後，每當訊息傳送到 IoT Hub，無論由哪個裝置傳送，都會呼叫函式內的程式碼。訊息會作為參數傳遞給觸發器。

### 任務：取得 Event Hub 相容端點的連接字串

1. 在 VS Code 終端機中執行以下命令，取得 IoT Hub 的 Event Hub 相容端點連接字串：

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

1. 在 VS Code 中開啟 `local.settings.json` 檔案。在 `Values` 區段內新增以下值：

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    將 `<connection string>` 替換為上一步取得的值。你需要在上一行之後加上逗號，才能使其成為有效的 JSON。

### 任務：建立事件觸發器

現在可以建立事件觸發器了。

1. 在 VS Code 終端機的 `soil-moisture-trigger` 資料夾內執行以下命令：

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    這會建立一個名為 `iot-hub-trigger`的新函式。觸發器會連接到 IoT Hub 上的 Event Hub 相容端點，因此可以使用 Event Hub 觸發器。沒有專用的 IoT Hub 觸發器。

這會在 `soil-moisture-trigger` 資料夾內建立一個名為 `iot-hub-trigger` 的資料夾，其中包含此函式。該資料夾內會有以下檔案：

* `__init__.py` －這是包含觸發器的 Python 程式碼檔案，使用標準 Python 檔案命名慣例，將此資料夾轉換為 Python 模組。

    此檔案包含以下程式碼：

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    觸發器的核心是 `main` 函式。IoT Hub 發出事件時，就會呼叫此函式。此函式有一個名為 `event` 的參數，其中包含一個 `EventHubEvent`。每當訊息傳送至 IoT Hub，就會呼叫此函式，並將該訊息作為 `event`傳入，同時傳入與上一課所見註解相同的屬性。

    The core of this function logs the event.

* `function.json` －這包含觸發器的設定。主要設定位於名為 `bindings`的區段中。繫結是指 Azure Functions 與其他 Azure 服務之間的連接。此函式具有連接至 Event Hub 的輸入繫結，會連接到 Event Hub 並接收資料。

    > 💁 你也可以使用輸出繫結，將函式的輸出傳送至其他服務。例如，你可以新增資料庫輸出繫結，並從函式傳回 IoT Hub 事件，事件便會自動插入資料庫。

    ✅ 做些資料搜集：閱讀 [Azure Functions 觸發器和繫結概念文件](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    以下的 `bindings` 區段包含繫結設定。值得留意的值包括：

  * `"type": "eventHubTrigger"` －這告訴函式需要監聽 Event Hub 的事件
  * `"name": "events"` －這是用於 Event Hub 事件的參數名稱，與 Python 程式碼中 `main` 函式的參數名稱相同。
  * `"direction": "in"` －這是輸入繫結，Event Hub 的資料會傳入函式
  * `"connection": ""` －這定義要從哪個設定讀取連接字串。在本機執行時，會從 `local.settings.json` 檔案讀取此設定。

    > 💁 連接字串不能儲存在 `function.json` 檔案中，必須從設定讀取，以防止你意外公開連接字串。

1. 由於 [Azure Functions 範本中的錯誤](https://github.com/Azure/azure-functions-templates/issues/1250)， `function.json` 的 `cardinality` 欄位值不正確。將此欄位由 `many` 更新為 `one`:

    ```json
    "cardinality": "one",
    ```

1. 更新 `"connection"` 中的 `function.json` 值，使其指向你新增到 `local.settings.json` 檔案的值：

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 請記住：這必須指向設定，而不是包含實際的連接字串。

1. 連接字串包含 `eventHubName` 值，因此需要清除 `function.json` 檔案中對應的值。將此值更新為空字串：

    ```json
    "eventHubName": "",
    ```

### 任務：執行事件觸發器

1. 確保 IoT Hub 事件監察程式沒有運行。如果它與 Functions 應用程式同時運行，Functions 應用程式便無法連接及取用事件。

    > 💁 多個應用程式可以使用不同的 <em>取用者群組</em>. 連接到 IoT Hub 端點。稍後的課程會討論這些群組。

1. 要執行 Functions 應用程式，請在 VS Code 終端機中執行以下命令：

    ```sh
    func start
    ```

    Functions 應用程式會啟動並找出 `iot-hub-trigger` 函式，然後處理過去一天已傳送至 IoT Hub 的所有事件。

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    在輸出中，每次函式呼叫都會由一個 `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` 區塊包圍，因此你可以知道每次函式呼叫處理了多少條訊息。

1. 確保 IoT 裝置正在運行。你會看到新的土壤濕度訊息出現在 Functions 應用程式中。

1. 停止並重新啟動 Functions 應用程式。你會看到它不會再次處理之前的訊息，只會處理新訊息。

> 💁 VS Code 亦支援對 Functions 進行偵錯。你可以按一下每行程式碼開頭旁的邊緣來設定中斷點，或將游標放在程式碼行上並選擇 *執行 -> 切換中斷點*, ，或按 `F9`。你可以選擇 *執行 -> 開始偵錯*, 、按 `F5`，或選擇 <em>執行及偵錯</em> 窗格中的 <strong>開始偵錯</strong> 按鈕來啟動偵錯工具。這樣便可以查看正在處理的事件詳情。

#### 疑難排解

* 如果出現以下錯誤：

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    請檢查 Azurite 是否正在運行，以及你是否已將 `AzureWebJobsStorage` 中的 `local.settings.json` 設為 `UseDevelopmentStorage=true`.

* 如果出現以下錯誤：

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    請檢查你是否已將 `cardinality` 中的 `function.json` 設為 `one`.

* 如果出現以下錯誤：

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    請檢查你是否已將 `eventHubName` 中的 `function.json` 設為空字串。

## 從無伺服器程式碼傳送直接方法要求

到目前為止，你的 Functions 應用程式一直使用 Event Hub 相容端點監聽來自 IoT Hub 的訊息。現在你需要向 IoT 裝置傳送命令。這需要透過 *Registry Manager*. 以另一種方式連接 IoT Hub。Registry Manager 是一個工具，可讓你查看哪些裝置已向 IoT Hub 註冊，並透過傳送雲端到裝置訊息、直接方法要求或更新裝置對應項來與這些裝置通訊。你亦可以用它在 IoT Hub 中註冊、更新或刪除 IoT 裝置。

要連接 Registry Manager，你需要一個連接字串。

### 任務：取得 Registry Manager 連接字串

1. 要取得連接字串，請執行以下命令：

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. 在 VS Code 中開啟 `local.settings.json` 檔案。在 `Values` 區段內新增以下值：

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    將 `<connection string>` 替換為上一步取得的值。你需要在上一行之後加上逗號，才能使其成為有效的 JSON。

### 任務：向裝置傳送直接方法要求

1. Registry Manager 的 SDK 可透過 Pip 套件取得。將以下一行加入 `requirements.txt` 檔案，以新增對此套件的依賴：

    ```sh
    azure-iot-hub
    ```

1. 確保 VS Code 終端機已啟用虛擬環境，然後執行以下命令來安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

1. 將以下匯入項目加入 `__init__.py` 檔案：

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    這會匯入一些系統程式庫，以及用於與 Registry Manager 互動和傳送直接方法要求的程式庫。

1. 移除 `main` 方法內的程式碼，但保留方法本身。

1. 在 `main` 方法中加入以下程式碼：

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    此程式碼會擷取事件的主體，其中包含 IoT 裝置傳送的 JSON 訊息。

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. 在下方加入以下程式碼：

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    此程式碼會從訊息中取得土壤濕度，然後檢查濕度，並根據數值為 `relay_on` 或 `relay_off` 直接方法的要求建立輔助類別。方法要求不需要承載資料，因此會傳送空的 JSON 文件。

1. 在下方加入以下程式碼：

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    此程式碼會從 `REGISTRY_MANAGER_CONNECTION_STRING` 檔案載入 `local.settings.json` 。此檔案中的值會以環境變數形式提供，可以使用 `os.environ` 函式讀取；該函式會傳回包含所有環境變數的字典。

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. 在此下方加入以下程式碼：

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    此程式碼會指示登錄管理員，將直接方法要求傳送至發送遙測資料的裝置。

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. 執行 Functions 應用程式，並確保 IoT 裝置正在傳送資料。你會看到系統正在處理訊息並傳送直接方法要求。將土壤濕度感應器移入及移出土壤，觀察數值變化，以及繼電器開啟和關閉。

> 💁 你可以在 [程式碼/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) 資料夾中找到此程式碼。

## 將無伺服器程式碼部署至雲端

你的程式碼現已可在本機正常運作，下一步是將 Functions App 部署至雲端。

### 工作 - 建立雲端資源

你的 Functions 應用程式需要部署至 Azure 中的 Functions App 資源，並位於你為 IoT Hub 建立的資源群組內。你亦需要在 Azure 建立儲存體帳戶，以取代目前在本機執行的模擬帳戶。

1. 執行以下命令以建立儲存體帳戶：

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    將 `<storage_name>` 替換為你的儲存體帳戶名稱。由於此名稱會成為用來存取儲存體帳戶的 URL 一部分，因此必須在全球唯一。名稱只能使用小寫字母和數字，不能包含其他字元，而且長度最多為 24 個字元。可使用類似 `sms` 的名稱，並在末尾加入唯一識別碼，例如一些隨機詞語或你的名字。

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. 執行以下命令以建立 Function App：

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    將 `<location>` 替換為你在上一課建立資源群組時所用的位置。

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### 工作 - 上載應用程式設定

開發 Functions App 時，你將一些設定儲存在 `local.settings.json` 檔案中，用來存放 IoT Hub 的連接字串。你需要將這些設定寫入 Azure 中 Functions App 的 Application Settings，讓程式碼可以使用這些設定。

> 🎓 `local.settings.json` 檔案只用於本機開發設定，不應提交至 GitHub 等原始碼控制系統。部署至雲端時，會使用 Application Settings。Application Settings 是在雲端託管的鍵/值組，程式碼或執行階段在連接至 IoT Hub 時，會從環境變數讀取這些設定。

1. 執行以下命令，在 Functions App 的 Application Settings 中設定 `IOT_HUB_CONNECTION_STRING` 設定：

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    將 `<functions_app_name>` 替換為你為 Functions App 使用的名稱。

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. 重複上述步驟，但將 `REGISTRY_MANAGER_CONNECTION_STRING` 的值設為 `local.settings.json` 檔案中相應的值。

執行這些命令時，系統亦會輸出函式應用程式所有 Application Settings 的清單。你可以利用此清單檢查設定值是否正確。

> 💁 你會看到 `AzureWebJobsStorage`已有一個預設值。在你的 `local.settings.json` 檔案中，此值設定為使用本機儲存體模擬器。建立 Functions App 時，你將儲存體帳戶作為參數傳入，系統便會自動在此設定中設好該值。

### 工作 - 將 Functions App 部署至雲端

現在 Functions App 已準備就緒，可以部署程式碼。

1. 在 VS Code 終端機執行以下命令，以發佈 Functions App：

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    將 `<functions_app_name>` 替換為你為 Functions App 使用的名稱。

程式碼會打包並傳送至 Functions App，然後在該處部署及啟動。主控台會輸出大量內容，最後會確認部署完成，並列出已部署的函式。在此情況下，清單只會包含觸發程序。

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

確保 IoT 裝置正在運作。調整土壤濕度，或將感應器移入及移出土壤，以改變濕度水平。你會看到繼電器隨土壤濕度變化而開啟和關閉。

---

## 🚀 挑戰

在上一課中，你透過在繼電器開啟期間，以及關閉後的短時間內取消訂閱 MQTT 訊息，來控制繼電器的計時。你無法在這裏使用此方法 - 你不能取消訂閱 IoT Hub 觸發程序。

思考一下，你可以在 Functions App 中用哪些不同方法處理此問題。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## 複習及自學

* 在以下頁面閱讀有關無伺服器運算的資料： [維基百科上的無伺服器運算頁面](https://wikipedia.org/wiki/Serverless_computing)
* 在以下文章了解在 Azure 使用無伺服器運算，當中亦有更多範例： [Azure 網誌文章《使用無伺服器運算滿足 IoT 需求》](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* 在以下頻道了解更多 Azure Functions： [Azure Functions YouTube 頻道](https://www.youtube.com/c/AzureFunctions)

## 作業

[加入手動繼電器控制](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->