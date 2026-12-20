# 將應用程式邏輯遷移至雲端

![本課程的圖解筆記總覽](../../../../../translated_images/zh-TW/lesson-9.dfe99c8e891f48e1.webp)

> 圖解筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片可檢視較大版本。


本課程是以下系列課程的一部分 [IoT for Beginners 專案 2：數位農業系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用無伺服器程式碼控制 IoT 裝置](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## 簡介

在上一課中，你學會如何將植物土壤濕度監測和繼電器控制連線至雲端 IoT 服務。接下來要將控制繼電器計時的伺服器程式碼移至雲端。在本課中，你將學習如何使用無伺服器函式來完成這項工作。

本課將涵蓋：

* [什麼是無伺服器？](#what-is-serverless)
* [建立無伺服器應用程式](#create-a-serverless-application)
* [建立 IoT Hub 事件觸發程序](#create-an-iot-hub-event-trigger)
* [從無伺服器程式碼傳送直接方法要求](#send-direct-method-requests-from-serverless-code)
* [將無伺服器程式碼部署至雲端](#deploy-your-serverless-code-to-the-cloud)

## 什麼是無伺服器？

無伺服器（或稱無伺服器運算）是指建立小型程式碼區塊，並在雲端中因應不同類型的事件執行。事件發生時，程式碼便會執行，並取得事件的相關資料。事件可能來自各種來源，包括 Web 要求、佇列中的訊息、資料庫中的資料變更，或 IoT 裝置傳送至 IoT 服務的訊息。

![從 IoT 服務傳送至無伺服器服務的事件，會由多個函式同時處理](../../../../../translated_images/zh-TW/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 如果你之前用過資料庫觸發程序，可以把它想成類似的概念：程式碼會因插入資料列等事件而觸發。

![同時傳送大量事件時，無伺服器服務會擴充規模，讓所有事件都能同時處理](../../../../../translated_images/zh-TW/serverless-scaling.f8c769adf0413fd1.webp)

只有在事件發生時才會執行程式碼，其他時間不會讓程式碼持續運作。事件發生後，程式碼會載入並執行。這讓無伺服器架構具有高度擴充性：如果許多事件同時發生，雲端供應商就能在可用的伺服器上，依需求同時執行多個函式。缺點是，如果你需要在不同事件之間共用資訊，就必須將資訊儲存在資料庫等位置，而不是存在記憶體中。

你的程式碼會撰寫成函式，並以事件詳細資料作為參數。你可以使用多種程式語言撰寫這些無伺服器函式。

> 🎓 無伺服器也稱為函式即服務 (FaaS) 因為每個事件觸發程序都是以程式碼中的函式實作。

儘管名稱如此，無伺服器架構實際上仍會使用伺服器。之所以這樣命名，是因為身為開發人員，你不必在意執行程式碼所需的伺服器，只需關注程式碼能否因應事件執行。雲端供應商會提供無伺服器 <em>執行階段</em> 負責管理伺服器、網路、儲存空間、CPU、記憶體，以及執行程式碼所需的一切資源。採用這種模式時，你無法依伺服器付費，因為沒有專屬伺服器。取而代之的是，你只需依程式碼執行時間和使用的記憶體量付費。

> 💰 無伺服器是雲端中最便宜的程式碼執行方式之一。例如，在撰寫本文時，某家雲端供應商每月允許所有無伺服器函式合計執行 1,000,000 次，超過後才開始收費，費用為 US$每執行 1,000,000 次收取 0.20 美元。程式碼未執行時，你不必付費。

對 IoT 開發人員來說，無伺服器模式非常理想。你可以撰寫一個函式，在連線至雲端 IoT 服務的任何 IoT 裝置傳送訊息時呼叫。程式碼會處理所有傳送的訊息，但只會在需要時執行。

✅ 回想一下你撰寫的伺服器端程式碼，它會透過 MQTT 接聽訊息。這段程式碼如何在雲端以無伺服器方式執行？你認為要如何修改程式碼才能支援無伺服器運算？

> 💁 除了執行程式碼，無伺服器模式也逐漸應用於其他雲端服務。例如，雲端提供無伺服器資料庫，採用無伺服器計價模式，依對資料庫執行的要求付費，例如查詢或插入資料，通常依處理要求所需的工作量計價。例如，使用主索引鍵選取單一資料列的費用，會低於連接多個資料表並傳回數千筆資料的複雜作業。

## 建立無伺服器應用程式

Microsoft 的無伺服器運算服務稱為 Azure Functions。

![Azure Functions 標誌](../../../../../translated_images/zh-TW/azure-functions-logo.1cfc8e3204c9c44a.webp)

下方的短片介紹了 Azure Functions

[![Azure Functions 介紹影片](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 點擊上方圖片觀看影片

✅ 花點時間研究並閱讀 [Microsoft Azure Functions 文件](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions 概觀。若要撰寫 Azure Functions，請先使用你選擇的語言建立 Azure Functions 應用程式。Azure Functions 預設支援 Python、JavaScript、TypeScript、C#、F#、Java 和 Powershell。本課將教你如何使用 Python 撰寫 Azure Functions 應用程式。

> 💁 Azure Functions 也支援自訂處理常式，因此你可以使用任何支援 HTTP 要求的語言撰寫函式，包括 COBOL 等較舊的語言。

Functions 應用程式由一或多個 <em>觸發程序</em> 組成，也就是會因應事件的函式。一個 Functions 應用程式中可以有多個觸發程序，並共用相同的設定。例如，在 Functions 應用程式的設定檔中，你可以加入 IoT Hub 的連線詳細資料，讓應用程式中的所有函式都能使用這些資料來連線並接聽事件。

### 工作 - 安裝 Azure Functions 工具

> 撰寫本文時，Azure Functions 程式碼工具尚未完全支援搭配 Python 專案在 Apple Silicon 上運作。你需要改用 Intel 處理器的 Mac、Windows 電腦或 Linux 電腦。

Azure Functions 的一項優點是可以在本機執行。雲端使用的相同執行階段也能在你的電腦上執行，讓你撰寫可回應 IoT 訊息的程式碼，並在本機執行。你甚至可以在處理事件時偵錯程式碼。程式碼確認沒問題後，就可以部署至雲端。

Azure Functions 工具以 CLI 形式提供，稱為 Azure Functions Core Tools。

1. 請依照以下文件中的指示安裝 Azure Functions Core Tools： [Azure Functions Core Tools 文件](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. 安裝 VS Code 的 Azure Functions 擴充功能。此擴充功能提供建立、偵錯及部署 Azure Functions 的支援。請參閱 [Azure Functions 擴充功能文件](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) 以瞭解如何在 VS Code 中安裝此擴充功能。

將 Azure Functions 應用程式部署至雲端時，需要使用少量的雲端儲存空間來存放應用程式檔案和記錄檔等資料。在本機執行 Functions 應用程式時，你仍需要連線至雲端儲存空間，但可以改用名為 [Azurite](https://github.com/Azure/Azurite)的儲存體模擬器，而非實際的雲端儲存空間。它會在本機執行，但運作方式與雲端儲存空間相同。

> 🎓 在 Azure 中，Azure Functions 使用的儲存體是 Azure Storage 帳戶。這些帳戶可以儲存檔案、Blob、資料表中的資料或佇列中的資料。多個應用程式可以共用一個儲存體帳戶，例如 Functions 應用程式和 Web 應用程式。

1. Azurite 是 Node.js 應用程式，因此你需要安裝 Node.js。你可以在以下網站找到下載和安裝指示： [Node.js 網站](https://nodejs.org/)。如果你使用 Mac，也可以透過 [Homebrew](https://formulae.brew.sh/formula/node).

1. 使用以下命令安裝 Azurite (`npm` 是安裝 Node.js 時一併安裝的工具):

    ```sh
    npm install -g azurite
    ```

1. 建立一個名為 `azurite` 的資料夾，供 Azurite 儲存資料：

    ```sh
    mkdir azurite
    ```

1. 執行 Azurite，並將這個新資料夾傳入：

    ```sh
    azurite --location azurite
    ```

    Azurite 儲存體模擬器將會啟動，並準備好讓本機 Functions 執行階段連線。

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

Azure Functions CLI 可用來建立新的 Functions 應用程式。

1. 為 Functions 應用程式建立資料夾並切換至該資料夾。將資料夾命名為 `soil-moisture-trigger`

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
        * 如果你使用命令提示字元，或透過 Windows Terminal 開啟的命令提示字元，請執行：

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

    > 💁 這些命令應在你建立虛擬環境時所在的位置執行。你不需要切換至 `.venv` 資料夾；啟用虛擬環境的命令，以及安裝套件或執行程式碼的命令，都應在建立虛擬環境時所在的資料夾中執行。

1. 執行以下命令，在此資料夾中建立 Functions 應用程式：

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    這會在目前資料夾中建立三個檔案：

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. 此 `local.settings.json` 檔案包含 Functions 應用程式將使用的儲存體帳戶設定。此設定預設為空白，因此必須設定。若要連線至 Azurite 本機儲存體模擬器，請將此值設為：

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. 使用 requirements 檔案安裝必要的 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 必要的 Pip 套件必須列在此檔案中，如此一來，Functions 應用程式部署至雲端時，執行階段才能確保安裝正確的套件。

1. 若要測試一切是否正常運作，可以啟動 Functions 執行階段。請執行以下命令：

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

    > ⚠️ 如果收到防火牆通知，請授予存取權，因為 `func` 應用程式需要讀取和寫入網路的權限。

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
    > 只要 Functions 應用程式正常啟動並列出執行中的函式，就可以忽略這些訊息。如 [Microsoft Docs 問答區的這個問題](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) 所述，這些訊息可以忽略。

1. 按下 `ctrl+c`.

1. 開啟 VS Code 中的目前資料夾：你可以先開啟 VS Code，再開啟此資料夾；也可以執行以下命令：

    ```sh
    code .
    ```

    VS Code 會偵測到你的 Functions 專案，並顯示通知：

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![此通知](../../../../../translated_images/zh-TW/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. 請確認 VS Code 終端機中的 Python 虛擬環境正在執行。必要時，請將其終止並重新啟動。

## 建立 IoT Hub 事件觸發程序

Functions 應用程式是無伺服器程式碼的外殼。若要回應 IoT Hub 事件，可以在此應用程式中新增 IoT Hub 觸發程序。此觸發程序需要連線至傳送到 IoT Hub 的訊息串流，並對這些訊息做出回應。若要取得此訊息串流，觸發程序必須連線至 IoT Hub 的 <em>事件中樞相容端點</em>.

IoT Hub 是以另一項名為 Azure Event Hubs 的 Azure 服務為基礎。Event Hubs 是一項可讓您傳送和接收訊息的服務，而 IoT Hub 則在此基礎上擴充了 IoT 裝置功能。連線至 IoT Hub 以讀取訊息的方式，與使用 Event Hubs 時相同。

✅ 請自行研究：閱讀 [Azure Event Hubs 文件](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)中的 Event Hubs 概觀。其基本功能與 IoT Hub 有何異同？

IoT 裝置若要連線至 IoT Hub，必須使用密鑰，以確保只有獲准的裝置才能連線。連線以讀取訊息時也是如此，您的程式碼需要一個包含密鑰及 IoT Hub 詳細資料的連接字串。

> 💁 您取得的預設連接字串具有 **iothubowner** 權限，任何使用它的程式碼都能取得 IoT Hub 的完整權限。理想情況下，您應使用所需的最低權限進行連線。下一課將介紹這部分內容。

觸發程序連線後，無論訊息是由哪個裝置傳送，函式中的程式碼都會針對傳送到 IoT Hub 的每則訊息執行。訊息會作為參數傳遞給觸發程序。

### 工作 - 取得事件中樞相容端點的連接字串

1. 在 VS Code 終端機中執行下列命令，以取得 IoT Hub 事件中樞相容端點的連接字串：

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您用於 IoT Hub 的名稱。

1. 在 VS Code 中，開啟 `local.settings.json` 檔案。在 `Values` 區段中新增下列值：

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    將 `<connection string>` 替換為上一步的值。您需要在上一行後面加上逗號，才能讓這段內容成為有效的 JSON。

### 工作 - 建立事件觸發程序

現在可以建立事件觸發程序了。

1. 在 VS Code 終端機中，從 `soil-moisture-trigger` 資料夾內執行下列命令：

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    這會建立名為 `iot-hub-trigger`的新函式。觸發程序會連線至 IoT Hub 上的事件中樞相容端點，因此您可以使用事件中樞觸發程序。沒有專用的 IoT Hub 觸發程序。

這會在 `soil-moisture-trigger` 資料夾中建立一個名為 `iot-hub-trigger` 的資料夾，其中包含此函式。此資料夾中會有下列檔案：

* `__init__.py` - 這是包含觸發程序的 Python 程式碼檔案，並使用標準 Python 檔名慣例將此資料夾轉換為 Python 模組。

    此檔案會包含下列程式碼：

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    觸發程序的核心是 `main` 函式。IoT Hub 的事件會傳遞給此函式。此函式有一個名為 `event` 的參數，其中包含一個 `EventHubEvent`。每當有訊息傳送至 IoT Hub，此函式就會收到該訊息並以 `event`作為參數呼叫，並同時傳入屬性；這些屬性與您在上一課中看到的註釋相同。

    The core of this function logs the event.

* `function.json` - 其中包含觸發程序的設定。主要設定位於名為 `bindings`的區段。繫結是指 Azure Functions 與其他 Azure 服務之間的連線。此函式具有事件中樞的輸入繫結，也就是連線至事件中樞並接收資料。

    > 💁 您也可以設定輸出繫結，將函式的輸出傳送至其他服務。例如，您可以新增資料庫的輸出繫結，並從函式傳回 IoT Hub 事件，系統就會自動將事件插入資料庫。

    ✅ 請自行研究：閱讀 [Azure Functions 觸發程序和繫結概念文件](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    的 `bindings` 區段包含繫結的設定。需要注意的值如下：

  * `"type": "eventHubTrigger"` - 這會告訴函式，它需要接聽來自事件中樞的事件
  * `"name": "events"` - 這是事件中樞事件所使用的參數名稱。此名稱會與 Python 程式碼中 `main` 函式的參數名稱相符。
  * `"direction": "in"` - 這是輸入繫結，事件中樞的資料會傳入函式
  * `"connection": ""` - 這會定義讀取連接字串的設定名稱。在本機執行時，系統會從 `local.settings.json` 檔案讀取此設定。

    > 💁 連接字串不能儲存在 `function.json` 檔案中，必須從設定讀取。這樣可避免您不小心公開連接字串。

1. 由於 [Azure Functions 範本中有一個錯誤](https://github.com/Azure/azure-functions-templates/issues/1250)， `function.json` 的 `cardinality` 欄位值不正確。請將此欄位從 `many` 更新為 `one`:

    ```json
    "cardinality": "one",
    ```

1. 更新 `"connection"` 在 `function.json` 檔案中的值，讓它指向您在 `local.settings.json` 檔案中新增的新值：

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 請記住 - 此處必須指向設定，而不是包含實際的連接字串。

1. 連接字串包含 `eventHubName` 值，因此 `function.json` 檔案中的此值需要清除。請將此值更新為空字串：

    ```json
    "eventHubName": "",
    ```

### 工作 - 執行事件觸發程序

1. 請確認您沒有執行 IoT Hub 事件監視器。如果它與 Functions 應用程式同時執行，Functions 應用程式將無法連線及取用事件。

    > 💁 多個應用程式可以使用不同的 <em>取用者群組</em>. 這些內容會在後續課程中介紹。

1. 若要執行 Functions 應用程式，請在 VS Code 終端機中執行下列命令

    ```sh
    func start
    ```

    Functions 應用程式會啟動，並探索 `iot-hub-trigger` 函式。接著，它會處理過去一天內已傳送至 IoT Hub 的所有事件。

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

    每次呼叫函式時，輸出內容都會以 `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` 區塊括住，讓您查看每次函式呼叫處理了多少則訊息。

1. 請確認 IoT 裝置正在執行。您會看到新的土壤濕度訊息出現在 Functions 應用程式中。

1. 停止並重新啟動 Functions 應用程式。您會看到它不會再次處理先前的訊息，只會處理新訊息。

> 💁 VS Code 也支援對 Functions 進行偵錯。您可以按一下每行程式碼開頭旁的邊框來設定中斷點，或將游標放在程式碼行上並選取 *執行 -> 切換中斷點*, 或按下 `F9`。您可以選取 *執行 -> 開始偵錯*, 按下 `F5`，或選取 <em>執行和偵錯</em> 窗格，再選取 <strong>開始偵錯</strong> 按鈕來啟動偵錯工具。如此一來，您就能查看正在處理的事件詳細資料。

#### 疑難排解

* 如果您遇到下列錯誤：

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    請確認 Azurite 正在執行，且您已在 `AzureWebJobsStorage` 檔案中將 `local.settings.json` 設定為 `UseDevelopmentStorage=true`.

* 如果您遇到下列錯誤：

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    請確認您已將 `cardinality` 檔案中的 `function.json` 設定為 `one`.

* 如果您遇到下列錯誤：

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    請確認您已將 `eventHubName` 檔案中的 `function.json` 設定為空字串。

## 從無伺服器程式碼傳送直接方法要求

目前為止，您的 Functions 應用程式會使用事件中樞相容端點接聽來自 IoT Hub 的訊息。現在，您需要將命令傳送至 IoT 裝置。這需要透過 <em>登錄管理員</em>. 登錄管理員是一項工具，可讓您查看已向 IoT Hub 註冊的裝置，並透過傳送雲端對裝置訊息、直接方法要求或更新裝置對應項，與這些裝置通訊。您也可以使用它在 IoT Hub 中註冊、更新或刪除 IoT 裝置。

若要連線至登錄管理員，您需要一個連接字串。

### 工作 - 取得登錄管理員連接字串

1. 若要取得連接字串，請執行下列命令：

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您用於 IoT Hub 的名稱。

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. 在 VS Code 中，開啟 `local.settings.json` 檔案。在 `Values` 區段中新增下列值：

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    將 `<connection string>` 替換為上一步的值。您需要在上一行後面加上逗號，才能讓這段內容成為有效的 JSON。

### 工作 - 向裝置傳送直接方法要求

1. 登錄管理員的 SDK 可透過 Pip 套件取得。請在 `requirements.txt` 檔案中新增下列行，以新增此套件的相依性：

    ```sh
    azure-iot-hub
    ```

1. 請確認 VS Code 終端機已啟用虛擬環境，然後執行下列命令來安裝 Pip 套件：

    ```sh
    pip install -r requirements.txt
    ```

1. 在 `__init__.py` 檔案中新增下列匯入項目：

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    這會匯入一些系統程式庫，以及用於與登錄管理員互動並傳送直接方法要求的程式庫。

1. 移除 `main` 方法內的程式碼，但保留方法本身。

1. 在 `main` 方法中新增下列程式碼：

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    此程式碼會擷取事件本文，其中包含 IoT 裝置傳送的 JSON 訊息。

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. 在下方新增下列程式碼：

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    此程式碼會從訊息中取得土壤濕度，接著檢查土壤濕度，並依據其值建立直接方法要求的輔助類別，以執行 `relay_on` 或 `relay_off` 直接方法。方法要求不需要承載，因此會傳送空的 JSON 文件。

1. 在下方新增下列程式碼：

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    此程式碼會從 `REGISTRY_MANAGER_CONNECTION_STRING` 檔案載入 `local.settings.json` 。此檔案中的值會以環境變數的形式提供，您可以使用 `os.environ` 函式讀取這些值；此函式會傳回所有環境變數的字典。

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. 在這段程式碼下方加入以下程式碼：

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    這段程式碼會指示登錄管理員，將直接方法要求傳送給傳送遙測資料的裝置。

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. 執行 Functions 應用程式，並確認 IoT 裝置正在傳送資料。您會看到訊息正在處理，且直接方法要求正在傳送。將土壤濕度感測器移入和移出土壤，觀察數值變化以及繼電器的開啟和關閉。

> 💁 您可以在 [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) 資料夾中找到這段程式碼。

## 將無伺服器程式碼部署至雲端

您的程式碼現在已可在本機正常運作，接下來要將 Functions App 部署至雲端。

### 工作 - 建立雲端資源

您的 Functions App 必須部署至 Azure 中的 Functions App 資源，並位於您為 IoT Hub 建立的資源群組內。您也需要在 Azure 中建立儲存體帳戶，以取代目前在本機執行的模擬儲存體帳戶。

1. 執行以下命令以建立儲存體帳戶：

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    將 `<storage_name>` 替換為儲存體帳戶名稱。這個名稱必須是全域唯一的，因為它會成為用來存取儲存體帳戶之 URL 的一部分。名稱只能使用小寫字母和數字，不得包含其他字元，且長度上限為 24 個字元。可以使用類似 `sms` 的名稱，並在結尾加上唯一識別碼，例如幾個隨機單字或您的姓名。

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

    將 `<location>` 替換為您在上一課建立資源群組時使用的位置。

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### 工作 - 上傳應用程式設定

開發 Functions App 時，您將一些設定儲存在 `local.settings.json` 檔案中，用來存放 IoT Hub 的連接字串。這些設定需要寫入 Azure 中 Functions App 的應用程式設定，程式碼才能使用它們。

> 🎓 `local.settings.json` 檔案僅供本機開發設定使用，不應簽入 GitHub 等原始程式碼控管系統。部署至雲端後，則會使用應用程式設定。應用程式設定是索引鍵/值組，儲存在雲端，並由程式碼或執行階段從環境變數讀取，以連線至 IoT Hub。

1. 執行以下命令，在 Functions App 的應用程式設定中設定 `IOT_HUB_CONNECTION_STRING` 設定：

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    將 `<functions_app_name>` 替換為您用於 Functions App 的名稱。

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. 重複上述步驟，但將 `REGISTRY_MANAGER_CONNECTION_STRING` 的值設為 `local.settings.json` 檔案中對應的值。

執行這些命令時，也會輸出函式應用程式的所有應用程式設定清單。您可以藉此確認設定值是否正確。

> 💁 您會看到 `AzureWebJobsStorage`已經有一個設定值。在您的 `local.settings.json` 檔案中，這項設定原本設為使用本機儲存體模擬器。建立 Functions App 時，您將儲存體帳戶做為參數傳入，系統便會自動設定此項設定。

### 工作 - 將 Functions App 部署至雲端

現在 Functions App 已準備就緒，可以部署程式碼了。

1. 在 VS Code 終端機中執行以下命令，以發佈 Functions App：

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    將 `<functions_app_name>` 替換為您用於 Functions App 的名稱。

程式碼會封裝後傳送至 Functions App，接著在其中部署並啟動。終端機會輸出大量內容，最後顯示部署確認訊息和已部署函式的清單。在此情況下，清單中只會有觸發程序。

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

確認 IoT 裝置正在運作。調整土壤濕度，或將感測器移入和移出土壤，以改變濕度值。土壤濕度變化時，您會看到繼電器開啟和關閉。

---

## 🚀 挑戰

在上一課中，您透過在繼電器開啟時，以及關閉後的一小段時間內取消訂閱 MQTT 訊息，來控制繼電器的計時。您無法在這裡使用這種方法，因為您不能取消訂閱 IoT Hub 觸發程序。

思考一下，您可以在 Functions App 中如何處理這種情況。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## 複習與自學

* 在以下頁面閱讀無伺服器運算的相關資訊： [維基百科上的無伺服器運算頁面](https://wikipedia.org/wiki/Serverless_computing)
* 閱讀 Azure 中使用無伺服器架構的相關資訊，以及以下頁面中的更多範例： [Azure 部落格文章：以無伺服器架構滿足 IoT 需求](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* 在以下頻道深入了解 Azure Functions： [Azure Functions YouTube 頻道](https://www.youtube.com/c/AzureFunctions)

## 作業

[新增手動繼電器控制](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->