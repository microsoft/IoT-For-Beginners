# 視覺化位置資料

![本課程的速寫筆記概覽](../../../../../translated_images/zh-TW/lesson-13.a259db1485021be7.webp)

> 速寫筆記由 [Nitya Narasimhan](https://github.com/nitya)。點選圖片可查看較大版本。

這部影片概述 Azure Maps 與 IoT；本課程將介紹這項服務。

[![Azure Maps－Microsoft Azure 企業級位置平台](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 點選上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## 簡介

在上一課中，你學會了如何使用無伺服器程式碼，將感測器取得的 GPS 資料儲存到雲端的儲存容器中。現在，你將了解如何在 Azure 地圖上將這些點視覺化。你會學習如何在網頁上建立地圖、了解 GeoJSON 資料格式，以及如何使用它在地圖上標示所有擷取到的 GPS 點。

本課將涵蓋：

* [什麼是資料視覺化](#what-is-data-visualization)
* [地圖服務](#map-services)
* [建立 Azure Maps 資源](#create-an-azure-maps-resource)
* [在網頁上顯示地圖](#show-a-map-on-a-web-page)
* [GeoJSON 格式](#the-geojson-format)
* [使用 GeoJSON 在地圖上繪製 GPS 資料](#plot-gps-data-on-a-map-using-geojson)

> 💁 本課會用到少量 HTML 和 JavaScript。如果你想進一步了解如何使用 HTML 和 JavaScript 進行網頁開發，請參閱 [初學者網頁開發](https://github.com/microsoft/Web-Dev-For-Beginners).

## 什麼是資料視覺化

顧名思義，資料視覺化就是以更容易讓人理解的方式呈現資料。資料視覺化通常會讓人聯想到圖表，但凡是能以圖像呈現資料，協助人們更深入了解資料並做出決策的方式，都屬於資料視覺化。

舉個簡單的例子：在農場專案中，你擷取了土壤濕度讀數。以下是 2021 年 6 月 1 日每小時擷取一次的土壤濕度資料表範例：

| 日期             | 讀數 |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

人類很難理解這些資料。這只是一堆毫無意義的數字。視覺化這些資料的第一步，可以是將它們繪製成折線圖：

![上述資料的折線圖](../../../../../translated_images/zh-TW/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

還可以在土壤濕度讀數為 450 時加上一條線，標示自動灑水系統的啟動時間，進一步呈現資料：

![土壤濕度折線圖，其中 450 處有一條線](../../../../../translated_images/zh-TW/chart-soil-moisture-relay.fbb391236d34a64d.webp)

這張圖能讓人快速看出土壤濕度的變化，以及灑水系統啟動的時間點。

圖表並不是視覺化資料的唯一工具。追蹤天氣的 IoT 裝置可以透過網頁應用程式或行動應用程式，使用符號呈現天氣狀況，例如以雲朵符號代表陰天，以雨雲代表雨天等等。資料視覺化的方式非常多，有些嚴肅，有些有趣。

✅ 想想你看過哪些資料視覺化方式。哪些方式最清楚，並且能讓你最快做出決策？

最好的視覺化方式能讓人快速做出決策。例如，工業機械旁若有一整排儀表顯示各種讀數，就很難快速判讀；但發生故障時亮起的紅燈，能讓人立即做出決策。有時候，最好的視覺化方式就是閃爍的燈!

處理 GPS 資料時，最清楚的視覺化方式可能就是將資料繪製在地圖上。例如，顯示送貨卡車位置的地圖，可以協助處理廠的工作人員掌握卡車的抵達時間。如果地圖不只顯示卡車目前位置，還能提供車上貨物的資訊，廠內人員就能預先做好安排：如果看到附近有冷藏車，就知道要先準備冷藏空間。

## 地圖服務

使用地圖是一項有趣的工作，而且有許多選擇，例如 Bing Maps、Leaflet、Open Street Maps 和 Google Maps。在本課中，你將了解 [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) 以及如何使用它來顯示 GPS 資料。

![Azure Maps 標誌](../../../../../translated_images/zh-TW/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps 是「一系列地理空間服務和 SDK，使用最新的地圖資料為網頁和行動應用程式提供地理脈絡」。開發人員可以使用這些工具建立精美的互動式地圖，提供建議行車路線、交通事故資訊、室內導航、搜尋功能、海拔資訊、天氣服務等功能。

✅ 試試一些 [地圖程式碼範例](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

你可以將地圖顯示為空白畫布、圖磚、衛星影像、疊加道路的衛星影像、各種灰階地圖、以陰影地形顯示海拔的地圖、夜間檢視地圖，以及高對比地圖。你可以將地圖與 [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)整合，以取得地圖的即時更新。你可以啟用各種控制項，讓地圖回應捏合、拖曳和點選等事件，藉此控制地圖的行為和外觀。若要控制地圖的外觀，可以新增泡泡、線條、多邊形、熱度圖等圖層。你採用哪種地圖樣式，取決於你選擇的 SDK。

你可以運用以下項目存取 Azure Maps API： [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)、 [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)，或是如果你正在建置行動應用程式，也可以使用 [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

在本課中，你將使用 Web SDK 繪製地圖，並顯示感測器 GPS 位置的路徑。

## 建立 Azure Maps 資源

第一步是建立 Azure Maps 帳戶。

### 工作－建立 Azure Maps 資源

1. 在終端機或命令提示字元中執行以下命令，在你的 `gps-sensor` 資源群組中建立 Azure Maps 資源：

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    這會建立名為 `gps-sensor`的 Azure Maps 資源。使用的層級為 `S1`，這是付費層級，包含各種功能，但也提供相當多的免費呼叫額度。

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. 你需要取得地圖資源的 API 金鑰。執行以下命令以取得金鑰：

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    複製 `PrimaryKey` 值。

## 在網頁上顯示地圖

接下來，你可以進一步在網頁上顯示地圖。我們只會使用一個 `html` 檔案來建立簡單的網頁應用程式；請注意，在正式環境或團隊環境中，你的網頁應用程式通常會包含更多元件!

### 工作－在網頁上顯示地圖

1. 在本機電腦的某個資料夾中建立名為 index.html 的檔案。加入 HTML 標記以放置地圖：

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    地圖會載入至 `myMap` `div`。加入一些樣式，讓地圖延展至頁面的寬度和高度。

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. 在開啟的 `<head>` 標籤下方，加入外部樣式表來控制地圖的顯示方式，並加入 Web SDK 的外部指令碼來管理地圖行為：

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    這個樣式表包含地圖外觀的設定，而指令碼檔案則包含載入地圖的程式碼。加入這段程式碼的方式，類似於包含 C++ 標頭檔或匯入 Python 模組。

1. 在該指令碼下方，加入指令碼區塊以啟動地圖。

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    將 `<subscription_key>` 替換為 Azure Maps 帳戶的 API 金鑰。

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/zh-TW/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 在本機使用網頁應用程式的更好方式，是安裝 [http-server](https://www.npmjs.com/package/http-server)。你需要先安裝 [node.js](https://nodejs.org/) 和 [npm](https://www.npmjs.com/) 才能使用這項工具。安裝這些工具後，你可以前往 `index.html` 檔案所在的位置並輸入 `http-server`。網頁應用程式會在本機網頁伺服器上開啟 [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON 格式

現在，你已經建立好網頁應用程式並顯示地圖，接下來需要從儲存體帳戶擷取 GPS 資料，並以標記圖層的方式顯示在地圖上。在開始之前，先來看看 Azure Maps 所要求的 [GeoJSON](https://wikipedia.org/wiki/GeoJSON) 格式。

[GeoJSON](https://geojson.org/) 是一種開放標準的 JSON 規格，採用特殊格式來處理地理資料。你可以使用 [geojson.io](https://geojson.io)測試範例資料來了解它；這也是偵錯 GeoJSON 檔案的實用工具。

GeoJSON 範例資料如下：

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

特別值得注意的是，資料會巢狀嵌入為 `Feature` ，並包含於 `FeatureCollection`之中。該物件中可以找到 `geometry` 及其 `coordinates` ，用來表示緯度和經度。

✅ 建立 geoJSON 時，請留意物件中 `latitude` 和 `longitude` 的順序，否則點的位置就會不正確! GeoJSON 要求點的資料順序為 `lon,lat` ，而不是 `lat,lon`.

`Geometry` 可以有不同類型，例如單一點或多邊形。在這個範例中，它是一個點，包含兩個座標：經度和緯度。

✅ Azure Maps 除了支援標準 GeoJSON，也支援一些 [增強功能](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ，包括繪製圓形及其他幾何圖形的功能。

## 使用 GeoJSON 在地圖上繪製 GPS 資料

現在，你已準備好使用上一課建立的儲存體中的資料。提醒一下，資料以多個檔案的形式儲存在 Blob 儲存體中，因此你需要擷取並剖析這些檔案，讓 Azure Maps 能夠使用其中的資料。

### 工作－設定儲存體，讓網頁可以存取它

如果您呼叫儲存體來擷取資料，可能會驚訝地在瀏覽器的主控台中看到錯誤。這是因為您需要設定權限，以便 [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) 允許外部 Web 應用程式讀取此儲存體中的資料。

> 🎓 CORS 是「跨來源資源共用」的縮寫。基於安全性考量，通常需要在 Azure 中明確設定。它會阻止您未預期的網站存取您的資料。

1. 執行下列命令以啟用 CORS：

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    將 `<storage_name>` 替換為您的儲存體帳戶名稱。將 `<key1>` 替換為您儲存體帳戶的帳戶金鑰。

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### 工作 - 從儲存體載入 GPS 資料

1. 將整個 `init` 函式的內容替換為以下程式碼：

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    將 `<storage_name>` 替換為您的儲存體帳戶名稱。將 `<subscription_key>` 替換為您 Azure Maps 帳戶的 API 金鑰。

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. 將 `loadJSON` 函式加入指令碼區塊中，並放在 `init` 函式下方：

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    此函式由擷取程序呼叫，用來剖析 JSON 資料，並將資料轉換為可讀取的經度和緯度座標，格式為 geoJSON。
    剖析完成後，資料會設為 geoJSON `Feature`。地圖會初始化，並在資料所描繪路徑周圍顯示小圓泡：

1. 在瀏覽器中載入 HTML 頁面。頁面會載入地圖，接著從儲存體載入所有 GPS 資料，並將資料繪製在地圖上。

    ![西雅圖附近的聖愛德華州立公園地圖，圓圈顯示沿著公園邊緣的路徑](../../../../../translated_images/zh-TW/map-path.896832e72dc696ff.webp)

> 💁 您可以在 [程式碼](../../../../../3-transport/lessons/3-visualize-location-data/code) 資料夾中找到這段程式碼。

---

## 🚀 挑戰

在地圖上將靜態資料顯示為標記很不錯。您能否使用含有時間戳記的 json 檔案，強化這個 Web 應用程式，加入動畫並顯示標記隨時間移動的路徑？以下是 [一些範例](https://azuremapscodesamples.azurewebsites.net/) ，說明如何在地圖中使用動畫。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## 複習與自學

Azure Maps 特別適合用來處理 IoT 裝置。

* 請研究 [Microsoft 文件上的 Azure Maps 文件](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* 透過 [Microsoft Learn 上的 Azure Maps 自學模組「使用 Azure Maps 建立您的第一個路線規劃應用程式」](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## 作業

[部署您的應用程式](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->