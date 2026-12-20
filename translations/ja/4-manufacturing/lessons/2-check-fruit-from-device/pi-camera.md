# 画像を撮影する - Raspberry Pi

このレッスンでは、Raspberry Piにカメラセンサーを追加し、カメラから画像を読み取ります。

## ハードウェア

Raspberry Piにはカメラが必要です。

使用するカメラは [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)です。このカメラはRaspberry Piで動作するように設計されており、Pi専用のコネクターに接続します。

> 💁 このカメラは、 [Mobile Industry Processor Interface AllianceのプロトコルであるCamera Serial Interface](https://wikipedia.org/wiki/Camera_Serial_Interface)を使用します。これは画像を送信するための専用プロトコルです。

## カメラを接続する

リボンケーブルを使って、カメラをRaspberry Piに接続できます。

### タスク - カメラを接続する

![Raspberry Pi Camera](../../../../../translated_images/ja/pi-camera-module.4278753c31bd6e75.webp)

1. Piの電源を切ります。

1. カメラに付属のリボンケーブルをカメラに接続します。黒いプラスチック製のクリップをそっと引いて少し引き出し、ケーブルをソケットに差し込みます。このとき、青い面をレンズと反対側に向け、金属のピンが並んだ面をレンズ側に向けます。奥まで差し込んだら、黒いプラスチック製のクリップを元の位置に押し戻します。

    クリップを開いてケーブルを差し込む方法を示すアニメーションは、 [Raspberry Pi Getting Started with the Camera moduleのドキュメント](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![カメラモジュールに差し込まれたリボンケーブル](../../../../../translated_images/ja/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. PiからGrove Base Hatを取り外します。

1. リボンケーブルをGrove Base Hatのカメラ用スロットに通します。ケーブルの青い面が、次のように表示されたアナログポート側を向いていることを確認してください。 **A0**, **A1** など

    ![Grove Base Hatに通したリボンケーブル](../../../../../translated_images/ja/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. リボンケーブルをPiのカメラポートに差し込みます。もう一度、黒いプラスチック製のクリップを引き上げてケーブルを差し込み、クリップを押し戻します。ケーブルの青い面はUSBポートとイーサネットポート側を向けます。

    ![Piのカメラソケットに接続されたリボンケーブル](../../../../../translated_images/ja/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. Grove Base Hatを元に戻します

## カメラをプログラムする

これで、Raspberry Piをプログラムしてカメラを使えるようになりました。 [PiCamera](https://pypi.org/project/picamera/) Pythonライブラリを使用します。

### タスク - レガシーカメラモードを有効にする

残念ながら、Raspberry Pi OS Bullseyeのリリースに伴い、OSに付属するカメラソフトウェアが変更されたため、PiCameraはデフォルトでは動作しなくなりました。PiCamera2という代替ソフトウェアが開発中ですが、まだ使用できる状態ではありません。

当面は、PiCameraを動作させるためにPiをレガシーカメラモードに設定できます。また、カメラソケットもデフォルトでは無効になっていますが、レガシーカメラソフトウェアを有効にすると自動的に有効になります。

1. Piの電源を入れ、起動するまで待ちます。

1. Pi上で直接、またはRemote SSH拡張機能を使って接続し、VS Codeを起動します。

1. ターミナルから次のコマンドを実行します。

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    この操作でレガシーカメラソフトウェアを有効にする設定を切り替え、その設定を反映させるためにPiを再起動します。

1. Piが再起動するまで待ってから、VS Codeを再起動します。

### タスク - カメラをプログラムする

デバイスをプログラムします。

1. ターミナルから、 `pi` ユーザーのホームディレクトリにある `fruit-quality-detector`。このフォルダー内に、次の名前のファイルを作成します `app.py`.

1. このフォルダーをVS Codeで開きます。

1. カメラを操作するには、PiCamera Pythonライブラリを使用できます。次のコマンドで、このライブラリのPipパッケージをインストールします。

    ```sh
    pip3 install picamera
    ```

1. 次のコードを `app.py` ファイルに追加します。

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    このコードでは、必要なライブラリをいくつかインポートします。その中には `PiCamera` ライブラリも含まれます。

1. カメラを初期化するために、以下のコードを追加します。

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    このコードではPiCameraオブジェクトを作成し、解像度を640x480に設定します。より高い解像度にも対応していますが、 (最大3280x2464まで)、画像分類器が処理する画像ははるかに小さいサイズのため、 (227x227なので) より大きな画像を撮影して送信する必要はありません。

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/ja/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    カメラの起動には数秒かかるため、 `time.sleep(2)`

1. 画像をバイナリデータとしてキャプチャするために、以下のコードを追加します。

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    このコードでは、バイナリデータを保存するための `BytesIO` オブジェクトを作成します。画像はカメラからJPEGファイルとして読み込まれ、このオブジェクトに保存されます。このオブジェクトにはデータ内の位置を示す位置インジケーターがあり、必要に応じて末尾にデータを追加できるため、 `image.seek(0)` 行でこの位置を先頭に戻し、後からすべてのデータを読み取れるようにします。

1. この下に、画像をファイルに保存するためのコードを追加します。

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    このコードでは、書き込み用に `image.jpg` というファイルを開き、次に `BytesIO` オブジェクトからすべてのデータを読み取ってファイルに書き込みます。

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. カメラを何かに向けて、このコードを実行します。

1. 画像が撮影され、現在のフォルダーに `image.jpg` として保存されます。このファイルはVS Codeのエクスプローラーに表示されます。ファイルを選択して画像を表示します。回転が必要な場合は、 `camera.rotation = 0` 行を適宜変更して、もう一度撮影します。

> このコードは、 [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) フォルダーにあります。

😀 カメラプログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->