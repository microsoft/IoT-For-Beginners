# 果物の品質検出器をトレーニングする

![このレッスンの概要を描いたスケッチノート](../../../../../translated_images/ja/lesson-15.843d21afdc6fb2bb.webp)

> スケッチノート作成： [Nitya Narasimhan](https://github.com/nitya)。画像をクリックすると拡大表示されます。

この動画では、このレッスンで取り上げるサービスである Azure Custom Vision サービスの概要を説明します。

[![Custom Vision – 機械学習を簡単に | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 上の画像をクリックして動画を視聴してください

## 講義前の小テスト

[講義前の小テスト](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## はじめに

近年、人工知能 (AI) と機械学習 (ML) の発展により、今日の開発者は幅広い機能を利用できるようになりました。ML モデルは、未熟な果物など、画像に写ったさまざまなものを認識するようにトレーニングできます。こうした機能は IoT デバイスで活用し、収穫時や工場・倉庫での加工時に農産物を選別するのに役立てることができます。

このレッスンでは、画像分類、つまり ML モデルを使って異なるものが写った画像を見分ける方法について学びます。画像分類器をトレーニングして、食べ頃の果物と、未熟すぎるもの、熟しすぎたもの、傷んだもの、腐ったものを見分ける方法を学びます。

このレッスンでは、次の内容を扱います。

* [AI と ML を使った食品の選別](#using-ai-and-ml-to-sort-food)
* [機械学習による画像分類](#image-classification-via-machine-learning)
* [画像分類器をトレーニングする](#train-an-image-classifier)
* [画像分類器をテストする](#test-your-image-classifier)
* [画像分類器を再トレーニングする](#retrain-your-image-classifier)

## AI と ML を使った食品の選別

世界の人口を養うのは大変です。特に、誰もが手頃な価格で食料を入手できるようにするのは容易ではありません。最大のコストの一つは人件費であるため、農家は人件費を削減するために、自動化や IoT などのツールをますます活用するようになっています。手作業での収穫は多くの労力を要し、 (重労働になることも多く)、特に豊かな国々では機械に置き換えられつつあります。機械を使った収穫にはコスト削減という利点がありますが、収穫と同時に食品を選別できないという欠点もあります。

作物はすべて均一に熟すわけではありません。たとえば、トマトの大半が収穫時期を迎えていても、つるにはまだ青い実が残っていることがあります。早く収穫するのは無駄ですが、農家にとっては機械で一度にすべてを収穫し、未熟な農産物を後で廃棄する方が、安く簡単です。

✅ 近くの農場や庭で育っているもの、またはお店にある果物や野菜を見てみましょう。どれも同じ熟し具合ですか？それとも違いがありますか？

自動収穫の普及に伴い、農産物の選別は収穫時から工場で行われるようになりました。食品は長いベルトコンベヤーで運ばれ、作業員が農産物を見て回り、求められる品質基準を満たさないものを取り除いていました。機械のおかげで収穫コストは下がりましたが、食品を手作業で選別するコストは依然としてかかっていました。

![赤いトマトが検出されると、そのまま選別工程を進みます。青いトマトが検出されると、レバーで押し出されて廃棄箱に入ります](../../../../../translated_images/ja/optical-tomato-sorting.61aa134bdda4e5b1.webp)

次の進化では、収穫機に組み込むか加工工場に設置する機械を使って選別するようになりました。こうした初期の機械は光学センサーで色を検出し、アクチュエーターを制御して、レバーや空気噴射で青いトマトを廃棄箱に押し出し、赤いトマトはベルトコンベヤーのネットワークに沿って進ませていました。

この動画では、トマトがあるベルトコンベヤーから別のベルトコンベヤーに落ちる際に、青いトマトが検出され、レバーで押し出されて箱に入れられます。

✅ こうした光学センサーが正しく動作するには、工場や畑にどのような条件が必要でしょうか？

こうした選別機械の最新の進化では、AI と ML を活用し、良い農産物と悪い農産物を見分けるようにトレーニングしたモデルを使います。青いトマトと赤いトマトのような明らかな色の違いだけでなく、病気や傷を示す微妙な見た目の違いも判別できます。

## 機械学習による画像分類

従来のプログラミングでは、データにアルゴリズムを適用して出力を得ます。たとえば、前回のプロジェクトでは GPS 座標とジオフェンスを入力し、Azure Maps が提供するアルゴリズムを適用して、地点がジオフェンスの内側か外側かという結果を得ました。より多くのデータを入力すれば、より多くの出力が得られます。

![従来の開発では入力とアルゴリズムから出力を得ます。機械学習では入力データと出力データを使ってモデルをトレーニングし、このモデルに新しい入力データを与えて新たな出力を生成できます](../../../../../translated_images/ja/traditional-vs-ml.5c20c169621fa539.webp)

機械学習ではこれを逆に考えます。まずデータと既知の出力を用意し、機械学習アルゴリズムにデータから学習させます。その後、この学習済みアルゴリズムを <em>機械学習モデル</em> または <em>モデル</em>, と呼び、新しいデータを入力して新たな出力を得ることができます。

> 🎓 機械学習アルゴリズムがデータから学習するプロセスを <em>トレーニング</em>. と呼びます。入力データと既知の出力は <em>トレーニングデータ</em>.

たとえば、未熟なバナナの画像を何百万枚もモデルに入力用のトレーニングデータとして与え、トレーニング時の出力を `unripe`に設定します。また、熟したバナナの画像を何百万枚もトレーニングデータとして与え、出力を `ripe`に設定します。ML アルゴリズムは、このデータに基づいてモデルを作成します。次に、このモデルにバナナの新しい画像を与えると、その画像のバナナが熟しているか未熟かを予測します。

> 🎓 ML モデルの結果は <em>予測</em>

![バナナ2本。熟したバナナは熟している確率が99.7%、未熟である確率が0.3%と予測され、未熟なバナナは熟している確率が1.4%、未熟である確率が98.6%と予測されている](../../../../../translated_images/ja/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML モデルは二者択一の答えを出すのではなく、確率を提示します。たとえば、バナナの画像をモデルに与えると、 `ripe` の確率で熟している、 `unripe` の確率で未熟であると予測する場合があります。コードで最も確率の高い予測を選び、そのバナナは熟していると判断します。

このような画像の検出に使う ML モデルは <em>画像分類器</em> と呼ばれます。ラベル付き画像を与えて学習させると、そのラベルに基づいて新しい画像を分類します。

> 💁 これは大幅に簡略化した説明です。教師なし学習のように、ラベル付きの出力を必ずしも必要としないモデルのトレーニング方法も数多くあります。ML についてさらに学びたい場合は、 [機械学習に関する24レッスンのカリキュラム「ML for beginners」](https://aka.ms/ML-beginners).

## 画像分類器をトレーニングする

画像分類器を適切にトレーニングするには、何百万枚もの画像が必要です。しかし、さまざまな画像を何百万枚、あるいは何十億枚も使って画像分類器をトレーニングすれば、その分類器を再利用し、少数の画像で再トレーニングして優れた結果を得ることができます。これは、 <em>転移学習</em>.

> 🎓 転移学習とは、既存の ML モデルから得た学習内容を、新しいデータに基づく新しいモデルに引き継ぐことです。

画像分類器は幅広い画像で一度トレーニングすると、形、色、パターンの認識に優れた内部表現を持ちます。転移学習では、画像の部分を認識するためにすでに学習した内容をモデルに活用させ、それを新しい画像の認識に役立てます。

![形を認識できれば、それらをさまざまに組み合わせて、船や猫を表現できます](../../../../../translated_images/ja/shapes-to-images.1a309f0ea88dd66f.webp)

これは子ども向けの形の絵本に似ています。半円、長方形、三角形を認識できるようになると、形の組み合わせによってヨットや猫を見分けられるようになります。画像分類器は形を認識し、転移学習によって、どの組み合わせが船や猫、あるいは熟したバナナを表すのかを学習します。

モデルのトレーニングを支援し、その後ウェブ API 経由で利用できるクラウドベースのサービスなど、これを実現するさまざまなツールがあります。

> 💁 こうしたモデルのトレーニングには、多くのコンピューター処理能力が必要です。通常はグラフィックス処理装置（GPU）を利用します。Xbox のゲームを素晴らしい映像で楽しめるのと同じ専用ハードウェアを、機械学習モデルのトレーニングにも使用できます。クラウドを利用すれば、GPU を搭載した高性能コンピューターを必要な期間だけ借りて、必要な処理能力を利用できます。

## Custom Vision

Custom Vision は、画像分類器をトレーニングするためのクラウドベースのツールです。少数の画像だけで分類器をトレーニングできます。ウェブポータル、ウェブ API、または SDK から画像をアップロードし、各画像にその画像の分類を示す <em>タグ</em> を付けます。その後、モデルをトレーニングし、テストして性能を確認します。モデルに満足したら、そのバージョンを公開し、ウェブ API または SDK 経由でアクセスできるようにします。

![Azure Custom Vision のロゴ](../../../../../translated_images/ja/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Custom Vision モデルは分類ごとにわずか5枚の画像でもトレーニングできますが、枚数が多いほど効果的です。少なくとも30枚の画像を使うと、より良い結果が得られます。

Custom Vision は、Microsoft の Cognitive Services と呼ばれる一連の AI ツールの一部です。これらの AI ツールは、トレーニングなしでも、少量のトレーニングを行っても利用できます。音声認識や翻訳、言語理解、画像分析などの機能が含まれています。これらは Azure のサービスとして無料利用枠で提供されています。

> 💁 無料利用枠で、モデルの作成やトレーニング、開発作業での利用には十分対応できます。無料利用枠の制限については、 [Microsoft Docs の「Custom Vision の制限とクォータ」ページ](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### タスク - Cognitive Services リソースを作成する

Custom Vision を使うには、まず Azure CLI を使って Azure に2つの Cognitive Services リソースを作成します。1つは Custom Vision のトレーニング用、もう1つは Custom Vision の予測用です。

1. このプロジェクト用のリソース グループを作成し、名前を `fruit-quality-detector`

1. 次のコマンドを使って、無料の Custom Vision トレーニング リソースを作成します。

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    次の値を `<location>` リソース グループの作成時に使用した場所に置き換えます。

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 すでにいずれかの Cognitive Services の無料アカウントをお持ちの場合は、 `S0` sku を使用してください。

1. 次のコマンドを使って、無料の Custom Vision 予測リソースを作成します。

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    次の値を `<location>` リソース グループの作成時に使用した場所に置き換えます。

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### タスク - 画像分類器プロジェクトを作成する

1. Custom Vision ポータルを次のサイトで開きます。 [CustomVision.ai](https://customvision.ai)にアクセスし、Azure アカウントに使用した Microsoft アカウントでサインインします。

1. Microsoft Docs のクイックスタート「分類器を作成する」の [「新しいプロジェクトを作成する」セクション](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) に従って、新しい Custom Vision プロジェクトを作成します。ユーザー インターフェイスは変更される場合があるため、これらのドキュメントが常に最新の参考資料となります。

    プロジェクト名を `fruit-quality-detector`.

    プロジェクトを作成する際は、必ず先ほど作成した `fruit-quality-detector-training` リソースを使用してください。 *Classification* プロジェクトの種類、 *Multiclass* 分類の種類、 *Food* ドメインを選択します。

    ![プロジェクト名が fruit-quality-detector、説明なし、リソースが fruit-quality-detector-training、プロジェクトの種類が classification、分類の種類が multi class、ドメインが food に設定された Custom Vision プロジェクトの設定](../../../../../translated_images/ja/custom-vision-create-project.cf46325b92d8b131.webp)

✅ 少し時間を取って、画像分類器の Custom Vision UI を確認してみましょう。

### タスク - 画像分類器プロジェクトをトレーニングする

画像分類器をトレーニングするには、良質・低品質のラベルを付ける果物の画像が複数必要です。たとえば、熟したバナナと熟しすぎたバナナの画像を用意します。

> 💁 これらの分類器は何でも画像分類できるため、品質の異なる果物が手元にない場合は、種類の異なる果物や、猫と犬を使うこともできます!

理想的には、各画像には果物だけが写っており、背景が統一されているか、背景に幅広いバリエーションがあるのが望ましいです。背景に、熟した果物と未熟な果物を区別する手がかりとなるものが写らないようにしてください。

> 💁 特定の背景や、分類対象と関係のない特定の物がタグごとに写らないようにすることが重要です。そうしないと、分類器は背景だけを基準に分類する可能性があります。通常のほくろとがん性のほくろを使ってトレーニングした皮膚がん分類器がありましたが、がん性のほくろの画像にはすべて、大きさを測るための定規が写っていました。その結果、分類器はがん性のほくろではなく、画像に定規が写っているかどうかをほぼ100%の精度で判定していたことが分かりました。

画像分類器は非常に低い解像度で動作します。たとえば、Custom Visionではトレーニング用と予測用の画像として最大10240x10240の画像を使用できますが、モデルのトレーニングと実行には227x227の画像が使われます。大きな画像はこのサイズに縮小されるため、分類対象が画像の大部分を占めるようにしてください。そうしないと、分類器が使用する縮小画像では小さくなりすぎる可能性があります。

1. 分類器用の画像を集めます。分類器のトレーニングには各ラベルにつき少なくとも5枚必要ですが、多いほどよいでしょう。また、分類器のテスト用に追加の画像も数枚必要です。これらはすべて、同じ対象を写した別々の画像にしてください。たとえば、次のようにします。

    * 熟したバナナを2本用意し、それぞれをいくつかの異なる角度から撮影します。少なくとも7枚撮影してください (トレーニング用に5枚、テスト用に2枚)ですが、理想的にはもっと多く用意してください。

        ![2本の異なるバナナの写真](../../../../../translated_images/ja/banana-training-images.530eb203346d73bc.webp)

    * 同じ手順を、熟していないバナナ2本でも繰り返します

    トレーニング用画像は少なくとも10枚（熟したバナナ5枚以上、熟していないバナナ5枚以上）、テスト用画像は4枚（熟したもの2枚、熟していないもの2枚）用意してください。画像はpngまたはjpeg形式で、サイズは6MB未満にしてください。たとえばiPhoneで撮影した画像は高解像度のHEIC画像になっていることがあるため、変換して、場合によっては縮小する必要があります。画像は多いほどよく、熟したものと熟していないものの枚数は同程度にしてください。

    熟した果物と熟していない果物の両方がない場合は、別の種類の果物を使うか、手元にある2種類の物を使うことができます。また、熟したバナナと熟していないバナナのサンプル画像が [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) フォルダーにありますので、使用することもできます。

1. Microsoft Docsの「分類器の構築」クイックスタートにある [画像のアップロードとタグ付けのセクション](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) に従って、トレーニング用画像をアップロードします。熟した果物には `ripe`、熟していない果物には `unripe`.

    ![熟したバナナと熟していないバナナの写真をアップロードする画面](../../../../../translated_images/ja/image-upload-bananas.0751639f3815e0ec.webp)

1. Microsoft Docsの「分類器の構築」クイックスタートにある [分類器のトレーニングのセクション](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) に従って、アップロードした画像を使って画像分類器をトレーニングします。

    トレーニングの種類を選択するよう求められます。次の項目を選択してください： **クイック トレーニング**.

その後、分類器のトレーニングが始まります。完了まで数分かかります。

> 🍌 分類器のトレーニング中に果物を食べる場合は、まずテストに使う画像を十分に確保してください!

## 画像分類器をテストする

分類器のトレーニングが完了したら、新しい画像を渡して分類させ、テストできます。

### 課題 - 画像分類器をテストする

1. Microsoft Docsの [モデルのテストに関するドキュメント](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) に従って、画像分類器をテストします。先ほど作成したテスト用画像を使い、トレーニングに使用した画像は使わないでください。

    ![熟していないバナナが、熟していない確率98.9%、熟している確率1.1%と予測された例](../../../../../translated_images/ja/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. 使用できるテスト用画像をすべて試し、確率を確認してください。

## 画像分類器を再トレーニングする

分類器をテストしても、期待どおりの結果にならない場合があります。画像分類器は機械学習を使って画像に何が写っているかを予測します。これは、画像の特徴が特定のラベルに一致することを示す確率に基づいています。画像の中身を理解しているわけではなく、バナナとは何か、バナナとボートを区別する特徴は何かを理解しているわけでもありません。誤分類した画像を使って再トレーニングすると、分類器の性能を向上させることができます。

クイック テスト オプションを使って予測するたびに、画像と結果が保存されます。これらの画像を使ってモデルを再トレーニングできます。

### 課題 - 画像分類器を再トレーニングする

1. Microsoft Docsの [予測画像をトレーニングに使用する方法に関するドキュメント](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) に従って、各画像に正しいタグを付けてモデルを再トレーニングします。

1. モデルの再トレーニングが完了したら、新しい画像でテストします。

---

## 🚀 チャレンジ

バナナでトレーニングしたモデルにイチゴの画像や、膨らませたバナナのおもちゃの画像、バナナの着ぐるみを着た人の画像、さらにはシンプソンズのキャラクターのような黄色いキャラクターの画像を使うと、どうなると思いますか？

実際に試して、どのような予測になるか確認してみましょう。試す画像は、 [Bing画像検索](https://www.bing.com/images/trending).

## 講義後のクイズ

[講義後のクイズ](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## 復習と自主学習

<em> 分類器をトレーニングすると、作成されたモデルを評価する次の指標が表示されます： </em>適合率<em>, </em>再現率<em>, および </em>AP* これらの指標については、Microsoft Docsの「分類器の構築」クイックスタートにある [分類器の評価のセクション](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* また、分類器の改善方法について、Microsoft Docsの次のドキュメントで [Custom Visionモデルの改善方法](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## 課題

[複数の果物と野菜を分類するよう、分類器をトレーニングする](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->