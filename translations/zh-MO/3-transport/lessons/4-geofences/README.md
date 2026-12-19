# 地理圍欄

![本課內容的手繪筆記概覽](../../../../../translated_images/zh-MO/lesson-14.63980c5150ae3c15.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

這段影片概述地理圍欄，以及如何在 Azure Maps 中使用地理圍欄；這些都是本課將會涵蓋的主題：

[![Microsoft Developer IoT 節目：使用 Azure Maps 進行地理圍欄](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 簡介

在過去 3 課中，你使用 IoT 定位將農產品從農場運往加工中心的貨車。你擷取了 GPS 資料，將資料傳送至雲端儲存，並在地圖上顯示。提高供應鏈效率的下一步，是在貨車即將抵達加工中心時收到警示，讓負責卸貨的工作人員可以準備好叉車和其他設備，車輛一到便立即卸貨。這樣他們便能迅速卸貨，而你亦不必支付貨車和司機的等候費用。

本課將介紹地理圍欄——例如加工中心周邊 2 公里車程範圍內的區域等已定義的地理空間區域，以及如何測試 GPS 座標位於地理圍欄之內還是之外，從而判斷 GPS 感應器是否已進入或離開某個區域。

本課將涵蓋：

* [甚麼是地理圍欄](#what-are-geofences)
* [定義地理圍欄](#defining-a-geofence)
* [測試點是否位於地理圍欄內](#testing-points-against-a-geofence)
* [在無伺服器程式碼中使用地理圍欄](#use-geofences-from-serverless-code)

> 🗑 這是本專案的最後一課，因此完成本課和作業後，別忘記清理雲端服務。你需要這些服務來完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 以了解如何進行清理。

## 甚麼是地理圍欄

地理圍欄是現實世界地理區域的虛擬邊界。地理圍欄可以是以一個點和半徑定義的圓形 (例如以建築物為中心、寬 100 米的圓形)，亦可以是覆蓋某個區域的多邊形，例如學校區域、城市範圍、大學校園或辦公園區。

![地理圍欄範例：Microsoft 公司商店周邊的圓形地理圍欄，以及 Microsoft 西校園周邊的多邊形地理圍欄](../../../../../translated_images/zh-MO/geofence-examples.172fbc534665769f.webp)

> 💁 你可能曾經使用過地理圍欄而不自知。如果你曾在 iOS 提醒事項 App 或 Google Keep 中根據位置設定提醒，就使用過地理圍欄。這些 App 會根據指定位置設定地理圍欄，並在你的電話進入地理圍欄時發出提示。

知道車輛位於地理圍欄之內還是之外有很多用途：

* 準備卸貨——收到車輛已抵達現場的通知，便能讓工作人員做好卸貨準備，減少車輛等候時間。這樣司機一天內便可完成更多送貨工作，減少等候時間。
* 稅務合規——部分國家或地區，例如新西蘭，只會按柴油車在公共道路上行駛時的車輛重量徵收道路稅。使用地理圍欄可追蹤車輛在公共道路而非農場或伐木區等私人道路上的行駛里程。
* 監察盜竊——如果車輛只應留在某個特定區域，例如農場內，但車輛離開了地理圍欄，便可能已被盜。
* 位置合規——工作場地、農場或工廠的部分區域可能禁止某些車輛進入，例如不讓載有人工肥料和殺蟲劑的車輛接近種植有機農產品的田地。如果車輛進入地理圍欄範圍，便代表違反規定，可以通知司機。

✅ 你想到地理圍欄的其他用途嗎？

Azure Maps 是你在上一課用來顯示 GPS 資料的服務。它可以讓你定義地理圍欄，並測試某個點位於地理圍欄之內還是之外。

## 定義地理圍欄

地理圍欄使用 GeoJSON 定義，與上一課新增至地圖的點相同。在這種情況下，它並不是一個 `FeatureCollection` 組成的 `Point` 值，而是一個 `FeatureCollection` 包含一個 `Polygon`.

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

多邊形上的每個點都以一組經度、緯度值定義，並置於陣列中；這些點會放在另一個陣列中，並將其設定為 `coordinates`。在上一課的 `Point` 中， `coordinates` 是一個包含 2 個值（緯度和經度）的陣列，代表一個 `Polygon` 則是一個由陣列組成的陣列，每個陣列包含 2 個值：經度和緯度。

> 💁 請記住，GeoJSON 使用 `longitude, latitude` 表示點，而不是 `latitude, longitude`

多邊形的座標陣列，項目數量總是比多邊形上的點多 1 個；最後一項與第一項相同，用來封閉多邊形。例如，矩形會有 5 個點。

![座標如下的矩形](../../../../../translated_images/zh-MO/polygon-points.302193da381cb415.webp)

在上圖中，矩形由左上角的 47,-122 開始，接着向右到 47,-121，再向下到 46,-121，然後向左到 46,-122，最後返回起點 47,-122。這樣多邊形便有 5 個點：左上、右上、右下、左下，最後回到左上以封閉形狀。

✅ 試著在你的住所或學校周邊建立一個 GeoJSON 多邊形。你可以使用 [GeoJSON.io](https://geojson.io/).

### 工作：定義地理圍欄

要在 Azure Maps 中使用地理圍欄，首先必須將它上載至你的 Azure Maps 帳戶。上載後，你會取得一個唯一 ID，可用來測試某個點是否位於地理圍欄內。要將地理圍欄上載至 Azure Maps，你需要使用 Maps Web API。你可以使用名為 [curl](https://curl.se).

> 🎓 Curl 是一種命令列工具，可用來向 Web 端點發出請求

1. 如果你使用 Linux、macOS 或較新版本的 Windows 10，可能已經安裝 curl。在終端機或命令提示字元中執行以下指令以檢查：

    ```sh
    curl --version
    ```

    如果沒有看到 curl 的版本資訊，你需要從 [curl 下載頁面](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 建立一個包含多邊形的 GeoJSON 檔案。你會使用 GPS 感應器進行測試，因此請在你目前所在位置周邊建立多邊形。你可以手動編輯上文提供的 GeoJSON 範例來建立，也可以使用 [GeoJSON.io](https://geojson.io/).

    GeoJSON 必須包含一個 `FeatureCollection`，其中包含一個 `Feature` ，其 `geometry` 類型為 `Polygon`.

    你 <strong>必須</strong> 另外加入一個 `properties` 元素，並與 `geometry` 元素處於相同層級；而此元素必須包含一個 `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    如果你使用 [GeoJSON.io](https://geojson.io/)，就必須手動將此項目加入空白的 `properties` 元素中。你可以在下載 JSON 檔案後加入，亦可以在 App 的 JSON 編輯器中加入。

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 將此檔案儲存為 `geofence.json`，然後在終端機或主控台中前往檔案的儲存位置。

1. 執行以下 curl 指令以建立地理圍欄：

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    將 URL 中的 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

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

    > 🎓 呼叫 Web 端點時，你可以在呼叫中加入 `?` ，再接上鍵值配對作為參數 `key=value`，並以 `&`.

1. 分隔各組鍵值配對。Azure Maps 不會即時處理這項要求，因此你需要使用 `location` 標頭中提供的 URL，檢查上載請求是否已完成。向此位置發出 GET 請求以查看狀態。你需要在 `location` URL 末尾加入訂用帳戶金鑰，方法是將 `&subscription-key=<subscription_key>` 加到末尾，並將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。執行以下指令：

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    將 `<location>` 替換為 `location` 標頭的值，並將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

1. 檢查回應中的 `status` 值。如果不是 `Succeeded`，請等一分鐘再試一次。

1. 當狀態顯示為 `Succeeded`時，查看回應中的 `resourceLocation` 。其中包含 GeoJSON 物件的唯一 ID 詳情 (此 ID 亦稱為 UDID) 。UDID 是 `metadata/`之後的值，不包括 `api-version`。例如，如果 `resourceLocation` 是：

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    那麼 UDID 就是 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 測試點是否位於地理圍欄內

多邊形上載至 Azure Maps 後，你可以測試某個點是否位於地理圍欄內。方法是發出 Web API 請求，並傳入地理圍欄的 UDID，以及要測試的點的緯度和經度。

發出此請求時，你亦可以傳入名為 `searchBuffer`的值。此值會告訴 Maps API 回傳結果時應採用的準確度。這是因為 GPS 並非完全準確，有時位置可能會有數米甚至更大的偏差。搜尋緩衝區的預設值為 50 米，但你可以設定 0 米至 500 米之間的值。

API 呼叫回傳結果時，其中一部分會包含 `distance` 此值表示到地理圍欄邊界最近點的距離；若該點位於地理圍欄之外，值為正數，若位於地理圍欄之內，則為負數。如果距離小於搜尋緩衝區，便會以米為單位回傳實際距離；否則，值會是 999 或 -999。999 表示該點位於地理圍欄之外，且距離超過搜尋緩衝區；-999 表示該點位於地理圍欄之內，且距離超過搜尋緩衝區。

![設有 50 米搜尋緩衝區的地理圍欄](../../../../../translated_images/zh-MO/search-buffer-and-distance.e6a79af3898183c7.webp)

在上圖中，地理圍欄設有 50 米搜尋緩衝區。

* 位於地理圍欄中央、遠在搜尋緩衝區內的點，其距離值為 **-999**
* 遠在搜尋緩衝區外的點，其距離值為 **999**
* 位於地理圍欄內且處於搜尋緩衝區內，距離地理圍欄 6 米的點，其距離值為 **6 米**
* 位於地理圍欄外但處於搜尋緩衝區內，距離地理圍欄 39 米的點，其距離值為 **39 米**

了解與地理圍欄邊界的距離十分重要；作出車輛位置相關決定時，應結合其他資料，例如其他 GPS 讀數、速度和道路資料。

例如，假設 GPS 讀數顯示車輛沿着一條最後會經過地理圍欄旁邊的道路行駛。如果某個 GPS 數值不準確，將車輛位置顯示在地理圍欄內，但該處其實沒有車輛通道，那麼便可以忽略該數值。

![GPS 軌跡顯示一輛車沿 520 公路駛過 Microsoft 校園，沿路都有 GPS 讀數，只有一個讀數位於校園內的地理圍欄中](../../../../../translated_images/zh-MO/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

在上圖中，Microsoft 校園的一部分被地理圍欄覆蓋。紅線顯示一輛貨車沿 520 公路行駛，圓圈則表示 GPS 讀數。大部分讀數都準確地位於 520 公路上，只有一個不準確的讀數位於地理圍欄內。這個讀數不可能正確——沒有道路可以讓貨車突然從 520 公路轉入校園，再返回 520 公路。檢查此地理圍欄的程式碼在根據地理圍欄測試結果採取行動之前，必須考慮先前的讀數。

✅ 要檢查 GPS 讀數是否正確，你還需要檢查哪些額外資料？

### 任務 - 對地理圍欄測試各個點

1. 首先建立 Web API 查詢的 URL。格式如下：

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. 使用 curl 對此 URL 發出 GET 請求：

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 如果你收到的回應代碼是 `BadRequest`，錯誤訊息為：
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > 那麼你的 GeoJSON 就缺少 `properties` 部分中的 `geometryId`。你需要修正 GeoJSON，然後重複上述步驟，重新上載並取得新的 UDID。

1. 回應會包含一個 `geometries`清單，GeoJSON 中定義的每個多邊形各有一個。每個幾何圖形都有 3 個值得注意的欄位： `distance`, `nearestLat` 及 `nearestLon`.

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

    * `nearestLat` 和 `nearestLon` 是地理圍欄邊緣上最接近受測位置的點的緯度和經度。

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 使用地理圍欄內外的位置重複測試多次。

## 在無伺服器程式碼中使用地理圍欄

現在可以在 Functions 應用程式中新增觸發程序，使用地理圍欄測試 IoT Hub GPS 事件資料。

### 消費者群組

你應該還記得之前的課程提到，IoT Hub 會讓你重播已由 Hub 接收但尚未處理的事件。不過，如果有多個觸發程序連線，會發生甚麼事？它如何知道哪些事件已由哪個觸發程序處理？

答案是，它無法知道! 相反，你可以定義多個獨立連線來讀取事件，而每個連線都可以管理未讀訊息的重播。這些稱為 <em>消費者群組</em>. 連線至端點時，你可以指定要連線至哪個消費者群組。應用程式的每個元件都會連線至不同的消費者群組

![一個 IoT Hub 使用 3 個消費者群組，將相同訊息分發至 3 個不同的 Functions 應用程式](../../../../../translated_images/zh-MO/consumer-groups.a3262e26fc27ba20.webp)

理論上，每個消費者群組最多可連線 5 個應用程式，而且它們都會在訊息到達時收到訊息。最佳做法是每個消費者群組只由一個應用程式存取，以避免重複處理訊息，並確保重新啟動時能正確處理所有佇列中的訊息。例如，如果你在本機啟動 Functions 應用程式，同時也在雲端執行該應用程式，兩者都會處理訊息，導致儲存帳戶中存有重複的 Blob。

如果你檢視 `function.json` 檔案中較早課程建立的 IoT Hub 觸發程序，就會在事件中樞觸發程序繫結部分看到消費者群組：

```json
"consumerGroup": "$Default"
```

建立 IoT Hub 時，系統會預設建立 `$Default` 消費者群組。如果你想新增觸發程序，可以使用新的消費者群組來新增。

> 💁 在本課程中，你會使用另一個函式來測試地理圍欄，而不是用來儲存 GPS 資料的函式。這是為了示範如何使用消費者群組，以及如何分開程式碼，讓程式碼更易閱讀和理解。在正式應用程式中，你可以透過多種方式設計架構——將兩者放在同一個函式中、使用儲存帳戶上的觸發程序執行函式以檢查地理圍欄，或使用多個函式。沒有唯一「正確」的做法，這取決於應用程式的其他部分和你的需要。

### 任務 - 建立新的消費者群組

1. 執行以下命令，為你的 IoT Hub 建立名為 `geofence` 的新消費者群組：

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

1. 如果你想查看 IoT Hub 的所有消費者群組，請執行以下命令：

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。此命令會列出所有消費者群組。

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 你在較早課程執行 IoT Hub 事件監視器時，它連線至 `$Default` 消費者群組。因此，你不能同時執行事件監視器和事件觸發程序。如果你想同時執行兩者，可以讓所有 Functions 應用程式使用其他消費者群組，並保留 `$Default` 給事件監視器使用。

### 任務 - 建立新的 IoT Hub 觸發程序

1. 在你較早課程建立的 `gps-trigger` 函式應用程式中新增 IoT Hub 事件觸發程序。將此函式命名為 `geofence-trigger`.

    > ⚠️ 如有需要，你可以參考 [專案 2 第 5 課中建立 IoT Hub 事件觸發程序的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. 在 `function.json` 檔案中設定 IoT Hub 連接字串。 `local.settings.json` 會由 Function App 中的所有觸發程序共用。

1. 更新 `consumerGroup` 在 `function.json` 檔案中的值，讓它參照新的 `geofence` 消費者群組：

    ```json
    "consumerGroup": "geofence"
    ```

1. 此觸發程序需要使用 Azure Maps 帳戶的訂用帳戶金鑰，因此請在 `local.settings.json` 檔案中新增名為 `MAPS_KEY`.

1. 的項目。執行 Functions App，確保它能連線並處理訊息。較早課程中的 `iot-hub-trigger` 也會執行並將 Blob 上載至儲存空間。

    > 為避免 Blob 儲存空間中出現重複的 GPS 讀數，你可以停止正在雲端執行的 Functions App。請使用以下命令：
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 將 `<functions_app_name>` 替換為你為 Functions App 使用的名稱。
    >
    > 你之後可以使用以下命令重新啟動：
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 將 `<functions_app_name>` 替換為你為 Functions App 使用的名稱。

### 任務 - 從觸發程序測試地理圍欄

在本課程較早部分，你使用 curl 查詢地理圍欄，以查看某個點位於圍欄內還是外。你可以在觸發程序中發出類似的 Web 請求。

1. 要查詢地理圍欄，你需要它的 UDID。在 `local.settings.json` 檔案中新增名為 `GEOFENCE_UDID` 的項目，並設定此值。

1. 開啟 `__init__.py` 檔案，也就是新的 `geofence-trigger` 觸發程序中的檔案。

1. 在檔案頂部新增以下匯入項目：

    ```python
    import json
    import os
    import requests
    ```

    這個 `requests` 套件讓你可以發出 Web API 呼叫。Azure Maps 沒有 Python SDK，因此你需要在 Python 程式碼中透過 Web API 呼叫來使用它。

1. 在 `main` 方法的開頭新增以下 2 行，以取得 Maps 訂用帳戶金鑰：

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 在 `for event in events` 迴圈內，新增以下程式碼，從每個事件中取得緯度和經度：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    此程式碼會將事件主體中的 JSON 轉換為字典，然後從 `lat` 及 `lon` 欄位中擷取 `gps` 。

1. 使用 `requests`時，你不必像使用 curl 時那樣建立冗長的 URL，而是可以只使用 URL 部分，並以字典形式傳入參數。新增以下程式碼以定義要呼叫的 URL 並設定參數：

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

    中的項目 `params` 字典會與你使用 curl 呼叫 Web API 時所用的鍵值配對相符。

1. 新增以下程式碼行以呼叫 Web API：

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    此程式碼會連同參數呼叫 URL，並取得回應物件。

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

    此程式碼假設只有 1 個幾何圖形，並從該幾何圖形中擷取距離。然後根據距離記錄不同訊息。

1. 執行此程式碼。你會在記錄輸出中看到 GPS 座標位於地理圍欄內還是外；如果該點距離圍欄在 50 米以內，也會顯示距離。使用根據 GPS 感應器位置設定的不同地理圍欄來測試此程式碼，並嘗試移動感應器 (例如，透過手機 Wi-Fi 網絡共享連線，或在虛擬 IoT 裝置中使用不同座標) 以查看變化。

1. 準備就緒後，將此程式碼部署至雲端中的 Functions 應用程式。別忘記部署新的應用程式設定。

    > ⚠️ 如有需要，你可以參考 [專案 2 第 5 課中上載應用程式設定的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 如有需要，你可以參考 [專案 2 第 5 課中部署 Functions 應用程式的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 你可以在 [程式碼/functions](../../../../../3-transport/lessons/4-geofences/code/functions) 資料夾中找到此程式碼。

---

## 🚀 挑戰

在本課程中，你使用包含單一多邊形的 GeoJSON 檔案新增了一個地理圍欄。只要它們具有不同的 `geometryId` 值，便可以同時上載多個多邊形到 `properties` 部分。

嘗試上載包含多個多邊形的 GeoJSON 檔案，並調整程式碼，以找出 GPS 座標最接近或位於哪個多邊形內。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 複習及自學

* 在以下網頁深入了解地理圍欄及其部分用途： [維基百科的地理圍欄頁面](https://en.wikipedia.org/wiki/Geo-fence).
* 在以下文件深入了解 Azure Maps 地理圍欄 API： [Microsoft Azure Maps Spatial - Get Geofence 文件](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 在以下文件深入了解消費者群組： [Microsoft 文件中的 Azure Event Hubs 功能和術語 - 事件消費者文件](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 作業

[使用 Twilio 傳送通知](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->