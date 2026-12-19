# ジオフェンス

![このレッスンの概要を描いたスケッチノート](../../../../../translated_images/ja/lesson-14.63980c5150ae3c15.webp)

> スケッチノート： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大版が表示されます。

この動画では、ジオフェンスの概要と Azure Maps での使用方法を紹介します。このレッスンでは次のトピックを扱います。

[![Microsoft Developer IoT ショーによる Azure Maps のジオフェンシング](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 上の画像をクリックして動画を視聴してください

## 講義前のクイズ

[講義前のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## はじめに

これまでの3つのレッスンでは、農場から加工拠点まで農産物を運ぶトラックの位置を、IoT を使って特定してきました。GPS データを取得してクラウドに送信し、保存したうえで、地図上に可視化しました。サプライチェーンの効率を高める次のステップは、トラックが加工拠点に到着しそうになったときに通知を受け取ることです。そうすれば、車両が到着したらすぐにフォークリフトなどの機材を使って荷降ろしできるよう、作業員が準備できます。この方法なら荷降ろしをすばやく済ませられ、トラックと運転手を待たせる費用もかかりません。

このレッスンでは、ジオフェンスについて学びます。ジオフェンスとは、加工拠点から車で2分の範囲など、地理空間上に定義された領域です。また、GPS 座標がジオフェンスの内側か外側かを確認する方法を学び、GPS センサーがその領域に到着したか、または領域から出たかを判定できるようにします。

このレッスンでは、次の内容を扱います。

* [ジオフェンスとは](#what-are-geofences)
* [ジオフェンスを定義する](#defining-a-geofence)
* [ジオフェンスに対して地点を判定する](#testing-points-against-a-geofence)
* [サーバーレスコードからジオフェンスを使用する](#use-geofences-from-serverless-code)

> 🗑 このプロジェクトの最後のレッスンです。このレッスンと課題を終えたら、クラウドサービスを忘れずにクリーンアップしてください。課題を完了するにはサービスが必要なので、まず課題を終わらせてください。
>
> 必要に応じて、 [プロジェクトのクリーンアップガイド](../../../clean-up.md) を参照して手順を確認してください。

## ジオフェンスとは

ジオフェンスとは、現実世界の地理的領域を囲む仮想的な境界です。ジオフェンスは、地点と半径で定義される円にできます (たとえば、建物の周囲に幅100mの円を設定する場合)、または学校区域、市域、大学やオフィスのキャンパスなどを覆う多角形にできます。

![ジオフェンスの例。Microsoft の社内ストアを囲む円形ジオフェンスと、Microsoft 西キャンパスを囲む多角形ジオフェンス](../../../../../translated_images/ja/geofence-examples.172fbc534665769f.webp)

> 💁 知らないうちにジオフェンスを使ったことがあるかもしれません。iOS のリマインダーアプリや Google Keep で場所に基づくリマインダーを設定したことがあれば、ジオフェンスを使ったことになります。これらのアプリは指定された場所を基にジオフェンスを設定し、スマートフォンがジオフェンスに入ると通知します。

車両がジオフェンスの内側にいるか外側にいるかを把握したい理由は、数多くあります。

* 荷降ろしの準備 - 車両が現場に到着したという通知を受け取れば、作業員は荷降ろしの準備を整えられ、車両の待ち時間を短縮できます。これにより運転手は待ち時間を減らし、1日により多くの配達を行えます。
* 税務コンプライアンス - ニュージーランドなど一部の国では、ディーゼル車に対して、公道を走行した場合に限り車両重量に応じた道路税が課されます。ジオフェンスを使うと、農場や伐採地などの私道ではなく、公道を走行した距離を追跡できます。
* 盗難の監視 - 車両が農場など特定の区域内にとどまるべきなのに、ジオフェンスの外に出た場合、盗難に遭った可能性があります。
* 場所に関するコンプライアンス - 作業現場、農場、工場の一部区域は、特定の車両の立ち入りが禁止されている場合があります。たとえば、有機農産物を栽培する畑から、化学肥料や農薬を運ぶ車両を遠ざける必要があります。ジオフェンスに車両が入った場合、規則に違反しているため、運転手に通知できます。

✅ ジオフェンスのほかの用途を考えられますか？

前のレッスンで GPS データの可視化に使用した Azure Maps では、ジオフェンスを定義し、地点がジオフェンスの内側か外側かを判定できます。

## ジオフェンスを定義する

ジオフェンスは GeoJSON を使って定義します。これは、前のレッスンでマップに追加したポイントと同じです。この場合、 `FeatureCollection` の `Point` 値ではなく、 `FeatureCollection` を含む `Polygon`.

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

多角形上の各点は、配列内の経度と緯度のペアとして定義されます。これらの点は、 `coordinates`として設定された配列に格納されます。前のレッスンの `Point` では、 `coordinates` は、緯度と経度の2つの値を含む配列でしたが、 `Polygon` では、経度と緯度の2つの値を含む配列を格納した配列になります。

> 💁 GeoJSON では、ポイントに `longitude, latitude` ではなく `latitude, longitude`

多角形の座標配列には、多角形上の点の数より1つ多く要素があります。最後の要素は最初の要素と同じで、多角形を閉じます。たとえば、長方形の場合は点が5つあります。

![座標を示した長方形](../../../../../translated_images/ja/polygon-points.302193da381cb415.webp)

上の画像では長方形が示されています。多角形の座標は左上の47,-122から始まり、右へ進んで47,-121、次に下へ進んで46,-121、さらに右へ進んで46,-122となり、最後に開始点の47,-122へ戻ります。これにより、左上、右上、右下、左下、そして多角形を閉じるための左上の合計5つの点になります。

✅ 自宅や学校の周囲に GeoJSON の多角形を作ってみましょう。 [GeoJSON.io](https://geojson.io/).

### 課題 - ジオフェンスを定義する

Azure Maps でジオフェンスを使うには、まず Azure Maps アカウントにアップロードする必要があります。アップロードすると、ジオフェンスに対する地点の判定に使える一意の ID が取得できます。ジオフェンスを Azure Maps にアップロードするには、Maps Web API を使う必要があります。「 [curl](https://curl.se).

> 🎓 Curl は、Web エンドポイントにリクエストを送るためのコマンドラインツールです

1. Linux、macOS、または最近のバージョンの Windows 10 を使っている場合、curl はすでにインストールされているでしょう。インストールされているかどうか、ターミナルまたはコマンドラインで次のコマンドを実行して確認してください。

    ```sh
    curl --version
    ```

    curl のバージョン情報が表示されない場合は、次のページからインストールしてください。 [curl のダウンロードページ](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. 多角形を含む GeoJSON ファイルを作成します。GPS センサーを使ってテストするので、現在地の周囲に多角形を作成してください。上記の GeoJSON の例を編集して手動で作成するか、 [GeoJSON.io](https://geojson.io/).

    GeoJSON には、 `FeatureCollection`を含める必要があります。これには `Feature` を含む `geometry` 型の `Polygon`.

    を指定し、 <strong>必ず</strong> も追加してください。 `properties` と同じ階層に `geometry` 要素があり、その中に `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    を使う場合は、 [GeoJSON.io](https://geojson.io/)、空の `properties` 要素にこの項目を手動で追加する必要があります。JSON ファイルをダウンロードしてから追加するか、アプリの JSON エディターで追加してください。

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. このファイルを次の名前で保存し、 `geofence.json`ターミナルまたはコンソールで保存先の場所に移動してください。

1. 次の curl コマンドを実行してジオフェンスを作成します。

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    置き換えてください。 `<subscription_key>` URL 内の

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

    > 🎓 Web エンドポイントを呼び出す際、リクエストにパラメーターを渡すには、 `?` の後にキーと値のペアを `key=value`として追加し、キーと値のペアを `&`.

1. Azure Maps ではすぐに処理されないため、アップロードリクエストが完了したかどうかを、 `location` ヘッダーに記載された URL に GET リクエストを送って確認する必要があります。状態を確認するには、この URL の末尾にサブスクリプションキーを追加します。 `location` を追加し、 `&subscription-key=<subscription_key>` を置き換えてください。 `<subscription_key>` Azure Maps アカウントの API キーを指定します。次のコマンドを実行してください。

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    置き換えてください。 `<location>` を `location` ヘッダーの値に、 `<subscription_key>` を Azure Maps アカウントの API キーに置き換えてください。

1. レスポンスの `status` の値を確認してください。値が `Succeeded`でない場合は、1分ほど待ってからもう一度試してください。

1. 状態が `Succeeded`になったら、レスポンスの `resourceLocation` を確認してください。ここには一意の ID (（UDID とも呼ばれます）) が含まれています。GeoJSON オブジェクトの UDID は、 `metadata/`の後から `api-version`を含めない部分です。たとえば、 `resourceLocation` が次のような場合、

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    UDID は次のようになります。 `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## ジオフェンスに対して地点を判定する

多角形を Azure Maps にアップロードしたら、地点がジオフェンスの内側か外側かを判定できます。Web API リクエストを送信し、ジオフェンスの UDID と、判定する地点の緯度と経度を渡します。

このリクエストを送信する際、 `searchBuffer`という値も渡せます。これは、結果を返す際の精度を Maps API に指定するものです。GPS は完全に正確ではなく、場所が数メートル、場合によってはそれ以上ずれることがあるため、この値を指定します。検索バッファーの既定値は50mですが、0mから500mの範囲で設定できます。

API 呼び出しの結果が返されると、その一部として `distance` ジオフェンスの境界上の最も近い点までの距離が測定されます。地点がジオフェンスの外側にある場合は正の値、内側にある場合は負の値になります。この距離が検索バッファーより小さい場合は、実際の距離がメートル単位で返されます。それ以外の場合、値は999または-999です。999は地点が検索バッファーより外側にあることを示し、-999は検索バッファーより内側にあることを示します。

![50mの検索バッファーを設定したジオフェンス](../../../../../translated_images/ja/search-buffer-and-distance.e6a79af3898183c7.webp)

上の画像では、ジオフェンスに50mの検索バッファーが設定されています。

* ジオフェンスの中央付近で、検索バッファーの内側に十分入った地点の距離は **-999**
* 検索バッファーの外側に十分離れた地点の距離は **999**
* ジオフェンスの内側で検索バッファー内にあり、ジオフェンスから6m離れた地点の距離は **6m**
* ジオフェンスの外側で検索バッファー内にあり、ジオフェンスから39m離れた地点の距離は **39m**

車両の位置に基づいて判断する際は、ジオフェンスの境界までの距離を把握し、ほかの GPS 測定値、速度、道路データなどの情報と組み合わせることが重要です。

たとえば、GPS の測定値から車両がジオフェンスに隣接する道路を走っているとわかったとします。GPS の値が1つだけ不正確で、車両が通行できる道がないにもかかわらずジオフェンス内にいると示された場合、その値は無視できます。

![ジオフェンス内のキャンパス上に1つのGPS測位点があるほかは、道路沿いにGPS測位点が記録された、520号線を走行してMicrosoftキャンパスを通過する車両のGPS軌跡](../../../../../translated_images/ja/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

上の画像では、Microsoftキャンパスの一部にジオフェンスが設定されています。赤い線は520号線を走行するトラックを示し、円はGPS測位点を示しています。これらのほとんどは正確で、520号線沿いにありますが、1つだけ不正確な測位点がジオフェンス内にあります。この測位点が正しいはずはありません。トラックが520号線からキャンパスへ突然それて、また520号線に戻る道路はないからです。このジオフェンスを確認するコードでは、ジオフェンスのテスト結果に基づいて処理を行う前に、前の測位点を考慮する必要があります。

✅ GPS測位点が正しいと判断できるか確認するには、どのような追加データが必要でしょうか？

### タスク - ジオフェンスに対して測位点をテストする

1. まず、Web API クエリの URL を作成します。形式は次のとおりです。

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    次を置き換えます `<subscription_key>` Azure Maps アカウントの API キーを指定します。

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. curl を使って、この URL に GET リクエストを送信します。

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 応答コードが `BadRequest`で、次のエラーが表示された場合：
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > GeoJSON に `properties` セクションがありません。 `geometryId`GeoJSON を修正してから、上記の手順を繰り返して再アップロードし、新しい UDID を取得する必要があります。

1. 応答には `geometries`のリストが含まれます。これは、ジオフェンスの作成に使用した GeoJSON で定義されたポリゴンごとに1つずつです。各ジオメトリには、注目すべきフィールドが3つあります。 `distance`, `nearestLat` および `nearestLon`.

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

    * `nearestLat` と `nearestLon` は、テスト対象の位置に最も近いジオフェンスの辺上の点の緯度と経度です。

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. ジオフェンスの内外の位置で、これを複数回繰り返します。

## サーバーレスコードからジオフェンスを使用する

Functions アプリに新しいトリガーを追加して、IoT Hub の GPS イベントデータをジオフェンスに照らしてテストできるようになりました。

### コンシューマーグループ

以前のレッスンで学んだように、IoT Hub では、ハブが受信したものの処理されていないイベントを再生できます。しかし、複数のトリガーが接続した場合はどうなるでしょうか。どのトリガーがどのイベントを処理したかは、どのように判別するのでしょうか。

答えは、判別できない、です! その代わりに、イベントを読み取るための複数の接続を個別に定義し、それぞれが未読メッセージの再生を管理できます。これらは <em>コンシューマーグループ</em>. と呼ばれます。エンドポイントに接続するときに、接続先のコンシューマーグループを指定できます。アプリケーションの各コンポーネントは、異なるコンシューマーグループに接続します。

![1つの IoT Hub が3つのコンシューマーグループを使い、同じメッセージを3つの Functions アプリに配信する](../../../../../translated_images/ja/consumer-groups.a3262e26fc27ba20.webp)

理論上、各コンシューマーグループには最大5つのアプリケーションが接続でき、メッセージが到着するとそれらすべてが受信します。メッセージの重複処理を避け、再起動時にキューにあるすべてのメッセージが正しく処理されるようにするには、各コンシューマーグループにアクセスするアプリケーションは1つだけにするのがベストプラクティスです。たとえば、Functions アプリをローカルで起動し、同時にクラウドでも実行すると、両方がメッセージを処理するため、ストレージアカウントに重複した BLOB が保存されます。

以前のレッスンで作成した IoT Hub トリガーの `function.json` ファイルを確認すると、Event Hub トリガーのバインドセクションにコンシューマーグループが記載されています。

```json
"consumerGroup": "$Default"
```

IoT Hub を作成すると、既定で `$Default` コンシューマーグループが作成されます。トリガーを追加する場合は、新しいコンシューマーグループを使って追加できます。

> 💁 このレッスンでは、GPS データの保存に使ったものとは別の関数を使ってジオフェンスをテストします。これは、コンシューマーグループの使い方と、コードを分けて読みやすく理解しやすくする方法を示すためです。本番アプリケーションでは、アーキテクチャを設計する方法はさまざまです。両方を1つの関数にまとめる、ストレージアカウントのトリガーで関数を実行してジオフェンスを確認する、または複数の関数を使う、といった方法があります。「正解」はなく、アプリケーションの他の部分や要件によって異なります。

### タスク - 新しいコンシューマーグループを作成する

1. 次のコマンドを実行して、IoT Hub 用に `geofence` という名前の新しいコンシューマーグループを作成します。

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    次を置き換えます `<hub_name>` IoT Hub に使用した名前を指定します。

1. IoT Hub のすべてのコンシューマーグループを表示するには、次のコマンドを実行します。

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    次を置き換えます `<hub_name>` IoT Hub に使用した名前を指定します。すべてのコンシューマーグループが一覧表示されます。

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 以前のレッスンで IoT Hub イベントモニターを実行したときは、 `$Default` コンシューマーグループに接続していました。そのため、イベントモニターとイベントトリガーを同時に実行できません。両方を実行する場合は、すべての Function アプリで別のコンシューマーグループを使い、イベントモニターには `$Default` を使ってください。

### タスク - 新しい IoT Hub トリガーを作成する

1. 以前のレッスンで作成した `gps-trigger` Function アプリに、新しい IoT Hub イベントトリガーを追加します。この関数の名前は `geofence-trigger`.

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の IoT Hub イベントトリガー作成手順を参照してください](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. IoT Hub 接続文字列を `function.json` ファイルで設定します。 `local.settings.json` は Function アプリ内のすべてのトリガーで共有されます。

1. の値を更新し、 `consumerGroup` ファイル内で `function.json` 新しい `geofence` コンシューマーグループを参照するようにします。

    ```json
    "consumerGroup": "geofence"
    ```

1. このトリガーでは Azure Maps アカウントのサブスクリプションキーを使う必要があるため、 `local.settings.json` ファイルに `MAPS_KEY`.

1. という名前の新しいエントリを追加します。Functions アプリを実行し、接続してメッセージを処理していることを確認します。以前のレッスンの `iot-hub-trigger` も実行され、BLOB がストレージにアップロードされます。

    > GPS 測位点が BLOB ストレージに重複して保存されるのを避けるには、クラウドで実行中の Functions アプリを停止できます。次のコマンドを使います。
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 次を置き換えます `<functions_app_name>` Functions アプリに使用した名前を指定します。
    >
    > 後で、次のコマンドを使って再起動できます。
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > 次を置き換えます `<functions_app_name>` Functions アプリに使用した名前を指定します。

### タスク - トリガーからジオフェンスをテストする

このレッスンの前半では、curl を使ってジオフェンスにクエリを送信し、ある地点が内側か外側かを確認しました。同様の Web リクエストをトリガー内から送信できます。

1. ジオフェンスにクエリを送信するには、その UDID が必要です。 `local.settings.json` ファイルに `GEOFENCE_UDID` という名前の新しいエントリを追加し、その値を設定します。

1. 新しい `__init__.py` トリガーの `geofence-trigger` ファイルを開きます。

1. 次の import をファイルの先頭に追加します。

    ```python
    import json
    import os
    import requests
    ```

    この `requests` パッケージを使うと、Web API を呼び出せます。Azure Maps には Python SDK がないため、Python コードから使用するには Web API を呼び出す必要があります。

1. 次の2行を `main` メソッドの先頭に追加して、Maps のサブスクリプションキーを取得します。

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. の `for event in events` ループ内に次のコードを追加して、各イベントから緯度と経度を取得します。

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    このコードはイベント本文の JSON を辞書に変換し、そこから `lat` と `lon` を `gps` フィールドから取り出します。

1. を使用する場合は、curl を使ったときのように長い URL を組み立てるのではなく、URL 部分だけを指定し、パラメーターを辞書として渡せます。呼び出す URL を定義し、パラメーターを設定する次のコードを追加します。 `requests`。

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

    の項目は `params` 辞書に格納され、curl で Web API を呼び出したときに使ったキーと値のペアに対応します。

1. 次のコードを追加して Web API を呼び出します。

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    このコードはパラメーターを付けて URL を呼び出し、応答オブジェクトを取得します。

1. その下に次のコードを追加します。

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

    このコードはジオメトリが1つであることを前提とし、そのジオメトリから距離を取り出します。そして距離に応じて異なるメッセージをログに記録します。

1. このコードを実行します。ログ出力で、GPS 座標がジオフェンスの内側か外側かを確認できます。また、地点が50m以内にある場合は距離も表示されます。GPS センサーの位置に基づいて異なるジオフェンスを使って試してみてください。センサーを動かしたり、 (たとえば携帯電話の Wi-Fi にテザリングしたり、仮想 IoT デバイスで異なる座標を指定したりして、) 結果が変わることを確認します。

1. 準備ができたら、このコードをクラウドの Functions アプリにデプロイします。新しいアプリケーション設定のデプロイも忘れないでください。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5のアプリケーション設定のアップロード手順を参照してください](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の Functions アプリのデプロイ手順を参照してください](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 このコードは、 [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) フォルダーにあります。

---

## 🚀 課題

このレッスンでは、単一のポリゴンを含む GeoJSON ファイルを使ってジオフェンスを1つ追加しました。複数のポリゴンを一度にアップロードすることもできます。ただし、それぞれ異なる `geometryId` 値を `properties` セクションに設定する必要があります。

複数のポリゴンを含む GeoJSON ファイルをアップロードし、GPS 座標がどのポリゴンの中にあるか、またはどのポリゴンに最も近いかを特定するようにコードを変更してみましょう。

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## 復習と自主学習

* ジオフェンスとそのユースケースについて、 [Wikipedia のジオフェンシングのページ](https://en.wikipedia.org/wiki/Geo-fence).
* で詳しく読んでみましょう。 [Microsoft Azure Maps Spatial - Get Geofence のドキュメント](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Azure Event Hubs のコンシューマーグループについて、 [Microsoft Docs の Azure Event Hubs の機能と用語 - イベントコンシューマーのドキュメント](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## 課題

[Twilio を使用して通知を送信する](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->