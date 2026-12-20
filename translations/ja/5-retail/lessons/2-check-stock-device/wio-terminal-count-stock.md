# IoTデバイスから在庫数をカウントする - Wio Terminal

予測結果とそのバウンディングボックスを組み合わせることで、画像内の在庫数をカウントできます。

## 在庫数をカウントする

![各缶の周囲にバウンディングボックスが表示されたトマトペーストの缶4個](../../../../../translated_images/ja/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

上の画像では、バウンディングボックスがわずかに重なっています。この重なりがもっと大きい場合、バウンディングボックスは同じ物体を示している可能性があります。物体を正しくカウントするには、大きく重なっているボックスを無視する必要があります。

### タスク - 重なりを無視して在庫数をカウントする

1. まだ開いていない場合は、お使いの `stock-counter` プロジェクトを開きます。

1. の上にある `processPredictions` 関数の上に、次のコードを追加します。

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    これは、バウンディングボックスが同じ物体とみなされるまでに許容される重なりの割合を定義します。0.20は20%の重なりを定義します。

1. この下、 `processPredictions` 関数の上に、2つの四角形の重なりを計算する次のコードを追加します。

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    このコードでは、 `Point` 画像上の点を格納するstructと、 `Rect` 左上と右下の座標を使って四角形を定義するstructを定義します。続いて、 `area` 左上と右下の座標から四角形の面積を計算する関数を定義します。

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. の下にある `overlappingArea` 関数の下で、バウンディングボックスを `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    に変換する関数を宣言します。

1. 物体検出器から予測結果を受け取り、バウンディングボックスを取り出して、その値を使って四角形を定義します。右辺は左辺に幅を加えて計算します。下辺は上辺に高さを加えて計算します。 `processPredictions` 予測結果同士を比較し、2つの予測結果の重なりがしきい値を超えた場合は、そのうちの1つを削除する必要があります。重なりのしきい値は割合なので、最小のバウンディングボックスのサイズに掛けて、画像全体に対する割合ではなく、バウンディングボックスに対する指定の割合を重なりが超えているか確認する必要があります。まず、

1. 関数の内容を削除します。 `processPredictions` 空になった

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    関数に次のコードを追加します。 `Rect` このコードは、重なっていない予測結果を格納するvectorを宣言します。続いて、すべての予測結果をループ処理し、

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. を作成します。

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    その後、次のコードを追加して、通過した予測結果の詳細をシリアルモニターに送信します。

1. このコードは、通過した予測結果をループ処理し、その詳細をシリアルモニターに出力します。

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    この下に、カウントしたアイテム数をシリアルモニターに出力するコードを追加します。

1. これをIoTサービスに送信して、在庫が少なくなったときに通知することもできます。 `overlap_threshold` コードをアップロードして実行します。カメラを棚の物体に向け、Cボタンを押します。

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> の値を調整して、予測結果が無視される様子を確認してみましょう。 [このコードは/code-count](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) wio-terminalフォルダーにあります。

😀 在庫カウントプログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->