# 植物をクラウドに移行する

![このレッスンのスケッチノート概要](../../../../../translated_images/ja/lesson-8.3f21f3c11159e6a0.webp)

> スケッチノート作成： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大版が表示されます。

このレッスンは、次の一環として教えられました： [初心者向けIoT プロジェクト2 - デジタル農業シリーズ](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) （提供： [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Azure IoT Hubを使ってデバイスをクラウドに接続する](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## 事前学習クイズ

[事前学習クイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## はじめに

前のレッスンでは、植物をMQTTブローカーに接続し、ローカルで実行されるサーバーコードからリレーを制御する方法を学びました。これは、家庭の個々の植物から商業農場までで使われている、インターネットに接続された自動水やりシステムの中核となる仕組みです。

原理を示すため、IoTデバイスはパブリックMQTTブローカーと通信しましたが、これは最も信頼性や安全性の高い方法ではありません。このレッスンでは、クラウドと、パブリッククラウドサービスが提供するIoT機能について学びます。また、植物をパブリックMQTTブローカーからこれらのクラウドサービスのいずれかに移行する方法も学びます。

このレッスンでは、次の内容を扱います：

* [クラウドとは？](#what-is-the-cloud)
* [クラウドのサブスクリプションを作成する](#create-a-cloud-subscription)
* [クラウドIoTサービス](#cloud-iot-services)
* [クラウドにIoTサービスを作成する](#create-an-iot-service-in-the-cloud)
* [IoT Hubと通信する](#communicate-with-iot-hub)
* [デバイスをIoTサービスに接続する](#connect-your-device-to-the-iot-service)

## クラウドとは？

クラウドが登場する前、企業が従業員にサービスを提供するために (データベースやファイルストレージなどの)、あるいは一般向けに (ウェブサイトなどの)サービスを提供したい場合、自社でデータセンターを構築して運用していました。小さな部屋に少数のコンピューターを置くものから、多数のコンピューターを備えた建物までさまざまでした。企業は、次のようなすべてのことを管理する必要がありました：

* コンピューターの購入
* ハードウェアの保守
* 電力と冷却
* ネットワーク
* 建物とコンピューター上のソフトウェアの保護を含むセキュリティ
* ソフトウェアのインストールと更新

これには多額の費用がかかり、幅広い技能を持つ従業員が必要で、必要に応じた変更にも時間がかかりました。たとえば、オンラインストアが繁忙期の休暇シーズンに備えるには、ハードウェアを追加購入し、構成して設置し、販売業務を実行するソフトウェアをインストールするため、数か月前から計画する必要がありました。休暇シーズンが終わって売上が再び落ち着くと、次の繁忙期まで、購入費用を支払ったコンピューターが使われないまま残されることになります。

✅ これで企業は迅速に動けると思いますか？オンラインの衣料品小売業者が、ある有名人がその服を着ているのを見られたことで突然人気になったとしたら、急増する注文に対応できるだけのコンピューティング能力をすぐに増強できるでしょうか？

### 誰かほかの人のコンピューター

クラウドは、冗談めかして「誰かほかの人のコンピューター」と呼ばれることがあります。最初の考え方は単純で、コンピューターを買う代わりに、誰かほかの人のコンピューターを借りるというものでした。クラウドコンピューティングプロバイダーが、大規模なデータセンターを管理します。ハードウェアの購入と設置、電力と冷却、ネットワーク、建物のセキュリティ、ハードウェアとソフトウェアの更新など、すべてに責任を負います。顧客は必要な分だけコンピューターを借り、需要が急増したら借りる台数を増やし、需要が落ち込んだら減らします。こうしたクラウドデータセンターは世界中にあります。

![Microsoftのクラウドデータセンター](../../../../../translated_images/ja/azure-region-existing.73f704604f2aa6cb.webp)
![拡張計画中のMicrosoftのクラウドデータセンター](../../../../../translated_images/ja/azure-region-planned-expansion.a5074a1e8af74f15.webp)

これらのデータセンターは、数平方キロメートルに及ぶことがあります。上の画像は数年前にMicrosoftのクラウドデータセンターで撮影されたもので、当初の規模と計画中の拡張を示しています。拡張のために整地された区域は5平方キロメートルを超えています。

> 💁 これらのデータセンターは非常に大量の電力を必要とするため、独自の発電所を持つものもあります。その規模とクラウドプロバイダーによる投資の大きさから、通常は環境にとても配慮しています。多数の小規模なデータセンターより効率が高く、主に再生可能エネルギーで稼働します。また、クラウドプロバイダーは廃棄物や水の使用量を減らし、データセンターの建設用地を確保するために伐採した森林を補う植林に努めています。あるクラウドプロバイダーの持続可能性への取り組みについては、 [Azureの持続可能性に関するサイト](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ 調べてみましょう：次のような主要なクラウドについて調べてください： [MicrosoftのAzure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) または [GoogleのGCP](https://cloud.google.com)。データセンターはいくつあり、世界のどこにあるでしょうか？

クラウドを利用すると企業はコストを抑え、本業に集中できます。クラウドコンピューティングの専門知識はプロバイダーに任せられます。企業はデータセンターのスペースを借りたり購入したり、接続や電力のためにさまざまなプロバイダーに支払ったり、専門家を雇ったりする必要がなくなります。その代わり、クラウドプロバイダーに月額料金を1つ支払うだけで、すべての面倒を見てもらえます。

クラウドプロバイダーは規模の経済を活用してコストを下げることができます。コンピューターを大量に割安で購入し、保守の負担を軽減するツールに投資し、さらにはクラウドサービスを改善するため独自のハードウェアを設計・構築することもできます。

### Microsoft Azure

AzureはMicrosoftの開発者向けクラウドで、このレッスンで使用します。以下の動画では、Azureの概要を簡単に紹介しています：

[![Azureの概要動画](../../../../../translated_images/ja/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## クラウドのサブスクリプションを作成する

クラウドサービスを利用するには、クラウドプロバイダーのサブスクリプションに登録する必要があります。このレッスンでは、Microsoft Azureのサブスクリプションに登録します。すでにAzureのサブスクリプションをお持ちの場合は、この作業を省略できます。ここで説明するサブスクリプションの詳細は執筆時点で正しいものですが、変更される可能性があります。

> 💁 学校を通じてこのレッスンを受講している場合は、すでにAzureのサブスクリプションを利用できるかもしれません。先生に確認してください。

登録できるAzureの無料サブスクリプションは2種類あります：

* **Azure for Students** - 18歳以上の学生向けのサブスクリプションです。登録にクレジットカードは不要で、学生であることの確認には学校のメールアドレスを使用します。登録すると、クラウドリソースに使えるUS$$100分と、無料のIoTサービスを含む無料サービスを利用できます。利用期間は12か月で、学生である間は毎年更新できます。

* **Azure無料サブスクリプション** - 学生以外を対象としたサブスクリプションです。登録にはクレジットカードが必要ですが、請求は発生しません。カードは、ボットではなく実在の人間であることを確認するためだけに使われます。最初の30日間に任意のサービスで使える $200分のクレジットと、Azureサービスの無料利用枠が提供されます。クレジットを使い切っても、従量課金制のサブスクリプションに切り替えない限り、カードに請求されることはありません。

> 💁 Microsoftは18歳未満の学生向けにAzure for Students Starterサブスクリプションも提供していますが、執筆時点ではIoTサービスに対応していません。

### 課題 - クラウドの無料サブスクリプションに登録する

18歳以上の学生であれば、Azure for Studentsサブスクリプションに登録できます。学校のメールアドレスで確認する必要があります。登録方法は次の2つです：

* GitHub Student Developer Packに登録する： [education.github.com/pack](https://education.github.com/pack)。これにより、GitHubやMicrosoft Azureなど、さまざまなツールや特典を利用できます。Developer Packに登録した後、Azure for Studentsの特典を有効化できます。

* Azure for Studentsアカウントに直接登録する： [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ 学校のメールアドレスが認識されない場合は、 [このリポジトリでissueを作成し](https://github.com/Microsoft/IoT-For-Beginners/issues) 、Azure for Studentsの許可リストに追加できるか確認します。

学生でない場合、または有効な学校のメールアドレスを持っていない場合は、Azure無料サブスクリプションに登録できます。

* Azure無料サブスクリプションに登録する： [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## クラウドIoTサービス

これまで使ってきたパブリックテスト用MQTTブローカーは、学習にはとても便利ですが、商用環境で使うにはいくつかの欠点があります：

* 信頼性 - 保証のない無料サービスで、いつでも停止される可能性がある
* セキュリティ - パブリックなので、誰でもテレメトリを傍受したり、ハードウェアを制御するコマンドを送信したりできる
* パフォーマンス - 少数のテストメッセージ用に設計されているため、大量のメッセージ送信には対応できない
* デバイスの把握 - 接続中のデバイスを確認する方法がない

クラウドのIoTサービスは、こうした問題を解決します。大手クラウドプロバイダーが運用しており、信頼性に多額の投資を行い、問題が起きた場合には対応します。ハッカーによるデータの読み取りや不正なコマンドの送信を防ぐセキュリティ機能が組み込まれています。また、高いパフォーマンスを備え、クラウドを活用して必要に応じて規模を拡大しながら、毎日数百万件ものメッセージを処理できます。

> 💁 こうしたメリットには月額料金がかかりますが、ほとんどのクラウドプロバイダーは、1日あたりのメッセージ数や接続できるデバイス数に制限を設けた無料版のIoTサービスを提供しています。この無料版は通常、開発者がサービスを学ぶには十分です。このレッスンでは無料版を使用します。

IoTデバイスは、デバイスSDKを使ってクラウドサービスに接続するか、 (サービスの機能を利用するコードを提供するライブラリ)、またはMQTTやHTTPなどの通信プロトコルを介して直接接続します。デバイスSDKを使うのが通常は最も簡単です。公開または購読するトピックの把握や、セキュリティの処理など、すべてをSDKが対応してくれるためです。

![デバイスはデバイスSDKを使ってサービスに接続します。サーバーコードもSDKを介してサービスに接続します](../../../../../translated_images/ja/iot-service-connectivity.7e873847921a5d6f.webp)

デバイスはこのサービスを介して、アプリケーションのほかの部分と通信します。これは、MQTTでテレメトリを送信し、コマンドを受信した方法と似ています。通常はサービスSDKまたは同様のライブラリを使います。デバイスからサービスにメッセージが送られ、アプリケーションのほかのコンポーネントがそれを読み取ります。また、デバイスにメッセージを送り返すこともできます。

![有効なシークレットキーを持たないデバイスはIoTサービスに接続できません](../../../../../translated_images/ja/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

これらのサービスは、接続してデータを送信できるすべてのデバイスを把握することでセキュリティを実現します。デバイスをあらかじめサービスに登録する方法や、初回接続時にサービスへ登録するためのシークレットキーまたは証明書をデバイスに渡す方法があります。未知のデバイスは接続できず、接続を試みてもサービスに拒否され、そのデバイスから送られたメッセージは無視されます。

✅ 調べてみましょう：どのデバイスやコードからでも接続できるオープンなIoTサービスには、どのような欠点がありますか？ハッカーがこれを悪用した具体例を見つけられますか？

アプリケーションのほかのコンポーネントもIoTサービスに接続し、接続済みまたは登録済みのすべてのデバイスについて情報を得たり、一括または個別に直接通信したりできます。

> 💁 IoTサービスには追加機能も備わっており、クラウドプロバイダーはサービスと連携できる追加のサービスやアプリケーションも提供しています。たとえば、すべてのデバイスから送られたテレメトリメッセージをデータベースに保存したい場合、通常はクラウドプロバイダーの構成ツールで数回クリックするだけで、サービスをデータベースに接続し、データをストリーミングできます。

## クラウドにIoTサービスを作成する

Azureサブスクリプションを取得したので、IoTサービスに登録できます。MicrosoftのIoTサービスはAzure IoT Hubと呼ばれます。

![Azure IoT Hubのロゴ](../../../../../translated_images/ja/azure-iot-hub-logo.28a19de76d0a1932.webp)

以下の動画では、Azure IoT Hubの概要を簡単に紹介しています：

[![Azure IoT Hubの概要動画](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 上の画像をクリックして動画を視聴してください

✅ 少し時間を取って調べ、次のIoT Hubの概要を読んでください： [Microsoft IoT Hubのドキュメント](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Azureで利用できるクラウドサービスは、ウェブベースのポータル、またはコマンドラインインターフェイスを使って構成できます (CLI)。この課題ではCLIを使用します。

### 課題 - Azure CLIをインストールする

Azure CLIを使うには、まずPCまたはMacにインストールする必要があります。

1. 次の手順に従ってください： [Azure CLIのドキュメント](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) を参照してCLIをインストールします。

1. Azure CLIは、幅広いAzureサービスの管理機能を追加するさまざまな拡張機能に対応しています。コマンドラインまたはターミナルから次のコマンドを実行して、IoT拡張機能をインストールしてください：

    ```sh
    az extension add --name azure-iot
    ```

1. コマンドラインまたはターミナルから次のコマンドを実行して、Azure CLIでAzureサブスクリプションにログインしてください。

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. 複数の Azure サブスクリプション（学校から提供されたものと、ご自身の Azure for Students サブスクリプションなど）がある場合は、使用するサブスクリプションを選択する必要があります。次のコマンドを実行して、アクセスできるすべてのサブスクリプションを一覧表示します。

    ```sh
    az account list --output table
    ```

    出力には、各サブスクリプションの名前と、その `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    使用するサブスクリプションを選択するには、次のコマンドを使用します。

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    次の値を `<SubscriptionId>` 使用するサブスクリプションの ID に置き換えます。このコマンドを実行した後、アカウントを一覧表示するコマンドをもう一度実行してください。 `IsDefault` 列には、選択したサブスクリプションについて `True` が設定されていることが示されます。

### タスク - リソース グループを作成する

IoT Hub インスタンス、仮想マシン、データベース、AI サービスなどの Azure サービスは、 <strong>リソース</strong>. と呼ばれます。すべてのリソースは、 **リソース グループ**, （1 つ以上のリソースを論理的にまとめたもの）の中に配置する必要があります。

> 💁 リソース グループを使用すると、複数のサービスを一度に管理できます。たとえば、このプロジェクトのすべてのレッスンが終わったら、リソース グループを削除できます。すると、その中にあるすべてのリソースも自動的に削除されます。

1. 世界各地に複数の Azure データセンターがあり、リージョンごとに分かれています。Azure リソースまたはリソース グループを作成するときは、作成する場所を指定する必要があります。場所の一覧を取得するには、次のコマンドを実行します。

    ```sh
    az account list-locations --output table
    ```

    場所の一覧が表示されます。この一覧は長くなります。

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    最も近いリージョンの `Name` 列の値をメモしてください。リージョンは [Azure の地理的領域のページ](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. 次のコマンドを実行して、リソース グループを作成します。名前は `soil-moisture-sensor`です。リソース グループ名は、サブスクリプション内で一意である必要があります。

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    次の値を `<location>` 前の手順で選択した場所に置き換えます。

### タスク - IoT Hub を作成する

これで、リソース グループ内に IoT Hub リソースを作成できます。

1. 次のコマンドを使用して IoT Hub リソースを作成します。

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    次の値を `<hub_name>` ハブの名前に置き換えます。この名前はグローバルに一意である必要があります。つまり、誰かが作成した別の IoT Hub と同じ名前にすることはできません。この名前はハブを指す URL に使用されるため、一意である必要があります。たとえば、 `soil-moisture-sensor-` のような名前を使い、最後にランダムな単語や自分の名前など、一意な識別子を追加してください。

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub が作成されます。完了するまでに 1 分ほどかかる場合があります。

## IoT Hub と通信する

前のレッスンでは、MQTT を使って異なるトピックでメッセージを送受信し、トピックごとに異なる目的を持たせました。異なるトピックでメッセージを送信する代わりに、IoT Hub には、デバイスから Hub へ、または Hub からデバイスへ通信するための方法がいくつか定義されています。

> 💁 内部では、IoT Hub とデバイス間のこの通信に MQTT、HTTPS、または AMQP を使用できます。

* デバイスからクラウドへの (（D2C）) メッセージ - デバイスから IoT Hub に送信されるメッセージです。テレメトリなどが該当します。これらのメッセージは、アプリケーション コードで IoT Hub から読み取ることができます。

    > 🎓 内部では、IoT Hub は [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn)という Azure サービスを使用しています。Hub に送信されたメッセージを読み取るコードを書くとき、これらはイベントと呼ばれることがよくあります。

* クラウドからデバイスへの (（C2D）) メッセージ - アプリケーション コードから IoT Hub を経由して IoT デバイスに送信されるメッセージです。

* ダイレクト メソッド要求 - アプリケーション コードから IoT Hub を経由して IoT デバイスに送信され、アクチュエーターの制御など、デバイスに何らかの処理を要求するメッセージです。これらのメッセージには応答が必要です。これにより、アプリケーション コードは処理が正常に行われたかどうかを確認できます。

* デバイス ツイン - デバイスと IoT Hub の間で同期される JSON ドキュメントです。デバイスから報告された設定やその他のプロパティ、またはデバイスに設定する必要があるプロパティを保存するために使用されます。 (必要なプロパティと) 呼ばれます。

IoT Hub は、メッセージとダイレクト メソッド要求を設定可能な期間保存できます。 (既定では 1 日)です。そのため、デバイスまたはアプリケーション コードが接続を失っても、再接続後にオフライン中に送信されたメッセージを取得できます。デバイス ツインは IoT Hub に永続的に保存されるため、デバイスはいつでも再接続して最新のデバイス ツインを取得できます。

✅ 調べてみましょう：これらのメッセージの種類について、 [デバイスからクラウドへの通信に関するガイダンス](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)と [クラウドからデバイスへの通信に関するガイダンス](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) を IoT Hub のドキュメントで確認してください。

## デバイスを IoT サービスに接続する

Hub が作成されたら、IoT デバイスを接続できます。サービスに接続できるのは登録済みのデバイスだけなので、まずデバイスを登録する必要があります。登録すると、デバイスの接続に使用できる接続文字列を取得できます。この接続文字列はデバイスごとに異なり、IoT Hub とデバイスに関する情報、およびそのデバイスが接続するための秘密鍵が含まれます。

> 🎓 接続文字列とは、接続の詳細を含むテキストを指す一般的な用語です。IoT Hub、データベース、その他多くのサービスへの接続に使用されます。通常、URL などのサービス識別子と、秘密鍵などのセキュリティ情報で構成されます。これらを SDK に渡してサービスに接続します。

> ⚠️ 接続文字列は安全に保管してください! セキュリティについては、今後のレッスンで詳しく説明します。

### タスク - IoT デバイスを登録する

Azure CLI を使用して、IoT デバイスを IoT Hub に登録できます。

1. 次のコマンドを実行してデバイスを登録します。

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    次の値を `<hub_name>` IoT Hub に付けた名前に置き換えます。

    This will create a device with an ID of `soil-moisture-sensor`.

1. IoT デバイスが SDK を使用して IoT Hub に接続するときは、Hub の URL と秘密鍵を含む接続文字列を使用する必要があります。次のコマンドを実行して接続文字列を取得します。

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    次の値を `<hub_name>` IoT Hub に付けた名前に置き換えます。

1. 出力に表示された接続文字列は、後で必要になるため保存しておいてください。

### タスク - IoT デバイスをクラウドに接続する

該当するガイドに従って、IoT デバイスをクラウドに接続します。

* [Arduino - Wio Terminal](wio-terminal-connect-hub.md)
* [シングルボード コンピューター - Raspberry Pi/仮想 IoT デバイス](single-board-computer-connect-hub.md)

### タスク - イベントを監視する

今のところ、サーバー コードは更新しません。代わりに Azure CLI を使用して、IoT デバイスからのイベントを監視できます。

1. IoT デバイスが実行中で、土壌水分のテレメトリ値を送信していることを確認してください。

1. コマンド プロンプトまたはターミナルで次のコマンドを実行して、IoT Hub に送信されたメッセージを監視します。

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    次の値を `<hub_name>` IoT Hub に付けた名前に置き換えます。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    の内容は `payload` IoT デバイスから送信されたメッセージと一致します。

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. これらのメッセージには、送信時刻など、いくつかのプロパティが自動的に付加されます。これらは <em>注釈</em>. と呼ばれます。すべてのメッセージ注釈を表示するには、次のコマンドを使用します。

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    次の値を `<hub_name>` IoT Hub に付けた名前に置き換えます。

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    注釈内の時刻の値は [UNIX 時刻](https://wikipedia.org/wiki/Unix_time)で、1970 年 1 月 1 日の午前 0 時からの経過秒数を表します。<sup>日</sup> です。

    Exit the event monitor when you are done.

### タスク - IoT デバイスを制御する

Azure CLI を使用して、IoT デバイスのダイレクト メソッドを呼び出すこともできます。

1. コマンド プロンプトまたはターミナルで次のコマンドを実行して、IoT デバイス上の `relay_on` メソッドを呼び出します。

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    次の値を `<hub_name>` IoT Hub に付けた名前に置き換えます。

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. 上記の手順を繰り返します。ただし、 `--method-name` を `relay_off`に設定します。リレーがオフになり、それに対応する IoT デバイスからの出力が表示されます。

---

## 🚀 チャレンジ

IoT Hub の無料レベルでは、1 日あたり 8,000 件のメッセージを送信できます。作成したコードは 10 秒ごとにテレメトリ メッセージを送信します。10 秒ごとに 1 件のメッセージを送ると、1 日あたり何件になりますか？

土壌水分の測定値をどのくらいの頻度で送信するべきか考えてみましょう。無料レベルの範囲内に収めながら、必要な頻度で、ただし頻繁になりすぎないように確認するには、コードをどのように変更できますか？2 台目のデバイスを追加したい場合はどうでしょうか？

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## 復習と自主学習

Arduino と Python の IoT Hub SDK はオープンソースです。GitHub のコード リポジトリには、さまざまな IoT Hub 機能の使用方法を示すサンプルが多数あります。

* Wio Terminal を使用している場合は、 [GitHub の Arduino サンプル](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* をご覧ください。Raspberry Pi または仮想デバイスを使用している場合は、 [GitHub の Python サンプル](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## をご覧ください。

[クラウド サービスについて学ぶ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->