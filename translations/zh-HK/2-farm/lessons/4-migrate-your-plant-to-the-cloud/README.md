# 將你的植物遷移至雲端

![本課程的手繪筆記概覽](../../../../../translated_images/zh-HK/lesson-8.3f21f3c11159e6a0.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片可檢視較大的版本。

本課程是以下系列的一部分 [IoT 初學者系列第 2 個專案：數碼農業](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ，由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用 Azure IoT Hub 將你的裝置連接至雲端](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## 簡介

在上一課中，你學會了如何將植物連接至 MQTT 訊息代理程式，並從本機執行的伺服器程式碼控制繼電器。這構成了自動灌溉系統的核心，而這類連接互聯網的系統適用於各種情況，從家中的單株植物到商業農場皆可使用。

IoT 裝置透過公用 MQTT 訊息代理程式通訊，以示範相關原理，但這並非最可靠或安全的做法。在本課中，你會了解雲端，以及公用雲端服務提供的 IoT 功能。你亦會學習如何將植物從公用 MQTT 訊息代理程式遷移至其中一項雲端服務。

本課會涵蓋：

* [甚麼是雲端？](#what-is-the-cloud)
* [建立雲端訂閱](#create-a-cloud-subscription)
* [雲端 IoT 服務](#cloud-iot-services)
* [在雲端建立 IoT 服務](#create-an-iot-service-in-the-cloud)
* [與 IoT Hub 通訊](#communicate-with-iot-hub)
* [將你的裝置連接至 IoT 服務](#connect-your-device-to-the-iot-service)

## 甚麼是雲端？

在雲端出現之前，當公司想為員工提供服務 (例如資料庫或檔案儲存)，或為公眾提供服務 (例如網站)，便會建造並營運資料中心。規模可以小至只有少量電腦的房間，也可以大至有大量電腦的大樓。公司需要管理所有事情，包括：

* 購買電腦
* 硬件維護
* 電力及冷卻
* 網絡
* 保安，包括保障大樓安全，以及保障電腦上的軟件安全
* 安裝及更新軟件

這樣做成本可能非常高昂，需要各種熟練員工，而且需要改動時速度很慢。例如，網上商店若要為繁忙的節日購物季作準備，就需要提早幾個月計劃購買更多硬件、設定硬件、安裝硬件，以及安裝用來處理銷售流程的軟件。節日購物季結束、銷售額回落後，已付費購買的電腦便會閒置，直至下一個繁忙購物季。

✅ 你認為這種做法能讓公司迅速應變嗎？如果網上服裝零售商因為某位名人被看見穿着其服裝而突然走紅，他們能否及時提升運算能力，以應付訂單突然大量湧入？

### 別人的電腦

雲端常被戲稱為「別人的電腦」。最初的概念很簡單：不用購買電腦，而是租用別人的電腦。雲端運算服務供應商會管理大型資料中心，負責購買和安裝硬件、管理電力及冷卻、網絡、大樓保安、硬件和軟件更新，以及所有其他事項。作為客戶，你可以租用所需的電腦；需求激增時租用更多，需求下降時則減少租用數量。這些雲端資料中心遍佈世界各地。

![Microsoft 雲端資料中心](../../../../../translated_images/zh-HK/azure-region-existing.73f704604f2aa6cb.webp)
![Microsoft 雲端資料中心的擴建計劃](../../../../../translated_images/zh-HK/azure-region-planned-expansion.a5074a1e8af74f15.webp)

這些資料中心的佔地面積可達數平方公里。上面的圖片數年前在一個 Microsoft 雲端資料中心拍攝，展示了最初的規模及計劃中的擴建部分。為擴建清理出的土地面積超過 5 平方公里。

> 💁 這些資料中心耗電量極大，因此有些中心設有自己的發電站。由於規模龐大，而且雲端服務供應商投入大量資金，這些中心通常非常環保。它們比大量小型資料中心更有效率，大部分使用可再生能源；雲端服務供應商亦致力減少浪費、降低用水量，並重新種植森林，以彌補為興建資料中心而砍伐的林木。你可以在以下網站了解其中一間雲端服務供應商如何推動可持續發展： [Azure 可持續發展網站](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 做一些資料搜集：了解主要的雲端平台，例如 [Microsoft Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) 或 [Google GCP](https://cloud.google.com)。它們有多少個資料中心？這些資料中心分佈在哪些地方？

使用雲端有助公司降低成本，亦讓公司專注於最擅長的工作，並將雲端運算方面的專業知識交由服務供應商負責。公司不再需要租用或購買資料中心空間、向不同供應商支付網絡連線及電力費用，或聘請專家。相反，它們只需每月向雲端服務供應商支付一筆費用，便可處理所有事情。

雲端服務供應商可以利用規模經濟降低成本，以較低價格大量購買電腦，投資開發工具以減少維護工作，甚至自行設計和製造硬件，提升雲端服務。

### Microsoft Azure

Azure 是 Microsoft 提供的開發者雲端平台，也是你在這些課程中會使用的雲端平台。以下影片簡短介紹 Azure：

[![Azure 概覽影片](../../../../../translated_images/zh-HK/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## 建立雲端訂閱

若要使用雲端服務，你需要向雲端服務供應商註冊訂閱。本課會註冊 Microsoft Azure 訂閱。若你已有 Azure 訂閱，便可略過此步驟。此處所述的訂閱詳情在撰寫本文時正確，但日後可能會有變更。

> 💁 如果你透過學校使用這些課程，學校可能已為你提供 Azure 訂閱。請向老師查詢。

你可以註冊兩種不同類型的 Azure 免費訂閱：

* **Azure for Students** - 此訂閱是為年滿 18 歲的學生而設。註冊時毋須信用卡，並需使用學校電郵地址驗證學生身份。註冊後，你會獲得 US$$100 的雲端資源消費額，並可使用多項免費服務，包括 IoT 服務的免費版本。有效期為 12 個月，只要你仍是學生，每年都可以續期。

* **Azure 免費訂閱** - 此訂閱適用於非學生人士。註冊訂閱時需要信用卡，但不會向你的信用卡收費；信用卡只用來確認你是真人而非機械人。你會獲得 $ $200 額度，可在首 30 日用於任何服務，亦可使用 Azure 服務的免費層級。額度用完後，除非你轉為按用量付費訂閱，否則不會向你的信用卡收費。

> 💁 Microsoft 確實為未滿 18 歲的學生提供 Azure for Students Starter 訂閱，但在撰寫本文時，此訂閱不支援任何 IoT 服務。

### 任務 - 註冊免費雲端訂閱

如果你是年滿 18 歲的學生，便可以註冊 Azure for Students 訂閱。你需要使用學校電郵地址驗證身份。你可以透過以下其中一種方式註冊：

* 註冊 GitHub 學生開發者套件： [education.github.com/pack](https://education.github.com/pack)。這可讓你使用各種工具和優惠，包括 GitHub 和 Microsoft Azure。註冊開發者套件後，你便可以啟用 Azure for Students 優惠。

* 直接在以下網址註冊 Azure for Students 帳戶： [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 如果系統無法識別你的學校電郵地址，請在此 [儲存庫提出問題](https://github.com/Microsoft/IoT-For-Beginners/issues) ，我們會看看能否將該地址加入 Azure for Students 的允許清單。

如果你不是學生，或沒有有效的學校電郵地址，便可以註冊 Azure 免費訂閱。

* 在以下網址註冊 Azure 免費訂閱： [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## 雲端 IoT 服務

你一直使用的公用 MQTT 測試訊息代理程式是很好的學習工具，但不適合用於商業環境，原因如下：

* 可靠性 - 這是免費服務，沒有任何保證，而且可能隨時停止服務
* 安全性 - 服務是公開的，因此任何人都可以監聽你的遙測資料，或傳送指令控制你的硬件
* 效能 - 服務只為少量測試訊息而設，無法應付大量訊息傳送
* 探索 - 無法得知有哪些裝置已連接

雲端 IoT 服務可解決這些問題。大型雲端服務供應商會維護這些服務，並大量投資以確保可靠性，亦會隨時處理可能出現的問題。服務內置保安功能，防止黑客讀取你的資料或發送未經授權的指令。這些服務亦具備高效能，每日可處理數以百萬計的訊息，並善用雲端按需要擴展。

> 💁 使用這些優勢需要支付月費，但大部分雲端服務供應商都會提供 IoT 服務的免費版本，限制每日可傳送的訊息數量或可連接的裝置數量。這個免費版本通常已足以讓開發者了解服務。本課會使用免費版本。

IoT 裝置可以透過裝置 SDK 連接至雲端服務 (即提供程式碼以使用服務功能的程式庫)，亦可以直接透過 MQTT 或 HTTP 等通訊協定連接。通常使用裝置 SDK 是最簡單的做法，因為它會為你處理所有事情，例如了解要發佈或訂閱哪些主題，以及如何處理安全性。

![裝置透過裝置 SDK 連接至服務。伺服器程式碼亦會透過 SDK 連接至服務](../../../../../translated_images/zh-HK/iot-service-connectivity.7e873847921a5d6f.webp)

然後，你的裝置會透過這項服務與應用程式的其他部分通訊，類似你使用 MQTT 傳送遙測資料和接收指令的方式。通常會使用服務 SDK 或類似的程式庫。訊息會由裝置傳送至服務，應用程式的其他元件可在服務中讀取訊息，然後亦可將訊息傳回裝置。

![沒有有效密鑰的裝置無法連接至 IoT 服務](../../../../../translated_images/zh-HK/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

這些服務會透過識別所有可連接及傳送資料的裝置來實施安全措施：可以預先在服務中註冊裝置，也可以向裝置提供密鑰或憑證，讓它們首次連接時用來向服務註冊。未知裝置無法連接；如果它們嘗試連接，服務便會拒絕連線，並忽略它們傳送的訊息。

✅ 做一些資料搜集：開放式 IoT 服務容許任何裝置或程式碼連接，有甚麼缺點？你能找到黑客利用這種情況的具體例子嗎？

應用程式的其他元件可以連接至 IoT 服務，了解所有已連接或已註冊的裝置，並直接與所有裝置或個別裝置通訊。

> 💁 IoT 服務亦提供其他功能，而雲端服務供應商也提供可連接至該服務的其他服務和應用程式。例如，如果你想將所有裝置傳送的遙測訊息儲存在資料庫中，通常只需在雲端服務供應商的設定工具中按幾下，便可將服務連接至資料庫並串流資料。

## 在雲端建立 IoT 服務

現在你已有 Azure 訂閱，可以註冊 IoT 服務。Microsoft 的 IoT 服務稱為 Azure IoT Hub。

![Azure IoT Hub 標誌](../../../../../translated_images/zh-HK/azure-iot-hub-logo.28a19de76d0a1932.webp)

以下影片簡短介紹 Azure IoT Hub：

[![Azure IoT Hub 概覽影片](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 按一下上方圖片觀看影片

✅ 花點時間搜集資料，並閱讀以下 IoT Hub 概覽： [Microsoft IoT Hub 文件](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

你可以透過網頁入口網站或命令列介面設定 Azure 中提供的雲端服務 (CLI)。此任務會使用 CLI。

### 任務 - 安裝 Azure CLI

若要使用 Azure CLI，首先必須在你的 PC 或 Mac 上安裝它。

1. 按照以下文件中的指示 [Azure CLI 文件](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) 安裝 CLI。

1. Azure CLI 支援多種擴充功能，可增加管理各類 Azure 服務的功能。請在命令列或終端機執行以下指令，安裝 IoT 擴充功能：

    ```sh
    az extension add --name azure-iot
    ```

1. 在命令列或終端機執行以下指令，透過 Azure CLI 登入你的 Azure 訂閱。

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 如果你有多個 Azure 訂用帳戶，例如學校提供的帳戶，以及自己的 Azure for Students 訂用帳戶，你需要選擇要使用的帳戶。執行以下命令以列出你可存取的所有訂用帳戶：

    ```sh
    az account list --output table
    ```

    在輸出內容中，你會看到每個訂用帳戶的名稱，以及其 `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    若要選擇要使用的訂用帳戶，請使用以下命令：

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    將 `<SubscriptionId>` 替換為你想使用的訂用帳戶 ID。執行此命令後，再次執行列出帳戶的命令。你會看到 `IsDefault` 欄會在你剛設定的訂用帳戶中標示為 `True` 。

### 工作 - 建立資源群組

Azure 服務，例如 IoT Hub 執行個體、虛擬機器、資料庫或 AI 服務，統稱為 <strong>資源</strong>. 每項資源都必須位於 <strong>資源群組</strong>, 之內；資源群組是將一項或多項資源邏輯分組的方式。

> 💁 使用資源群組代表你可以一次管理多項服務。例如，完成這個專案的所有課程後，你可以刪除資源群組，其中的所有資源亦會自動刪除。

1. 全球各地設有多個 Azure 資料中心，並劃分為不同區域。建立 Azure 資源或資源群組時，你必須指定要在哪裏建立。執行以下命令以取得位置清單：

    ```sh
    az account list-locations --output table
    ```

    你會看到一份位置清單。清單會很長。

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

    記下 `Name` 欄中距離你最近的區域值。你可以在 [Azure 地理位置頁面](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 執行以下命令，以建立名為 `soil-moisture-sensor`的資源群組。資源群組名稱在你的訂用帳戶中必須是唯一的。

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    將 `<location>` 替換為你在上一個步驟選擇的位置。

### 工作 - 建立 IoT Hub

現在你可以在資源群組中建立 IoT Hub 資源。

1. 使用以下命令建立 IoT Hub 資源：

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    將 `<hub_name>` 替換為你的中樞名稱。這個名稱必須全球唯一，也就是說，任何人建立的其他 IoT Hub 都不能使用相同名稱。這個名稱會用於指向中樞的 URL，因此必須是唯一的。可以使用類似 `soil-moisture-sensor-` 的名稱，並在結尾加上唯一識別碼，例如一些隨機字詞或你的名字。

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub 將會建立。完成此程序可能需要一分鐘左右。

## 與 IoT Hub 通訊

在上一課中，你使用 MQTT，並在不同主題上來回傳送訊息，而每個主題都有不同用途。IoT Hub 不同於透過不同主題傳送訊息，它提供多種既定方式，讓裝置與中樞通訊，或讓中樞與裝置通訊。

> 💁 在底層，IoT Hub 與裝置之間的通訊可以使用 MQTT、HTTPS 或 AMQP。

* 裝置到雲端 (D2C) 訊息 - 這些是由裝置傳送至 IoT Hub 的訊息，例如遙測資料。你的應用程式程式碼之後可以從 IoT Hub 讀取這些訊息。

    > 🎓 在底層，IoT Hub 使用名為 [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)的 Azure 服務。當你編寫程式碼以讀取傳送至中樞的訊息時，這些訊息通常稱為事件。

* 雲端到裝置 (C2D) 訊息 - 這些是由應用程式程式碼透過 IoT Hub 傳送至 IoT 裝置的訊息

* 直接方法要求 - 這些是由應用程式程式碼透過 IoT Hub 傳送至 IoT 裝置的訊息，用來要求裝置執行某項操作，例如控制致動器。這些訊息需要回應，讓你的應用程式程式碼得知訊息是否已成功處理。

* 裝置對應項 - 這些是裝置與 IoT Hub 之間保持同步的 JSON 文件，用來儲存由裝置回報的設定或其他屬性，或是需要在裝置上設定的屬性 (（稱為期望屬性）) （由 IoT Hub 設定）。

IoT Hub 可以在可設定的期間內儲存訊息及直接方法要求 (預設為一天)，因此如果裝置或應用程式程式碼失去連線，它重新連線後仍可取得離線期間傳送的訊息。裝置對應項會永久保存在 IoT Hub 中，因此裝置隨時都可以重新連線並取得最新的裝置對應項。

✅ 做些資料搜集：在 IoT Hub 文件中閱讀更多關於這些訊息類型的資料： [裝置到雲端通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)，以及 [雲端到裝置通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) 。

## 將裝置連線至 IoT 服務

建立中樞後，你的 IoT 裝置便可以連線至該中樞。只有已註冊的裝置才能連線至服務，因此你需要先註冊裝置。註冊時，你可以取得裝置用來連線的連接字串。這個連接字串專屬於該裝置，並包含 IoT Hub、裝置及可讓此裝置連線的密碼金鑰等資訊。

> 🎓 連接字串是泛指包含連線詳細資料的一段文字。連線至 IoT Hub、資料庫及許多其他服務時都會使用這類字串。它們通常包含服務識別資料（例如 URL），以及安全性資訊（例如密碼金鑰）。這些資料會傳遞至 SDK，以連線至服務。

> ⚠️ 連接字串必須妥善保密! 日後的課程會更詳細介紹安全性。

### 工作 - 註冊 IoT 裝置

你可以使用 Azure CLI，將 IoT 裝置註冊至 IoT Hub。

1. 執行以下命令以註冊裝置：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT 裝置使用 SDK 連線至 IoT Hub 時，需要使用連接字串。該字串提供中樞的 URL，以及密碼金鑰。執行以下命令以取得連接字串：

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

1. 請儲存輸出中顯示的連接字串，稍後會用到。

### 工作 - 將 IoT 裝置連線至雲端

按照相關指南，將 IoT 裝置連線至雲端：

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-connect-hub.md)

### 工作 - 監察事件

目前你不會更新伺服器程式碼，而是可以使用 Azure CLI 監察 IoT 裝置的事件。

1. 確保 IoT 裝置正在運作，並傳送土壤濕度遙測值

1. 在命令提示字元或終端機中執行以下命令，以監察傳送至 IoT Hub 的訊息：

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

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

    其中的內容 `payload` 會與 IoT 裝置傳送的訊息相符。

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. 這些訊息會自動附帶多項屬性，例如傳送時間戳記。這些屬性稱為 <em>註釋</em>. 若要查看所有訊息註釋，請使用以下命令：

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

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

    註釋中的時間值採用 [UNIX 時間](https://wikipedia.org/wiki/Unix_time)，代表自 1970 年 1 月 1 日午夜起計的秒數。<sup>日</sup> 。

    Exit the event monitor when you are done.

### 工作 - 控制 IoT 裝置

你亦可以使用 Azure CLI 呼叫 IoT 裝置上的直接方法。

1. 在命令提示字元或終端機中執行以下命令，以呼叫 IoT 裝置上的 `relay_on` 方法：

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 重複上述步驟，但將 `--method-name` 設定為 `relay_off`。你會看到繼電器關閉，以及 IoT 裝置輸出相應的內容。

---

## 🚀 挑戰

IoT Hub 免費層每天允許傳送 8,000 則訊息。你撰寫的程式碼每 10 秒傳送一則遙測訊息。每 10 秒傳送一則訊息，一天會傳送多少則訊息？

想一想應該多久傳送一次土壤濕度測量值。你可以如何修改程式碼，在免費層的限制內，按需要的頻率檢查，但又不會過於頻繁？如果你想加入第二部裝置，又會怎樣？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 回顧及自學

Arduino 和 Python 的 IoT Hub SDK 都是開放原始碼。在 GitHub 上的程式碼存放庫中，有多個範例示範如何使用 IoT Hub 的不同功能。

* 如果你使用 Wio Terminal，請參閱 [GitHub 上的 Arduino 範例](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* 如果你使用 Raspberry Pi 或虛擬裝置，請參閱 [GitHub 上的 Python 範例](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## 作業

[了解雲端服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->