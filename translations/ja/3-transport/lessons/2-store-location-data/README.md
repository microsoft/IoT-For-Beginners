# 場所データを保存する

![このレッスンのスケッチノート概要](../../../../../translated_images/ja/lesson-12.ca7f53039712a3ec.webp)

> スケッチノート： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示されます。

## 事前学習クイズ

[事前学習クイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## はじめに

前回のレッスンでは、GPSセンサーを使って場所データを取得する方法を学びました。このデータを使って、食料を積んだトラックの場所や移動経路を可視化するには、クラウド上の IoT サービスに送信し、どこかに保存する必要があります。

このレッスンでは、IoT データを保存するさまざまな方法について学び、サーバーレスコードを使って IoT サービスからのデータを保存する方法を学びます。

このレッスンでは、次の内容を扱います。

* [構造化データと非構造化データ](#structured-and-unstructured-data)
* [GPS データを IoT Hub に送信する](#send-gps-data-to-an-iot-hub)
* [ホット、ウォーム、コールドパス](#hot-warm-and-cold-paths)
* [サーバーレスコードを使って GPS イベントを処理する](#handle-gps-events-using-serverless-code)
* [Azure Storage アカウント](#azure-storage-accounts)
* [サーバーレスコードをストレージに接続する](#connect-your-serverless-code-to-storage)

## 構造化データと非構造化データ

コンピューターシステムはデータを扱いますが、そのデータにはさまざまな形や大きさがあります。単一の数値から大量のテキスト、動画や画像、IoT データまでさまざまです。データは通常、次の2つのカテゴリのいずれかに分類できます。 <em>構造化</em> データと <em>非構造化</em> データです。

* <strong>構造化データ</strong> とは、明確に定義された固定的な構造を持ち、その構造が変化しないデータです。通常、相互に関連するデータの表に対応します。たとえば、氏名、生年月日、住所などの個人情報が挙げられます。

* <strong>非構造化データ</strong> とは、明確に定義された固定的な構造を持たないデータです。頻繁に構造が変わるデータも含まれます。たとえば、文書やスプレッドシートなどのドキュメントが挙げられます。

✅ 調べてみましょう：構造化データと非構造化データのほかの例を考えられますか？

> 💁 半構造化データもあります。構造化されてはいますが、固定されたデータの表には当てはまりません。

IoT データは通常、非構造化データと見なされます。

大規模な商業農場の車両群に IoT デバイスを追加するとします。車両の種類ごとに異なるデバイスを使いたい場合があるでしょう。たとえば、次のような用途があります。

* トラクターなどの農業用車両では、適切な畑で作業していることを確認するために GPS データが必要です。
* 倉庫へ食料を運ぶ配送トラックでは、運転者が安全に運転していることを確認するため、GPS データに加えて速度と加速度のデータが必要です。また、運転者の識別情報や、運転時間に関する現地の法律を遵守していることを確認するための勤務開始・/終了データも必要です。
* 冷蔵トラックでは、輸送中に食料が温まりすぎたり冷えすぎたりして傷まないよう、温度データも必要です。

このデータは絶えず変化する可能性があります。たとえば、IoT デバイスがトラックの運転席にある場合、トレーラーの交換に応じて送信するデータが変わることがあります。冷蔵トレーラーを使用しているときだけ温度データを送信する、といった具合です。

✅ ほかにどのような IoT データを取得できるでしょうか？トラックが運ぶ荷物の種類や、メンテナンスデータについて考えてみましょう。

このデータは車両ごとに異なりますが、すべて同じ IoT サービスに送信されて処理されます。IoT サービスは、こうした非構造化データを処理し、検索や分析ができる方法で保存しながら、さまざまなデータ構造に対応する必要があります。

### SQL と NoSQL のストレージ

データベースは、データを保存してクエリできるサービスです。データベースには SQL と NoSQL の2種類があります。

#### SQL データベース

最初のデータベースは、リレーショナルデータベース管理システム (RDBMS)、すなわちリレーショナルデータベースでした。構造化照会言語 (SQL) を使ってデータの追加、削除、更新、クエリを行うため、SQL データベースとも呼ばれます。これらのデータベースはスキーマ、つまりスプレッドシートに似た、明確に定義されたデータテーブルの集合で構成されています。各テーブルには、名前付きの列が複数あります。データを挿入するときは、テーブルに行を追加し、各列に値を入力します。これにより、データは非常に固定的な構造に保たれます。列を空欄にすることはできますが、新しい列を追加するにはデータベース上で操作し、既存の行に値を入力する必要があります。これらのデータベースはリレーショナルであり、あるテーブルを別のテーブルと関連付けることができます。

![User テーブルの ID が purchases テーブルの user ID 列に関連付けられ、products テーブルの ID が purchases テーブルの product ID に関連付けられているリレーショナルデータベース](../../../../../translated_images/ja/sql-database.be160f12bfccefd3.webp)

たとえば、ユーザーの個人情報をテーブルに保存する場合、ユーザーごとに内部で一意となる ID を割り当て、そのユーザーの氏名と住所を含むテーブルの行で使用します。そのユーザーの購入履歴など、ほかの情報を保存するには、新しいテーブルにそのユーザーの ID を格納する列を設けます。ユーザーを検索するときは、その ID を使って、あるテーブルから個人情報を、別のテーブルから購入履歴を取得できます。

SQL データベースは、構造化データの保存や、データがスキーマに準拠していることを保証したい場合に最適です。

✅ SQL を使ったことがない場合は、少し時間を取って [Wikipedia の SQL ページ](https://wikipedia.org/wiki/SQL).

よく知られている SQL データベースには、Microsoft SQL Server、MySQL、PostgreSQL があります。

✅ 調べてみましょう：これらの SQL データベースとその機能について調べてください。

#### NoSQL データベース

NoSQL データベースが NoSQL と呼ばれるのは、SQL データベースのような固定的な構造を持たないためです。ドキュメントなどの非構造化データを保存できるため、ドキュメントデータベースとも呼ばれます。

> 💁 名前とは裏腹に、SQL を使ってデータをクエリできる NoSQL データベースもあります。

![NoSQL データベース内のフォルダーに保存されたドキュメント](../../../../../translated_images/ja/noqsl-database.62d24ccf5b73f60d.webp)

NoSQL データベースには、データの保存方法を制限する事前定義済みのスキーマがありません。その代わり、通常は JSON ドキュメントを使って、任意の非構造化データを挿入できます。これらのドキュメントは、コンピューター上のファイルと同じようにフォルダーに整理できます。各ドキュメントには、ほかのドキュメントとは異なるフィールドを含めることができます。たとえば、農業用車両の IoT データを保存する場合、加速度計や速度のデータを含むものもあれば、トレーラー内の温度を含むものもあります。運搬する農産物の重量を記録するための秤を内蔵したトラックなど、新しい種類のトラックを追加する場合、IoT デバイスは新しいフィールドを追加できます。データベースに変更を加えなくても、そのデータを保存できます。

よく知られている NoSQL データベースには、Azure CosmosDB、MongoDB、CouchDB などがあります。

✅ 調べてみましょう：これらの NoSQL データベースとその機能について調べてください。

このレッスンでは、NoSQL ストレージを使って IoT データを保存します。

## GPS データを IoT Hub に送信する

前回のレッスンでは、IoT デバイスに接続された GPS センサーから GPS データを取得しました。この IoT データをクラウドに保存するには、IoT サービスに送信する必要があります。今回も Azure IoT Hub を使います。これは前のプロジェクトで使ったものと同じ IoT クラウドサービスです。

![IoT デバイスから IoT Hub への GPS テレメトリの送信](../../../../../translated_images/ja/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### タスク - GPS データを IoT Hub に送信する

1. 無料プランを使って新しい IoT Hub を作成します。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン4の IoT Hub 作成手順](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) を参照してください。

    新しいリソース グループを作成します。新しいリソース グループに名前を付け、 `gps-sensor`新しい IoT Hub には、 `gps-sensor`に基づく一意の名前を付けます。たとえば、 `gps-sensor-<your name>`.

    > 💁 前のプロジェクトで作成した IoT Hub がまだある場合は、再利用できます。ほかのサービスを作成するときは、この IoT Hub の名前と、それが属するリソース グループの名前を使ってください。

1. IoT Hub に新しいデバイスを追加します。このデバイスの名前を `gps-sensor`にします。デバイスの接続文字列を取得します。

1. 前の手順で取得したデバイス接続文字列を使うようにデバイスコードを更新し、GPS データを新しい IoT Hub に送信します。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン4のデバイスを IoT に接続する手順](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) を参照してください。

1. GPS データを送信するときは、次の形式の JSON にします。

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. 1日のメッセージ割り当てを使い切らないよう、GPS データは毎分送信してください。

Wio Terminal を使う場合は、必要なライブラリをすべて追加し、NTP サーバーを使って時刻を設定してください。また、前回のレッスンの既存コードを使って、GPS 位置を送信する前にシリアルポートからすべてのデータを読み取るようにする必要があります。次のコードを使って JSON ドキュメントを作成してください。

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

仮想 IoT デバイスを使う場合は、仮想環境を使って必要なライブラリをすべてインストールしてください。

Raspberry Pi と仮想 IoT デバイスのどちらでも、前回のレッスンの既存コードを使って緯度と経度の値を取得し、次のコードで正しい JSON 形式にして送信してください。

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 このコードは、 [code/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [code/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) または [code/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) フォルダーにあります。

デバイスコードを実行し、 `az iot hub monitor-events` CLI コマンドを使って IoT Hub にメッセージが届いていることを確認してください。

## ホット、ウォーム、コールドパス

IoT デバイスからクラウドに流れるデータが、常にリアルタイムで処理されるとは限りません。リアルタイムで処理する必要があるデータもあれば、少し後に処理できるデータや、ずっと後に処理できるデータもあります。異なるタイミングでデータを処理するさまざまなサービスへのデータの流れを、ホット、ウォーム、コールドパスと呼びます。

### ホットパス

ホットパスとは、リアルタイムまたはほぼリアルタイムで処理する必要があるデータを指します。車両が車庫に近づいているときや、冷蔵トラック内の温度が高すぎるときに通知を受け取るなど、アラートにホットパスデータを使います。

ホットパスデータを使う場合、クラウドサービスがイベントを受信すると、コードはすぐに応答します。

### ウォームパス

ウォームパスとは、受信後しばらくしてから処理できるデータを指します。たとえば、レポート作成や短期的な分析に使います。前日に収集したデータを使って車両の走行距離を日次レポートにまとめる場合などに、ウォームパスデータを使います。

ウォームパスデータは、クラウドサービスで受信されると、すばやくアクセスできる何らかのストレージに保存されます。

### コールドパス

コールドパスとは、長期保存され、必要に応じて処理される履歴データを指します。たとえば、車両の年間走行距離レポートを作成したり、燃料費を抑えるための最適なルートを見つける分析を行ったりするのに、コールドパスを使えます。

コールドパスデータは、データウェアハウスに保存されます。データウェアハウスは、変更されることのない大量のデータを保存し、すばやく簡単にクエリできるように設計されたデータベースです。通常は、毎日、毎週、または毎月の決まった時刻にクラウドアプリケーションで定期ジョブを実行し、ウォームパスのストレージからデータウェアハウスへデータを移動します。

✅ これまでのレッスンで取得したデータについて考えてみましょう。それはホット、ウォーム、コールドパスのどれに当たりますか？

## サーバーレスコードを使って GPS イベントを処理する

データが IoT Hub に流れ込んだら、Event Hub 互換エンドポイントに発行されたイベントをリッスンするサーバーレスコードを作成できます。これはウォームパスです。このデータは次のレッスンで保存され、移動経路のレポート作成に使われます。

![IoT デバイスから IoT Hub に GPS テレメトリを送信し、イベント ハブ トリガーを使って Azure Functions に送る](../../../../../translated_images/ja/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### タスク - サーバーレスコードを使って GPS イベントを処理する

1. Azure Functions CLI を使って Azure Functions アプリを作成します。Python ランタイムを使い、フォルダー名を `gps-trigger`にします。また、Functions アプリのプロジェクト名も同じ名前にします。このための仮想環境を必ず作成してください。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の Azure Functions プロジェクト作成手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) を参照してください。

1. IoT Hub の Event Hub 互換エンドポイントを使う IoT Hub イベント トリガーを追加します。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の IoT Hub イベント トリガー作成手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) を参照してください。

1. Event Hub 互換エンドポイントの接続文字列を `local.settings.json` ファイルに設定し、そのエントリのキーを `function.json` ファイルで使います。

1. ローカル ストレージ エミュレーターとして Azurite アプリを使います。

1. 関数アプリを実行し、GPS デバイスからイベントを受信していることを確認します。IoT デバイスも実行され、GPS データを送信していることを確認してください。

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## Azure Storage アカウント

![Azure Storage のロゴ](../../../../../translated_images/ja/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage アカウントは、さまざまな方法でデータを保存できる汎用ストレージサービスです。データは BLOB、キュー、テーブル、ファイルとして保存でき、それらを同時に利用できます。

### BLOB ストレージ

「 *Blob* 」は本来 binary large objects（バイナリーラージオブジェクト）を意味しますが、現在ではあらゆる非構造化データを指す言葉になっています。IoT データを含む JSON ドキュメントから画像や動画ファイルまで、あらゆるデータを BLOB ストレージに保存できます。BLOB ストレージでは、データを保存する名前付きバケットの概念として <em>コンテナー</em>, があり、リレーショナルデータベースのテーブルと同様にデータを保存できます。これらのコンテナーには、BLOB を保存するためのフォルダーを1つ以上含めることができ、各フォルダーにさらにフォルダーを含めることもできます。これは、コンピューターのハードディスクにファイルを保存する方法と似ています。

このレッスンでは、IoT データの保存に BLOB ストレージを使用します。

✅ 調べてみましょう： [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### テーブル ストレージ

テーブル ストレージでは、半構造化データを保存できます。テーブル ストレージは実際には NoSQL データベースであるため、あらかじめ定義されたテーブルのセットは必要ありません。ただし、各行を定義する一意のキーを持つ1つ以上のテーブルにデータを保存するよう設計されています。

✅ 調べてみましょう： [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### キュー ストレージ

キュー ストレージでは、最大64 KBのメッセージをキューに保存できます。メッセージをキューの末尾に追加し、先頭から読み取ることができます。ストレージ容量に余裕がある限り、キューはメッセージを無期限に保存できるため、長期間保存して必要なときに読み取れます。たとえば、GPS データを処理する月次ジョブを実行する場合、毎日メッセージをキューに追加し、月末にキューからすべてのメッセージを処理できます。

✅ 調べてみましょう： [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### ファイル ストレージ

ファイル ストレージは、クラウド上にファイルを保存するストレージです。業界標準のプロトコルを使用して、あらゆるアプリやデバイスから接続できます。ファイルをファイル ストレージに書き込み、PC や Mac 上でドライブとしてマウントできます。

✅ 調べてみましょう： [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## サーバーレス コードをストレージに接続する

関数アプリは、IoT Hub からのメッセージを保存するために、BLOB ストレージに接続する必要があります。その方法は2つあります。

* 関数コード内で BLOB ストレージ Python SDK を使って BLOB ストレージに接続し、データを BLOB として書き込む
* 出力関数バインディングを使って、関数の戻り値を BLOB ストレージにバインドし、BLOB を自動的に保存する

このレッスンでは、Python SDK を使って BLOB ストレージとの連携方法を確認します。

![IoT デバイスから IoT Hub に GPS テレメトリを送信し、イベント ハブ トリガー経由で Azure Functions に渡した後、BLOB ストレージに保存する](../../../../../translated_images/ja/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

データは次の形式の JSON BLOB として保存されます。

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

### 課題 - サーバーレス コードをストレージに接続する

1. Azure Storage アカウントを作成します。名前は、たとえば `gps<your name>`.

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5のストレージ アカウント作成手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  を参照してください。

    前のプロジェクトで作成したストレージ アカウントがまだあれば、再利用できます。

    > 💁 このレッスンの後半で Azure Functions アプリをデプロイする際にも、同じストレージ アカウントを使用できます。

1. 次のコマンドを実行して、ストレージ アカウントの接続文字列を取得します。

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    作成した `<storage_name>` ストレージ アカウント名に置き換えてください。

1. ストレージ アカウントの接続文字列を `local.settings.json` ファイルに新しいエントリとして追加します。前の手順の値を使い、名前を `STORAGE_CONNECTION_STRING`

1. 次の内容を `requirements.txt` ファイルに追加して、Azure Storage の Pip パッケージをインストールします。

    ```sh
    azure-storage-blob
    ```

    このファイルに記載されたパッケージを、仮想環境にインストールします。

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 「 `__init__.py` の `iot-hub-trigger`ファイルに、次の import 文を追加します。

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    「 `json` system モジュールは JSON の読み書きに使用し、「 `os` system モジュールは接続文字列の読み取りに使用し、「 `uuid` system モジュールは GPS 測定値の一意な ID の生成に使用します。

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. 「 `main` メソッドの前に、次のヘルパー関数を追加します。

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    Python BLOB SDK には、コンテナーが存在しない場合に作成するヘルパー メソッドがありません。このコードは、 `local.settings.json` ファイル (またはクラウドへのデプロイ後はアプリケーション設定)から接続文字列を読み込み、次に `BlobServiceClient` クラスを作成して BLOB ストレージ アカウントとやり取りします。その後、BLOB ストレージ アカウント内のすべてのコンテナーを調べ、指定した名前のコンテナーを探します。見つかった場合は、BLOB を作成できる `ContainerClient` クラスを返します。見つからない場合はコンテナーを作成し、新しいコンテナーのクライアントを返します。

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. 土壌水分の場合とは異なり、このコードではすべてのイベントを保存するため、次のコードを `for event in events:` ループ内の `main` 関数にある `logging` 文の下に追加します。

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    このコードはイベントのメタデータからデバイス ID を取得し、それを使って BLOB 名を作成します。BLOB はフォルダーに保存でき、デバイス ID をフォルダー名に使うことで、各デバイスの GPS イベントをすべて1つのフォルダーにまとめられます。BLOB 名はこのフォルダーに続けてドキュメント名を指定し、Linux や macOS のパスと同様にスラッシュで区切ります (Windows と同様ですが、Windows ではバックスラッシュを使用します)。ドキュメント名は Python の `uuid` モジュールで生成される一意の ID で、ファイル形式は `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. この下に次のコードを追加します。

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    このコードは `get_or_create_container` ヘルパー クラスを使ってコンテナー クライアントを取得し、BLOB 名を使って BLOB クライアント オブジェクトを取得します。これらの BLOB クライアントは既存の BLOB を参照できます。また、この場合のように、新しい BLOB を参照することもできます。

1. この後に次のコードを追加します。

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    このコードは、BLOB ストレージに書き込む BLOB の本文を作成します。デバイス ID、テレメトリが IoT Hub に送信された時刻、テレメトリに含まれる GPS 座標を含む JSON ドキュメントです。

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. このコードの下に、次のコードを追加します。

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    このコードは、BLOB の詳細とともに書き込みを開始することをログに記録し、新しい BLOB の内容として本文をアップロードします。

1. Functions アプリを実行します。出力には、すべての GPS イベントの BLOB が書き込まれる様子が表示されます。

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 IoT Hub イベント モニターを同時に実行していないことを確認してください。

> 💁 このコードは [code/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) フォルダーにあります。

### 課題 - アップロードした BLOB を確認する

1. 作成された BLOB を表示するには、 [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn)（ストレージ アカウントの表示と管理ができる無料ツール）を使うか、CLI を使います。

    1. CLI を使うには、まずアカウント キーが必要です。次のコマンドを実行してキーを取得します。

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        「 `<storage_name>` ストレージ アカウント名に置き換えてください。

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        「 `<storage_name>` をストレージ アカウント名に置き換え、「 `<key1>` を `key1` 前の手順でコピーした値に置き換えてください。

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. 次のコマンドを使って、BLOB の1つをダウンロードします。

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        「 `<storage_name>` をストレージ アカウント名に置き換え、「 `<key1>` を `key1` 前の手順でコピーした値に置き換えてください。

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### 課題 - Functions アプリをクラウドにデプロイする

これで Function アプリが動作するようになったので、クラウドにデプロイできます。

1. 先ほど作成したストレージ アカウントを使って、新しい Azure Functions アプリを作成します。名前は、たとえば `gps-sensor-` のようにし、末尾にランダムな単語や自分の名前など、一意の識別子を追加します。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の Functions アプリ作成手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) を参照してください。

1. 「 `IOT_HUB_CONNECTION_STRING` 」と「 `STORAGE_CONNECTION_STRING` の値をアプリケーション設定にアップロードします。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5のアプリケーション設定のアップロード手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) を参照してください。

1. ローカルの Functions アプリをクラウドにデプロイします。

    > ⚠️ 必要に応じて、 [プロジェクト2、レッスン5の Functions アプリのデプロイ手順](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) を参照してください。

---

## 🚀 チャレンジ

GPS データは完全に正確ではありません。特にトンネルや高層ビルが立ち並ぶ場所では、検出された位置が数メートル、場合によってはそれ以上ずれることがあります。

衛星ナビゲーションで、これをどのように克服できるか考えてみましょう。衛星ナビには、現在地をより正確に予測するためにどのようなデータがあるでしょうか？

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## 復習と自主学習

* 次のページで構造化データについて読んでください： [Wikipedia のデータモデルのページ](https://wikipedia.org/wiki/Data_model)
* 次のページで半構造化データについて読んでください： [Wikipedia の半構造化データのページ](https://wikipedia.org/wiki/Semi-structured_data)
* 次のページで非構造化データについて読んでください： [Wikipedia の非構造化データのページ](https://wikipedia.org/wiki/Unstructured_data)
* Azure Storage とさまざまなストレージの種類について、次のページで詳しく読んでください： [Azure Storage のドキュメント](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## 課題

[関数バインディングについて調べる](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->