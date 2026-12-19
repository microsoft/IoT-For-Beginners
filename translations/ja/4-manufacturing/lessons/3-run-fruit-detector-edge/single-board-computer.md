# IoT Edge ベースの画像分類器を使用して画像を分類する - Virtual IoT Hardware and Raspberry Pi

このレッスンでは、IoT Edge デバイス上で実行されている画像分類器を使用します。

## IoT Edge 分類器を使用する

IoT デバイスは、IoT Edge 画像分類器を使用するようにリダイレクトできます。画像分類器の URL は `http://<IP address or name>/image`です。 `<IP address or name>` これを、IoT Edge を実行しているコンピューターの IP アドレスまたはホスト名に置き換えてください。

Custom Vision 用の Python ライブラリは、クラウドでホストされているモデルでのみ動作し、IoT Edge でホストされているモデルでは動作しません。そのため、REST API を使用して分類器を呼び出す必要があります。

### タスク - IoT Edge 分類器を使用する

1. 開きます `fruit-quality-detector` まだ開いていない場合は、VS Code でプロジェクトを開きます。仮想 IoT デバイスを使用している場合は、仮想環境が有効になっていることを確認してください。

1. 開きます `app.py` ファイルを開き、次のインポート文を削除します： `azure.cognitiveservices.vision.customvision.prediction` および `msrest.authentication`.

1. ファイルの先頭に次のインポート文を追加します：

    ```python
    import requests
    ```

1. 画像がファイルに保存された後のコードをすべて削除します。削除する範囲は `image_file.write(image.read())` からファイルの末尾までです。

1. ファイルの末尾に次のコードを追加します：

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    置き換えます `<URL>` 分類器の URL に置き換えてください。

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. カメラを果物、適切な画像セット、または仮想 IoT ハードウェアを使用している場合はウェブカメラに映る果物に向けて、コードを実行します。コンソールに次の出力が表示されます：

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 このコードは [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) または [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) フォルダーにあります。

😀 果物品質分類プログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->