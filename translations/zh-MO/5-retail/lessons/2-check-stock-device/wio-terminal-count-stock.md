# 從 IoT 裝置統計庫存 - Wio Terminal

結合預測結果及其邊界框，可用來統計影像中的庫存。

## 統計庫存

![4 罐番茄膏，每罐周圍都有邊界框](../../../../../translated_images/zh-MO/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

在上方的影像中，邊界框稍有重疊。如果重疊範圍大得多，邊界框便可能表示同一個物件。要正確統計物件，你需要忽略重疊範圍較大的邊界框。

### 任務 - 統計庫存並忽略重疊

1. 開啟你的 `stock-counter` 專案（如果尚未開啟）。

1. 在 `processPredictions` 函式上方加入以下程式碼：

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    這會設定一個重疊百分比門檻，超過此門檻便會將邊界框視為同一個物件。0.20 表示重疊範圍為 20%。

1. 在這段程式碼下方，以及 `processPredictions` 函式上方，加入以下程式碼，以計算兩個矩形之間的重疊範圍：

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

    這段程式碼定義了一個 `Point` 結構，用來儲存影像中的點；又定義了一個 `Rect` 結構，使用左上角和右下角座標來表示矩形。接著，它會定義一個 `area` 函式，根據左上角和右下角座標計算矩形的面積。

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. 在 `overlappingArea` 函式下方，宣告一個函式，將邊界框轉換為 `Rect`:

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

    這會從物件偵測器取得一項預測結果，擷取其邊界框，並使用邊界框中的數值來定義矩形。右側座標以左側座標加上寬度計算。底部座標則以頂部座標加上高度計算。

1. 你需要互相比較各項預測結果；如果兩項預測結果的重疊範圍超過門檻，就需要刪除其中一項。重疊門檻是百分比，因此需要乘以較小邊界框的面積，以檢查重疊範圍是否超過邊界框指定的百分比，而非整張影像指定的百分比。先刪除 `processPredictions` 函式中的內容。

1. 在空白的 `processPredictions` 函式中加入以下內容：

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

    這段程式碼會宣告一個向量，用來儲存沒有重疊的預測結果。接著，它會逐一巡覽所有預測結果，並根據邊界框建立一個 `Rect` 。

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 接著，加入以下程式碼，將通過檢查的預測結果詳細資料傳送到序列監視器：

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

    這段程式碼會逐一巡覽通過檢查的預測結果，並將其詳細資料輸出到序列監視器。

1. 在這段程式碼下方，加入程式碼，將已統計項目的數量輸出到序列監視器：

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    之後可以將這些資料傳送到 IoT 服務，以便在庫存量偏低時發出提示。

1. 上載並執行程式碼。將鏡頭對準架上的物件，然後按下 C 按鈕。試著調整 `overlap_threshold` 數值，看看哪些預測結果會被忽略。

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

> 💁 你可以在以下資料夾找到這段程式碼： [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) 資料夾。

😀 你的庫存計數程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->