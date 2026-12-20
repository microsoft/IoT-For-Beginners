# 言語を理解する

![このレッスンの概要をスケッチノートにまとめたもの](../../../../../translated_images/ja/lesson-22.6148ea28500d9e00.webp)

> スケッチノートの作成者： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示できます。

## 講義前のクイズ

[講義前のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## はじめに

前回のレッスンでは、音声をテキストに変換しました。これをスマートタイマーのプログラムに使うには、コードが話された内容を理解する必要があります。ユーザーが「3分のタイマーを設定して」のような決まったフレーズを話すと想定し、その表現を解析してタイマーの時間を取得することもできますが、これはあまり使いやすくありません。ユーザーが「タイマーを3分に設定して」と言った場合、あなたや私は意味を理解できますが、コードには理解できません。コードは決まったフレーズを想定しているためです。

ここで言語理解が役立ちます。AIモデルを使ってテキストを解釈し、必要な情報を返します。たとえば、「3分のタイマーを設定して」と「タイマーを3分に設定して」のどちらからも、3分のタイマーが必要だと理解できます。

このレッスンでは、言語理解モデルについて、モデルの作成やトレーニング方法、コードからの使用方法を学びます。

このレッスンでは、次の内容を扱います。

* [言語理解](#language-understanding)
* [言語理解モデルを作成する](#create-a-language-understanding-model)
* [インテントとエンティティ](#intents-and-entities)
* [言語理解モデルを使用する](#use-the-language-understanding-model)

## 言語理解

人間は何十万年もの間、言語を使ってコミュニケーションをとってきました。言葉、音、動作で伝え合い、言葉や音、動作の意味だけでなく、その文脈も理解します。誠実さや皮肉も理解できるため、声の調子によって同じ言葉が異なる意味になることも分かります。

✅ 最近交わした会話について考えてみましょう。文脈が必要なため、コンピューターには理解しにくい部分はどのくらいあるでしょうか？

自然言語理解とも呼ばれる言語理解は、自然言語処理と呼ばれる人工知能の分野の一部であり (NLPとも呼ばれ)、読解を扱い、言葉や文の詳細を理解しようとするものです。AlexaやSiriのような音声アシスタントを使ったことがあるなら、言語理解サービスを利用したことがあります。これらは、たとえば「Alexa、Taylor Swiftの最新アルバムを再生して」という音声を、娘がリビングルームでお気に入りの曲に合わせて踊るという結果につなげる、裏側で動作するAIサービスです。

> 💁 コンピューターはさまざまな進歩を遂げていますが、テキストを本当に理解するには、まだ長い道のりがあります。コンピューターの言語理解について言うとき、人間のコミュニケーションに近い高度な理解を指しているわけではありません。いくつかの言葉から重要な情報を抽出することを意味します。

人間は、特に意識することなく言語を理解します。別の人に「Taylor Swiftの最新アルバムを再生して」と頼めば、相手は私の意図を直感的に理解するでしょう。コンピューターにとってこれはより困難です。音声からテキストに変換された言葉を受け取り、次の情報を割り出す必要があります。

* 音楽を再生する必要がある
* 音楽のアーティストはTaylor Swiftである
* 特定の音楽とは、複数の曲が順番に収録されたアルバム全体である
* Taylor Swiftには多くのアルバムがあるため、発売日順に並べ、その中で最も最近発売されたものを選ぶ必要がある

✅ コーヒーを注文したり、家族に何かを取ってもらったりするときに、ほかにどんな言い方をしたか考えてみましょう。文を、コンピューターが理解するために抽出する必要がある情報に分解してみてください。

言語理解モデルは、言語から特定の情報を抽出するようにトレーニングされたAIモデルです。その後、画像を少数用意してCustom Visionモデルをトレーニングしたのと同じように、転移学習を使って特定のタスク向けにトレーニングします。モデルを用意し、理解させたいテキストを使ってトレーニングできます。

## 言語理解モデルを作成する

![LUISのロゴ](../../../../../translated_images/ja/luis-logo.5cb4f3e88c020ee6.webp)

Cognitive Servicesの一部であるMicrosoftの言語理解サービス、LUISを使って言語理解モデルを作成できます。

### タスク - オーサリングリソースを作成する

LUISを使用するには、オーサリングリソースを作成する必要があります。

1. 次のコマンドを使って、 `smart-timer` リソースグループにオーサリングリソースを作成します。

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    を `<location>` リソースグループの作成時に使用した場所に置き換えてください。

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > 別のリージョンを選んでください。

    This will create a free-tier LUIS authoring resource.

### タスク - 言語理解アプリを作成する

1. ブラウザーでLUISポータル [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) を開き、Azureで使用しているのと同じアカウントでサインインします。

1. ダイアログの指示に従ってAzureサブスクリプションを選択し、 `smart-timer-luis-authoring` 先ほど作成したリソースを選択します。

1. 「 <em>会話アプリ</em> 」の一覧から、 <strong>新しいアプリ</strong> ボタンを選択して新しいアプリケーションを作成します。新しいアプリに `smart-timer`という名前を付け、 <em>カルチャ</em> を使用する言語に設定します。

    > 💁 予測リソース用のフィールドがあります。予測専用のリソースをもう1つ作成することもできますが、無料のオーサリングリソースでは月に1,000回の予測が可能で、開発には十分なはずなので、空欄のままにしておいてかまいません。

1. アプリを作成すると表示されるガイドに目を通し、言語理解モデルのトレーニングに必要な手順を確認してください。読み終えたらガイドを閉じます。

## インテントとエンティティ

言語理解は、 <em>インテント</em> と <em>エンティティ</em>. を中心に構成されています。インテントとは、言葉が表す目的のことです。たとえば、音楽の再生、タイマーの設定、食べ物の注文などです。エンティティとは、インテントが指す対象のことです。たとえば、アルバム、タイマーの長さ、食べ物の種類などです。モデルが解釈する各文には、少なくとも1つのインテントが必要で、1つ以上のエンティティを含めることもできます。

例をいくつか挙げます。

| 文                                            | インテント           | エンティティ                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| 「Taylor Swiftの最新アルバムを再生して」             | <em>音楽を再生する</em>     | *Taylor Swiftの最新アルバム*         |
| 「3分のタイマーを設定して」                              | <em>タイマーを設定する</em>    | *3分*                                |
| 「タイマーをキャンセルして」                                   | <em>タイマーをキャンセルする</em> | なし                                       |
| 「パイナップルの大きなピザを3枚とシーザーサラダを注文して」 | <em>食べ物を注文する</em>     | *パイナップルの大きなピザを3枚*, <em>シーザーサラダ</em> |

✅ 先ほど考えた文について、そのインテントとエンティティを考えてみましょう。

LUISをトレーニングするには、まずエンティティを設定します。固定の用語リストにすることも、テキストから学習させることもできます。たとえば、メニューにある料理の固定リストを用意し、それぞれの単語に (別名や同義語) を指定できます。たとえば、 <em>ナス</em> と *eggplant* を *eggplant*. の別表現として登録できます。LUISには、数値や場所など、あらかじめ構築されたエンティティも用意されています。

タイマーを設定する場合は、時間を表す事前構築済みの数値エンティティと、単位を表す別のエンティティ（分や秒など）を使うことができます。各単位には、単数形と複数形をカバーする複数の表現（minuteとminutesなど）を設定します。

エンティティを定義したら、インテントを作成します。インテントは、 (発話と呼ばれる)入力例に基づいてモデルが学習します。たとえば、 <em>タイマーを設定する</em> インテントには、次のような文を入力できます。

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

次に、これらの文のどの部分が各エンティティに対応するかをLUISに指定します。

![「1分12秒のタイマーを設定して」という文をエンティティに分割した例](../../../../../translated_images/ja/sentence-as-intent-entities.301401696f992259.webp)

この文 `set a timer for 1 minute and 12 seconds` のインテントは `set timer`です。また、2つの値を持つエンティティが2つあります。

|            | 時間 | 単位   |
| ---------- | ---: | ------ |
| 1分   | 1    | 分 |
| 12秒 | 12   | 秒 |

優れたモデルをトレーニングするには、同じことを尋ねるさまざまな言い方を幅広く網羅する、さまざまな入力例が必要です。

> 💁 ほかのAIモデルと同様に、トレーニングに使うデータが多く、正確であるほど、モデルの性能は向上します。

✅ 人間なら理解できるような、同じことを尋ねるさまざまな言い方を考えてみましょう。

### タスク - 言語理解モデルにエンティティを追加する

タイマーでは、2つのエンティティを追加する必要があります。1つは時間の単位である (分または秒)、もう1つは分または秒の数です。

LUISポータルの使用方法については、 [Microsoft Docsの「クイックスタート: LUISポータルでアプリを作成する」ドキュメント](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. LUISポータルで、 *「エンティティ」* タブを選択し、 <em>数値</em> の事前構築済みエンティティを、 <strong>事前構築済みエンティティの追加</strong> ボタンを選択してから、 <em>数値</em> を一覧から選択して追加します。

1. 「 <strong>作成</strong> 」ボタンを使って時間単位の新しいエンティティを作成します。エンティティ名を `time unit` にし、種類を <em>リスト</em>. に設定して、値として `minute` と `second` を <em>正規化された値</em> の一覧に追加し、単数形と複数形を <em>同義語</em> の一覧に追加します。同義語を追加するたびに `return` を押して一覧に追加します。

    | 正規化された値 | 同義語        |
    | ---------------- | --------------- |
    | 分           | minute、minutes |
    | 秒           | second、seconds |

### タスク - 言語理解モデルにインテントを追加する

1. 「 <em>インテント</em> 」タブで、 <strong>作成</strong> ボタンを選択して新しいインテントを作成します。このインテントに名前を付けます。 `set timer`.

1. 例には、分、秒、分と秒の組み合わせを使ってタイマーを設定するさまざまな言い方を入力します。例は次のとおりです。

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    数値を単語と数字の両方で混在させ、モデルがどちらにも対応できるようにします。

1. 例を入力すると、LUISがエンティティの検出を開始し、見つかったものに下線を引いてラベルを付けます。

    ![LUISによって数値と時間単位に下線が引かれた例](../../../../../translated_images/ja/luis-intent-examples.25716580b2d2723c.webp)

### タスク - モデルをトレーニングしてテストする

1. エンティティとインテントを設定したら、 <strong>トレーニング</strong> ボタンを使ってモデルをトレーニングできます。ボタンを選択すると、数秒でモデルがトレーニングされます。トレーニング中はボタンがグレー表示になり、完了すると再び有効になります。

1. 上部のメニューから <strong>テスト</strong> ボタンを選択して、言語理解モデルをテストします。たとえば `set a timer for 5 minutes and 4 seconds` のようなテキストを入力してEnterキーを押します。入力したテキストボックスの下に文が表示され、その下に <em>最上位インテント</em>, つまり、検出された確率が最も高いインテントが表示されます。これは `set timer`になるはずです。インテント名の後には、検出されたインテントが正しい確率が表示されます。

1. 「 <strong>検査</strong> 」オプションを選択すると、結果の詳細を確認できます。最もスコアの高いインテントとその確率（パーセンテージ）、および検出されたエンティティの一覧が表示されます。

1. テストが終わったら、 <em>テスト</em> ペインを閉じます。

### タスク - モデルを公開する

コードからこのモデルを使用するには、公開する必要があります。LUISから公開するときは、テスト用のステージング環境か、完全リリース用の本番環境のいずれかを選択できます。このレッスンでは、ステージング環境で問題ありません。

1. LUISポータルで、上部のメニューから <strong>公開</strong> ボタンを選択します。

1. 「 <em>ステージングスロット</em> 」が選択されていることを確認し、「 <strong>完了</strong>. 」を選択します。アプリが公開されると通知が表示されます。

1. curlを使ってテストできます。curlコマンドを作成するには、エンドポイント、アプリケーションID (（アプリID）) 、APIキーの3つが必要です。これらは上部のメニューから選択できる <strong>管理</strong> タブで確認できます。

    1. 「 <em>設定</em> 」セクションでアプリIDをコピーします。

    1. 「 *Azureリソース* 」セクションで、 <em>オーサリングリソース</em>, を選択し、 <em>プライマリキー</em> と *エンドポイントURL*

1. をコピーします。

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    を、 `<endpoint url>` のエンドポイントURLに置き換えます。 *Azureリソース* セクション

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. この呼び出しの出力は、クエリ、最上位のインテント、種類ごとに分類されたエンティティの一覧を詳しく示す JSON ドキュメントです。

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    上記の JSON は、次の内容をクエリした結果です `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## 言語理解モデルを使用する

公開後、LUIS モデルはコードから呼び出せます。これまでのレッスンでは、IoT Hub を使ってクラウドサービスとの通信を処理し、テレメトリを送信したり、コマンドを受信したりしました。この方法は非常に非同期です。テレメトリを送信した後、コードは応答を待ちません。また、クラウドサービスが停止していても、そのことはわかりません。

スマートタイマーではすぐに応答を返し、タイマーが設定されたことをユーザーに伝えたり、クラウドサービスが利用できないことを知らせたりする必要があります。そのため、IoT デバイスは IoT Hub に頼らず、Web エンドポイントを直接呼び出します。

IoT デバイスから LUIS を呼び出す代わりに、HTTP トリガーという別の種類のトリガーを使ってサーバーレスコードを実行できます。これにより、関数アプリは REST リクエストを待ち受けて応答できます。この関数は、デバイスから呼び出せる REST エンドポイントになります。

> 💁 IoT デバイスから LUIS を直接呼び出すこともできますが、サーバーレスコードなどを使うほうが適切です。そうすれば、より優れたモデルをトレーニングした場合や、別の言語でモデルをトレーニングした場合など、呼び出す LUIS アプリを変更したいときに、何千台、何百万台もの IoT デバイスにコードを再デプロイするのではなく、クラウドコードだけを更新すれば済みます。

### タスク - サーバーレス関数アプリを作成する

1. という名前の Azure Functions アプリを作成し `smart-timer-trigger`を VS Code で開きます

1. このアプリに、次の名前の HTTP トリガーを追加します `speech-trigger` VS Code のターミナル内で次のコマンドを実行します:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    これにより、次の名前の HTTP トリガーが作成されます `text-to-timer`.

1. 関数アプリを実行して HTTP トリガーをテストします。実行すると、出力にエンドポイントが表示されます:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    ブラウザーで次の [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL を読み込んでテストします。

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### タスク - 言語理解モデルを使用する

1. LUIS 用 SDK は Pip パッケージとして利用できます。次の行を `requirements.txt` ファイルに追加して、このパッケージへの依存関係を追加します:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. VS Code のターミナルで仮想環境が有効になっていることを確認し、次のコマンドを実行して Pip パッケージをインストールします:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 エラーが発生する場合は、次のコマンドで pip をアップグレードする必要があるかもしれません:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. 次のファイルに新しい項目を追加し `local.settings.json` LUIS API キー、エンドポイント URL、アプリ ID を設定します。これらは LUIS ポータルの <strong>管理</strong> タブにある

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    を、 `<endpoint url>` の「 *Azure リソース* セクションにある <strong>管理</strong> タブのエンドポイント URL に置き換えます。値は次のようになります `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. 次のインポート文を `__init__.py` ファイルに追加します:

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    これにより、システムライブラリと、LUIS との連携に使うライブラリがインポートされます。

1. の内容をすべて削除し `main` メソッドに次のコードを追加します:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    これにより、LUIS アプリ用に `local.settings.json` ファイルに追加した値を読み込み、API キーを使った資格情報オブジェクトを作成し、さらに LUIS アプリと連携するための LUIS クライアントオブジェクトを作成します。

1. この HTTP トリガーには、理解するテキストを JSON として渡して呼び出します。テキストは、という名前のプロパティに格納されます `text`。次のコードは、HTTP リクエストの本文から値を取り出し、コンソールに記録します。このコードを `main` 関数に追加します:

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. 予測を要求するには、予測対象のテキストを含む JSON ドキュメントである予測リクエストを LUIS に送信します。次のコードで作成します:

    ```python
    prediction_request = { 'query' : text }
    ```

1. このリクエストは、アプリを公開したステージングスロットを使って LUIS に送信できます:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. 予測応答には、最も高い予測スコアを持つインテントである最上位のインテントと、エンティティが含まれます。最上位のインテントが `set timer`の場合、エンティティを読み取ってタイマーに必要な時間を取得できます:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    この `number` エンティティは数値の配列になります。たとえば、 *"4分17秒のタイマーをセットして."*, と言った場合、 `number` 配列には 4 と 17 の 2 つの整数が格納されます。

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    このコードでは、タイマーの合計時間を秒単位で格納する変数も定義しています。この値には、エンティティの値が設定されます。

1. エンティティ同士は関連付けられていませんが、いくつかの仮定を立てることができます。エンティティは発話された順に並ぶため、配列内の位置から、各数値がどの時間単位に対応するかを判断できます。たとえば:

    * *"30秒のタイマーをセットして"* と言った場合、数値は 1 つの `30`と、時間単位も 1 つの `second` となるため、1 つの数値が 1 つの時間単位に対応します。
    * *"2分30秒のタイマーをセットして"* と言った場合、数値は 2 つの `2` と `30`になり、時間単位も 2 つの `minute` と `second` となるため、最初の数値は最初の時間単位である (2分)に対応し、2 つ目の数値は 2 つ目の時間単位である (30秒).

    に対応します。次のコードは、数値エンティティ内の項目数を取得し、それを使って各配列から最初の項目を取り出し、続いて 2 つ目の項目というように処理します。これを `if` ブロック内に追加します。

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    たとえば、 *"4分17秒のタイマーをセットして."*, と言った場合、次の値を取得するためにループが 2 回実行されます:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. このループ内で、数値と時間単位を使ってタイマーの合計時間を計算します。分ごとに 60 秒を加算し、秒の場合はその数値を加算します。

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. このエンティティのループの外側で、タイマーの合計時間を記録します:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. タイマーの秒数は、HTTP 応答として関数から返す必要があります。 `if` ブロックの最後に次のコードを追加します:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    このコードは、タイマーの合計秒数を含むペイロードを作成し、それを JSON 文字列に変換して、呼び出しが成功したことを示すステータスコード 200 とともに HTTP 結果として返します。

1. 最後に、 `if` ブロックの外側で、インテントが認識されなかった場合にエラーコードを返す処理を追加します:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 は、 <em>見つからない</em>.

1. 関数アプリを実行し、curl を使ってテストします。

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    を `<text>` リクエストのテキストに置き換えます。たとえば、 `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    curl の呼び出しは次の結果を返します:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    タイマーの秒数は `"seconds"` の値に含まれています。

> 💁 このコードは [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) フォルダーにあります。

### タスク - IoT デバイスから関数を利用できるようにする

1. IoT デバイスから REST エンドポイントを呼び出すには、その URL を知っている必要があります。先ほどアクセスしたときに使用した `localhost`は、ローカルマシン上の REST エンドポイントにアクセスするためのショートカットです。IoT デバイスからアクセスできるようにするには、クラウドに公開するか、ローカルでアクセスできるように IP アドレスを取得する必要があります。

    > ⚠️ Wio Terminal を使用している場合は、関数アプリをローカルで実行するほうが簡単です。依存ライブラリの都合上、これまでと同じ方法では関数アプリをデプロイできません。関数アプリをローカルで実行し、コンピューターの IP アドレスを使ってアクセスしてください。クラウドにデプロイする場合は、その方法について後のレッスンで説明します。

    * Functions アプリを公開します。これまでのレッスンの手順に従って、関数アプリをクラウドに公開してください。公開後の URL は `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`です。ここで、 `<APP_NAME>` は関数アプリの名前になります。ローカル設定も必ず公開してください。

      HTTP トリガーは、既定で関数アプリキーによって保護されています。このキーを取得するには、次のコマンドを実行します:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      の値をコピーします `default` セクションにある `functionKeys` 項目の

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      このキーを URL のクエリパラメーターとして追加する必要があります。そのため、最終的な URL は次のようになります `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`。ここで、 `<APP_NAME>` は関数アプリの名前、  `<FUNCTION_KEY>` は既定の関数キーです。

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. curlを使ってアクセスし、エンドポイントをテストします。

---

## 🚀 チャレンジ

タイマーを設定するなど、同じことをリクエストする方法はたくさんあります。さまざまな方法を考え、それらを例としてLUISアプリで使ってみましょう。これらをテストして、タイマーを設定するためのさまざまなリクエストにモデルがどれだけ対応できるか確認してください。

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## 復習と自主学習

* LUISとその機能について、さらに詳しくは [言語理解 (LUIS) に関するMicrosoft Docsのドキュメントページをご覧ください](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* 言語理解について、さらに詳しくは [Wikipediaの自然言語理解のページをご覧ください](https://wikipedia.org/wiki/Natural-language_understanding)
* HTTPトリガーについて、さらに詳しくは [Microsoft DocsのAzure Functions HTTPトリガーのドキュメントをご覧ください](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## 課題

[タイマーをキャンセルする](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->