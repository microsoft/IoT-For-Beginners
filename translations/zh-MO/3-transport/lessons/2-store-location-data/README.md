# 儲存位置資料

![本課程的圖解筆記概覽](../../../../../translated_images/zh-MO/lesson-12.ca7f53039712a3ec.webp)

> 圖解筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片以檢視較大版本。

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## 簡介

在上一課中，你學會了如何使用 GPS 感應器擷取位置資料。若要使用這些資料來顯示載有食物的貨車位置及其行程，就需要將資料傳送至雲端的 IoT 服務，然後儲存在某個位置。

在本課中，你將了解儲存 IoT 資料的不同方式，並學習如何使用無伺服器程式碼，儲存來自 IoT 服務的資料。

本課將涵蓋：

* [結構化與非結構化資料](#structured-and-unstructured-data)
* [將 GPS 資料傳送至 IoT Hub](#send-gps-data-to-an-iot-hub)
* [熱路徑、暖路徑及冷路徑](#hot-warm-and-cold-paths)
* [使用無伺服器程式碼處理 GPS 事件](#handle-gps-events-using-serverless-code)
* [Azure 儲存體帳戶](#azure-storage-accounts)
* [將無伺服器程式碼連接至儲存體](#connect-your-serverless-code-to-storage)

## 結構化與非結構化資料

電腦系統會處理資料，而資料的形狀和大小各有不同，從單一數字、大量文字，到影片、影像和 IoT 資料都有。資料通常可分為兩類—— <em>結構化</em> 資料和 <em>非結構化</em> 資料。

* <strong>結構化資料</strong> 是指具有明確且固定結構，並且不會改變的資料，通常會對應至具有關聯的資料表。例子包括個人的詳細資料，例如姓名、出生日期和地址。

* <strong>非結構化資料</strong> 是指沒有明確且固定結構的資料，包括結構可能經常改變的資料。例子包括文件，例如文字文件或試算表。

✅ 做些研究：你能想到其他結構化和非結構化資料的例子嗎？

> 💁 此外還有半結構化資料，這類資料具有結構，但不符合固定的資料表格式

IoT 資料通常被視為非結構化資料。

想像一下，你正在為大型商業農場的車隊加裝 IoT 裝置。你可能會想為不同類型的車輛使用不同裝置。例如：

* 對於拖拉機等農用車輛，你會想使用 GPS 資料，確保它們在正確的田地工作
* 對於將食物運送到倉庫的貨車，你除了需要 GPS 資料，還需要速度和加速度資料，以確保司機安全駕駛，以及記錄司機身份和開始/停止資料，以確保司機遵守當地的工時法例
* 對於冷藏貨車，你還需要溫度資料，以確保食物在運送途中不會過熱或過冷而變質

這些資料可能會不斷變化。例如，如果 IoT 裝置位於貨車駕駛室內，當拖車更換時，它傳送的資料可能會改變；例如，只有使用冷藏拖車時才傳送溫度資料。

✅ 還可能擷取哪些其他 IoT 資料？想想貨車可以運載的貨物類型，以及維護資料。

這些資料因車輛而異，但都會傳送至同一個 IoT 服務進行處理。IoT 服務必須能夠處理這些非結構化資料，並以可供搜尋或分析的方式儲存，同時支援不同的資料結構。

### SQL 與 NoSQL 儲存體

資料庫是讓你儲存和查詢資料的服務。資料庫分為兩種類型——SQL 和 NoSQL

#### SQL 資料庫

最早的資料庫是關聯式資料庫管理系統 (RDBMS)，亦即關聯式資料庫。這類資料庫亦稱為 SQL 資料庫，名稱源自用來與其互動的結構化查詢語言 (SQL) ，可用來新增、移除、更新或查詢資料。這些資料庫由結構描述組成，即一組定義明確的資料表，與試算表相似。每個資料表都有多個具名欄位。插入資料時，你會在資料表中新增一列，並為各欄位填入值。這會令資料保持非常固定的結構——不過，你可以讓欄位留空；若要新增欄位，則必須在資料庫中進行，並為現有資料列填入值。這些資料庫具有關聯性，也就是一個資料表可以與另一個資料表建立關聯。

![關聯式資料庫，其中 User 資料表的 ID 與 purchases 資料表中的 user ID 欄位相關聯，而 products 資料表的 ID 則與 purchases 資料表中的 product ID 相關聯](../../../../../translated_images/zh-MO/sql-database.be160f12bfccefd3.webp)

例如，如果你將使用者的個人詳細資料儲存在資料表中，就會為每位使用者設定某種內部唯一 ID，並在包含使用者姓名和地址的資料表資料列中使用該 ID。如果你之後想在另一個資料表中儲存該使用者的其他詳細資料，例如購買記錄，就可以在新資料表中加入一個欄位，用來記錄該使用者的 ID。查找使用者時，你可以使用其 ID，從一個資料表取得個人詳細資料，並從另一個資料表取得購買記錄。

SQL 資料庫非常適合儲存結構化資料，也適合用於確保資料符合你的結構描述。

✅ 如果你之前沒有使用過 SQL，請花點時間閱讀 [維基百科上的 SQL 頁面](https://wikipedia.org/wiki/SQL).

一些知名的 SQL 資料庫包括 Microsoft SQL Server、MySQL 和 PostgreSQL。

✅ 做些研究：閱讀其中一些 SQL 資料庫及其功能的相關資料。

#### NoSQL 資料庫

NoSQL 資料庫之所以稱為 NoSQL，是因為它們不像 SQL 資料庫那樣具有固定結構。它們亦稱為文件資料庫，因為可以儲存文件等非結構化資料。

> 💁 雖然名稱如此，但有些 NoSQL 資料庫允許你使用 SQL 查詢資料。

![NoSQL 資料庫中資料夾內的文件](../../../../../translated_images/zh-MO/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL 資料庫沒有預先定義的結構描述來限制資料的儲存方式；相反，你可以插入任何非結構化資料，通常會使用 JSON 文件。這些文件可以像電腦上的檔案一樣整理到資料夾中。每份文件的欄位可以與其他文件不同——例如，如果你要儲存農場車輛的 IoT 資料，部分文件可能有加速度計和速度資料欄位，其他文件則可能有拖車內的溫度欄位。如果你新增一種配備內置磅秤、用來追蹤所載農產品重量的新貨車類型，IoT 裝置便可以新增這個欄位，而且無須更改資料庫即可儲存。

一些知名的 NoSQL 資料庫包括 Azure CosmosDB、MongoDB 和 CouchDB。

✅ 做些研究：閱讀其中一些 NoSQL 資料庫及其功能的相關資料。

在本課中，你將使用 NoSQL 儲存體來儲存 IoT 資料。

## 將 GPS 資料傳送至 IoT Hub

在上一課中，你從連接至 IoT 裝置的 GPS 感應器擷取了 GPS 資料。若要在雲端儲存這些 IoT 資料，你需要將其傳送至 IoT 服務。你將再次使用 Azure IoT Hub，也就是在上一個專案中使用過的同一個 IoT 雲端服務。

![從 IoT 裝置將 GPS 遙測資料傳送至 IoT Hub](../../../../../translated_images/zh-MO/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### 工作——將 GPS 資料傳送至 IoT Hub

1. 使用免費層建立新的 IoT Hub。

    > ⚠️ 如有需要，你可以參考 [專案 2 第 4 課中建立 IoT Hub 的指示](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) 。

    記得建立新的資源群組。為新的資源群組命名 `gps-sensor`，並為新的 IoT Hub 設定一個以 `gps-sensor`為基礎的唯一名稱，例如 `gps-sensor-<your name>`.

    > 💁 如果你仍保留上一個專案中的 IoT Hub，可以重新使用。建立其他服務時，記得使用此 IoT Hub 的名稱及其所屬的資源群組。

1. 在 IoT Hub 中新增裝置。將此裝置命名為 `gps-sensor`。取得該裝置的連接字串。

1. 使用上一步取得的裝置連接字串，更新裝置程式碼，將 GPS 資料傳送至新的 IoT Hub。

    > ⚠️ 如有需要，你可以參考 [專案 2 第 4 課中將裝置連接至 IoT 的指示](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) 。

1. 傳送 GPS 資料時，請使用以下格式的 JSON：

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. 每分鐘傳送一次 GPS 資料，以免用完每日訊息配額。

如果你使用 Wio Terminal，記得加入所有必要的程式庫，並使用 NTP 伺服器設定時間。你的程式碼亦需要確保在傳送 GPS 位置之前，已從序列埠讀取所有資料；請沿用上一課的現有程式碼。使用以下程式碼建構 JSON 文件：

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

如果你使用 Virtual IoT 裝置，記得使用虛擬環境安裝所有必要的程式庫。

對於 Raspberry Pi 和 Virtual IoT 裝置，請使用上一課的現有程式碼取得緯度和經度值，然後使用以下程式碼，以正確的 JSON 格式傳送這些值：

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 你可以在以下位置找到此程式碼： [程式碼/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [程式碼/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) 或 [程式碼/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) 資料夾。

執行裝置程式碼，並使用 `az iot hub monitor-events` CLI 命令確保訊息正傳送至 IoT Hub。

## 熱路徑、暖路徑及冷路徑

從 IoT 裝置流向雲端的資料，不一定會即時處理。有些資料需要即時處理，有些資料可以稍後短時間內處理，另一些資料則可以延後更長時間處理。將資料流向不同服務，並在不同時間處理資料的方式，稱為熱路徑、暖路徑和冷路徑。

### 熱路徑

熱路徑指需要即時或接近即時處理的資料。你可以使用熱路徑資料來發出警示，例如在車輛接近倉庫時發出警示，或在冷藏貨車的溫度過高時發出警示。

若要使用熱路徑資料，你的程式碼會在雲端服務收到事件後立即作出回應。

### 暖路徑

暖路徑指收到資料後短時間內即可處理的資料，例如用於報告或短期分析。你可以使用暖路徑資料，根據前一天收集的資料製作每日車輛里程報告。

暖路徑資料會在雲端服務收到後，儲存在某種可快速存取的儲存體中。

### 冷路徑

冷路徑指歷史資料，即長期儲存並可在需要時處理的資料。例如，你可以使用冷路徑產生車輛年度里程報告，或分析行車路線，以找出最理想的路線來降低燃油成本。

冷路徑資料會儲存在資料倉儲中——這類資料庫專為儲存大量不會變更、且可快速輕易查詢的資料而設計。一般而言，你會在雲端應用程式中設定定期工作，每天、每週或每月的指定時間執行，將資料從暖路徑儲存體移至資料倉儲。

✅ 想想你在這些課程中至今擷取的資料。這些資料屬於熱路徑、暖路徑還是冷路徑？

## 使用無伺服器程式碼處理 GPS 事件

資料開始流入 IoT Hub 後，你可以編寫無伺服器程式碼，監聽透過 Event-Hub 相容端點發佈的事件。這就是暖路徑——這些資料會儲存起來，並在下一課用於行程報告。

![從 IoT 裝置將 GPS 遙測資料傳送至 IoT Hub，再透過事件中樞觸發程序傳送至 Azure Functions](../../../../../translated_images/zh-MO/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### 工作——使用無伺服器程式碼處理 GPS 事件

1. 使用 Azure Functions CLI 建立 Azure Functions 應用程式。使用 Python 執行階段，並在名為 `gps-trigger`的資料夾中建立，並為 Functions App 專案使用相同名稱。請確保為此建立虛擬環境。

    > ⚠️ 如有需要，你可以參考 [專案 2 第 5 課中建立 Azure Functions 專案的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) 。

1. 新增 IoT Hub 事件觸發程序，並使用 IoT Hub 的 Event Hub 相容端點。

    > ⚠️ 如有需要，你可以參考 [專案 2 第 5 課中建立 IoT Hub 事件觸發程序的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) 。

1. 在 `local.settings.json` 檔案中設定 Event Hub 相容端點的連接字串，並使用 `function.json` 檔案中該項目的金鑰。

1. 使用 Azurite 應用程式作為本機儲存體模擬器

1. 執行 Functions 應用程式，確保它能接收來自 GPS 裝置的事件。請確保 IoT 裝置亦已啟動並正在傳送 GPS 資料。

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure 儲存體帳戶

![Azure 儲存體標誌](../../../../../translated_images/zh-MO/azure-storage-logo.605c0f602c640d48.webp)

Azure 儲存體帳戶是一項通用儲存服務，可透過多種不同方式儲存資料。您可以同時將資料儲存為 Blob、佇列、資料表或檔案。

### Blob 儲存體

「 *Blob* 」意指二進制大型物件，但現已成為任何非結構化資料的統稱。您可以在 Blob 儲存體中儲存任何資料，從包含 IoT 資料的 JSON 文件，到圖像及影片檔案皆可。Blob 儲存體採用 <em>容器</em>, 的概念，即可在其中儲存資料的具名貯存區，類似關聯式資料庫中的資料表。這些容器可以包含一個或多個資料夾來儲存 Blob，而每個資料夾亦可包含其他資料夾，類似於在電腦硬碟上儲存檔案的方式。

本課程會使用 Blob 儲存體來儲存 IoT 資料。

✅ 做一些資料搜集：閱讀有關 [Azure Blob 儲存體](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### 資料表儲存體

資料表儲存體可讓您儲存半結構化資料。資料表儲存體實際上是 NoSQL 資料庫，因此不需要預先定義資料表集，但其設計目的是將資料儲存在一個或多個資料表中，並以唯一索引鍵識別每一列。

✅ 做一些資料搜集：閱讀有關 [Azure 資料表儲存體](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### 佇列儲存體

佇列儲存體可讓您在佇列中儲存大小不超過 64KB 的訊息。您可以將訊息加入佇列尾端，並從佇列前端讀取訊息。只要仍有儲存空間，佇列就會無限期地儲存訊息，因此可長期儲存訊息，並在需要時讀取。例如，如果您想執行每月工作來處理 GPS 資料，可以在一個月內每天將資料加入佇列，然後在月底處理佇列中的所有訊息。

✅ 做一些資料搜集：閱讀有關 [Azure 佇列儲存體](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### 檔案儲存體

檔案儲存體是在雲端儲存檔案，任何應用程式或裝置都可以使用業界標準通訊協定連線。您可以將檔案寫入檔案儲存體，然後在 PC 或 Mac 上將其掛載為磁碟機。

✅ 做一些資料搜集：閱讀有關 [Azure 檔案儲存體](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## 將無伺服器程式碼連線至儲存體

您的函式應用程式現在需要連線至 Blob 儲存體，以儲存來自 IoT 中樞的訊息。您可以透過兩種方式做到這點：

* 在函式程式碼中，使用 Blob 儲存體 Python SDK 連線至 Blob 儲存體，並將資料寫入為 Blob
* 使用輸出函式繫結，將函式的傳回值繫結至 Blob 儲存體，並自動儲存 Blob

本課程會使用 Python SDK，示範如何與 Blob 儲存體互動。

![從 IoT 裝置將 GPS 遙測資料傳送至 IoT 中樞，再透過事件中樞觸發程序傳送至 Azure Functions，最後儲存至 Blob 儲存體](../../../../../translated_images/zh-MO/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

資料將以以下格式儲存為 JSON Blob：

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### 任務 - 將無伺服器程式碼連線至儲存體

1. 建立 Azure 儲存體帳戶。名稱可以類似 `gps<your name>`.

    > ⚠️ 如有需要，您可以參考 [專案 2、課程 5 中建立儲存體帳戶的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  。

    如果您仍有上一個專案使用的儲存體帳戶，可以重複使用。

    > 💁 您稍後可以在本課程中使用同一個儲存體帳戶來部署 Azure Functions 應用程式。

1. 執行以下命令，以取得儲存體帳戶的連接字串：

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    將 `<storage_name>` 替換為您在上一步建立的儲存體帳戶名稱。

1. 在 `local.settings.json` 檔案中，為儲存體帳戶連接字串新增項目，並使用上一步取得的值。將它命名為 `STORAGE_CONNECTION_STRING`

1. 在 `requirements.txt` 檔案中加入以下內容，以安裝 Azure 儲存體 Pip 套件：

    ```sh
    azure-storage-blob
    ```

    在您的虛擬環境中，從此檔案安裝套件。

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 在 `__init__.py` 檔案中，為 `iot-hub-trigger`加入以下匯入陳述式：

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    此 `json` 系統模組將用於讀取及寫入 JSON， `os` 系統模組將用於讀取連接字串，而 `uuid` 系統模組將用於為 GPS 讀數產生唯一 ID。

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. 在 `main` 方法之前，加入以下輔助函式：

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python Blob SDK 沒有用來在容器不存在時建立容器的輔助方法。此程式碼會從 `local.settings.json` 檔案 (或部署至雲端後的應用程式設定)載入連接字串，然後建立一個 `BlobServiceClient` 類別，以便與 Blob 儲存體帳戶互動。接著會迴圈查看 Blob 儲存體帳戶中的所有容器，尋找名稱符合指定值的容器；如果找到，就會傳回可與該容器互動並建立 Blob 的 `ContainerClient` 類別。如果找不到，就會建立容器並傳回新容器的用戶端。

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. 與土壤濕度資料不同，這段程式碼會儲存每個事件，因此請在 `for event in events:` 迴圈內的 `main` 函式中，於 `logging` 陳述式下方加入以下程式碼：

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    此程式碼會從事件中繼資料取得裝置 ID，然後用它建立 Blob 名稱。Blob 可以儲存在資料夾中，而裝置 ID 將用作資料夾名稱，因此每部裝置的所有 GPS 事件都會放在同一個資料夾中。Blob 名稱由此資料夾及文件名稱組成，兩者以正斜線分隔，類似 Linux 和 macOS 路徑 (Windows 亦相同，但 Windows 使用反斜線)。文件名稱是使用 Python 的 `uuid` 模組產生的唯一 ID，檔案類型為 `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. 在下方加入以下程式碼：

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    此程式碼會使用 `get_or_create_container` 輔助類別取得容器用戶端，然後使用 Blob 名稱取得 Blob 用戶端物件。這些 Blob 用戶端可以指向現有的 Blob，也可以像此例一樣指向新的 Blob。

1. 在下方加入以下程式碼：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    此程式碼會建立要寫入 Blob 儲存體的 Blob 內容。這是一份 JSON 文件，包含裝置 ID、遙測資料傳送至 IoT 中樞的時間，以及遙測資料中的 GPS 座標。

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. 在此程式碼下方加入以下內容：

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    此程式碼會記錄即將寫入 Blob 的資料及其詳細資訊，然後將 Blob 內容上載為新 Blob 的內容。

1. 執行 Functions 應用程式。您會在輸出中看到所有 GPS 事件都正在寫入 Blob：

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 請確保您沒有同時執行 IoT 中樞事件監視器。

> 💁 您可以在 [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) 資料夾中找到此程式碼。

### 任務 - 驗證已上載的 Blob

1. 若要檢視已建立的 Blob，您可以使用 [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)（一款可免費檢視及管理儲存體帳戶的工具），或使用 CLI。

    1. 若要使用 CLI，您首先需要帳戶金鑰。執行以下命令以取得此金鑰：

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        將 `<storage_name>` 替換為儲存體帳戶名稱。

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        將 `<storage_name>` 替換為儲存體帳戶名稱，並將 `<key1>` 替換為 `key1` 您在上一步複製的值。

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. 使用以下命令下載其中一個 Blob：

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        將 `<storage_name>` 替換為儲存體帳戶名稱，並將 `<key1>` 替換為 `key1` 您在之前步驟複製的值。

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### 任務 - 將 Functions 應用程式部署至雲端

現在您的 Function 應用程式已正常運作，您可以將它部署至雲端。

1. 建立新的 Azure Functions 應用程式，並使用您之前建立的儲存體帳戶。名稱可以類似 `gps-sensor-` 並在結尾加上唯一識別碼，例如一些隨機詞語或您的姓名。

    > ⚠️ 如有需要，您可以參考 [專案 2、課程 5 中建立 Functions 應用程式的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) 。

1. 將 `IOT_HUB_CONNECTION_STRING` 和 `STORAGE_CONNECTION_STRING` 值上載至應用程式設定

    > ⚠️ 如有需要，您可以參考 [專案 2、課程 5 中上載應用程式設定的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) 。

1. 將本機 Functions 應用程式部署至雲端。

    > ⚠️ 如有需要，您可以參考 [專案 2、課程 5 中部署 Functions 應用程式的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) 。

---

## 🚀 挑戰

GPS 資料並非完全準確，偵測到的位置可能會有數米的偏差，甚至更大；在隧道及高樓林立的地區尤其如此。

想一想，衛星導航如何克服這個問題？您的衛星導航系統掌握了哪些資料，能讓它更準確地預測您的位置？

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## 複習及自學

* 閱讀有關結構化資料的內容，請參閱 [維基百科的資料模型頁面](https://wikipedia.org/wiki/Data_model)
* 閱讀有關半結構化資料的內容，請參閱 [維基百科的半結構化資料頁面](https://wikipedia.org/wiki/Semi-structured_data)
* 閱讀有關非結構化資料的內容，請參閱 [維基百科的非結構化資料頁面](https://wikipedia.org/wiki/Unstructured_data)
* 在以下文件中進一步了解 Azure 儲存體及不同的儲存體類型： [Azure 儲存體文件](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## 作業

[研究函式繫結](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->