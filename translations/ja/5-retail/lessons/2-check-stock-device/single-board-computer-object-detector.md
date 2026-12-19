# IoT デバイスからオブジェクト検出器を呼び出す - 仮想 IoT ハードウェアと Raspberry Pi

オブジェクト検出器を公開すると、IoT デバイスから使用できるようになります。

## 画像分類器プロジェクトをコピーする

在庫検出器の大部分は、前のレッスンで作成した画像分類器と同じです。

### タスク - 画像分類器プロジェクトをコピーする

1. 次の名前のフォルダーを作成します： `stock-counter` 仮想 IoT デバイスを使用している場合はコンピューター上に、Raspberry Pi を使用している場合は Raspberry Pi 上に作成します。仮想 IoT デバイスを使用する場合は、仮想環境を設定してください。

1. カメラのハードウェアをセットアップします。

    * Raspberry Pi を使用している場合は、PiCamera を取り付ける必要があります。また、たとえばケーブルを箱や缶にかけたり、両面テープでカメラを箱に固定したりして、カメラを一か所に固定するとよいでしょう。
    * 仮想 IoT デバイスを使用している場合は、CounterFit と CounterFit PyCamera shim をインストールする必要があります。静止画像を使用する場合は、オブジェクト検出器がまだ見たことのない画像をいくつか撮影してください。ウェブカメラを使用する場合は、検出対象の在庫が映るように配置してください。

1. 次の [製造プロジェクトのレッスン 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) の手順を再現して、カメラから画像をキャプチャします。

1. 次の [製造プロジェクトのレッスン 2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) の手順を再現して画像分類器を呼び出します。このコードの大部分は、オブジェクトの検出に再利用できます。

## 分類器から画像検出器にコードを変更する

画像の分類に使用したコードは、オブジェクトの検出に使用するコードと非常によく似ています。主な違いは、Custom Vision SDK で呼び出すメソッドと、その呼び出しの結果です。

### タスク - 分類器から画像検出器にコードを変更する

1. 画像を分類して予測結果を処理する次の 3 行のコードを削除します：

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    この 3 行を削除します。

1. 画像内のオブジェクトを検出するため、次のコードを追加します：

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    このコードは `detect_image` 予測器のメソッドを呼び出してオブジェクト検出器を実行します。次に、確率がしきい値を超える予測結果をすべて集め、コンソールに表示します。

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. このコードを実行すると画像が撮影され、オブジェクト検出器に送信されて、検出されたオブジェクトが表示されます。仮想 IoT デバイスを使用している場合は、CounterFit に適切な画像が設定されていること、またはウェブカメラが選択されていることを確認してください。Raspberry Pi を使用している場合は、カメラを棚の上のオブジェクトに向けてください。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 必要に応じて、 `threshold` を画像に適した値に調整してください。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ja/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 このコードは [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) または [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) フォルダーにあります。

😀 在庫カウンタープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->