# 地理圍欄

![本課程的手繪筆記總覽](../../../../../translated_images/zh-TW/lesson-14.63980c5150ae3c15.webp)

> 手繪筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。點擊圖片可查看較大的版本。

這部影片概述地理圍欄，以及如何在 Azure Maps 中使用地理圍欄；這些都是本課程將介紹的主題：

[![Microsoft Developer IoT 節目：使用 Azure Maps 設定地理圍欄](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 點擊上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 簡介

在過去 3 堂課中，你使用 IoT 定位從農場將農產品運送到加工中心的卡車。你擷取了 GPS 資料，將資料傳送到雲端儲存，並在地圖上呈現。提高供應鏈效率的下一步，是在卡車即將抵達加工中心時收到警示，讓負責卸貨的工作人員能在車輛抵達時，立即準備好堆高機和其他設備。這樣一來，他們就能迅速卸貨，而你也不必付費讓卡車和司機空等。

在本課程中，你將認識地理圍欄，也就是已定義的地理空間區域，例如距離加工中心 2 分鐘車程內的範圍；並學習如何測試 GPS 座標是否位於地理圍欄內或外，以判斷 GPS 感測器是否已抵達或離開某個區域。

本課程將介紹：

* [什麼是地理圍欄](#what-are-geofences)
* [定義地理圍欄](#defining-a-geofence)
* [測試點是否位於地理圍欄內](#testing-points-against-a-geofence)
* [在無伺服器程式碼中使用地理圍欄](#use-geofences-from-serverless-code)

> 🗑 這是本專案的最後一堂課，因此完成本課程和作業後，別忘了清除你的雲端服務。你需要這些服務才能完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清除專案指南](../../../clean-up.md) 以瞭解如何操作。

## 什麼是地理圍欄

地理圍欄是現實世界地理區域的虛擬邊界。地理圍欄可以是由一個點和半徑定義的圓形 (例如以建築物為中心、直徑 100 公尺的圓形)，也可以是涵蓋特定區域的多邊形，例如學區、城市邊界、大學或辦公園區。

![地理圍欄範例：Microsoft 公司商店周圍的圓形地理圍欄，以及 Microsoft 西園區周圍的多邊形地理圍欄](../../../../../translated_images/zh-TW/geofence-examples.172fbc534665769f.webp)

> 💁 你可能已經使用過地理圍欄，只是不知道而已。如果你曾在 iOS「提醒事項」App 或 Google Keep 中，根據位置設定提醒，就表示你用過地理圍欄。這些 App 會根據指定的位置設定地理圍欄，並在手機進入地理圍欄時發出通知。

你可能會想知道車輛位於地理圍欄內或外，原因有很多：

* 準備卸貨 - 收到車輛已抵達現場的通知後，工作人員便能做好卸貨準備，減少車輛等候時間。如此一來，司機一天內便能完成更多配送，且不必花太多時間等候。
* 稅務遵循 - 有些國家（例如紐西蘭）只會針對柴油車在公共道路上行駛時，依車輛重量徵收道路稅。使用地理圍欄，就能追蹤車輛在公共道路上行駛的里程，並與農場或伐木區等私人道路上的里程區分開來。
* 監控竊盜 - 如果車輛理應只在特定區域（例如農場）內活動，卻離開了地理圍欄，就可能是遭竊。
* 位置遵循 - 工作場所、農場或工廠的某些區域可能禁止特定車輛進入，例如不讓載運人工肥料和殺蟲劑的車輛進入種植有機農產品的田地。如果車輛進入地理圍欄，就代表它違反了規定，可以通知駕駛。

✅ 你能想到地理圍欄的其他用途嗎？

Azure Maps 是你在上一堂課中用來呈現 GPS 資料的服務，它允許你定義地理圍欄，並測試某個點是否位於地理圍欄內或外。

## 定義地理圍欄

地理圍欄是使用 GeoJSON 定義的，與上一堂課中新增到地圖上的點相同。在此情況下，使用的不是一個 `FeatureCollection` 的 `Point` 值，而是一個 `FeatureCollection` 包含 `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

多邊形上的每個點都以經度、緯度配對的形式定義在陣列中，而這些點會放在另一個陣列中，並將其設為 `coordinates`在 `Point` 中，上一堂課的 `coordinates` 是一個包含 2 個值（緯度和經度）的陣列，用來表示一個 `Polygon` 則是包含多個陣列的陣列，每個陣列都包含 2 個值：經度和緯度。

> 💁 請記住，GeoJSON 使用 `longitude, latitude` 表示點，而不是 `latitude, longitude`

多邊形座標陣列的項目數一定比多邊形上的點多 1 個，最後一個項目會與第一個相同，以封閉多邊形。例如，矩形會有 5 個點。

![具有座標的矩形](../../../../../translated_images/zh-TW/polygon-points.302193da381cb415.webp)

上圖中的矩形，其多邊形座標從左上角的 47,-122 開始，接著向右移至 47,-121，再向下移至 46,-121，然後向左移至 46,-122，最後回到起點 47,-122。這個多邊形共有 5 個點：左上、右上、右下、左下，最後回到左上以封閉圖形。

✅ 試著在你的住家或學校周圍建立 GeoJSON 多邊形。你可以使用像是 [GeoJSON.io](https://geojson.io/).

### 工作 - 定義地理圍欄

若要在 Azure Maps 中使用地理圍欄，必須先將它上傳到你的 Azure Maps 帳戶。上傳後，你會取得一個唯一識別碼，可用來測試某個點是否位於地理圍欄內。若要將地理圍欄上傳到 Azure Maps，你需要使用 Maps Web API。你可以使用名為 [curl](https://curl.se).

> 🎓 Curl 是一種命令列工具，可用來向 Web 端點發出要求

1. 如果你使用 Linux、macOS 或近期版本的 Windows 10，很可能已經安裝 curl。在終端機或命令提示字元中執行下列命令來確認：

    ```sh
    curl --version
    ```

    如果沒有看到 curl 的版本資訊，就需要從 [curl 下載頁面](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 建立一個包含多邊形的 GeoJSON 檔案。你將使用 GPS 感測器進行測試，因此請在你目前所在位置周圍建立多邊形。你可以手動編輯上方提供的 GeoJSON 範例來建立，也可以使用像是 [GeoJSON.io](https://geojson.io/).

    GeoJSON 必須包含一個 `FeatureCollection`，其中包含一個 `Feature` ，其 `geometry` 類型為 `Polygon`.

    你 <strong>務必</strong> 另外新增一個 `properties` 元素，並使它與 `geometry` 元素位於相同層級，且其中必須包含一個 `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    如果你使用 [GeoJSON.io](https://geojson.io/)，就必須手動將此項目新增至空白的 `properties` 元素中；你可以在下載 JSON 檔案後新增，也可以在 App 的 JSON 編輯器中新增。

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 將此檔案儲存為 `geofence.json`，然後在終端機或主控台中切換至檔案儲存的位置。

1. 執行下列 curl 命令來建立地理圍欄：

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    將 `<subscription_key>` URL 中的值替換為 Azure Maps 帳戶的 API 金鑰。

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 呼叫 Web 端點時，可以在呼叫中加入參數，方法是在後面加上 `?` ，接著加入以鍵值配對形式呈現的參數，例如 `key=value`，並以 `&`.

1. Azure Maps 不會立即處理這項要求，因此你需要使用 `location` 標頭中提供的 URL，確認上傳要求是否已完成。向此位置發出 GET 要求即可查看狀態。你需要將訂用帳戶金鑰加到 `location` URL 的結尾，方法是在末尾加上 `&subscription-key=<subscription_key>` ，並將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。執行下列命令：

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    將 `<location>` 替換為 `location` 標頭中的值，並將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

1. 檢查回應中的 `status` 值。如果不是 `Succeeded`，請等一分鐘後再試一次。

1. 當狀態顯示為 `Succeeded`時，查看回應中的 `resourceLocation` 。其中包含 GeoJSON 物件的唯一識別碼詳細資訊 (稱為 UDID) 。UDID 是 `metadata/`之後的值，不包含 `api-version`。例如，如果 `resourceLocation` 的值是：

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    那麼 UDID 就是 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 測試點是否位於地理圍欄內

將多邊形上傳到 Azure Maps 後，你就可以測試某個點是否位於地理圍欄內或外。方法是發出 Web API 要求，傳入地理圍欄的 UDID，以及要測試點的緯度和經度。

提出此要求時，你也可以傳入一個稱為 `searchBuffer`的值。這會告訴 Maps API 回傳結果時應採用的精確度。這是因為 GPS 並非完全精確，位置有時可能會偏差數公尺，甚至更多。搜尋緩衝區的預設值為 50 公尺，但你可以設定 0 公尺到 500 公尺之間的值。

API 呼叫傳回結果時，其中一項資訊是 `distance` ，表示與地理圍欄邊界最近點的距離；如果點位於地理圍欄外，值為正數，位於地理圍欄內則為負數。如果此距離小於搜尋緩衝區，就會以公尺為單位傳回實際距離；否則值會是 999 或 -999。999 表示該點位於地理圍欄外，且距離超過搜尋緩衝區；-999 表示該點位於地理圍欄內，且距離超過搜尋緩衝區。

![周圍設有 50 公尺搜尋緩衝區的地理圍欄](../../../../../translated_images/zh-TW/search-buffer-and-distance.e6a79af3898183c7.webp)

上圖中的地理圍欄設有 50 公尺的搜尋緩衝區。

* 位於地理圍欄中心、遠在搜尋緩衝區內的點，其距離為 **-999**
* 遠在搜尋緩衝區外的點，其距離為 **999**
* 位於地理圍欄內且在搜尋緩衝區內、距離地理圍欄 6 公尺的點，其距離為 **6 公尺**
* 位於地理圍欄外且在搜尋緩衝區內、距離地理圍欄 39 公尺的點，其距離為 **39 公尺**

瞭解與地理圍欄邊界的距離非常重要；在根據車輛位置做出決策時，還應將此資訊與其他資料（例如其他 GPS 讀數、速度和道路資料）結合使用。

例如，假設 GPS 讀數顯示車輛沿著一條道路行駛，而這條道路最後會沿著地理圍欄旁邊延伸。如果單一 GPS 數值不準確，導致車輛被判定在地理圍欄內，儘管實際上沒有車輛通道，那麼就可以忽略這筆讀數。

![顯示車輛沿著 520 公路經過 Microsoft 園區的 GPS 軌跡，沿路都有 GPS 定位讀數，但其中一筆位於園區內的地理圍欄中](../../../../../translated_images/zh-TW/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

在上圖中，Microsoft 園區的一部分被地理圍欄圈住。紅線表示卡車沿著 520 公路行駛，圓圈則表示 GPS 定位讀數。大多數讀數都準確地位於 520 公路上，但有一筆不準確的讀數位於地理圍欄內。這筆讀數不可能正確——卡車不可能突然從 520 公路轉進園區，接著又回到 520 公路，因為根本沒有道路可供行駛。檢查這個地理圍欄的程式碼需要將先前的讀數納入考量，再根據地理圍欄測試結果採取行動。

✅ 若要判斷 GPS 讀數是否正確，還需要檢查哪些其他資料？

### 工作 - 測試地理圍欄中的點

1. 先建構 Web API 查詢的 URL。格式如下：

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. 使用 curl 對這個 URL 發出 GET 要求：

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 如果收到的回應碼是 `BadRequest`，並顯示錯誤：
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > 那麼你的 GeoJSON 就缺少 `properties` 區段，其中應包含 `geometryId`。你需要修正 GeoJSON，然後重複上述步驟重新上傳並取得新的 UDID。

1. 回應會包含一份 `geometries`清單；每個項目都對應用來建立地理圍欄的 GeoJSON 中定義的一個多邊形。每個幾何圖形都有 3 個值得注意的欄位： `distance`, `nearestLat` 和 `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` 和 `nearestLon` 分別是地理圍欄邊緣上距離受測位置最近點的緯度和經度。

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 在地理圍欄內外的不同位置重複測試多次。

## 在無伺服器程式碼中使用地理圍欄

現在可以在 Functions 應用程式中新增觸發程序，使用地理圍欄測試 IoT Hub GPS 事件資料。

### 消費者群組

如同你在先前課程中所學，IoT Hub 可讓你重新播放已由 Hub 接收但尚未處理的事件。但如果有多個觸發程序連線，會發生什麼事？它要如何知道哪些事件已由哪個觸發程序處理？

答案是，它無法知道! 你可以改為定義多個個別連線來讀取事件，並讓每個連線各自管理未讀訊息的重新播放。這些稱為 <em>消費者群組</em>. 連線到端點時，可以指定要連線的消費者群組。應用程式中的每個元件都會連線到不同的消費者群組

![一個 IoT Hub 使用 3 個消費者群組，將相同訊息分發給 3 個不同的 Functions 應用程式](../../../../../translated_images/zh-TW/consumer-groups.a3262e26fc27ba20.webp)

理論上，每個消費者群組最多可連線 5 個應用程式，而且這些應用程式都會在訊息抵達時收到訊息。最佳做法是每個消費者群組只讓一個應用程式存取，以避免重複處理訊息，並確保重新啟動時能正確處理所有佇列中的訊息。例如，如果你在本機啟動 Functions 應用程式，同時也在雲端執行它，兩者都會處理訊息，導致儲存體帳戶中存有重複的 Blob。

如果你檢視 `function.json` 檔案中先前課程建立的 IoT Hub 觸發程序，就會在事件中樞觸發程序繫結區段看到消費者群組：

```json
"consumerGroup": "$Default"
```

建立 IoT Hub 時，會自動建立 `$Default` 消費者群組。若要新增觸發程序，可以使用新的消費者群組來新增。

> 💁 在本課程中，你會使用與儲存 GPS 資料不同的函式來測試地理圍欄。這是為了示範如何使用消費者群組，以及如何將程式碼分開以便閱讀和理解。在正式環境的應用程式中，有許多架構方式可供選擇——將兩者放在同一個函式中、使用儲存體帳戶上的觸發程序執行函式來檢查地理圍欄，或使用多個函式。沒有唯一「正確」的方式，這取決於應用程式的其他部分和你的需求。

### 工作 - 建立新的消費者群組

1. 執行以下命令，為你的 IoT Hub 建立名為 `geofence` 的新消費者群組：

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

1. 若要查看 IoT Hub 的所有消費者群組，請執行以下命令：

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。這會列出所有消費者群組。

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 在先前的課程中執行 IoT Hub 事件監視器時，它連線到 `$Default` 消費者群組。這就是為什麼你無法同時執行事件監視器和事件觸發程序。如果你想同時執行兩者，可以讓所有函式應用程式使用其他消費者群組，並保留 `$Default` 給事件監視器使用。

### 工作 - 建立新的 IoT Hub 觸發程序

1. 在你先前課程中建立的 `gps-trigger` 函式應用程式中新增 IoT Hub 事件觸發程序。將此函式命名為 `geofence-trigger`.

    > ⚠️ 如有需要，可以參考 [專案 2、課程 5 中建立 IoT Hub 事件觸發程序的說明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. 在 `function.json` 檔案中設定 IoT Hub 連接字串。 `local.settings.json` 由 Function App 中的所有觸發程序共用。

1. 更新 `consumerGroup` 在 `function.json` 檔案中的值，讓它參照新的 `geofence` 消費者群組：

    ```json
    "consumerGroup": "geofence"
    ```

1. 這個觸發程序需要使用 Azure Maps 帳戶的訂用帳戶金鑰，因此請在 `local.settings.json` 檔案中新增一個名為 `MAPS_KEY`.

1. 執行 Functions 應用程式，確認它能連線並處理訊息。先前課程中的 `iot-hub-trigger` 也會執行並將 Blob 上傳至儲存體。

    > 若要避免 GPS 讀數重複儲存於 Blob 儲存體中，可以停止目前在雲端執行的 Functions 應用程式。請使用以下命令：
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 將 `<functions_app_name>` 替換為你為 Functions 應用程式使用的名稱。
    >
    > 稍後可以使用以下命令重新啟動：
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 將 `<functions_app_name>` 替換為你為 Functions 應用程式使用的名稱。

### 工作 - 從觸發程序測試地理圍欄

在本課程稍早的部分，你使用 curl 查詢地理圍欄，以確認某個點位於圍欄內還是外。你也可以在觸發程序內發出類似的 Web 要求。

1. 若要查詢地理圍欄，需要它的 UDID。在 `local.settings.json` 檔案中新增一個名為 `GEOFENCE_UDID` 的項目，並填入這個值。

1. 開啟新的 `__init__.py` 觸發程序中的 `geofence-trigger` 檔案。

1. 在檔案頂端新增以下匯入項目：

    ```python
    import json
    import os
    import requests
    ```

    這個 `requests` 套件可讓你發出 Web API 呼叫。Azure Maps 沒有 Python SDK，因此你需要發出 Web API 呼叫，才能在 Python 程式碼中使用它。

1. 在 `main` 方法的開頭新增以下 2 行，以取得 Maps 訂用帳戶金鑰：

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 在 `for event in events` 迴圈內新增以下程式碼，從每個事件取得緯度和經度：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    這段程式碼會將事件本文中的 JSON 轉換成字典，接著擷取 `lat` 和 `lon` 欄位中的 `gps` 。

1. 使用 `requests`時，不必像使用 curl 時那樣建構很長的 URL；你可以只使用 URL 部分，並以字典形式傳入參數。新增以下程式碼來定義要呼叫的 URL 並設定參數：

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    中的項目 `params` 字典會對應到你透過 curl 呼叫 Web API 時使用的鍵值組。

1. 新增以下程式碼來呼叫 Web API：

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    這會使用指定的參數呼叫 URL，並取得回應物件。

1. 在這段程式碼下方新增以下程式碼：

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    這段程式碼假設只有 1 個幾何圖形，並從該幾何圖形擷取距離。接著會根據距離記錄不同訊息。

1. 執行這段程式碼。你會在記錄輸出中看到 GPS 座標位於地理圍欄內或外；如果點位於 50 公尺內，也會顯示距離。使用不同的地理圍欄測試這段程式碼，根據 GPS 感測器的位置選擇地理圍欄，並嘗試移動感測器 (例如透過手機 Wi-Fi 網路共享進行連線，或在虛擬 IoT 裝置上使用不同座標) 以觀察這些變化。

1. 準備好後，將這段程式碼部署到雲端的 Functions 應用程式。別忘了部署新的 Application Settings。

    > ⚠️ 如有需要，可以參考 [專案 2、課程 5 中上傳 Application Settings 的說明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 如有需要，可以參考 [專案 2、課程 5 中部署 Functions 應用程式的說明](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 你可以在 [程式碼/函式](../../../../../3-transport/lessons/4-geofences/code/functions) 資料夾中找到這段程式碼。

---

## 🚀 挑戰

在本課程中，你使用包含單一多邊形的 GeoJSON 檔案新增了一個地理圍欄。只要多個多邊形的 `geometryId` 值在 `properties` 區段中各不相同，就可以一次上傳多個多邊形。

試著上傳含有多個多邊形的 GeoJSON 檔案，並調整程式碼，找出 GPS 座標距離哪個多邊形最近，或位於哪個多邊形內。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 複習與自學

* 在以下頁面閱讀更多地理圍欄及其一些使用案例： [維基百科上的 Geofencing 頁面](https://en.wikipedia.org/wiki/Geo-fence).
* 在以下頁面閱讀更多 Azure Maps 地理圍欄 API 的資訊： [Microsoft Azure Maps Spatial - Get Geofence 文件](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 在以下文件中閱讀更多關於消費者群組的資訊： [Microsoft 文件中的 Azure Event Hubs 功能與術語 - 事件取用者文件](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 作業

[使用 Twilio 傳送通知](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->