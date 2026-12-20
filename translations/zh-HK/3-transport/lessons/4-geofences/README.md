# 地理圍欄

![本課內容概覽手繪筆記](../../../../../translated_images/zh-HK/lesson-14.63980c5150ae3c15.webp)

> 手繪筆記由 [Nitya Narasimhan](https://github.com/nitya)繪製。按一下圖片可查看較大版本。

這段影片概述地理圍欄，以及如何在 Azure Maps 中使用地理圍欄；這些都是本課會涵蓋的主題：

[![Microsoft Developer IoT 節目：使用 Azure Maps 設定地理圍欄](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## 簡介

在過去 3 課中，你已使用 IoT 定位運送農產品、從農場前往加工中心的貨車。你擷取了 GPS 數據，將數據傳送至雲端儲存，並在地圖上將其視覺化。要進一步提升供應鏈效率，下一步是在貨車即將抵達加工中心時收到通知，讓負責卸貨的工作人員可以準備好叉車和其他設備，車輛一到便立即卸貨。這樣他們便可以迅速卸貨，而你亦毋須支付貨車和司機等候的費用。

在本課中，你會了解地理圍欄——即已定義的地理空間區域，例如加工中心 2 分鐘車程範圍內的區域；以及如何測試 GPS 座標位於地理圍欄內還是外，從而得知 GPS 感應器是否已抵達或離開某個區域。

本課將涵蓋：

* [甚麼是地理圍欄](#what-are-geofences)
* [定義地理圍欄](#defining-a-geofence)
* [測試點是否位於地理圍欄內](#testing-points-against-a-geofence)
* [在無伺服器程式碼中使用地理圍欄](#use-geofences-from-serverless-code)

> 🗑 這是本專案的最後一課，因此完成本課和作業後，別忘記清理你的雲端服務。你需要這些服務來完成作業，所以請先完成作業。
>
> 如有需要，請參閱 [清理專案指南](../../../clean-up.md) 了解如何進行。

## 甚麼是地理圍欄

地理圍欄是現實世界地理區域的虛擬邊界。地理圍欄可以是以一個點和半徑定義的圓形 (例如以建築物為中心、闊 100 米的圓形)，亦可以是涵蓋某個區域的多邊形，例如學校區域、城市範圍、大學或辦公室園區。

![地理圍欄示例：Microsoft 公司商店周圍的圓形地理圍欄，以及 Microsoft 西園區周圍的多邊形地理圍欄](../../../../../translated_images/zh-HK/geofence-examples.172fbc534665769f.webp)

> 💁 你可能曾經使用過地理圍欄而不自知。如果你曾在 iOS 提醒事項 app 或 Google Keep 中根據位置設定提醒，就曾使用過地理圍欄。這些 app 會根據指定位置設定地理圍欄，並在手機進入地理圍欄時通知你。

你可能有很多原因想知道車輛位於地理圍欄內還是外：

* 準備卸貨——收到車輛已抵達現場的通知，工作人員便可準備卸貨，減少車輛等候時間。這樣司機一天內可以送更多貨，減少等候時間。
* 稅務合規——部分國家／地區，例如新西蘭，只會按柴油車在公共道路上行駛時的車輛重量徵收道路稅。使用地理圍欄可以追蹤車輛在公共道路上行駛的里程，並與在農場或伐木區等私人道路上行駛的里程區分。
* 監察盜竊——如果車輛只應留在某個區域，例如農場內，卻離開了地理圍欄，車輛可能已被盜。
* 位置合規——工作場地、農場或工廠的某些區域可能禁止特定車輛進入，例如禁止載有化學肥料和除蟲劑的車輛駛入種植有機農產品的田地。如果車輛進入地理圍欄，便代表不符合規定，可以通知司機。

✅ 你想到地理圍欄的其他用途嗎？

Azure Maps 是你在上一課用來將 GPS 數據視覺化的服務，亦可讓你定義地理圍欄，然後測試某個點位於地理圍欄內還是外。

## 定義地理圍欄

地理圍欄使用 GeoJSON 定義，與上一課加入地圖的點相同。在這個例子中，它不是一個 `FeatureCollection` 由 `Point` 值組成的 `FeatureCollection` 而是包含一個 `Polygon`.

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

多邊形上的每個點都以一組經度、緯度值定義在陣列中，而這些點會放在另一個陣列中，並設為 `coordinates`。在上一課的 `Point` 中， `coordinates` 是一個包含 2 個值（緯度和經度）的陣列，用於表示一個 `Polygon` 而此處則是由多個陣列組成的陣列，每個陣列包含 2 個值，即經度和緯度。

> 💁 請記住，GeoJSON 的點使用 `longitude, latitude` 而非 `latitude, longitude`

多邊形座標陣列的項目數，總是比多邊形上的點數多 1；最後一項與第一項相同，用來封閉多邊形。例如，矩形會有 5 個點。

![座標如下的矩形](../../../../../translated_images/zh-HK/polygon-points.302193da381cb415.webp)

上圖中的矩形，其多邊形座標從左上角的 47,-122 開始，然後向右移至 47,-121，再向下移至 46,-121，接着向右移至 46, -122，然後返回起點 47, -122。這樣多邊形便有 5 個點：左上、右上、右下、左下，最後回到左上以封閉多邊形。

✅ 嘗試在你的住所或學校周圍建立 GeoJSON 多邊形。你可以使用 [GeoJSON.io](https://geojson.io/).

### 任務——定義地理圍欄

要在 Azure Maps 中使用地理圍欄，首先必須將其上載至你的 Azure Maps 帳戶。上載後，你會取得一個唯一 ID，可用來測試某個點是否位於地理圍欄內。要將地理圍欄上載至 Azure Maps，你需要使用 Maps Web API。你可以使用名為 [curl](https://curl.se).

> 🎓 Curl 是一種命令列工具，可用來向 Web 端點發出請求

1. 如果你使用 Linux、macOS 或近期版本的 Windows 10，可能已安裝 curl。在終端機或命令提示字元中執行以下指令進行檢查：

    ```sh
    curl --version
    ```

    如果沒有看到 curl 的版本資訊，你需要從 [curl 下載頁面](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 建立一個包含多邊形的 GeoJSON 檔案。你會使用 GPS 感應器測試此檔案，因此請在你目前所在位置周圍建立多邊形。你可以手動編輯上方提供的 GeoJSON 範例來建立，亦可以使用 [GeoJSON.io](https://geojson.io/).

    GeoJSON 必須包含一個 `FeatureCollection`，其中包含一個 `Feature` ，其 `geometry` 類型為 `Polygon`.

    你 <strong>必須</strong> 同時加入一個 `properties` 元素，與 `geometry` 元素處於同一層級，而此元素必須包含一個 `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    如果你使用 [GeoJSON.io](https://geojson.io/)，就必須手動將此項目加入空白的 `properties` 元素中；你可以在下載 JSON 檔案後加入，亦可以在 app 的 JSON 編輯器中加入。

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. 將此檔案儲存為 `geofence.json`，然後在終端機或主控台中前往檔案的儲存位置。

1. 執行以下 curl 指令來建立地理圍欄：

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

    > 🎓 呼叫 Web 端點時，你可以在呼叫中加入 `?` ，後面跟上鍵值配對作為 `key=value`，並以 `&`.

1. 分隔各組鍵值配對。 `location` Azure Maps 不會即時處理這項要求，因此你需要使用 `location` 標頭中提供的 URL，檢查上載要求是否已完成。向此位置發出 GET 要求以查看狀態。你需要在 `&subscription-key=<subscription_key>` URL 末尾加入訂用帳戶金鑰，方法是在末尾加上 `<subscription_key>` ，並將

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    替換為 Azure Maps 帳戶的 API 金鑰。執行以下指令： `<location>` 將 `location` 替換為 `<subscription_key>` 標頭中的值，並將

1. 替換為 Azure Maps 帳戶的 API 金鑰。 `status` 檢查回應中的 `Succeeded`值。如果不是

1. ，請等一分鐘後再試一次。 `Succeeded`檢查 `resourceLocation` 的值 (。如果狀態顯示) ，請查看回應中的 `metadata/`。其中包含 GeoJSON 物件的唯一 ID 詳情 `api-version`（稱為 UDID） `resourceLocation` 。UDID 是

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    之後的值，不包括 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## 。例如，如果

的值是：

那麼 UDID 便是 `searchBuffer`測試點是否位於地理圍欄內

將多邊形上載至 Azure Maps 後，你可以測試某個點是否位於地理圍欄內。方法是發出 Web API 要求，傳入地理圍欄的 UDID，以及要測試點的緯度和經度。 `distance` 發出此要求時，你亦可以傳入名為

![的值。這會告知 Maps API 回傳結果時應採用的準確度。這是因為 GPS 並非完全準確，有時位置可能會偏差數米甚至更多。搜尋緩衝區的預設值為 50 米，但你可以設定 0 米至 500 米之間的值。](../../../../../translated_images/zh-HK/search-buffer-and-distance.e6a79af3898183c7.webp)

API 呼叫傳回結果時，其中一項內容是

* 與地理圍欄邊界最近點的距離；如果點位於地理圍欄外，距離為正數；如果位於地理圍欄內，則為負數。如果此距離小於搜尋緩衝區，便會以米為單位傳回實際距離；否則值會是 999 或 -999。999 表示該點位於地理圍欄外，且距離超出搜尋緩衝區；-999 則表示該點位於地理圍欄內，且距離超出搜尋緩衝區。 **-999**
* 周圍設有 50 米搜尋緩衝區的地理圍欄 **999**
* 上圖中的地理圍欄設有 50 米搜尋緩衝區。 **位於地理圍欄中心、遠在搜尋緩衝區內的點，其距離為**
* 遠在搜尋緩衝區外的點，其距離為 **位於地理圍欄內及搜尋緩衝區內、距離地理圍欄 6 米的點，其距離為**

6 米

位於地理圍欄外及搜尋緩衝區內、距離地理圍欄 39 米的點，其距離為

![GPS 軌跡顯示一輛車在 520 公路上經過 Microsoft 校園，沿路都有 GPS 讀數，但其中一個讀數位於地理圍欄內的校園範圍](../../../../../translated_images/zh-HK/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

上圖中，Microsoft 校園部分範圍設有地理圍欄。紅線顯示一輛貨車沿 520 公路行駛，圓圈代表 GPS 讀數。大部分讀數準確地位於 520 公路上，但有一個不準確的讀數位於地理圍欄內。這個讀數不可能正確——沿途沒有道路可讓貨車突然從 520 公路轉入校園，再返回 520 公路。檢查這個地理圍欄的程式碼需要考慮之前的讀數，然後才根據地理圍欄測試結果採取行動。

✅ 要判斷 GPS 讀數是否正確，你還需要檢查哪些額外資料？

### 工作 — 測試地理圍欄內的點

1. 首先建立網絡 API 查詢的 URL。格式如下：

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. 使用 curl 向此 URL 發出 GET 請求：

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 如果你收到的回應代碼是 `BadRequest`，並顯示以下錯誤：
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > 那麼你的 GeoJSON 缺少 `properties` 部分，其中應包含 `geometryId`。你需要修正 GeoJSON，然後重複以上步驟重新上傳並取得新的 UDID。

1. 回應會包含一份 `geometries`清單；GeoJSON 中每個用來建立地理圍欄的多邊形各有一項。每個 geometry 有 3 個值得留意的欄位： `distance`, `nearestLat` 和 `nearestLon`.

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

    * `nearestLat` 以及 `nearestLon` 是地理圍欄邊緣上距離受測位置最近的點的緯度和經度。

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. 在地理圍欄內外的不同位置重複測試多次。

## 在無伺服器程式碼中使用地理圍欄

現在，你可以在 Functions 應用程式中新增觸發程序，使用地理圍欄測試 IoT Hub GPS 事件資料。

### 消費者群組

正如你在之前的課堂所學，IoT Hub 會讓你重新播放已由 Hub 接收但尚未處理的事件。不過，如果有多個觸發程序連線，會發生甚麼事？它如何知道哪些觸發程序已處理哪些事件？

答案是，它無法知道! 你可以改為定義多個獨立連線來讀取事件，而每個連線都可以管理未讀取訊息的重新播放。這些稱為 <em>消費者群組</em>. 連線至端點時，你可以指定要連線至哪個消費者群組。應用程式的每個元件都會連線至不同的消費者群組

![一個 IoT Hub 透過 3 個消費者群組，將相同訊息分發給 3 個不同的 Functions 應用程式](../../../../../translated_images/zh-HK/consumer-groups.a3262e26fc27ba20.webp)

理論上，每個消費者群組最多可連線 5 個應用程式，並且在訊息到達時，所有應用程式都會收到訊息。最佳做法是每個消費者群組只由一個應用程式存取，以避免重複處理訊息，並確保重新啟動時能正確處理所有佇列中的訊息。例如，如果你在本機啟動 Functions 應用程式，同時又在雲端執行它，兩者都會處理訊息，導致儲存體帳戶中出現重複的 Blob。

如果你查看之前課堂中為 IoT Hub 觸發程序建立的 `function.json` 檔案，就會在事件中樞觸發程序繫結區段中看到消費者群組：

```json
"consumerGroup": "$Default"
```

建立 IoT Hub 時，系統會預設建立 `$Default` 消費者群組。如果你想新增觸發程序，可以透過新的消費者群組來新增。

> 💁 在本課堂中，你會使用不同的函式來測試地理圍欄，而不是使用儲存 GPS 資料的函式。這是為了示範如何使用消費者群組，以及如何分開程式碼以方便閱讀和理解。在正式環境應用程式中，有很多方式可以設計架構——將兩者放在同一個函式中、使用儲存體帳戶上的觸發程序來執行檢查地理圍欄的函式，或使用多個函式。沒有「正確」的方法，這取決於應用程式的其他部分和你的需要。

### 工作 — 建立新的消費者群組

1. 執行以下命令，為 IoT Hub 建立名為 `geofence` 的新消費者群組：

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    將 `<hub_name>` 替換為你為 IoT Hub 使用的名稱。

1. 如要查看 IoT Hub 的所有消費者群組，請執行以下命令：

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

> 💁 你在之前的課堂執行 IoT Hub 事件監視器時，它連線至 `$Default` 消費者群組。這就是你無法同時執行事件監視器和事件觸發程序的原因。如果你想同時執行兩者，就可以讓所有 Functions 應用程式使用其他消費者群組，並保留 `$Default` 給事件監視器使用。

### 工作 — 建立新的 IoT Hub 觸發程序

1. 在你之前課堂中建立的 `gps-trigger` Functions 應用程式中，新增 IoT Hub 事件觸發程序。將此函式命名為 `geofence-trigger`.

    > ⚠️ 如有需要，你可以參考 [專案 2、課堂 5 中建立 IoT Hub 事件觸發程序的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. 在 `function.json` 檔案中設定 IoT Hub 連接字串。 `local.settings.json` 會由 Function App 中的所有觸發程序共用。

1. 更新 `consumerGroup` 在 `function.json` 檔案中的值，讓它指向新的 `geofence` 消費者群組：

    ```json
    "consumerGroup": "geofence"
    ```

1. 此觸發程序需要使用 Azure Maps 帳戶的訂用帳戶金鑰，因此請在 `local.settings.json` 檔案中新增一個名為 `MAPS_KEY`.

1. 執行 Functions 應用程式，確保它已連線並正在處理訊息。之前課堂中的 `iot-hub-trigger` 也會執行並將 Blob 上載至儲存體。

    > 如要避免 Blob 儲存體中出現重複的 GPS 讀數，你可以停止在雲端執行的 Functions 應用程式。請使用以下命令：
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

### 工作 — 從觸發程序測試地理圍欄

在本課堂較早時，你使用 curl 查詢地理圍欄，以查看某個點位於圍欄內還是外。你也可以在觸發程序中發出類似的網絡請求。

1. 如要查詢地理圍欄，你需要它的 UDID。在 `local.settings.json` 檔案中新增一個名為 `GEOFENCE_UDID` 的項目，並填入此值。

1. 開啟新 `__init__.py` 觸發程序中的 `geofence-trigger` 檔案。

1. 在檔案頂部加入以下匯入內容：

    ```python
    import json
    import os
    import requests
    ```

    套件 `requests` 可讓你發出網絡 API 呼叫。Azure Maps 沒有 Python SDK，因此你需要在 Python 程式碼中透過網絡 API 呼叫來使用它。

1. 在 `main` 方法開頭加入以下 2 行，以取得 Maps 訂用帳戶金鑰：

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. 在 `for event in events` 迴圈內，加入以下程式碼，從每個事件中取得緯度和經度：

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    此程式碼會將事件主體中的 JSON 轉換為字典，然後擷取 `lat` 和 `lon` 欄位中的 `gps` 。

1. 使用 `requests`時，你不用像使用 curl 時那樣組合一條很長的 URL，而是只需使用 URL 部分，並以字典形式傳遞參數。加入以下程式碼來定義要呼叫的 URL 並設定參數：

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

    中的項目 `params` 字典會與你透過 curl 呼叫網絡 API 時使用的鍵值配對相符。

1. 加入以下程式碼來呼叫網絡 API：

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    這會連同參數呼叫 URL，並取得回應物件。

1. 在以下位置加入以下程式碼：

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

    此程式碼假設只有 1 個 geometry，並從該 geometry 擷取距離。然後根據距離記錄不同訊息。

1. 執行此程式碼。你會在記錄輸出中看到 GPS 座標位於地理圍欄內還是外；如果該點在 50m 範圍內，也會顯示距離。根據 GPS 感應器的位置，嘗試使用不同的地理圍欄測試此程式碼；也可以嘗試移動感應器 (例如透過流動電話連接 WiFi，或在虛擬 IoT 裝置上使用不同座標) 以查看變化。

1. 準備好後，將此程式碼部署至雲端的 Functions 應用程式。別忘記部署新的應用程式設定。

    > ⚠️ 如有需要，你可以參考 [專案 2、課堂 5 中上載應用程式設定的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 如有需要，你可以參考 [專案 2、課堂 5 中部署 Functions 應用程式的指示](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 你可以在 [程式碼/functions](../../../../../3-transport/lessons/4-geofences/code/functions) 資料夾中找到此程式碼。

---

## 🚀 挑戰

在本課堂中，你使用包含單一多邊形的 GeoJSON 檔案新增了一個地理圍欄。只要多個多邊形的 `geometryId` 值在 `properties` 區段中各不相同，你就可以同時上載多個多邊形。

嘗試上載包含多個多邊形的 GeoJSON 檔案，並調整程式碼，找出 GPS 座標距離哪個多邊形最近，或位於哪個多邊形內。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 複習及自學

* 在以下網頁閱讀更多有關地理圍欄及其應用例子的資料： [維基百科的地理圍欄頁面](https://en.wikipedia.org/wiki/Geo-fence).
* 在以下文件閱讀更多有關 Azure Maps 地理圍欄 API 的資料： [Microsoft Azure Maps Spatial — Get Geofence 文件](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* 在以下文件閱讀更多有關消費者群組的資料： [Microsoft 文件中的 Azure Event Hubs 功能及術語 — 事件取用者文件](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 作業

[使用 Twilio 傳送通知](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->