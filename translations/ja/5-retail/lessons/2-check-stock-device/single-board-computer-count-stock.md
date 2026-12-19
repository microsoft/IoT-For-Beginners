# IoT デバイスから在庫数を数える - 仮想 IoT ハードウェアと Raspberry Pi

予測結果とそのバウンディングボックスを組み合わせると、画像内の在庫数を数えられます

## バウンディングボックスを表示する

デバッグに役立つ手順として、バウンディングボックスを表示するだけでなく、画像を撮影したときにディスクに保存された画像上に描画することもできます。

### タスク - バウンディングボックスを表示する

1. 必ず `stock-counter` プロジェクトを VS Code で開き、仮想 IoT デバイスを使用している場合は仮想環境を有効にしてください。

1. 次のように `print` 文を `for` ループ内で変更して、バウンディングボックスをコンソールに表示します。

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. カメラを棚の在庫に向けてアプリを実行します。バウンディングボックスがコンソールに表示されます。左、上、幅、高さの値は 0～1 の範囲です。

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### タスク - 画像にバウンディングボックスを描画する

1. Pip パッケージの [Pillow](https://pypi.org/project/Pillow/) を使うと画像に描画できます。次のコマンドでインストールしてください。

    ```sh
    pip3 install pillow
    ```

    仮想 IoT デバイスを使用している場合は、有効化した仮想環境内でこのコマンドを実行してください。

1. 次のインポート文を `app.py` ファイルの先頭に追加します。

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    これにより、画像を編集するために必要なコードがインポートされます。

1. 次のコードを `app.py` ファイルの末尾に追加します。

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    このコードは、先ほど保存した画像を開いて編集します。次に予測結果をループ処理してバウンディングボックスを取得し、ボックスの値（0～1）を使って右下の座標を計算します。その後、画像の該当する寸法を掛けて、画像上の座標に変換します。たとえば、幅 600 ピクセルの画像で左の値が 0.5 の場合、300 に変換されます。 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. カメラを棚の在庫に向けてアプリを実行します。VS Code のエクスプローラーに `image.jpg` ファイルが表示され、それを選択するとバウンディングボックスを確認できます。

    ![各缶の周囲にバウンディングボックスが描画されたトマトペーストの缶 4 個](../../../../../translated_images/ja/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## 在庫数を数える

上の画像では、バウンディングボックスがわずかに重なっています。この重なりがずっと大きい場合、複数のバウンディングボックスが同じ物体を示している可能性があります。物体を正しく数えるには、大きく重なっているボックスを無視する必要があります。

### タスク - 重なりを無視して在庫数を数える

1. Pip パッケージの [Shapely](https://pypi.org/project/Shapely/) を使うと交差部分を計算できます。Raspberry Pi を使用する場合は、最初にライブラリの依存関係をインストールする必要があります。

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip パッケージをインストールします。

    ```sh
    pip3 install shapely
    ```

    仮想 IoT デバイスを使用している場合は、有効化した仮想環境内でこのコマンドを実行してください。

1. 次のインポート文を `app.py` ファイルの先頭に追加します。

    ```python
    from shapely.geometry import Polygon
    ```

    これにより、重なりを計算するためのポリゴンを作成するコードがインポートされます。

1. バウンディングボックスを描画するコードの前に、次のコードを追加します。

    ```python
    overlap_threshold = 0.20
    ```

    これにより、バウンディングボックスが同じ物体と見なされるまでに許容される重なりの割合を定義します。0.20 は 20% の重なりを表します。

1. Shapely を使って重なりを計算するには、バウンディングボックスを Shapely のポリゴンに変換する必要があります。次の関数を追加して変換します。

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    これにより、予測結果のバウンディングボックスを使ってポリゴンを作成します。

1. 重なった物体を取り除くには、すべてのバウンディングボックスを比較し、予測結果のペアのいずれかで重なりがしきい値を超えていたら、予測結果の一方を削除します。すべての予測結果を比較するには、予測結果 1 を 2、3、4 などと比較し、次に 2 を 3、4 などと比較します。次のコードでこれを行います。

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    重なりは Shapely の `Polygon.intersection` メソッドを使って計算します。このメソッドは、重なり部分を表すポリゴンを返します。次に、このポリゴンから面積を計算します。この重なりのしきい値は絶対値ではなく、バウンディングボックスに対する割合である必要があります。そのため、最も小さいバウンディングボックスを見つけ、重なりのしきい値を使って、重なりの割合がそのボックスに対するしきい値を超えない面積を算出します。重なりがこれを超えると、予測結果は削除対象としてマークされます。

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. カメラを棚の在庫に向けてアプリを実行します。出力には、しきい値を超える重なりのないバウンディングボックスの数が表示されます。 `overlap_threshold` の値を調整して、予測結果が無視される様子を確認してください。

> このコードは [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) または [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) フォルダーにあります。

😀 在庫カウンタープログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->