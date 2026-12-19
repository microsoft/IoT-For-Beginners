# 將位置資料視覺化

![本課程的速寫筆記概覽](../../../../../translated_images/zh-HK/lesson-13.a259db1485021be7.webp)

> 速寫筆記由 [Nitya Narasimhan 繪製](https://github.com/nitya)。按一下圖片可查看較大版本。

這段影片概覽 Azure Maps 與 IoT，這項服務將於本課程介紹。

[![Azure Maps - Microsoft Azure 企業級位置平台](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 按一下上方圖片觀看影片

## 課前測驗

[課前測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## 簡介

在上一課中，你學會如何從感應器取得 GPS 資料，並使用無伺服器程式碼將資料儲存到雲端的儲存容器中。現在，你將了解如何在 Azure 地圖上將這些位置視覺化。你會學習如何在網頁上建立地圖、認識 GeoJSON 資料格式，以及如何使用它在地圖上標示所有收集到的 GPS 位置。

本課程會涵蓋：

* [甚麼是資料視覺化](#what-is-data-visualization)
* [地圖服務](#map-services)
* [建立 Azure Maps 資源](#create-an-azure-maps-resource)
* [在網頁上顯示地圖](#show-a-map-on-a-web-page)
* [GeoJSON 格式](#the-geojson-format)
* [使用 GeoJSON 在地圖上繪製 GPS 資料](#plot-gps-data-on-a-map-using-geojson)

> 💁 本課程會涉及少量 HTML 和 JavaScript。如想進一步了解如何使用 HTML 和 JavaScript 開發網頁，請參閱 [初學者網頁開發](https://github.com/microsoft/Web-Dev-For-Beginners).

## 甚麼是資料視覺化

顧名思義，資料視覺化就是以更易於人類理解的方式呈現資料。它通常會令人聯想到圖表，但凡是以圖像方式呈現資料，協助人們更了解資料並作出決策的方法，都屬於資料視覺化。

以一個簡單例子來說，在農場專案中，你曾擷取土壤濕度讀數。以下可能是 2021 年 6 月 1 日每小時擷取的土壤濕度資料表：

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

人類要理解這些資料並不容易。它只是一堆毫無意義的數字。要將資料視覺化，第一步可以將它繪製成折線圖：

![上述資料的折線圖](../../../../../translated_images/zh-HK/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

進一步來說，可以加上一條線，標示自動灌溉系統在土壤濕度讀數達到 450 時啟動的時間：

![土壤濕度折線圖，並在 450 的位置加上一條線](../../../../../translated_images/zh-HK/chart-soil-moisture-relay.fbb391236d34a64d.webp)

這張圖不但能讓人迅速看出土壤濕度水平，還能指出灌溉系統啟動的時間。

圖表並非視覺化資料的唯一工具。追蹤天氣的 IoT 裝置可以透過網頁應用程式或流動應用程式，以符號呈現天氣狀況，例如以雲朵符號表示陰天、以雨雲表示下雨等。資料視覺化的方法多不勝數，有些嚴謹，有些則很有趣。

✅ 想想你曾見過哪些資料視覺化方式。哪些方法最清晰，並能讓你最快作出決策？

最好的視覺化方式能讓人迅速作出決策。例如，工業機器旁放滿各式各樣的儀表，令人難以掌握；但當發生問題時，閃爍的紅燈卻能讓人立即作出決定。有時，最好的視覺化方式就是一盞閃燈!

處理 GPS 資料時，最清晰的視覺化方式可能是將資料繪製在地圖上。例如，顯示送貨貨車位置的地圖，可以協助處理廠的員工知道貨車何時抵達。如果地圖不只顯示貨車目前所在位置，還能顯示貨車載運的貨物，廠內員工便可預先作好安排——看到冷藏貨車快將抵達時，就知道要預留冷藏空間。

## 地圖服務

使用地圖是一件有趣的事，可供選擇的地圖服務有很多，例如 Bing Maps、Leaflet、Open Street Maps 和 Google Maps。本課程會介紹 [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) 以及如何使用它顯示 GPS 資料。

![Azure Maps 標誌](../../../../../translated_images/zh-HK/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps 是「一套地理空間服務和 SDK，使用最新的地圖資料為網頁和流動應用程式提供地理資訊」。開發人員可使用相關工具建立精美的互動式地圖，實現建議行車路線、提供交通事故資訊、室內導航、搜尋功能、海拔資訊、天氣服務等功能。

✅ 試用一些 [地圖程式碼範例](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

你可以將地圖顯示為空白畫布、圖磚、衛星影像、疊加道路的衛星影像、各種灰階地圖、以陰影地形顯示海拔的地圖、夜景地圖，以及高對比度地圖。你可以將地圖與 [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)整合，取得即時更新。你可以啟用各種控制項，讓地圖回應捏合、拖曳和按一下等操作，從而控制地圖的行為和外觀。若要控制地圖的外觀，可以加入泡泡、線條、多邊形、熱圖等圖層。你採用哪種地圖樣式，取決於所選用的 SDK。

你可以運用以下方式存取 Azure Maps API： [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)、 [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)，或者如果你正在開發流動應用程式，則可使用 [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

在本課程中，你會使用 Web SDK 繪製地圖，並顯示感應器 GPS 位置的路徑。

## 建立 Azure Maps 資源

第一步是建立 Azure Maps 帳戶。

### 工作 — 建立 Azure Maps 資源

1. 在終端機或命令提示字元中執行以下命令，在你的 `gps-sensor` 資源群組中建立 Azure Maps 資源：

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    這會建立一個名為 `gps-sensor`的 Azure Maps 資源。所用的定價層是 `S1`，這是付費定價層，包含多項功能，但亦提供大量免費呼叫次數。

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. 你需要取得地圖資源的 API 金鑰。使用以下命令取得金鑰：

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    複製 `PrimaryKey` 值。

## 在網頁上顯示地圖

現在可以進一步在網頁上顯示地圖。我們只會使用一個 `html` 檔案來建立這個小型網頁應用程式；請留意，在正式環境或團隊環境中，網頁應用程式通常會包含更多組件!

### 工作 — 在網頁上顯示地圖

1. 在本機電腦的某個資料夾中建立名為 index.html 的檔案。加入 HTML 標記以容納地圖：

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

    地圖會在 `myMap` `div`中載入。加入幾個樣式，就可以讓它佔滿整個頁面的闊度和高度。

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. 在開啟的 `<head>` 標籤下方，加入外部樣式表以控制地圖的顯示方式，並加入 Web SDK 的外部指令碼以管理地圖的行為：

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    這個樣式表包含地圖外觀的設定，而指令碼檔案則包含載入地圖的程式碼。加入這段程式碼的方式，類似納入 C++ 標頭檔或匯入 Python 模組。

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

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/zh-HK/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 在本機處理網頁應用程式，更好的方法是安裝 [http-server](https://www.npmjs.com/package/http-server)。使用這個工具前，你需要先安裝 [node.js](https://nodejs.org/) 和 [npm](https://www.npmjs.com/) 。安裝好這些工具後，你可以前往 `index.html` 檔案所在的位置，然後輸入 `http-server`。網頁應用程式便會在本機網頁伺服器上開啟 [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON 格式

現在你已準備好網頁應用程式，並在其中顯示地圖；接下來需要從儲存體帳戶擷取 GPS 資料，並以標記圖層顯示在地圖上。在開始之前，先看看 Azure Maps 所需的 [GeoJSON](https://wikipedia.org/wiki/GeoJSON) 格式。

[GeoJSON](https://geojson.org/) 是一種開放標準 JSON 規格，採用特別格式來處理地理相關資料。你可以使用 [geojson.io](https://geojson.io)測試範例資料來了解這種格式；這也是偵錯 GeoJSON 檔案的實用工具。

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

特別值得留意的是，資料如何以 `Feature` 的形式巢狀置於 `FeatureCollection`之中。該物件內可以找到 `geometry` 以及 `coordinates` ，用來表示緯度和經度。

✅ 建立 geoJSON 時，請留意物件中 `latitude` 和 `longitude` 的排列次序，否則你的位置點就不會顯示在正確位置! GeoJSON 要求點的座標次序為 `lon,lat` 而不是 `lat,lon`.

`Geometry` 可以有不同類型，例如單一點或多邊形。在這個例子中，它是一個有兩個座標的點，分別是經度和緯度。

✅ Azure Maps 支援標準 GeoJSON，亦支援一些 [擴充功能](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) 包括繪製圓形和其他幾何圖形。

## 使用 GeoJSON 在地圖上繪製 GPS 資料

現在你已準備好使用上一課建立的儲存體中的資料。提醒一下，資料以多個檔案的形式儲存在 Blob 儲存體中，因此你需要擷取這些檔案並解析，讓 Azure Maps 可以使用其中的資料。

### 工作 — 設定儲存體，讓網頁可以存取

如果你呼叫儲存體來擷取資料，可能會驚訝地發現瀏覽器主控台出現錯誤。這是因為你需要設定此儲存體的 [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) 權限，讓外部網頁應用程式可以讀取其中的資料。

> 🎓 CORS 是「跨來源資源共享」（Cross-Origin Resource Sharing）的縮寫，基於安全理由，通常需要在 Azure 中明確設定。這可防止你不預期的網站存取你的資料。

1. 執行以下命令以啟用 CORS：

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    將 `<storage_name>` 替換為你的儲存體帳戶名稱。將 `<key1>` 替換為你的儲存體帳戶金鑰。

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### 工作 — 從儲存體載入 GPS 資料

1. 將 `init` 函式的全部內容替換為以下程式碼：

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

    將 `<storage_name>` 替換為你的儲存體帳戶名稱。將 `<subscription_key>` 替換為你的 Azure Maps 帳戶 API 金鑰。

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. 將 `loadJSON` 函式加入你的指令碼區塊中，並放在 `init` 函式下方：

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

    此函式由擷取程序呼叫，用來解析 JSON 資料，並將資料轉換為可讀取為經緯度座標的 geoJSON 格式。
    解析後，資料會設為 geoJSON `Feature`。地圖會初始化，而資料所繪製的路徑周圍會出現小圓點：

1. 在瀏覽器中載入 HTML 頁面。頁面會載入地圖，然後從儲存體載入所有 GPS 資料，並將資料繪製在地圖上。

    ![西雅圖附近的聖愛德華州立公園地圖，圓圈顯示沿公園邊緣繪製的路徑](../../../../../translated_images/zh-HK/map-path.896832e72dc696ff.webp)

> 💁 你可以在 [程式碼](../../../../../3-transport/lessons/3-visualize-location-data/code) 資料夾中找到此程式碼。

---

## 🚀 挑戰

能夠在地圖上以標記顯示靜態資料固然不錯。你可以改進這個網頁應用程式，加入動畫並使用帶有時間戳記的 json 檔案，顯示標記隨時間移動的路徑嗎？以下是一些 [範例](https://azuremapscodesamples.azurewebsites.net/) ，展示如何在地圖中使用動畫。

## 課後測驗

[課後測驗](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## 複習及自學

Azure Maps 特別適合用於 IoT 裝置。

* 研究一下 [Microsoft Docs 上的 Azure Maps 文件](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* 透過以下內容深入了解地圖製作和航點： [Microsoft Learn 上的「使用 Azure Maps 建立你的第一個路線規劃應用程式」自學模組](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## 作業

[部署你的應用程式](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->