# IoT デバイスからオブジェクト検出器を呼び出す - Wio Terminal

オブジェクト検出器を公開すると、IoT デバイスから使用できるようになります。

## 画像分類器プロジェクトをコピーする

在庫検出器の大部分は、前のレッスンで作成した画像分類器と同じです。

### タスク - 画像分類器プロジェクトをコピーする

1. ArduCamをWio Terminalに接続する手順は、 [製造プロジェクトのレッスン2](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    カメラを1か所に固定するのもよいでしょう。たとえば、ケーブルを箱や缶に巻き付けたり、両面テープでカメラを箱に固定したりできます。

1. PlatformIOを使って新しいWio Terminalプロジェクトを作成し、プロジェクト名を `stock-counter`.

1. 次の手順を再現して [製造プロジェクトのレッスン2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) カメラから画像を撮影します。

1. 次の手順を再現して [製造プロジェクトのレッスン2](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) 画像分類器を呼び出します。このコードの大部分は、オブジェクト検出に再利用できます。

## 分類器から画像検出器にコードを変更する

画像の分類に使用したコードは、オブジェクト検出のコードと非常によく似ています。主な違いは、Custom Visionから取得した呼び出し先URLと、呼び出しの結果です。

### タスク - 分類器から画像検出器にコードを変更する

1. 次の include ディレクティブを `main.cpp` ファイルの先頭に追加します:

    ```cpp
    #include <vector>
    ```

1. 関数名を `classifyImage` に変更し、 `detectStock`関数名と `buttonPressed` 関数内での呼び出しの両方を変更します。

1. 次の `detectStock` 関数の上に、確率の低い検出結果を除外するためのしきい値を宣言します:

    ```cpp
    const float threshold = 0.3f;
    ```

    画像分類器はタグごとに1つの結果だけを返しますが、オブジェクト検出器は複数の結果を返すため、確率の低い結果は除外する必要があります。

1. 次の `detectStock` 関数の上に、予測結果を処理する関数を宣言します:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    この関数は予測結果のリストを受け取り、シリアルモニターに出力します。

1. 関数内で、 `detectStock` 予測結果を繰り返し処理する `for` ループの内容を次のように置き換えます:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    この処理では予測結果を繰り返し処理し、確率をしきい値と比較します。確率がしきい値を超えるすべての予測結果を `list` に追加し、 `processPredictions` 関数に渡します。

1. コードをアップロードして実行します。カメラを棚の商品に向けてCボタンを押すと、シリアルモニターに次のように出力されます:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 必要に応じて `threshold` 画像に適した値に調整してください。

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/ja/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 このコードは [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) フォルダーにあります。

😀 在庫カウンタープログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->