# アプリケーションのロジックをクラウドに移行する

![このレッスンの概要を描いたスケッチノート](../../../../../translated_images/ja/lesson-9.dfe99c8e891f48e1.webp)

> スケッチノート作成： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示できます。


このレッスンは、 [IoT for Beginners プロジェクト 2 - デジタル農業シリーズ](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) の一環として、 [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![サーバーレスコードで IoT デバイスを制御する](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## 事前学習クイズ

[事前学習クイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## はじめに

前回のレッスンでは、植物の土壌水分の監視とリレー制御を、クラウドベースの IoT サービスに接続する方法を学びました。次のステップは、リレーのタイミングを制御するサーバーコードをクラウドに移すことです。このレッスンでは、サーバーレス関数を使ってこれを行う方法を学びます。

このレッスンでは、次の内容を扱います。

* [サーバーレスとは？](#what-is-serverless)
* [サーバーレスアプリケーションを作成する](#create-a-serverless-application)
* [IoT Hub イベントトリガーを作成する](#create-an-iot-hub-event-trigger)
* [サーバーレスコードからダイレクトメソッドの要求を送信する](#send-direct-method-requests-from-serverless-code)
* [サーバーレスコードをクラウドにデプロイする](#deploy-your-serverless-code-to-the-cloud)

## サーバーレスとは？

サーバーレス（サーバーレスコンピューティング）とは、さまざまな種類のイベントに応じてクラウド上で実行される、小さなコードブロックを作成することです。イベントが発生するとコードが実行され、そのイベントに関するデータが渡されます。イベントには、Web 要求、キューに追加されたメッセージ、データベース内のデータの変更、IoT デバイスから IoT サービスに送信されたメッセージなど、さまざまなものがあります。

![IoT サービスからサーバーレスサービスにイベントが送信され、複数の関数が同時に実行されてすべて処理している様子](../../../../../translated_images/ja/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 データベーストリガーを使ったことがあれば、行の挿入などのイベントによってコードが実行される、同じ仕組みだと考えることができます。

![多くのイベントが同時に送信されると、サーバーレスサービスはスケールアップし、それらすべてを同時に実行して処理します](../../../../../translated_images/ja/serverless-scaling.f8c769adf0413fd1.webp)

コードはイベントが発生したときにだけ実行され、それ以外のときにコードを稼働させ続ける必要はありません。イベントが発生すると、コードが読み込まれて実行されます。そのためサーバーレスは非常にスケーラブルです。多くのイベントが同時に発生した場合、クラウドプロバイダーは、利用可能なサーバーを使って必要な数だけ関数を同時に実行できます。デメリットは、イベント間で情報を共有する必要がある場合、メモリに保存するのではなく、データベースなどに保存する必要があることです。

コードは、イベントの詳細をパラメーターとして受け取る関数として記述します。サーバーレス関数の作成には、さまざまなプログラミング言語を使用できます。

> 🎓 サーバーレスは、Functions as a Service とも呼ばれます (FaaS) 各イベントトリガーがコード内の関数として実装されるためです。

名前とは異なり、サーバーレスでも実際にはサーバーを使用します。この名前は、開発者であるあなたがコードの実行に必要なサーバーを気にする必要がなく、イベントに応じてコードが実行されることだけを気にすればよいことに由来します。クラウドプロバイダーには、コードを実行するためのサーバーレス <em>ランタイム</em> があり、サーバー、ネットワーク、ストレージ、CPU、メモリなど、コードの実行に必要なあらゆるものの割り当てを管理します。このモデルでは、サーバーが存在しないため、サービスに対してサーバー単位で料金を支払うことはありません。その代わり、コードの実行時間と使用メモリ量に応じて料金を支払います。

> 💰 サーバーレスは、クラウドでコードを実行する最も安価な方法の1つです。たとえば、執筆時点では、あるクラウドプロバイダーは、サーバーレス関数の合計実行回数が月に1,000,000回までは無料で、それを超えると実行1,000,000回ごとに$$0.20を請求します。コードが実行されていない間は料金がかかりません。

IoT 開発者にとって、サーバーレスモデルは理想的です。クラウドでホストされた IoT サービスに接続している IoT デバイスから送信されるメッセージに応じて呼び出される関数を作成できます。コードは送信されたすべてのメッセージを処理しますが、必要なときだけ実行されます。

✅ MQTT メッセージを待ち受けるサーバーコードとして作成したコードを振り返ってみましょう。サーバーレスを使えば、これをクラウド上でどのように実行できるでしょうか？サーバーレスコンピューティングに対応させるには、コードをどのように変更すればよいでしょうか？

> 💁 サーバーレスモデルは、コードの実行以外のクラウドサービスにも広がっています。たとえば、サーバーレス料金モデルを採用したサーバーレスデータベースがクラウドで利用できます。通常は、クエリや挿入などのデータベースに対するリクエストごとに、リクエストの処理に必要な作業量に基づいて料金を支払います。たとえば、主キーを使って1行を選択する単純な処理は、多数のテーブルを結合して数千行を返す複雑な処理よりも安価です。

## サーバーレスアプリケーションを作成する

Microsoft のサーバーレスコンピューティングサービスは、Azure Functions と呼ばれます。

![Azure Functions のロゴ](../../../../../translated_images/ja/azure-functions-logo.1cfc8e3204c9c44a.webp)

以下の短い動画では、Azure Functions の概要を紹介しています

[![Azure Functions の概要動画](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 上の画像をクリックして動画を視聴してください

✅ 少し時間を取って調べ、次のページにある Azure Functions の概要を読んでみましょう。 [Microsoft Azure Functions のドキュメント](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

Azure Functions を作成するには、好みの言語で Azure Functions アプリを作成します。標準で Azure Functions は Python、JavaScript、TypeScript、C#、F#、Java、PowerShell をサポートしています。このレッスンでは、Python で Azure Functions アプリを作成する方法を学びます。

> 💁 Azure Functions はカスタムハンドラーもサポートしているため、COBOL などの古い言語を含め、HTTP 要求をサポートする任意の言語で関数を作成できます。

Functions アプリは、1つ以上の <em>トリガー</em> で構成されます。トリガーとは、イベントに応答する関数です。1つの Functions アプリ内に複数のトリガーを設定し、共通の構成を共有できます。たとえば、Functions アプリの構成ファイルに IoT Hub の接続情報を設定すると、アプリ内のすべての関数がそれを使って接続し、イベントを待ち受けることができます。

### 課題 - Azure Functions ツールをインストールする

> 執筆時点では、Azure Functions のコードツールは Apple Silicon 上の Python プロジェクトで完全には動作しません。代わりに、Intel ベースの Mac、Windows PC、または Linux PC を使用する必要があります。

Azure Functions の優れた機能の1つは、ローカルで実行できることです。クラウドで使用されるものと同じランタイムをコンピューター上で実行できるため、IoT メッセージに応答するコードを作成してローカルで実行できます。イベントの処理中にコードをデバッグすることもできます。コードに問題がないことを確認したら、クラウドにデプロイできます。

Azure Functions のツールは、Azure Functions Core Tools という CLI として提供されています。

1. 次の手順に従って Azure Functions Core Tools をインストールしてください。 [Azure Functions Core Tools のドキュメント](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. VS Code 用 Azure Functions 拡張機能をインストールしてください。この拡張機能は、Azure Functions の作成、デバッグ、デプロイをサポートします。インストール手順については、 [Azure Functions 拡張機能のドキュメント](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) を参照してください。

Azure Functions アプリをクラウドにデプロイすると、アプリケーションファイルやログファイルなどを保存するために、少量のクラウドストレージを使用する必要があります。Functions アプリをローカルで実行する場合もクラウドストレージへの接続が必要ですが、実際のクラウドストレージの代わりに、 [Azurite](https://github.com/Azure/Azurite)というストレージエミュレーターを使用できます。これはローカルで実行されますが、クラウドストレージのように動作します。

> 🎓 Azure Functions が使用するストレージは、Azure Storage Account です。これらのアカウントには、ファイル、BLOB、テーブル内のデータ、キュー内のデータを保存できます。1つのストレージアカウントを、Functions アプリや Web アプリなど、複数のアプリで共有できます。

1. Azurite は Node.js アプリなので、Node.js をインストールする必要があります。ダウンロードとインストールの手順は、 [Node.js のウェブサイト](https://nodejs.org/)で確認できます。Mac を使用している場合は、 [Homebrew](https://formulae.brew.sh/formula/node).

1. からインストールすることもできます。次のコマンドを使って Azurite をインストールしてください。 (`npm` は、Node.js のインストール時にインストールされるツールです):

    ```sh
    npm install -g azurite
    ```

1. という名前のフォルダーを作成します。 `azurite` Azurite がデータの保存に使用するフォルダーです。

    ```sh
    mkdir azurite
    ```

1. この新しいフォルダーを渡して Azurite を実行します。

    ```sh
    azurite --location azurite
    ```

    Azurite ストレージエミュレーターが起動し、ローカルの Functions ランタイムから接続できる状態になります。

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### 課題 - Azure Functions プロジェクトを作成する

Azure Functions CLI を使って、新しい Functions アプリを作成できます。

1. Functions アプリ用のフォルダーを作成し、そのフォルダーに移動します。名前は `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. にします。このフォルダー内に Python 仮想環境を作成します。

    ```sh
    python3 -m venv .venv
    ```

1. 仮想環境を有効にします。

    * Windows の場合：
        * コマンドプロンプト、または Windows ターミナルからコマンドプロンプトを使用している場合は、次を実行します。

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * PowerShell を使用している場合は、次を実行します。

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS または Linux の場合は、次を実行します。

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 これらのコマンドは、仮想環境を作成するコマンドを実行したのと同じ場所から実行してください。 `.venv` フォルダーに移動する必要はありません。仮想環境を作成した場所から、有効化コマンドや、パッケージをインストールするコマンド、コードを実行するコマンドを実行してください。

1. 次のコマンドを実行して、このフォルダーに Functions アプリを作成します。

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    これにより、現在のフォルダー内に3つのファイルが作成されます。

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. 「 `local.settings.json` 」ファイルには、Functions アプリが使用するストレージアカウントの設定があります。初期設定では値が空なので、設定する必要があります。Azurite ローカルストレージエミュレーターに接続するには、この値を次のように設定してください。

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. requirements ファイルを使って、必要な Pip パッケージをインストールします。

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 Functions アプリをクラウドにデプロイしたときにランタイムが適切なパッケージを確実にインストールできるよう、必要な Pip パッケージをこのファイルに記述しておく必要があります。

1. すべてが正しく動作しているかテストするには、Functions ランタイムを起動します。次のコマンドを実行してください。

    ```sh
    func start
    ```

    ランタイムが起動し、ジョブ関数が見つからなかったことが表示されます (トリガー).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ファイアウォールの通知が表示された場合は、次のようにアクセスを許可してください。 `func` アプリケーションがネットワークの読み取りと書き込みを行えるようにする必要があります。

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > Functions アプリが正常に起動し、実行中の関数が一覧表示されていれば、これらは無視してかまいません。 [Microsoft Docs Q&A のこの質問](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) で説明されているように、無視して問題ありません。

1. を押して Functions アプリを停止します。 `ctrl+c`.

1. VS Code を開いてこのフォルダーを開くか、次のコマンドを実行して、現在のフォルダーを VS Code で開きます。

    ```sh
    code .
    ```

    VS Code が Functions プロジェクトを検出し、次の通知を表示します。

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![通知](../../../../../translated_images/ja/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. VS Code ターミナルで Python 仮想環境が実行中であることを確認してください。必要に応じて終了して再起動してください。

## IoT Hub イベントトリガーを作成する

Functions アプリは、サーバーレスコードのシェルです。IoT Hub のイベントに応答するには、このアプリに IoT Hub トリガーを追加できます。このトリガーは、IoT Hub に送信されるメッセージのストリームに接続し、それらに応答する必要があります。このメッセージストリームを取得するには、トリガーを IoT Hub の <em>イベントハブ互換エンドポイント</em>.

IoT Hub は、Azure Event Hubs という別の Azure サービスを基盤としています。Event Hubs は、メッセージを送受信できるサービスです。IoT Hub は、IoT デバイス向けの機能を追加してこれを拡張したものです。IoT Hub からメッセージを読み取るための接続方法は、Event Hubs を使用する場合と同じです。

✅ 調べてみましょう: [Azure Event Hubs のドキュメント](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)にある Event Hubs の概要を読んでください。基本機能を IoT Hub と比較するとどうですか？

IoT デバイスが IoT Hub に接続するには、許可されたデバイスだけが接続できるようにする秘密キーを使用する必要があります。メッセージを読み取るために接続する場合も同様です。コードには、秘密キーと IoT Hub の詳細情報を含む接続文字列が必要です。

> 💁 取得する既定の接続文字列には **iothubowner** アクセス許可があり、これを使用するコードには IoT Hub に対するすべてのアクセス許可が付与されます。理想的には、必要最低限のアクセス許可で接続するべきです。これは次のレッスンで取り上げます。

トリガーが接続すると、IoT Hub に送信されるすべてのメッセージについて、送信元のデバイスにかかわらず、関数内のコードが呼び出されます。メッセージはパラメーターとしてトリガーに渡されます。

### タスク - Event Hub 互換エンドポイントの接続文字列を取得する

1. VS Code ターミナルから次のコマンドを実行して、IoT Hub の Event Hub 互換エンドポイントの接続文字列を取得します:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    置き換えます `<hub_name>` を、IoT Hub に使用した名前に置き換えてください。

1. VS Code で `local.settings.json` ファイルを開き、 `Values` セクション内に次の値を追加します:

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    置き換えます `<connection string>` を前の手順で取得した値に置き換えてください。有効な JSON にするには、上の行の後にコンマを追加する必要があります。

### タスク - イベントトリガーを作成する

これでイベントトリガーを作成する準備ができました。

1. VS Code ターミナルから、 `soil-moisture-trigger` フォルダー内で次のコマンドを実行します:

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    これにより、 `iot-hub-trigger`という新しい Function が作成されます。トリガーは IoT Hub の Event Hub 互換エンドポイントに接続するため、イベントハブトリガーを使用できます。IoT Hub 専用のトリガーはありません。

これにより、 `soil-moisture-trigger` フォルダー内に `iot-hub-trigger` というフォルダーが作成され、この関数が格納されます。このフォルダーには次のファイルが含まれます:

* `__init__.py` これはトリガーを含む Python コードファイルです。標準的な Python のファイル名規則に従って、このフォルダーを Python モジュールにします。

    このファイルには次のコードが含まれます:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    トリガーの中核となるのは `main` 関数です。IoT Hub からのイベントを受け取って呼び出されるのがこの関数です。この関数には、 `event` を含む `EventHubEvent`があります。IoT Hub にメッセージが送信されるたびに、この関数が呼び出され、そのメッセージが `event`として、前のレッスンで確認した注釈と同じプロパティとともに渡されます。

    The core of this function logs the event.

* `function.json` これはトリガーの構成を含みます。主な構成は `bindings`というセクションにあります。バインディングとは、Azure Functions と他の Azure サービスとの接続を指します。この関数にはイベントハブへの入力バインディングがあり、イベントハブに接続してデータを受信します。

    > 💁 出力バインディングを使用して、関数の出力を別のサービスに送ることもできます。たとえば、データベースへの出力バインディングを追加し、関数から IoT Hub イベントを返すと、自動的にデータベースに挿入されます。

    ✅ 調べてみましょう: [Azure Functions のトリガーとバインディングの概念に関するドキュメント](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    の `bindings` セクションには、バインディングの構成が含まれています。確認すべき値は次のとおりです:

  * `"type": "eventHubTrigger"` これは、イベントハブからのイベントをリッスンする必要があることを関数に伝えます
  * `"name": "events"` これは、イベントハブのイベントに使用するパラメーター名です。Python コードの `main` 関数内のパラメーター名と一致します。
  * `"direction": "in"` これは入力バインディングで、イベントハブからのデータが関数に渡されます
  * `"connection": ""` これは、接続文字列を読み込む設定の名前を定義します。ローカルで実行する場合、この設定は `local.settings.json` ファイルから読み込まれます。

    > 💁 接続文字列を `function.json` ファイルに保存することはできません。設定から読み込む必要があります。これは、誤って接続文字列を公開してしまうのを防ぐためです。

1. 原因は [Azure Functions テンプレートのバグ](https://github.com/Azure/azure-functions-templates/issues/1250)により、 `function.json` の `cardinality` フィールドに誤った値が設定されています。このフィールドの値を `many` から `one`:

    ```json
    "cardinality": "one",
    ```

1. の値を更新します `"connection"` 内の `function.json` ファイルに追加した新しい値を指すように、 `local.settings.json` ファイルの値を変更します:

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 注意: 実際の接続文字列ではなく、設定を参照する必要があります。

1. 接続文字列には `eventHubName` 値が含まれているため、 `function.json` ファイル内のこの値をクリアする必要があります。この値を空の文字列に更新します:

    ```json
    "eventHubName": "",
    ```

### タスク - イベントトリガーを実行する

1. IoT Hub イベントモニターが実行されていないことを確認してください。Functions アプリと同時に実行されていると、Functions アプリは接続してイベントを消費できません。

    > 💁 複数のアプリから、異なる <em>コンシューマーグループ</em>. を使用して IoT Hub エンドポイントに接続できます。これについては後のレッスンで説明します。

1. Functions アプリを実行するには、VS Code ターミナルから次のコマンドを実行します

    ```sh
    func start
    ```

    Functions アプリが起動し、 `iot-hub-trigger` 関数を検出します。その後、過去 1 日以内に IoT Hub に送信されたイベントを処理します。

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    関数の呼び出しはそれぞれ出力内で `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ブロックで囲まれるため、関数の各呼び出しで処理されたメッセージ数を確認できます。

1. IoT デバイスが実行中であることを確認してください。Functions アプリに新しい土壌水分メッセージが表示されます。

1. Functions アプリを停止して再起動します。以前のメッセージが再び処理されず、新しいメッセージだけが処理されることを確認できます。

> 💁 VS Code は Functions のデバッグにも対応しています。各コード行の先頭にある余白をクリックするか、コード行にカーソルを置いて *実行 -> ブレークポイントの切り替え*, を選択するか、 `F9`を押してブレークポイントを設定できます。デバッガーを起動するには、 *実行 -> デバッグの開始*, を押すか、 `F5`を選択するか、 <em>実行とデバッグ</em> ペインを選択して <strong>デバッグの開始</strong> ボタンを選択します。これにより、処理中のイベントの詳細を確認できます。

#### トラブルシューティング

* 次のエラーが発生した場合:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    Azurite が実行中であること、および `AzureWebJobsStorage` ファイル内の `local.settings.json` が `UseDevelopmentStorage=true`.

* に設定されていることを確認してください。次のエラーが発生した場合:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    が `cardinality` ファイル内で `function.json` に設定されていることを確認してください。次のエラーが発生した場合: `one`.

* が

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ファイル内で `eventHubName` に設定されていることを確認してください。 `function.json` ファイル内で空の文字列に設定されていることを確認してください。

## サーバーレスコードから直接メソッドの要求を送信する

これまで、Functions アプリは Event Hub 互換エンドポイントを使用して IoT Hub からのメッセージをリッスンしていました。次は IoT デバイスにコマンドを送信する必要があります。これは、 <em>レジストリマネージャー</em>. を介して IoT Hub に別の方法で接続して行います。レジストリマネージャーは、IoT Hub に登録されているデバイスを確認したり、クラウドからデバイスへのメッセージ、直接メソッドの要求の送信、デバイスツインの更新によってデバイスと通信したりできるツールです。また、IoT Hub で IoT デバイスを登録、更新、削除することもできます。

レジストリマネージャーに接続するには、接続文字列が必要です。

### タスク - レジストリマネージャーの接続文字列を取得する

1. 接続文字列を取得するには、次のコマンドを実行します:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    置き換えます `<hub_name>` を、IoT Hub に使用した名前に置き換えてください。

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. VS Code で `local.settings.json` ファイルを開き、 `Values` セクション内に次の値を追加します:

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    置き換えます `<connection string>` を前の手順で取得した値に置き換えてください。有効な JSON にするには、上の行の後にコンマを追加する必要があります。

### タスク - デバイスに直接メソッドの要求を送信する

1. レジストリマネージャーの SDK は Pip パッケージとして利用できます。このパッケージへの依存関係を追加するには、 `requirements.txt` ファイルに次の行を追加します:

    ```sh
    azure-iot-hub
    ```

1. VS Code ターミナルで仮想環境が有効になっていることを確認し、次のコマンドを実行して Pip パッケージをインストールします:

    ```sh
    pip install -r requirements.txt
    ```

1. 次のインポートを `__init__.py` ファイルに追加します:

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    これにより、一部のシステムライブラリに加えて、レジストリマネージャーとやり取りし、直接メソッドの要求を送信するためのライブラリがインポートされます。

1. の内部にあるコードを削除します `main` メソッド。ただし、メソッド自体は残してください。

1. の `main` メソッドに次のコードを追加します:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    このコードは、IoT デバイスから送信された JSON メッセージを含むイベントの本文を抽出します。

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. その下に次のコードを追加します:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    このコードはメッセージから土壌水分を取得します。次に土壌水分を確認し、その値に応じて、 `relay_on` または `relay_off` の直接メソッド要求用ヘルパークラスを作成します。メソッド要求にはペイロードが不要なため、空の JSON ドキュメントが送信されます。

1. その下に次のコードを追加します:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    このコードは `REGISTRY_MANAGER_CONNECTION_STRING` を `local.settings.json` ファイルから読み込みます。このファイル内の値は環境変数として利用でき、すべての環境変数を辞書として返す関数である `os.environ` 関数を使用して読み取ることができます。

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. この下に次のコードを追加します：

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    このコードは、テレメトリを送信したデバイスにダイレクト メソッド要求を送信するよう、レジストリ マネージャーに指示します。

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. Functions アプリを実行し、IoT デバイスがデータを送信していることを確認します。メッセージが処理され、ダイレクト メソッド要求が送信されるのが確認できます。土壌水分センサーを土から出し入れして、値が変化し、リレーがオンとオフに切り替わることを確認します。

> 💁 このコードは [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) フォルダーにあります。

## サーバーレス コードをクラウドにデプロイする

コードはローカルで動作するようになりました。次の手順では、Functions App をクラウドにデプロイします。

### タスク - クラウド リソースを作成する

Functions アプリは、IoT Hub 用に作成した Resource Group 内の Azure の Functions App リソースにデプロイする必要があります。また、ローカルで実行しているエミュレーターの代わりに、Azure に Storage Account を作成する必要があります。

1. 次のコマンドを実行して Storage Account を作成します：

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    次の値（ `<storage_name>` ）を Storage Account 名に置き換えます。この名前は、Storage Account へのアクセスに使用する URL の一部となるため、グローバルに一意である必要があります。名前に使用できるのは小文字と数字のみで、その他の文字は使用できません。また、24 文字以内にする必要があります。たとえば、 `sms` のような名前にし、末尾にランダムな単語や自分の名前などの一意な識別子を追加します。

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. 次のコマンドを実行して Function App を作成します：

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    次の値（ `<location>` ）を、前のレッスンで Resource Group の作成時に使用した場所に置き換えます。

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### タスク - アプリケーション設定をアップロードする

Functions App の開発時に、IoT Hub の接続文字列用の設定を `local.settings.json` ファイルに保存しました。これらの設定を Azure の Function App の Application Settings に書き込み、コードで使用できるようにする必要があります。

> 🎓 `local.settings.json` ファイルはローカル開発用の設定のみを記述するものであり、GitHub などのソース コード管理にチェックインしないでください。クラウドにデプロイする場合は、Application Settings を使用します。Application Settings は、クラウドにホストされるキーと/値のペアです。コード内または IoT Hub への接続時にランタイムが、環境変数から読み取ります。

1. 次のコマンドを実行して、Functions App の Application Settings にある `IOT_HUB_CONNECTION_STRING` 設定を行います：

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    次の値（ `<functions_app_name>` ）を、Functions App に付けた名前に置き換えます。

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. 上の手順を繰り返し、 `REGISTRY_MANAGER_CONNECTION_STRING` の値を、 `local.settings.json` ファイルにある対応する値に設定します。

これらのコマンドを実行すると、Function App のすべての Application Settings の一覧も出力されます。この一覧を使って、値が正しく設定されていることを確認できます。

> 💁 すでに次の値が設定されていることがわかります： `AzureWebJobsStorage`。 `local.settings.json` ファイルでは、ローカル ストレージ エミュレーターを使用する値が設定されていました。Functions App の作成時に Storage Account をパラメーターとして渡しており、この設定には自動的にその値が設定されます。

### タスク - Functions App をクラウドにデプロイする

Functions App の準備ができたので、コードをデプロイできます。

1. VS Code ターミナルで次のコマンドを実行し、Functions App を発行します：

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    次の値（ `<functions_app_name>` ）を、Functions App に付けた名前に置き換えます。

コードはパッケージ化されて Functions App に送信され、そこでデプロイされて起動します。コンソールには多くの出力が表示され、最後にデプロイの確認と、デプロイされた関数の一覧が表示されます。この場合、一覧にはトリガーのみが含まれます。

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

IoT デバイスが動作していることを確認します。土壌水分を調整するか、センサーを土から出し入れして水分レベルを変化させます。土壌水分の変化に応じてリレーがオンとオフに切り替わります。

---

## 🚀 チャレンジ

前のレッスンでは、リレーがオンの間と、オフにした後の短い間、MQTT メッセージの購読を解除することで、リレーのタイミングを管理しました。ここではこの方法は使えません。IoT Hub トリガーの購読は解除できないためです。

Functions App でこれに対処する方法をいくつか考えてみましょう。

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## 復習と自主学習

* サーバーレス コンピューティングについて、以下を読んでみましょう： [Wikipedia の Serverless Computing ページ](https://wikipedia.org/wiki/Serverless_computing)
* Azure でのサーバーレスの利用について、以下の追加例を含む記事を読んでみましょう： [Azure ブログ記事「IoT のニーズに合わせてサーバーレスを活用する」](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* Azure Functions について、以下で詳しく学びましょう： [Azure Functions YouTube チャンネル](https://www.youtube.com/c/AzureFunctions)

## 課題

[リレーを手動で制御する](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->