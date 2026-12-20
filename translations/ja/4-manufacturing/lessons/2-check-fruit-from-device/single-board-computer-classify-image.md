# 画像を分類する - 仮想 IoT ハードウェアと Raspberry Pi

このレッスンでは、カメラで撮影した画像を Custom Vision サービスに送信して分類します。

## 画像を Custom Vision に送信する

Custom Vision サービスには、画像の分類に使用できる Python SDK があります。

### タスク - 画像を Custom Vision に送信する

1. 次の `fruit-quality-detector` フォルダーを VS Code で開きます。仮想 IoT デバイスを使用している場合は、ターミナルで仮想環境が実行中であることを確認してください。

1. 画像を Custom Vision に送信するための Python SDK は、Pip パッケージとして提供されています。次のコマンドでインストールします：

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. 次の import 文を `app.py` ファイルの先頭に追加します：

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    これにより、Custom Vision ライブラリからいくつかのモジュールが読み込まれます。1つは予測キーで認証するためのもので、もう1つは Custom Vision を呼び出せる予測クライアントクラスを提供します。

1. 次のコードをファイルの末尾に追加します：

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    次の値を `<prediction_url>` このレッスンの前半でコピーした *予測 URL* ダイアログの URL に置き換えます。次に、 `<prediction key>` 同じダイアログからコピーした予測キーに置き換えます。

1. 次の予測 URL は、 *予測 URL* ダイアログで提供されたもので、REST エンドポイントを直接呼び出すときに使うよう設計されています。Python SDK では、URL の各部分を異なる場所で使用します。必要な部分を取り出すため、次のコードを追加します：

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    これにより URL が分割され、次のエンドポイント `https://<location>.api.cognitive.microsoft.com`、プロジェクト ID、公開済みイテレーションの名前が取り出されます。

1. 次のコードを使って、予測を実行する predictor オブジェクトを作成します：

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    次の `prediction_credentials` で予測キーをラップします。これらを使って、エンドポイントを指す予測クライアントオブジェクトを作成します。

1. 次のコードを使って、画像を Custom Vision に送信します：

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    これにより、画像の読み取り位置を先頭に戻してから、予測クライアントに送信します。

1. 最後に、次のコードを使って結果を表示します：

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    これにより、返されたすべての予測をループ処理して、ターミナルに表示します。返される確率は 0～1 の浮動小数点数で、0 はタグに一致する確率が 0%、1 は 100% であることを示します。

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. カメラを果物に向けるか、適切な画像セットを用意するか、仮想 IoT ハードウェアを使用している場合はウェブカメラに果物を映して、コードを実行します。コンソールに次のような出力が表示されます：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    撮影された画像と、Custom Vision の <strong>予測</strong> タブに表示されるこれらの値を確認できます。

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ja/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> このコードは [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) または [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) フォルダーにあります。

😀 果物の品質分類プログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->