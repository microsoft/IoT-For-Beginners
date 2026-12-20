# 將你的植物遷移至雲端

![本課程的手繪筆記概覽](../../../../../translated_images/zh-TW/lesson-8.3f21f3c11159e6a0.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片可查看較大版本。

本課程是以下系列的一部分 [IoT 入門專案 2－數位農業](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) 由 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![使用 Azure IoT Hub 將你的裝置連線至雲端](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## 簡介

在上一課中，你學會了如何將植物連線至 MQTT broker，並從本機執行的伺服器程式碼控制繼電器。這是自動澆水系統的核心，這類系統透過網際網路連線，應用範圍從家中的單株植物到商業農場。

IoT 裝置透過公用 MQTT broker 通訊，以示範相關原理，但這並不是最可靠或安全的方式。在本課中，你將認識雲端，以及公用雲端服務提供的 IoT 功能。你也會學習如何將植物從公用 MQTT broker 遷移至其中一種雲端服務。

本課將介紹：

* [什麼是雲端？](#what-is-the-cloud)
* [建立雲端訂用帳戶](#create-a-cloud-subscription)
* [雲端 IoT 服務](#cloud-iot-services)
* [在雲端建立 IoT 服務](#create-an-iot-service-in-the-cloud)
* [與 IoT Hub 通訊](#communicate-with-iot-hub)
* [將你的裝置連線至 IoT 服務](#connect-your-device-to-the-iot-service)

## 什麼是雲端？

在雲端出現之前，當公司想要為員工提供服務 (例如資料庫或檔案儲存空間)，或是為大眾提供服務 (例如網站)，就會建置並營運資料中心。規模可能從一間只有少數電腦的房間，到一棟有許多電腦的大樓。公司必須管理所有事務，包括：

* 購買電腦
* 硬體維護
* 電力與冷卻
* 網路
* 安全性，包括維護建築物安全，以及確保電腦上的軟體安全
* 軟體安裝與更新

這可能非常昂貴，需要各種具備專業技能的員工，而且在有需要時也很難快速調整。例如，若網路商店需要為繁忙的假期購物季做準備，就得提前幾個月規劃購買更多硬體、進行設定、安裝硬體，以及安裝執行銷售流程所需的軟體。假期結束、銷售量回落後，這些已經付費購買的電腦就會閒置，直到下一個繁忙購物季。

✅ 你認為這樣能讓公司迅速應變嗎？如果某位名人穿著某家網路服飾零售商的衣服亮相，讓這家店突然爆紅，他們能及時增加運算能力，以應付訂單突然湧入嗎？

### 別人的電腦

雲端常被戲稱為「別人的電腦」。最初的想法很簡單：與其購買電腦，不如租用別人的電腦。雲端運算供應商會管理大型資料中心，負責購買與安裝硬體、管理電力與冷卻、網路、建築物安全、硬體與軟體更新，以及所有其他事務。身為客戶，你可以租用所需的電腦；需求激增時多租一些，需求下降時再減少租用數量。這些雲端資料中心遍布世界各地。

![Microsoft 雲端資料中心](../../../../../translated_images/zh-TW/azure-region-existing.73f704604f2aa6cb.webp)
![Microsoft 雲端資料中心的擴建計畫](../../../../../translated_images/zh-TW/azure-region-planned-expansion.a5074a1e8af74f15.webp)

這些資料中心的面積可能達數平方公里。上方圖片是幾年前在 Microsoft 雲端資料中心拍攝的，呈現了初始規模以及擴建計畫。為擴建清理出的區域超過 5 平方公里。

> 💁 這些資料中心需要大量電力，因此有些設有自己的發電廠。由於規模龐大，而且雲端供應商投入了大量資金，它們通常非常環保。與大量小型資料中心相比，它們的效率更高，主要使用再生能源；雲端供應商也致力於減少浪費、降低用水量，並重新種植森林，以彌補為建置資料中心而砍伐的森林。你可以在以下網站進一步了解某家雲端供應商如何致力於永續發展： [Azure 永續發展網站](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 請做些研究：閱讀主要雲端服務的相關資訊，例如 [Microsoft 的 Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) 或 [Google 的 GCP](https://cloud.google.com)。他們有多少座資料中心？這些資料中心位於世界各地的哪些地方？

使用雲端能降低公司的成本，也讓公司專注於最擅長的事，並將雲端運算專業交由供應商負責。公司不再需要租用或購買資料中心空間、向不同供應商支付連線與電力費用，或聘用專家。相反地，只要每月支付一筆費用給雲端供應商，就能處理所有事務。

雲端供應商則能利用規模經濟降低成本，以較低價格大量採購電腦、投資工具以減少維護工作量，甚至自行設計和製造硬體，進一步提升雲端服務。

### Microsoft Azure

Azure 是 Microsoft 提供給開發人員的雲端平台，也是你將在本系列課程中使用的雲端平台。下方影片簡短介紹了 Azure：

[![Azure 概覽影片](../../../../../translated_images/zh-TW/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## 建立雲端訂用帳戶

若要使用雲端服務，你需要向雲端供應商註冊訂用帳戶。在本課中，你將註冊 Microsoft Azure 訂用帳戶。如果你已經有 Azure 訂用帳戶，可以略過這項工作。此處說明的訂用帳戶詳細資訊以撰寫本文時為準，但日後可能會有所變動。

> 💁 如果你是透過學校使用這些課程，可能已經有可用的 Azure 訂用帳戶。請向老師確認。

你可以註冊兩種不同類型的免費 Azure 訂用帳戶：

* **Azure 學生版** －這是為年滿 18 歲的學生設計的訂用帳戶。註冊時不需要信用卡，只要使用學校電子郵件地址驗證學生身分即可。註冊後，你會獲得 100 美元$的雲端資源使用額度，以及免費服務，包括 IoT 服務的免費版本。此訂用帳戶有效期為 12 個月，只要你仍是學生，每年都可以續約。

* **Azure 免費訂用帳戶** －這是提供給非學生使用者的訂用帳戶。註冊時需要使用信用卡，但不會向你的卡片收費；信用卡僅用於確認你是真人，而不是機器人。你會獲得 $美元的額度，可在前 30 天用於任何服務，另可使用 Azure 服務的免費層級。額度用完後，除非你轉換為隨用隨付訂用帳戶，否則不會向你的卡片收費。

> 💁 Microsoft 確實有提供適用於未滿 18 歲學生的 Azure 學生入門版訂用帳戶，但在撰寫本文時，此訂用帳戶不支援任何 IoT 服務。

### 工作－註冊免費雲端訂用帳戶

如果你是年滿 18 歲的學生，可以註冊 Azure 學生版訂用帳戶。你需要使用學校電子郵件地址驗證身分。你可以透過以下任一方式註冊：

* 在以下網站註冊 GitHub 學生開發者套件： [education.github.com/pack](https://education.github.com/pack)。這可讓你使用多種工具和優惠，包括 GitHub 和 Microsoft Azure。註冊開發者套件後，就可以啟用 Azure 學生版優惠。

* 直接在以下網站註冊 Azure 學生版帳戶： [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 如果系統無法辨識你的學校電子郵件地址，請在 [此存放庫中提出問題](https://github.com/Microsoft/IoT-For-Beginners/issues) ，我們會確認是否能將該地址加入 Azure 學生版的允許清單。

如果你不是學生，或沒有有效的學校電子郵件地址，可以註冊 Azure 免費訂用帳戶。

* 在以下網站註冊 Azure 免費訂用帳戶： [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## 雲端 IoT 服務

你一直使用的公用 MQTT 測試 broker 是很棒的學習工具，但若用於商業情境，則有不少缺點：

* 可靠性－這是免費服務，沒有任何保證，也可能隨時停止運作
* 安全性－這是公用服務，因此任何人都可能監聽你的遙測資料，或傳送命令來控制你的硬體
* 效能－此服務只為少量測試訊息而設計，無法應付大量訊息傳送
* 探索－無法得知有哪些裝置已連線

雲端 IoT 服務能解決這些問題。大型雲端供應商負責維護這些服務，投入大量資源確保可靠性，並隨時準備處理可能發生的問題。這些服務內建安全機制，防止駭客讀取資料或傳送惡意命令。它們的效能也很高，每天能處理數百萬則訊息，並能善用雲端依需求擴充。

> 💁 這些優點需要按月付費，不過多數雲端供應商都提供 IoT 服務的免費版本，每天可傳送的訊息數量或可連線的裝置數量有限。對開發人員來說，這類免費版本通常已足以學習如何使用服務。本課將使用免費版本。

IoT 裝置可透過裝置 SDK 連線至雲端服務 (提供程式碼以使用服務功能的程式庫)，或直接透過 MQTT 或 HTTP 等通訊協定連線。通常使用裝置 SDK 是最簡單的方式，因為它會為你處理所有事情，例如判斷要發佈或訂閱哪些主題，以及如何處理安全性。

![裝置透過裝置 SDK 連線至服務。伺服器程式碼也會透過 SDK 連線至服務](../../../../../translated_images/zh-TW/iot-service-connectivity.7e873847921a5d6f.webp)

接著，你的裝置會透過此服務與應用程式的其他部分通訊，這與你透過 MQTT 傳送遙測資料及接收命令的方式類似。通常會使用服務 SDK 或類似的程式庫。訊息會從裝置傳送至服務，讓應用程式的其他元件讀取，之後也可以將訊息傳回裝置。

![沒有有效密鑰的裝置無法連線至 IoT 服務](../../../../../translated_images/zh-TW/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

這些服務會透過掌握所有可連線並傳送資料的裝置來實作安全性。方法包括預先在服務中註冊裝置，或提供密鑰或憑證給裝置，讓它們在首次連線時用來向服務註冊。未知裝置無法連線；如果它們嘗試連線，服務會拒絕連線並忽略它們傳送的訊息。

✅ 請做些研究：開放式 IoT 服務允許任何裝置或程式碼連線，有什麼缺點？你能找到駭客利用這種情況的具體案例嗎？

應用程式的其他元件可以連線至 IoT 服務，查看所有已連線或已註冊的裝置，並直接對多個裝置或個別裝置進行通訊。

> 💁 IoT 服務也提供其他功能，雲端供應商還提供可與服務連線的其他服務與應用程式。例如，如果你想將所有裝置傳送的遙測訊息存入資料庫，通常只要在雲端供應商的設定工具中點選幾下，就能將服務連線至資料庫並串流資料。

## 在雲端建立 IoT 服務

現在你已經有 Azure 訂用帳戶，可以註冊 IoT 服務。Microsoft 的 IoT 服務名為 Azure IoT Hub。

![Azure IoT Hub 標誌](../../../../../translated_images/zh-TW/azure-iot-hub-logo.28a19de76d0a1932.webp)

下方影片簡短介紹了 Azure IoT Hub：

[![Azure IoT Hub 概覽影片](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 點擊上方圖片觀看影片

✅ 花點時間做些研究，並閱讀以下 IoT Hub 概覽： [Microsoft IoT Hub 文件](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

你可以透過網頁入口網站或命令列介面來設定 Azure 中的雲端服務 (CLI)。在這項工作中，你將使用 CLI。

### 工作－安裝 Azure CLI

若要使用 Azure CLI，首先必須在你的 PC 或 Mac 上安裝它。

1. 請依照 [Azure CLI 文件](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) 中的指示安裝 CLI。

1. Azure CLI 支援多種擴充功能，可新增管理各種 Azure 服務的功能。請在命令列或終端機中執行以下命令，安裝 IoT 擴充功能：

    ```sh
    az extension add --name azure-iot
    ```

1. 在命令列或終端機中執行以下命令，透過 Azure CLI 登入 Azure 訂用帳戶。

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 如果您有多個 Azure 訂用帳戶，例如學校提供的訂用帳戶和自己的 Azure for Students 訂用帳戶，您需要選擇要使用的訂用帳戶。執行下列命令，列出您有權存取的所有訂用帳戶：

    ```sh
    az account list --output table
    ```

    在輸出中，您會看到每個訂用帳戶的名稱及其 `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    若要選取要使用的訂用帳戶，請使用下列命令：

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    將 `<SubscriptionId>` 取代為您要使用的訂用帳戶 ID。執行此命令後，請重新執行列出帳戶的命令。您會看到 `IsDefault` 欄位會在您剛設定的訂用帳戶中標示為 `True` 。

### 工作 - 建立資源群組

IoT Hub 執行個體、虛擬機器、資料庫或 AI 服務等 Azure 服務，稱為 <strong>資源</strong>. 每個資源都必須位於 <strong>資源群組</strong>, 中；資源群組是將一或多個資源邏輯分組的方式。

> 💁 使用資源群組，您就能一次管理多個服務。例如，完成此專案的所有課程後，您可以刪除資源群組，其中的所有資源也會自動刪除。

1. 全球有多個 Azure 資料中心，並劃分為不同區域。建立 Azure 資源或資源群組時，您必須指定要在哪裡建立。執行下列命令以取得位置清單：

    ```sh
    az account list-locations --output table
    ```

    您會看到一份位置清單。清單會很長。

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

    記下 `Name` 欄中的值，該欄代表距離您最近的區域。您可以在 [Azure 地理區域頁面](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 執行下列命令，建立名為 `soil-moisture-sensor`的資源群組。資源群組名稱在您的訂用帳戶中必須是唯一的。

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    將 `<location>` 取代為您在上一個步驟中選取的位置。

### 工作 - 建立 IoT Hub

現在可以在資源群組中建立 IoT Hub 資源。

1. 使用下列命令建立 IoT Hub 資源：

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    將 `<hub_name>` 取代為您的 Hub 名稱。此名稱必須全域唯一，也就是說，任何人建立的其他 IoT Hub 都不能使用相同名稱。此名稱會用於指向 Hub 的 URL，因此必須是唯一的。您可以使用類似 `soil-moisture-sensor-` 的名稱，並在結尾加上唯一識別字，例如幾個隨機單字或您的姓名。

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub 即將建立。完成此作業可能需要一分鐘左右。

## 與 IoT Hub 通訊

在上一堂課中，您使用 MQTT 在不同主題上來回傳送訊息，而且不同主題各有用途。IoT Hub 不必透過不同主題傳送訊息，而是提供多種定義好的通訊方式，讓裝置與 Hub 通訊，或讓 Hub 與裝置通訊。

> 💁 在幕後，IoT Hub 與裝置之間的通訊可以使用 MQTT、HTTPS 或 AMQP。

* 裝置到雲端 (D2C) 訊息 - 這些訊息是從裝置傳送至 IoT Hub，例如遙測資料。您的應用程式程式碼之後可以從 IoT Hub 讀取這些訊息。

    > 🎓 在幕後，IoT Hub 使用一項名為 [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)的 Azure 服務。您撰寫程式碼來讀取傳送至 Hub 的訊息時，這些訊息通常稱為事件。

* 雲端到裝置 (C2D) 訊息 - 這些訊息是由應用程式程式碼透過 IoT Hub 傳送至 IoT 裝置。

* 直接方法要求 - 這些訊息是由應用程式程式碼透過 IoT Hub 傳送至 IoT 裝置，要求裝置執行某項操作，例如控制致動器。這些訊息需要回應，讓您的應用程式程式碼得知是否已成功處理。

* 裝置對應項 - 這些 JSON 文件會在裝置與 IoT Hub 之間保持同步，用於儲存設定或其他屬性；這些屬性可能由裝置回報，也可能是應在裝置上設定的屬性 (（稱為 desired）) ，由 IoT Hub 設定。

IoT Hub 可以在可設定的期間內儲存訊息和直接方法要求 (預設為一天)，因此，如果裝置或應用程式程式碼失去連線，重新連線後仍可取得離線期間傳送的訊息。裝置對應項會永久保存在 IoT Hub 中，因此裝置隨時都能重新連線並取得最新的裝置對應項。

✅ 請進行研究：在 IoT Hub 文件中閱讀更多關於這些訊息類型的資訊： [裝置到雲端通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)以及 [雲端到裝置通訊指南](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) 。

## 將裝置連線至 IoT 服務

建立 Hub 後，您的 IoT 裝置就可以連線至該 Hub。只有已註冊的裝置才能連線至服務，因此您必須先註冊裝置。註冊時，您可以取得裝置用來連線的連接字串。此連接字串是裝置專用的，其中包含 IoT Hub、裝置和祕密金鑰的相關資訊，可讓此裝置進行連線。

> 🎓 連接字串是泛指一段包含連線詳細資料的文字。連線至 IoT Hub、資料庫和許多其他服務時都會使用連接字串。通常包含服務識別資訊（例如 URL）和安全性資訊（例如祕密金鑰）。這些資訊會傳遞給 SDK，以連線至服務。

> ⚠️ 請妥善保管連接字串! 後續課程會更詳細地介紹安全性。

### 工作 - 註冊 IoT 裝置

您可以使用 Azure CLI 將 IoT 裝置註冊至 IoT Hub。

1. 執行下列命令以註冊裝置：

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為您為 IoT Hub 使用的名稱。

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT 裝置使用 SDK 連線至 IoT Hub 時，必須使用連接字串，其中包含 Hub 的 URL 和祕密金鑰。執行下列命令以取得連接字串：

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為您為 IoT Hub 使用的名稱。

1. 請儲存輸出中顯示的連接字串，稍後會用到。

### 工作 - 將 IoT 裝置連線至雲端

按照適用的指南，將 IoT 裝置連線至雲端：

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [單板電腦 - Raspberry Pi/虛擬 IoT 裝置](single-board-computer-connect-hub.md)

### 工作 - 監視事件

目前您不會更新伺服器程式碼，而是可以使用 Azure CLI 監視 IoT 裝置傳送的事件。

1. 請確認 IoT 裝置正在執行，並傳送土壤濕度遙測值

1. 在命令提示字元或終端機中執行下列命令，監視傳送至 IoT Hub 的訊息：

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為您為 IoT Hub 使用的名稱。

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

1. 這些訊息會自動附加多個屬性，例如傳送時間戳記。這些屬性稱為 <em>註解</em>. 若要檢視所有訊息註解，請使用下列命令：

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為您為 IoT Hub 使用的名稱。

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

    註解中的時間值採用 [UNIX 時間](https://wikipedia.org/wiki/Unix_time)，表示自 1970 年 1 月 1 日午夜起經過的秒數。<sup>日</sup> 。

    Exit the event monitor when you are done.

### 工作 - 控制 IoT 裝置

您也可以使用 Azure CLI 呼叫 IoT 裝置上的直接方法。

1. 在命令提示字元或終端機中執行下列命令，在 IoT 裝置上呼叫 `relay_on` 方法：

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    將 `<hub_name>` 取代為您為 IoT Hub 使用的名稱。

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 重複上述步驟，但將 `--method-name` 設為 `relay_off`。您會看到繼電器關閉，以及 IoT 裝置傳回相應的輸出。

---

## 🚀 挑戰

IoT Hub 免費層每天允許傳送 8,000 則訊息。您撰寫的程式碼每 10 秒傳送一則遙測訊息。每 10 秒傳送一則訊息，一天會傳送幾則訊息？

想想土壤濕度應該多久測量一次並傳送資料？如何修改程式碼，才能符合免費層的限制，並在需要時盡可能頻繁地檢查，但又不會太頻繁？如果您想新增第二台裝置呢？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 複習與自學

Arduino 和 Python 的 IoT Hub SDK 都是開放原始碼。在 GitHub 上的程式碼儲存庫中，有許多範例展示如何使用 IoT Hub 的不同功能。

* 如果您使用 Wio Terminal，請參閱 [GitHub 上的 Arduino 範例](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* 如果您使用 Raspberry Pi 或虛擬裝置，請參閱 [GitHub 上的 Python 範例](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## 作業

[了解雲端服務](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->