# 位置データを可視化する

![このレッスンの概要を示すスケッチノート](../../../../../translated_images/ja/lesson-13.a259db1485021be7.webp)

> スケッチノート： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示されます。

この動画では、このレッスンで取り上げるサービス、Azure Maps と IoT の概要を説明します。

[![Azure Maps - Microsoft Azure のエンタープライズ向け位置情報プラットフォーム](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 上の画像をクリックして動画を視聴してください

## 事前学習クイズ

[事前学習クイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## はじめに

前回のレッスンでは、サーバーレスコードを使ってセンサーから GPS データを取得し、ストレージコンテナーに保存する方法を学びました。今回は、Azure マップ上でそれらの地点を可視化する方法を見ていきます。Web ページ上にマップを作成する方法、GeoJSON データ形式、および取得したすべての GPS 地点をマップ上にプロットするための使い方を学びます。

このレッスンでは、次の内容を取り上げます。

* [データの可視化とは](#what-is-data-visualization)
* [マップサービス](#map-services)
* [Azure Maps リソースを作成する](#create-an-azure-maps-resource)
* [Web ページにマップを表示する](#show-a-map-on-a-web-page)
* [GeoJSON 形式](#the-geojson-format)
* [GeoJSON を使ってマップ上に GPS データをプロットする](#plot-gps-data-on-a-map-using-geojson)

> 💁 このレッスンでは、HTML と JavaScript を少し使います。HTML と JavaScript を使った Web 開発について詳しく学びたい場合は、こちらをご覧ください： [初心者向け Web 開発](https://github.com/microsoft/Web-Dev-For-Beginners).

## データの可視化とは

データの可視化とは、その名のとおり、人が理解しやすい形でデータを視覚的に表現することです。通常はチャートやグラフと関連付けられますが、データをより理解しやすくするだけでなく、人が意思決定するのに役立つ、データを図で表すあらゆる方法を指します。

簡単な例を見てみましょう。農場のプロジェクトでは、土壌水分の測定値を取得しました。2021 年 6 月 1 日に1時間ごとに取得した土壌水分データの表は、次のようになります。

| 日時             | 測定値 |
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

人間にとって、このデータを理解するのは難しい場合があります。意味のない数字が延々と並んでいるように見えるからです。このデータを可視化する最初のステップとして、折れ線グラフにプロットできます。

![上記のデータを示す折れ線グラフ](../../../../../translated_images/ja/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

土壌水分の測定値が450になったときに自動散水システムが作動したことを示す線を追加すれば、さらに分かりやすくなります。

![450の位置に線を引いた土壌水分の折れ線グラフ](../../../../../translated_images/ja/chart-soil-moisture-relay.fbb391236d34a64d.webp)

このグラフを見ると、土壌水分のレベルだけでなく、散水システムが作動した時点もすぐに分かります。

データを可視化するためのツールは、チャートだけではありません。天候を追跡する IoT デバイスの Web アプリやモバイルアプリでは、曇りの日を雲の記号で、雨の日を雨雲の記号で表すなど、記号を使って気象状況を可視化できます。データを可視化する方法は非常に多く、真面目なものもあれば、楽しいものもあります。

✅ データが可視化されているのを見たことがあるか、考えてみましょう。最も分かりやすく、最も素早い意思決定に役立った方法はどれでしたか？

優れた可視化は、人がすばやく意思決定できるようにします。たとえば、産業機械のあらゆる測定値を示す計器がずらりと並んでいても、状況を把握するのは困難です。しかし、異常が起きたときに赤いランプが点滅すれば、人はすぐに判断できます。点滅するランプが最適な可視化である場合もあります!

GPS データを扱う場合、最も分かりやすい可視化方法は、データをマップ上にプロットすることです。たとえば、配送トラックを示すマップがあれば、処理施設のスタッフはトラックがいつ到着するかを確認できます。マップに現在位置のトラックの絵だけでなく、積み荷の内容も示されていれば、施設のスタッフはそれに応じた準備ができます。近くに冷蔵トラックがあると分かれば、冷蔵庫の空きを用意できます。

## マップサービス

マップを扱うのは興味深い演習です。Bing Maps、Leaflet、Open Street Maps、Google Maps など、選択肢も数多くあります。このレッスンでは、 [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) について学び、GPS データを表示する方法を紹介します。

![Azure Maps のロゴ](../../../../../translated_images/ja/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps は、「新しい地図データを使用して Web アプリケーションやモバイルアプリケーションに地理的なコンテキストを提供する、地理空間サービスと SDK のコレクション」です。開発者は、美しくインタラクティブなマップを作成するためのツールを利用できます。マップでは、推奨される交通ルートの提示、交通事故に関する情報の提供、屋内ナビゲーション、検索機能、標高情報、気象サービスなどを利用できます。

✅ いくつかの [マッピングのコードサンプル](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

マップは、何も表示されていないキャンバス、タイル、衛星画像、道路を重ねた衛星画像、さまざまな種類のグレースケールマップ、標高を示す陰影起伏図、夜景マップ、高コントラストマップとして表示できます。マップを [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)と統合することで、リアルタイムの更新を取得できます。ピンチ、ドラッグ、クリックなどのイベントにマップが反応するよう、さまざまなコントロールを有効にして、マップの動作や外観を制御できます。マップの外観を制御するには、バブル、線、多角形、ヒートマップなどを含むレイヤーを追加できます。実装するマップのスタイルは、選択した SDK によって異なります。

Azure Maps API には、次の方法でアクセスできます。 [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)、 [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)、またはモバイルアプリを構築する場合は [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

このレッスンでは、Web SDK を使ってマップを描画し、センサーの GPS 位置の経路を表示します。

## Azure Maps リソースを作成する

最初のステップは、Azure Maps アカウントを作成することです。

### 課題 - Azure Maps リソースを作成する

1. ターミナルまたはコマンドプロンプトで次のコマンドを実行して、次の `gps-sensor` リソース グループ

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    という名前の Azure Maps リソースを作成します `gps-sensor`。使用するレベルは `S1`です。これは有料レベルで、さまざまな機能が含まれていますが、無料で利用できる呼び出し回数も十分にあります。

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. マップ リソースの API キーが必要です。次のコマンドを使ってキーを取得してください。

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    次の `PrimaryKey` 値をコピーします。

## Web ページにマップを表示する

次は、Web ページにマップを表示します。小さな Web アプリには、 `html` ファイルを1つだけ使います。本番環境やチームで開発する場合は、Web アプリにさらに多くの要素が含まれることに注意してください。!

### 課題 - Web ページにマップを表示する

1. ローカルコンピューター上のフォルダーに index.html という名前のファイルを作成します。マップを配置する HTML マークアップを追加します。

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

    マップは次の場所に読み込まれます `myMap` `div`。いくつかのスタイルを指定すると、ページの幅と高さ全体に広げられます。

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. 開始タグ `<head>` の下に、マップの表示を制御する外部スタイルシートと、その動作を管理する Web SDK の外部スクリプトを追加します。

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    このスタイルシートにはマップの外観に関する設定が含まれ、スクリプトファイルにはマップを読み込むコードが含まれています。このコードの追加は、C++ のヘッダーファイルをインクルードしたり、Python のモジュールをインポートしたりするのと似ています。

1. そのスクリプトの下に、マップを起動するためのスクリプトブロックを追加します。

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

    次の部分を置き換えます： `<subscription_key>` Azure Maps アカウントの API キーに置き換えてください。

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/ja/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Web アプリをローカルで扱うには、 [http-server](https://www.npmjs.com/package/http-server)をインストールするのがおすすめです。 [node.js](https://nodejs.org/) と [npm](https://www.npmjs.com/) をあらかじめインストールしておく必要があります。これらのツールをインストールしたら、次の場所に移動し、 `index.html` ファイルの場所で `http-server`と入力します。Web アプリがローカル Web サーバー上で開きます [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON 形式

これでマップを表示する Web アプリが用意できました。次は、ストレージ アカウントから GPS データを抽出し、マップの上にマーカーのレイヤーとして表示する必要があります。その前に、Azure Maps で必要となる [GeoJSON](https://wikipedia.org/wiki/GeoJSON) 形式を確認しましょう。

[GeoJSON](https://geojson.org/) は、地理固有のデータを扱うために特別な書式を定めた、オープン標準の JSON 仕様です。サンプルデータを使って試しながら学べます。 [geojson.io](https://geojson.io)は、GeoJSON ファイルのデバッグにも役立つツールです。

GeoJSON のサンプルデータは、次のようになります。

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

特に注目したいのは、データがどのようにネストされているかです。データは `Feature` の中に `FeatureCollection`として格納されています。そのオブジェクト内には `geometry` があり、その値は `coordinates` で緯度と経度を表します。

✅ GeoJSON を作成する際は、次の順序に注意してください。 `latitude` と `longitude` の順序を間違えると、地点が正しい位置に表示されません。! GeoJSON では、地点の座標は `lon,lat` ではなく、次の順序で指定します。 `lat,lon`.

`Geometry` には、単一の地点や多角形など、さまざまな種類があります。この例では、経度と緯度という2つの座標を指定した地点です。

✅ Azure Maps は標準の GeoJSON に加え、いくつかの [拡張機能](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) にも対応しており、円やその他のジオメトリを描画できます。

## GeoJSON を使ってマップ上に GPS データをプロットする

これで、前回のレッスンで構築したストレージからデータを利用する準備ができました。確認のために説明すると、データは Blob Storage 内の複数のファイルとして保存されています。そのため、ファイルを取得して解析し、Azure Maps でデータを利用できるようにする必要があります。

### 課題 - Web ページからアクセスできるようにストレージを設定する

ストレージからデータを取得するリクエストを送ると、ブラウザーのコンソールにエラーが表示されて驚くかもしれません。これは、 [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) をこのストレージで設定し、外部のウェブアプリがデータを読み取れるようにする必要があるためです。

> 🎓 CORSは「Cross-Origin Resource Sharing（クロスオリジンリソース共有）」の略で、セキュリティ上の理由から、通常はAzureで明示的に設定する必要があります。想定していないサイトがデータにアクセスできないようにします。

1. 次のコマンドを実行してCORSを有効にします。

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    を `<storage_name>` に置き換えます。 `<key1>` をストレージアカウントのアカウントキーに置き換えます。

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### 課題 - ストレージからGPSデータを読み込む

1. の内容全体を次のコードに置き換えます。 `init` 関数を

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

    を `<storage_name>` に置き換えます。 `<subscription_key>` をAzure MapsアカウントのAPIキーに置き換えます。

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. スクリプトブロックにある `loadJSON` 関数の下に `init` 追加します。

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

    この関数は、fetchルーチンから呼び出され、JSONデータを解析して、GeoJSON形式の経度と緯度の座標として読み取れるように変換します。
    解析後、データはGeoJSONの一部として設定されます `Feature`。地図が初期化され、データが描く経路に沿って小さな円が表示されます。

1. HTMLページをブラウザーで読み込みます。地図が表示され、ストレージからすべてのGPSデータが読み込まれて地図上に描画されます。

    ![シアトル近郊のセント・エドワード州立公園の地図。公園の外周に沿った経路を円で表示](../../../../../translated_images/ja/map-path.896832e72dc696ff.webp)

> 💁 このコードは [code](../../../../../3-transport/lessons/3-visualize-location-data/code) フォルダーにあります。

---

## 🚀 チャレンジ

地図上に静的データをマーカーとして表示できると便利です。タイムスタンプ付きのjsonファイルを使って、このウェブアプリにアニメーションを追加し、時間の経過に伴うマーカーの経路を表示できるでしょうか？以下に [いくつかのサンプル](https://azuremapscodesamples.azurewebsites.net/) を示します。地図でアニメーションを使う方法を確認してください。

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## 復習と自主学習

Azure MapsはIoTデバイスを扱う際に特に便利です。

* Microsoft Docsの [Azure Mapsのドキュメント](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* を使って地図作成と経由地点についての知識を深めるには、 [Microsoft Learnの自習型学習モジュール「Azure Mapsで初めてのルート検索アプリを作成する」](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## 課題

[アプリをデプロイする](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->