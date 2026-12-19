# 画像をキャプチャする - Virtual IoT Hardware

このレッスンのパートでは、仮想IoTデバイスにカメラセンサーを追加し、画像を読み取ります。

## ハードウェア

仮想IoTデバイスでは、ファイルまたはWebカメラからの画像を送信するシミュレートされたカメラを使用します。

### CounterFitにカメラを追加する

仮想カメラを使用するには、CounterFitアプリにカメラを追加する必要があります

#### タスク - CounterFitにカメラを追加する

CounterFitアプリにカメラを追加します。

1. コンピューター上の、という名前のフォルダーに新しいPythonアプリを作成します `fruit-quality-detector` という名前のファイルを1つだけ含めます `app.py` Python仮想環境を作成し、CounterFitのpipパッケージを追加します。

    > ⚠️ 必要に応じて、 [レッスン1のCounterFit Pythonプロジェクトの作成とセットアップに関する手順を参照してください](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. センサーの一部をシミュレートしてカメラセンサーと通信するCounterFit shimをインストールするため、追加のPipパッケージをインストールします [Picamera Pipパッケージ](https://pypi.org/project/picamera/)。仮想環境を有効にした状態で、ターミナルからインストールしてください。

    ```sh
    pip install counterfit-shims-picamera
    ```

1. CounterFit Webアプリが実行中であることを確認します

1. カメラを作成します:

    1. の中で <em>センサーを作成</em> ボックスを、 <em>センサー</em> ペインで開き、 <em>センサータイプ</em> ボックスから <em>カメラ</em>.

    1. を設定します <em>名前</em> を次のように設定します `Picamera`

    1. を選択します <strong>追加</strong> ボタンをクリックしてカメラを作成します

    ![カメラの設定](../../../../../translated_images/ja/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    カメラが作成され、センサー一覧に表示されます。

    ![作成されたカメラ](../../../../../translated_images/ja/counterfit-camera.001ec52194c8ee5d.webp)

## カメラをプログラムする

これで、仮想IoTデバイスをプログラムして仮想カメラを使用できます。

### タスク - カメラをプログラムする

デバイスをプログラムします。

1. が `fruit-quality-detector` VS Codeで開いていることを確認します

1. を開きます `app.py` ファイル

1. アプリをCounterFitに接続するため、次のコードを先頭に追加します: `app.py` 次のコードを追加します:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. 次のコードを `app.py` ファイルに追加します:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    このコードは、必要なライブラリをいくつかインポートします。その中には `PiCamera` クラスも含まれます。これは counterfit_shims_picamera ライブラリに含まれています。

1. カメラを初期化するため、次のコードをその下に追加します:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    このコードはPiCameraオブジェクトを作成し、解像度を640x480に設定します。より高い解像度にも対応していますが、画像分類器が扱う画像ははるかに小さいため (227x227) 大きな画像をキャプチャして送信する必要はありません。

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. 画像をバイナリデータとしてキャプチャするため、次のコードをその下に追加します:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    このコードは、 `BytesIO` バイナリデータを格納するオブジェクトを作成します。画像はカメラからJPEGファイルとして読み取られ、このオブジェクトに格納されます。このオブジェクトには、データ内の現在位置を示す位置インジケーターがあります。必要に応じて末尾にデータを追加できるようにするため、 `image.seek(0)` 行で位置を先頭に戻し、後でデータ全体を読み取れるようにします。

1. その下に、画像をファイルに保存するため、次のコードを追加します:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    このコードは、 `image.jpg` という名前のファイルを書き込み用に開き、 `BytesIO` オブジェクトからすべてのデータを読み取って、ファイルに書き込みます。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. CounterFitのカメラがキャプチャする画像を設定します。 <em>ソース</em> を <em>ファイル</em>, に設定して画像ファイルをアップロードするか、 <em>ソース</em> を *Webカメラ*, に設定すると、Webカメラから画像がキャプチャされます。画像を選択するかWebカメラを選択した後、 <strong>設定</strong> ボタンを選択してください。

    ![画像ソースにファイルを設定し、Webカメラには人物がバナナを持っている様子がプレビュー表示されているCounterFit](../../../../../translated_images/ja/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. 画像がキャプチャされ、現在のフォルダーに `image.jpg` として保存されます。このファイルはVS Codeのエクスプローラーで確認できます。ファイルを選択すると画像を表示できます。回転が必要な場合は、 `camera.rotation = 0` 行を適宜更新して、もう一度撮影してください。

> 💁 このコードは [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) フォルダーにあります。

😀 カメラのプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->