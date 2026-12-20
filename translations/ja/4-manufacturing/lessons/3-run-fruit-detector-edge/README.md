# エッジでフルーツ検出器を実行する

![このレッスンの概要を示すスケッチノート](../../../../../translated_images/ja/lesson-17.bc333c3c35ba8e42.webp)

> スケッチノート作成： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示されます。

この動画では、このレッスンで扱う、IoTデバイス上で画像分類器を実行する方法の概要を紹介します。

[![Azure IoT Edge での Custom Vision AI](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## 事前学習クイズ

[事前学習クイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## はじめに

前のレッスンでは、画像分類器を使って熟したフルーツと熟していないフルーツを分類しました。その際、IoTデバイスのカメラで撮影した画像をインターネット経由でクラウドサービスに送信しました。このような呼び出しには時間と費用がかかり、使用する画像データの種類によってはプライバシー上の問題が生じる可能性もあります。

このレッスンでは、機械学習 (ML) モデルをエッジで実行する方法を学びます。つまり、クラウドではなく、自分のネットワーク上で稼働するIoTデバイスでモデルを実行します。エッジコンピューティングとクラウドコンピューティングの利点と欠点、AIモデルをエッジにデプロイする方法、そしてIoTデバイスからモデルにアクセスする方法を学びます。

このレッスンでは、次の内容を扱います。

* [エッジコンピューティング](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge デバイスを登録する](#register-an-iot-edge-device)
* [IoT Edge デバイスをセットアップする](#set-up-an-iot-edge-device)
* [モデルをエクスポートする](#export-your-model)
* [デプロイ用のコンテナーを準備する](#prepare-your-container-for-deployment)
* [コンテナーをデプロイする](#deploy-your-container)
* [IoT Edge デバイスを使用する](#use-your-iot-edge-device)

## エッジコンピューティング

エッジコンピューティングでは、IoTデータを処理するコンピューターを、データの生成場所にできるだけ近づけます。この処理をクラウドで行う代わりに、クラウドのエッジ、つまり内部ネットワーク上に移します。

![クラウド内のインターネットサービスとローカルネットワーク上のIoTデバイスを示すアーキテクチャ図](../../../../../translated_images/ja/cloud-without-edge.b4da641f6022c95e.webp)

これまでのレッスンでは、デバイスでデータを収集してクラウドに送信し、そこで分析したり、サーバーレス関数やAIモデルを実行したりしてきました。

![ローカルネットワーク上のIoTデバイスがエッジデバイスに接続し、エッジデバイスがクラウドに接続する様子を示すアーキテクチャ図](../../../../../translated_images/ja/cloud-with-edge.1e26462c62c126fe.webp)

エッジコンピューティングでは、一部のクラウドサービスをクラウドから移し、IoTデバイスと同じネットワーク上で稼働するコンピューターに配置します。必要な場合にのみクラウドと通信します。たとえば、エッジデバイスでAIモデルを実行してフルーツの熟し具合を分析し、熟したものと熟していないものの数などの分析結果だけをクラウドに送信できます。

✅ これまでに構築したIoTアプリケーションについて考えてみましょう。そのうち、どの部分をエッジに移せるでしょうか。

### 利点

エッジコンピューティングには、次のような利点があります。

1. <strong>速度</strong> — エッジコンピューティングは、インターネット経由で呼び出しを行うのではなく、デバイスと同じネットワーク上で処理を行うため、時間的制約のあるデータに最適です。内部ネットワークはインターネット接続よりも大幅に高速で、データの移動距離もずっと短いため、より高速な処理が可能です。

    > 💁 インターネット接続には光ファイバーケーブルが使われ、データは光速で移動できますが、クラウドプロバイダーまで世界を横断するには時間がかかることがあります。たとえば、ヨーロッパから米国のクラウドサービスにデータを送る場合、大西洋を光ファイバーケーブルで渡るだけでも少なくとも28msかかります。さらに、データが大西洋横断ケーブルに到達するまでの時間や、電気信号を光信号に変換して反対側で再び変換する時間、光ファイバーケーブルからクラウドプロバイダーに届くまでの時間は含まれていません。

    また、エッジコンピューティングではネットワークトラフィックが少なくて済むため、インターネット接続の限られた帯域幅が混雑し、データの処理速度が低下するリスクも抑えられます。

1. <strong>遠隔地からの利用</strong> — 接続が限られている、まったくない、または常時接続するには費用がかかりすぎる場合でも、エッジコンピューティングを利用できます。たとえば、インフラが限られている人道支援の災害現場や、発展途上国で作業する場合です。

1. <strong>コストの削減</strong> — エッジデバイスでデータの収集、保存、分析、アクションの実行を行うと、クラウドサービスの利用が減り、IoTアプリケーション全体のコストを削減できます。最近では、 [NVIDIA の Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)のようなAIアクセラレーターボードなど、エッジコンピューティング向けに設計されたデバイスが増えています。これらはGPUベースのハードウェアを使ってAIワークロードを実行でき、価格は米国$100.

1. <strong>プライバシーとセキュリティ</strong> — エッジコンピューティングでは、データはネットワーク内にとどまり、クラウドにアップロードされません。これは機密情報や個人を特定できる情報を扱う場合に望ましいことが多く、特に、分析後にデータを保存する必要がないため、データ漏えいのリスクを大幅に軽減できます。医療データや防犯カメラの映像などがその例です。

1. <strong>安全でないデバイスへの対応</strong> — 既知のセキュリティ上の欠陥があるデバイスをネットワークやインターネットに直接接続したくない場合は、IoT Edge ゲートウェイデバイスに接続する別のネットワークを用意できます。このエッジデバイスを広域ネットワークやインターネットにも接続し、データの送受信を管理できます。

1. <strong>互換性のないデバイスのサポート</strong> — IoT Hub に接続できないデバイス、たとえばHTTP接続しかできないデバイスや、Bluetoothでしか接続できないデバイスがある場合、IoT Edge デバイスをゲートウェイとして使い、メッセージを IoT Hub に転送できます。

✅ 調べてみましょう：エッジコンピューティングには、ほかにどのような利点があるでしょうか。

### 欠点

エッジコンピューティングには欠点もあり、クラウドのほうが適している場合があります。

1. <strong>拡張性と柔軟性</strong> — クラウドコンピューティングでは、サーバーやその他のリソースを追加または削減することで、ネットワークやデータのニーズにリアルタイムで対応できます。エッジコンピューターを増やすには、デバイスを手動で追加する必要があります。

1. <strong>信頼性と回復力</strong> — クラウドコンピューティングでは、冗長性と災害復旧のために、複数の場所に複数のサーバーが用意されていることがよくあります。エッジで同じレベルの冗長性を実現するには、多額の投資と多くの設定作業が必要です。

1. <strong>メンテナンス</strong> — クラウドサービスプロバイダーがシステムのメンテナンスと更新を行います。

✅ 調べてみましょう：エッジコンピューティングには、ほかにどのような欠点があるでしょうか。

欠点は、クラウドを利用する利点の裏返しとも言えます。クラウドプロバイダーの専門知識や規模に頼るのではなく、自分でデバイスを構築して管理する必要があります。

エッジコンピューティングの性質そのものによって、リスクの一部は軽減されます。たとえば、工場で稼働するエッジデバイスが機械からデータを収集している場合、災害復旧のシナリオをいくつか考慮する必要はありません。工場が停電した場合、データを生成する機械もエッジデバイスも電源を失うため、予備のエッジデバイスは必要ありません。

IoTシステムでは、それぞれのサービスをシステム、顧客、運用担当者のニーズに応じて活用し、クラウドコンピューティングとエッジコンピューティングを組み合わせることがよくあります。

## Azure IoT Edge

![Azure IoT Edge のロゴ](../../../../../translated_images/ja/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge は、ワークロードをクラウドからエッジに移すのに役立つサービスです。デバイスをエッジデバイスとして設定し、クラウドからそのエッジデバイスにコードをデプロイできます。これにより、クラウドとエッジの機能を組み合わせられます。

> 🎓 <em>ワークロード</em> とは、AIモデル、アプリケーション、サーバーレス関数など、何らかの処理を行うサービスを指す用語です。

たとえば、クラウドで画像分類器をトレーニングし、クラウドからエッジデバイスにデプロイできます。すると、IoTデバイスは画像をインターネット経由で送信するのではなく、分類のためにエッジデバイスへ送信します。モデルの新しいバージョンをデプロイする必要がある場合は、クラウドでトレーニングし、IoT Edge を使ってエッジデバイス上のモデルを新しいバージョンに更新できます。

> 🎓 IoT Edge にデプロイされるソフトウェアは <em>モジュール</em>. と呼ばれます。既定では、IoT Edge は IoT Hub と通信するモジュールを実行します。たとえば、 `edgeAgent` や `edgeHub` モジュールがあります。画像分類器をデプロイすると、追加のモジュールとしてデプロイされます。

IoT Edge は IoT Hub に組み込まれているため、IoTデバイスの管理に使うものと同じサービスを使って、同じレベルのセキュリティでエッジデバイスを管理できます。

IoT Edge は、 <em>コンテナー</em> のコードを実行します。コンテナーとは、コンピューター上のほかのアプリケーションから隔離して実行される、自己完結型のアプリケーションです。コンテナーを実行すると、コンピューター内で動く別のコンピューターのように動作し、独自のソフトウェア、サービス、アプリケーションを実行します。通常、コンテナーは、フォルダーなどを共有するように設定しない限り、コンピューター上のものにアクセスできません。その後、コンテナーは開放されたポート経由でサービスを公開し、そこに接続したり、ネットワークに公開したりできます。

![コンテナーに転送されるWebリクエスト](../../../../../translated_images/ja/container-web-browser.4ee81dd4f0d8838c.webp)

たとえば、既定のHTTPポートであるポート80でWebサイトを実行するコンテナーを用意し、そのWebサイトをコンピューター上でもポート80で公開できます。

✅ 調べてみましょう：コンテナーと、Docker や Moby などのサービスについて学びましょう。

Custom Vision を使って画像分類器をダウンロードし、デバイス上で直接実行するコンテナーとして、または IoT Edge 経由でデプロイするコンテナーとして展開できます。コンテナー内で実行すると、クラウド版と同じREST APIを使ってアクセスできますが、エンドポイントはコンテナーを実行するエッジデバイスを指します。

## IoT Edge デバイスを登録する

IoT Edge デバイスを使用するには、IoT Hub に登録する必要があります。

### タスク — IoT Edge デバイスを登録する

1. 次のリソースグループに IoT Hub を作成します。 `fruit-quality-detector` をもとに一意の名前を付けます。 `fruit-quality-detector`.

1. という名前の IoT Edge デバイスを `fruit-quality-detector-edge` の IoT Hub に登録します。この操作に使うコマンドは、エッジではないデバイスの登録に使うものと似ていますが、 `--edge-enabled` フラグを指定します。

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    を `<hub_name>` IoT Hub の名前に置き換えます。

1. 次のコマンドを使って、デバイスの接続文字列を取得します。

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    を `<hub_name>` IoT Hub の名前に置き換えます。

    Take a copy of the connection string that is shown in the output.

## IoT Edge デバイスをセットアップする

IoT Hub にエッジデバイスの登録を作成したら、エッジデバイスをセットアップできます。

### タスク — IoT Edge Runtime をインストールして起動する

**IoT Edge Runtime は Linux コンテナーのみを実行します。.** Linux 上で実行できるほか、Windows では Linux 仮想マシンを使って実行できます。

* IoTデバイスとして Raspberry Pi を使う場合、サポート対象の Linux バージョンが実行されているため、IoT Edge Runtime をホストできます。Microsoft Docs の [Linux 用 Azure IoT Edge のインストールガイド](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) に従って IoT Edge をインストールし、接続文字列を設定してください。

    > 💁 Raspberry Pi OS は Debian Linux の派生版です。

* Raspberry Pi ではなく Linux コンピューターを使う場合は、そのコンピューターで IoT Edge Runtime を実行できます。Microsoft Docs の [Linux 用 Azure IoT Edge のインストールガイド](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) に従って IoT Edge をインストールし、接続文字列を設定してください。

<em> Windows を使う場合は、Microsoft Docs の「Windows デバイスに最初の IoT Edge モジュールをデプロイする」クイックスタートにある [IoT Edge Runtime のインストールと起動](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)のセクションに従って、Linux 仮想マシンに IoT Edge Runtime をインストールできます。 </em>モジュールのデプロイ* のセクションに進んだところで作業を止めてください。

* macOS を使う場合は、クラウドに仮想マシン (VM) を作成し、IoT Edge デバイスとして使用できます。仮想マシンはクラウド上に作成でき、インターネット経由でアクセスできるコンピューターです。IoT Edge がインストールされた Linux VM を作成できます。手順については、 [IoT Edge を実行する仮想マシンの作成ガイド](vm-iotedge.md) を参照してください。

## モデルをエクスポートする

エッジで分類器を実行するには、Custom Vision からエクスポートする必要があります。Custom Vision では、標準モデルとコンパクトモデルの2種類を生成できます。コンパクトモデルはさまざまな手法でモデルのサイズを小さくし、IoTデバイスにダウンロードしてデプロイできるようにします。

画像分類器を作成したときは、 *Food* ドメインを使用しました。これは、食品画像を使ったトレーニングに最適化されたモデルのバージョンです。Custom Vision では、プロジェクトのドメインを変更し、トレーニングデータを使って新しいドメインで新しいモデルをトレーニングできます。Custom Vision がサポートするすべてのドメインで、標準モデルとコンパクトモデルを利用できます。

### タスク — Food の (コンパクト) ドメインを使ってモデルをトレーニングする

1. Custom Vision ポータルを開きます： [CustomVision.ai](https://customvision.ai) まだサインインしていない場合はサインインします。次に、 `fruit-quality-detector` プロジェクトを開きます。

1. を選択します。 <strong>設定</strong> ボタン (⚙ アイコン)

1. の <em>ドメイン</em> 一覧で、 *Food (コンパクト)*

1. 「 <em>エクスポート機能</em>, を開き *基本プラットフォーム (Tensorflow、CoreML、ONNX など)* が選択されていることを確認します。

1. 設定ページの下部で <strong>変更を保存</strong>.

1. モデルを再トレーニングするには <strong>トレーニング</strong> ボタンをクリックし、 <em>クイックトレーニング</em>.

### タスク - モデルをエクスポートする

モデルのトレーニングが完了したら、コンテナーとしてエクスポートする必要があります。

1. 「 <strong>パフォーマンス</strong> 」タブを選択し、コンパクト ドメインを使用してトレーニングした最新のイテレーションを見つけます。

1. 「 <strong>エクスポート</strong> 」ボタンを上部で選択します。

1. 「 **DockerFile**, 」を選択し、エッジデバイスに合ったバージョンを選びます。

    * Linux コンピューター、Windows コンピューター、または仮想マシンで IoT Edge を実行している場合は、 *Linux* バージョンを選択します。
    * Raspberry Pi で IoT Edge を実行している場合は、 *ARM (Raspberry Pi 3)* バージョンを選択します。

    > 🎓 Docker はコンテナーを管理するための最も一般的なツールの一つです。DockerFile は、コンテナーのセットアップ方法を記した一連の手順です。

1. 「 <strong>エクスポート</strong> 」を選択して Custom Vision に必要なファイルを作成させ、次に <strong>ダウンロード</strong> を選択して ZIP ファイルでダウンロードします。

1. ファイルをコンピューターに保存してから、フォルダーを解凍します。

## コンテナーをデプロイ用に準備する

![コンテナーはビルド後、コンテナーレジストリにプッシュされます。その後、IoT Edge を使ってコンテナーレジストリからエッジデバイスにデプロイされます。](../../../../../translated_images/ja/container-edge-flow.c246050dd60ceefd.webp)

モデルをダウンロードしたら、コンテナーにビルドしてから、コンテナーを保存できるオンラインの場所であるコンテナーレジストリにプッシュする必要があります。その後、IoT Edge はレジストリからコンテナーをダウンロードし、デバイスにプッシュできます。

![Azure Container Registry のロゴ](../../../../../translated_images/ja/azure-container-registry-logo.09494206991d4b29.webp)

このレッスンで使用するコンテナーレジストリは Azure Container Registry です。これは無料のサービスではないため、費用を抑えるために、作業が終わったら [プロジェクトをクリーンアップ](../../../clean-up.md) してください。

> 💁 Azure Container Registry の利用料金は、 [Azure Container Registry の料金ページ](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### タスク - Docker をインストールする

分類器をビルドしてデプロイするには、 [Docker](https://www.docker.com/).

これが必要なのは、IoT Edge をインストールしたデバイスとは別のデバイスでコンテナーをビルドする場合のみです。IoT Edge のインストール時に Docker もインストールされています。

1. IoT Edge デバイスとは別のデバイスで Docker コンテナーをビルドする場合は、 [Docker のインストールページ](https://www.docker.com/products/docker-desktop) にある Docker Desktop または Docker Engine のインストール手順に従ってください。インストール後、実行されていることを確認します。

### タスク - コンテナーレジストリリソースを作成する

1. ターミナルまたはコマンドプロンプトで次のコマンドを実行し、Azure Container Registry リソースを作成します。

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    を `<Container registry name>` コンテナーレジストリに使用する一意の名前に置き換えます。使用できるのは英字と数字のみです。 `fruitqualitydetector`を基に名前を決めてください。この名前はコンテナーレジストリにアクセスする URL の一部になるため、グローバルに一意である必要があります。

1. 次のコマンドで Azure Container Registry にログインします。

    ```sh
    az acr login --name <Container registry name>
    ```

    を `<Container registry name>` コンテナーレジストリに使用した名前に置き換えます。

1. 次のコマンドでコンテナーレジストリを管理者モードに設定し、パスワードを生成できるようにします。

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    を `<Container registry name>` コンテナーレジストリに使用した名前に置き換えます。

1. 次のコマンドでコンテナーレジストリのパスワードを生成します。

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    を `<Container registry name>` コンテナーレジストリに使用した名前に置き換えます。

    Take a copy of the value of `PASSWORD`, as you will need this later.

### タスク - コンテナーをビルドする

Custom Vision からダウンロードしたものは、コンテナーのビルド方法を記した DockerFile と、カスタム ビジョン モデルをホストするためにコンテナー内で実行されるアプリケーションコード、およびモデルを呼び出す REST API です。Docker を使って DockerFile からタグ付きコンテナーをビルドし、コンテナーレジストリにプッシュできます。

> 🎓 コンテナーには、名前とバージョンを定義するタグが付けられます。コンテナーを更新する場合は、同じタグを使いながら、より新しいバージョンでビルドできます。

1. ターミナルまたはコマンドプロンプトを開き、Custom Vision からダウンロードして解凍したモデルの場所に移動します。

1. 次のコマンドを実行して、イメージをビルドしてタグ付けします。

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    を `<platform>` このコンテナーを実行するプラットフォームに置き換えます。Raspberry Pi で IoT Edge を実行している場合は、これを `linux/armhf`に設定し、それ以外の場合は `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### タスク - コンテナーをコンテナーレジストリにプッシュする

1. 次のコマンドを使用して、コンテナーをコンテナーレジストリにプッシュします。

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    を `<Container registry name>` コンテナーレジストリに使用した名前に置き換えます。

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. プッシュを確認するには、次のコマンドでレジストリ内のコンテナーを一覧表示します。

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    を `<Container registry name>` コンテナーレジストリに使用した名前に置き換えます。

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    出力に分類器が表示されます。

## コンテナーをデプロイする

これでコンテナーを IoT Edge デバイスにデプロイできます。デプロイするには、デプロイメント マニフェストを定義する必要があります。これは、エッジデバイスにデプロイするモジュールを一覧にした JSON ドキュメントです。

### タスク - デプロイメント マニフェストを作成する

1. という名前の新しいファイルを `deployment.json` コンピューター上の任意の場所に作成します。

1. 次の内容をこのファイルに追加します。

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 このファイルは、 [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) フォルダーにあります。

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. デプロイメント マニフェストがあるフォルダーから、次のコマンドを実行します。

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    を `<hub_name>` IoT Hub の名前に置き換えます。

    The image classifier module will be deployed to your edge device.

### タスク - 分類器が実行中であることを確認する

1. IoT Edge デバイスに接続します。

    * IoT Edge の実行に Raspberry Pi を使用している場合は、ターミナルから SSH で接続するか、VS Code のリモート SSH セッション経由で接続します。
    * Windows 上の Linux コンテナーで IoT Edge を実行している場合は、 [構成が正常に完了したことを確認するガイド](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) の手順に従って IoT Edge デバイスに接続します。
    * 仮想マシンで IoT Edge を実行している場合は、 `adminUsername` と `password` を使用して SSH 接続できます。これらは VM の作成時に設定したもので、IP アドレスまたは DNS 名も使用します。

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        または:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        プロンプトが表示されたら、パスワードを入力します。

1. 接続したら、次のコマンドを実行して IoT Edge モジュールの一覧を取得します。

    ```sh
    iotedge list
    ```

    > 💁 このコマンドの実行には `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. 次のコマンドで Image classifier モジュールのログを確認します。

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 このコマンドの実行には `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### タスク - 画像分類器をテストする

1. IoT Edge エージェントを実行しているコンピューターの IP アドレスまたはホスト名を使い、CURL で画像分類器をテストできます。IP アドレスを確認します。

    * IoT Edge を実行しているのと同じコンピューター上にいる場合は、ホスト名として `localhost` を使用できます。
    * VM を使用している場合は、VM の IP アドレスまたは DNS 名を使用できます。
    * それ以外の場合は、IoT Edge を実行しているコンピューターの IP アドレスを取得できます。
      * Windows 10 では、 [IP アドレスの確認ガイド](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS では、 [Mac で IP アドレスを確認する方法のガイド](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linux では、 [Linux で IP アドレスを確認する方法のガイド](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. 次の curl コマンドを実行すると、ローカルファイルを使ってコンテナーをテストできます。

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    を `<IP address or name>` IoT Edge を実行しているコンピューターの IP アドレスまたはホスト名に置き換えます。 `<file_Name>` をテストするファイルの名前に置き換えます。

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 ここでは予測キーを指定する必要はありません。Azure リソースを使用していないためです。代わりに、パブリック エンドポイントと API キーに頼るのではなく、内部のセキュリティ要件に基づいて内部ネットワーク上でセキュリティを構成します。

## IoT Edge デバイスを使用する

Image Classifier が IoT Edge デバイスにデプロイされたので、IoT デバイスから使用できます。

### タスク - IoT Edge デバイスを使用する

該当するガイドに従って、IoT Edge 分類器で画像を分類します。

* [Arduino - Wio Terminal](wio-terminal.md)
* [シングルボード コンピューター - Raspberry Pi/仮想 IoT デバイス](single-board-computer.md)

### モデルの再トレーニング

IoT Edge で画像分類器を実行する際の欠点の一つは、Custom Vision プロジェクトに接続されていないことです。Custom Vision の <strong>予測</strong> タブを確認しても、エッジベースの分類器で分類された画像は表示されません。

これは想定どおりの動作です。画像は分類のためにクラウドに送信されないため、クラウドでは利用できません。IoT Edge を使用する利点の一つはプライバシーです。画像がネットワークの外に出ることはありません。また、オフラインでも動作できるため、デバイスがインターネットに接続されていないときに画像をアップロードする必要もありません。欠点は、モデルの改善です。画像分類器を改善して再トレーニングするため、画像を手動で再分類できるように保存する別の方法を実装する必要があります。

✅ 分類器を再トレーニングするために、画像をアップロードする方法を考えてみましょう。

---

## 🚀 チャレンジ

エッジデバイスで AI モデルを実行すると、ネットワークを経由する距離が短いため、クラウドより高速になる場合があります。一方、モデルを実行するハードウェアがクラウドほど高性能ではない場合は、遅くなることもあります。

処理時間を測定し、エッジデバイスへの呼び出しがクラウドへの呼び出しより速いか遅いかを比較してください。その違い、または違いがない理由を考えてみましょう。専用ハードウェアを使用してエッジ上で AI モデルをより高速に実行する方法を調べてください。

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## 復習と自主学習

* コンテナーについて詳しくは、 [Wikipedia の OS レベル仮想化のページ](https://wikipedia.org/wiki/OS-level_virtualization)
* エッジ コンピューティングについて、5G がエッジ コンピューティングの拡大にどう役立つかを中心に、 [NetworkWorld の「エッジ コンピューティングとは何か、なぜ重要なのか」の記事](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* IoT Edge で AI サービスを実行する方法について詳しくは、 [Microsoft Channel9 の Learn Live エピソード「エッジ上の事前構築済み AI サービスで言語検出を行う Azure IoT Edge の使い方」](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## 課題

[エッジで他のサービスを実行する](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->