# 將你的植物遷移至雲端

![本課程的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-8.3f21f3c11159e6a0.webp)

> 手繪筆記： [Nitya Narasimhan](https://github.com/nitya)。按一下圖片以查看較大版本。

本課程是以下課程的一部分： [IoT for Beginners 專題 2 - 數碼農業系列](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用 Azure IoT Hub 將你的裝置連接至雲端](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## 簡介

在上一課中，你學會了如何將植物連接至 MQTT 訊息代理程式，並從本機執行的伺服器程式碼控制繼電器。這構成了互聯網連接自動灌溉系統的核心，這類系統的應用範圍由家中的單株植物以至商業農場。

IoT 裝置透過公開 MQTT 訊息代理程式通訊，以示範相關原理，但這並非最可靠或安全的方式。在本課中，你將認識雲端，以及公用雲端服務提供的 IoT 功能。你亦會學習如何將植物由公開 MQTT 訊息代理程式遷移至其中一項雲端服務。

本課將涵蓋：

* [甚麼是雲端？](#what-is-the-cloud)
* [建立雲端訂閱](#create-a-cloud-subscription)
* [雲端 IoT 服務](#cloud-iot-services)
* [在雲端建立 IoT 服務](#create-an-iot-service-in-the-cloud)
* [與 IoT Hub 通訊](#communicate-with-iot-hub)
* [將裝置連接至 IoT 服務](#connect-your-device-to-the-iot-service)

## 甚麼是雲端？

在雲端出現之前，當公司想為員工提供服務時 (例如資料庫或檔案儲存空間)，或為公眾提供服務時 (例如網站)，便會自行建立並運作資料中心。規模可以小至只有少量電腦的房間，大至一幢設有大量電腦的建築物。公司需要管理一切，包括：

* 購買電腦
* 硬件維護
* 電力及冷卻
* 網絡
* 保安，包括保障建築物安全，以及保障電腦上的軟件安全
* 軟件安裝及更新

這可能非常昂貴，需要聘用各類具備專業技能的員工，而且有需要時亦難以迅速作出調整。例如，網上商店若要為繁忙的假日購物季作準備，就必須提前數月規劃，購買更多硬件、進行配置、安裝硬件，以及安裝用於處理銷售流程的軟件。假日購物季結束、銷售額回落後，已付款購買的電腦便會閒置，直至下一個繁忙季節。

✅ 你認為這樣能讓公司迅速應變嗎？如果網上服裝零售商因名人穿着其服裝而突然走紅，他們能否迅速提升運算能力，以應付訂單突然湧入？

### 別人的電腦

雲端常被戲稱為「別人的電腦」。最初的概念很簡單：不用購買電腦，而是租用別人的電腦。雲端運算服務供應商會管理大型資料中心，負責購買及安裝硬件、管理電力和冷卻、網絡、建築物保安、硬件及軟件更新等一切事務。作為客戶，你可以租用所需的電腦；需求激增時租用更多，需求下降時則減少租用數量。這些雲端資料中心遍佈世界各地。

![Microsoft 雲端資料中心](../../../../../translated_images/zh-MO/azure-region-existing.73f704604f2aa6cb.webp)
![Microsoft 雲端資料中心的規劃擴建部分](../../../../../translated_images/zh-MO/azure-region-planned-expansion.a5074a1e8af74f15.webp)

這些資料中心的面積可達數平方公里。上方圖片數年前於一個 Microsoft 雲端資料中心拍攝，展示了最初的規模以及規劃中的擴建部分。清理出來作擴建用途的區域面積超過 5 平方公里。

> 💁 這些資料中心耗電量極大，因此有些設有自己的發電站。由於規模龐大，而且雲端服務供應商投入大量資金，這些資料中心通常非常環保。與大量小型資料中心相比，它們的效率更高，大部分使用可再生能源運作；雲端服務供應商亦致力減少浪費、節約用水，並重新種植森林，以彌補為建造資料中心而砍伐的林木。你可以在以下網站進一步了解一家雲端服務供應商如何致力實現可持續發展： [Azure 可持續發展網站](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 做些資料搜集：了解主要的雲端平台，例如 [Microsoft 的 Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) 或 [Google 的 GCP](https://cloud.google.com)。它們有多少個資料中心？這些資料中心位於世界哪些地方？

使用雲端有助公司降低成本，讓公司專注於最擅長的工作，並將雲端運算專業知識交由服務供應商負責。公司不再需要租用或購買資料中心空間、向不同供應商支付連線和電力費用，或聘請專家。相反，只需每月向雲端服務供應商支付一筆費用，便可處理所有事項。

雲端服務供應商則可利用規模經濟降低成本，例如以較低價格大量購入電腦、投資工具以減少維護工作，甚至自行設計及製造硬件，以提升其雲端服務。

### Microsoft Azure

Azure 是 Microsoft 面向開發人員的雲端平台，也是你在本系列課程中會使用的雲端平台。以下影片簡介 Azure：

[![Azure 概覽影片](../../../../../translated_images/zh-MO/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## 建立雲端訂閱

要使用雲端服務，你需要向雲端服務供應商登記訂閱。本課將登記 Microsoft Azure 訂閱。如果你已有 Azure 訂閱，可以略過此步驟。此處所述的訂閱詳情在撰寫本文時正確，但日後可能會有所變更。

> 💁 如果你透過學校使用本系列課程，學校可能已為你提供 Azure 訂閱。請向老師查詢。

你可以登記兩種不同類型的 Azure 免費訂閱：

* **Azure for Students** - 此訂閱專為年滿 18 歲的學生而設。登記時無需信用卡，並使用學校電郵地址驗證學生身份。登記後，你會獲得 US$$100 雲端資源額度，以及免費服務，包括 IoT 服務的免費版本。此訂閱有效期為 12 個月，只要你仍是學生，每年均可續期。

* **Azure 免費訂閱** - 此訂閱適用於非學生人士。登記訂閱時需要信用卡，但不會向你的信用卡收費；信用卡只用來驗證你是真人而非機械人。你會獲得 $$200 額度，可在首 30 天內用於任何服務，並可使用 Azure 服務的免費層級。額度用完後，除非你轉為按用量付費訂閱，否則不會向你的信用卡收費。

> 💁 Microsoft 確實為未滿 18 歲的學生提供 Azure for Students Starter 訂閱，但在撰寫本文時，此訂閱不支援任何 IoT 服務。

### 任務 - 登記免費雲端訂閱

如果你是年滿 18 歲的學生，可以登記 Azure for Students 訂閱。你需要使用學校電郵地址驗證身份。你可以透過以下其中一種方式登記：

* 登記 GitHub 學生開發者套件： [education.github.com/pack](https://education.github.com/pack)。這可讓你使用多種工具及優惠，包括 GitHub 和 Microsoft Azure。登記開發者套件後，便可啟用 Azure for Students 優惠。

* 直接在以下網址登記 Azure for Students 帳戶： [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 如果系統無法識別你的學校電郵地址，請在此 repo 提交 [問題](https://github.com/Microsoft/IoT-For-Beginners/issues) ，我們會查看能否將你的學校電郵地址加入 Azure for Students 的允許清單。

如果你不是學生，或沒有有效的學校電郵地址，便可以登記 Azure 免費訂閱。

* 在以下網址登記 Azure 免費訂閱： [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## 雲端 IoT 服務

你一直使用的公開測試 MQTT 訊息代理程式是很好的學習工具，但在商業環境中使用有不少缺點：

* 可靠性 - 這是免費服務，沒有任何保證，而且可能隨時停止服務
* 安全性 - 這是公開服務，任何人都可以監聽你的遙測資料，或傳送命令控制你的硬件
* 效能 - 此服務只為少量測試訊息而設，無法應付大量訊息
* 裝置探索 - 無法得知有哪些裝置已連接

雲端 IoT 服務可以解決這些問題。大型雲端服務供應商會維護這些服務，投入大量資源確保可靠性，並會即時處理可能出現的問題。服務內置保安功能，防止黑客讀取你的資料或傳送惡意命令。這些服務的效能亦很高，每天可處理數以百萬計的訊息，並可利用雲端按需要擴展。

> 💁 這些優點需要按月付費，但大部分雲端服務供應商均提供 IoT 服務的免費版本，限制每日訊息數量或可連接的裝置數量。免費版本通常已足以讓開發人員學習使用服務。本課將使用免費版本。

IoT 裝置可使用裝置 SDK 連接至雲端服務 (提供程式碼以使用服務功能的程式庫)，或直接透過 MQTT 或 HTTP 等通訊協定連接。使用裝置 SDK 通常是最簡單的方法，因為 SDK 會為你處理所有事情，例如了解要發佈或訂閱哪些主題，以及如何處理安全性。

![裝置使用裝置 SDK 連接至服務。伺服器程式碼亦透過 SDK 連接至服務](../../../../../translated_images/zh-MO/iot-service-connectivity.7e873847921a5d6f.webp)

然後，你的裝置會透過此服務與應用程式的其他部分通訊，類似於你透過 MQTT 傳送遙測資料及接收命令的方式。這通常會使用服務 SDK 或類似程式庫。訊息會由裝置傳送至服務，讓應用程式的其他元件讀取；之後亦可將訊息傳回裝置。

![沒有有效密鑰的裝置無法連接至 IoT 服務](../../../../../translated_images/zh-MO/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

這些服務會透過了解所有可連接及傳送資料的裝置來實施安全措施：裝置可以預先在服務中註冊，亦可以使用密鑰或憑證，在首次連接服務時自行註冊。未知裝置無法連接；如果嘗試連接，服務會拒絕連線，並忽略它們傳送的訊息。

✅ 做些資料搜集：開放式 IoT 服務容許任何裝置或程式碼連接，有甚麼缺點？你能否找到黑客利用這類服務的具體例子？

應用程式的其他元件可以連接至 IoT 服務，了解所有已連接或已註冊的裝置，並以批次或個別方式直接與它們通訊。

> 💁 IoT 服務亦具備其他功能，而雲端服務供應商亦提供可連接至該服務的額外服務及應用程式。例如，如果你想將所有裝置傳送的遙測訊息儲存在資料庫中，通常只需在雲端服務供應商的設定工具中按幾下，便可將服務連接至資料庫並串流資料。

## 在雲端建立 IoT 服務

現在你已有 Azure 訂閱，可以登記 IoT 服務。Microsoft 的 IoT 服務名為 Azure IoT Hub。

![Azure IoT Hub 標誌](../../../../../translated_images/zh-MO/azure-iot-hub-logo.28a19de76d0a1932.webp)

以下影片簡介 Azure IoT Hub：

[![Azure IoT Hub 概覽影片](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 按一下上方圖片觀看影片

✅ 花點時間搜尋資料，並閱讀以下位置的 IoT Hub 概覽： [Microsoft IoT Hub 文件](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

你可以透過網頁入口網站或命令列介面設定 Azure 中的雲端服務 (CLI)。此任務將使用 CLI。

### 任務 - 安裝 Azure CLI

要使用 Azure CLI，首先必須在你的 PC 或 Mac 上安裝它。

1. 按照以下文件中的指示 [Azure CLI 文件](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) 安裝 CLI。

1. Azure CLI 支援多種擴充功能，可新增管理各類 Azure 服務的功能。請在命令列或終端機執行以下命令，安裝 IoT 擴充功能：

    ```sh
    az extension add --name azure-iot
    ```

1. 在命令列或終端機執行以下命令，透過 Azure CLI 登入 Azure 訂閱。

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 如果您有多個 Azure 訂用帳戶，例如學校提供的訂用帳戶，以及您自己的 Azure for Students 訂用帳戶，便需要選擇要使用的訂用帳戶。執行以下命令，列出您可以存取的所有訂用帳戶：

    ```sh
    az account list --output table
    ```

    在輸出內容中，您會看到每個訂用帳戶的名稱及其 `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    要選擇要使用的訂用帳戶，請使用以下命令：

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    將 `<SubscriptionId>` 替換為您要使用的訂用帳戶 ID。執行此命令後，請重新執行列出帳戶的命令。您會看到 `IsDefault` 欄位會在 `True` 您剛設定的訂用帳戶中標示為

### 工作 - 建立資源群組

Azure 服務（例如 IoT Hub 執行個體、虛擬機器、資料庫或 AI 服務）稱為 <strong>資源</strong>. 每項資源都必須位於一個 <strong>資源群組</strong>, 之中，這是將一項或多項資源按邏輯分組的方式。

> 💁 使用資源群組，代表您可以一次管理多項服務。例如，完成此專案的所有課程後，您可以刪除資源群組，其中的所有資源亦會自動刪除。

1. 世界各地有多個 Azure 資料中心，並劃分為不同區域。建立 Azure 資源或資源群組時，您必須指定要在哪個位置建立。執行以下命令以取得位置清單：

    ```sh
    az account list-locations --output table
    ```

    您會看到一份位置清單。這份清單會很長。

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    記下 `Name` 欄中最接近您的區域的值。您可以在地圖上查看各個區域，地圖位於 [Azure 地理區域頁面](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 執行以下命令，建立名為 `soil-moisture-sensor`的資源群組。資源群組名稱在您的訂用帳戶中必須是唯一的。

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    將 `<location>` 替換為您在上一步選擇的位置。

### 工作 - 建立 IoT Hub

現在，您可以在資源群組中建立 IoT Hub 資源。

1. 使用以下命令建立 IoT Hub 資源：

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    將 `<hub_name>` 替換為您 Hub 的名稱。此名稱必須是全域唯一的，也就是說，任何人建立的其他 IoT Hub 都不能使用相同名稱。此名稱會用於指向 Hub 的 URL，因此必須是唯一的。您可以使用類似 `soil-moisture-sensor-` 的名稱，並在末尾加上唯一識別字，例如一些隨機字詞或您的姓名。

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub 即將建立。完成程序可能需要一分鐘左右。

## 與 IoT Hub 通訊

在上一課中，您使用 MQTT，並在不同主題上來回傳送訊息，而不同主題各有不同用途。IoT Hub 不會透過不同主題傳送訊息，而是提供多種已定義的方式，讓裝置與 Hub 通訊，或讓 Hub 與裝置通訊。

> 💁 在底層，IoT Hub 與裝置之間的通訊可以使用 MQTT、HTTPS 或 AMQP。

* 裝置到雲端 (D2C) 訊息 - 這些訊息由裝置傳送至 IoT Hub，例如遙測資料。您的應用程式程式碼之後可以從 IoT Hub 讀取這些訊息。

    > 🎓 在底層，IoT Hub 使用一項名為 [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)的 Azure 服務。當您編寫程式碼來讀取傳送至 Hub 的訊息時，這些訊息通常稱為事件。

* 雲端到裝置 (C2D) 訊息 - 這些訊息由應用程式程式碼經由 IoT Hub 傳送至 IoT 裝置。

* 直接方法要求 - 這些訊息由應用程式程式碼經由 IoT Hub 傳送至 IoT 裝置，要求裝置執行某項操作，例如控制致動器。這些訊息需要回應，讓您的應用程式程式碼得知訊息是否已成功處理。

* 裝置對應項 - 這些是 JSON 文件，在裝置與 IoT Hub 之間保持同步，用於儲存由裝置回報的設定或其他屬性，或儲存應由 IoT Hub 設定到裝置上的屬性 (稱為所需屬性) 。

IoT Hub 可以在可設定的期間內儲存訊息和直接方法要求 (預設為一天)，因此如果裝置或應用程式程式碼失去連線，重新連線後仍可取回離線期間傳送的訊息。裝置對應項會永久保存在 IoT Hub 中，因此裝置隨時都可以重新連線並取得最新的裝置對應項。

✅ 做些研究：在 IoT Hub 文件中，進一步了解這些訊息類型，請參閱 [裝置到雲端通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)以及 [雲端到裝置通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) 。

## 將裝置連線至 IoT 服務

建立 Hub 後，您的 IoT 裝置便可以連線至該 Hub。只有已註冊的裝置才能連線至服務，因此您需要先註冊裝置。註冊時，您可以取得裝置用來連線的連接字串。此連接字串是裝置專用的，包含 IoT Hub、裝置及允許此裝置連線的密鑰等資訊。

> 🎓 連接字串是指包含連線詳細資料的一段文字的通用名稱。連線至 IoT Hub、資料庫及許多其他服務時都會使用這類字串。它們通常由服務識別碼（例如 URL）和安全資訊（例如密鑰）組成。這些資訊會傳遞至 SDK，以連線至服務。

> ⚠️ 請妥善保管連接字串! 我們會在日後的課程中詳細介紹安全性。

### 工作 - 註冊 IoT 裝置

您可以使用 Azure CLI 將 IoT 裝置註冊至 IoT Hub。

1. 執行以下命令以註冊裝置：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您為 IoT Hub 使用的名稱。

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT 裝置使用 SDK 連線至 IoT Hub 時，需要使用連接字串，其中包含 Hub 的 URL 及密鑰。執行以下命令以取得連接字串：

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您為 IoT Hub 使用的名稱。

1. 請儲存輸出中顯示的連接字串，稍後會用到。

### 工作 - 將 IoT 裝置連線至雲端

按照相關指南，將 IoT 裝置連線至雲端：

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-connect-hub.md)

### 工作 - 監察事件

目前，您不會更新伺服器程式碼，而是可以使用 Azure CLI 監察 IoT 裝置的事件。

1. 確保 IoT 裝置正在執行，並傳送土壤濕度遙測值

1. 在命令提示字元或終端機中執行以下命令，以監察傳送至 IoT Hub 的訊息：

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您為 IoT Hub 使用的名稱。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    的內容 `payload` 會與 IoT 裝置傳送的訊息相符。

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. 這些訊息會自動附帶多項屬性，例如傳送時間戳記。這些屬性稱為 <em>註釋</em>. 要查看所有訊息註釋，請使用以下命令：

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您為 IoT Hub 使用的名稱。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    註釋中的時間值採用 [UNIX 時間](https://wikipedia.org/wiki/Unix_time)，表示自 1970 年 1 月 1 日午夜起經過的秒數。<sup>日</sup> 。

    Exit the event monitor when you are done.

### 工作 - 控制 IoT 裝置

您亦可以使用 Azure CLI，在 IoT 裝置上呼叫直接方法。

1. 在命令提示字元或終端機中執行以下命令，以呼叫 IoT 裝置上的 `relay_on` 方法：

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為您為 IoT Hub 使用的名稱。

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 重複上述步驟，但將 `--method-name` 設為 `relay_off`。您會看到繼電器關閉，以及 IoT 裝置輸出相應的內容。

---

## 🚀 挑戰

IoT Hub 免費層每天允許傳送 8,000 則訊息。您編寫的程式碼每 10 秒傳送一則遙測訊息。每 10 秒傳送一則訊息，一天會傳送多少則訊息？

想一想應該多久傳送一次土壤濕度測量值。您可以如何修改程式碼，以符合免費層的限制，並按所需頻率檢查，但又不會過於頻繁？如果您想新增第二部裝置，又會怎樣？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 複習及自學

Arduino 和 Python 的 IoT Hub SDK 均為開放原始碼。在 GitHub 的程式碼儲存庫中，有多個範例展示如何使用不同的 IoT Hub 功能。

* 如果您使用 Wio Terminal，請查看 [GitHub 上的 Arduino 範例](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* 如果您使用 Raspberry Pi 或虛擬裝置，請查看 [GitHub 上的 Python 範例](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## 作業

[了解雲端服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->