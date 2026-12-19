# 使用 Wio Terminal 从 IoT 设备统计库存

结合预测结果及其边界框，可以对图像中的库存进行计数。

## 统计库存

![4 罐番茄酱，每罐周围都有边界框](../../../../../translated_images/zh-CN/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

在上方的图像中，边界框有少许重叠。如果重叠部分大得多，那么这些边界框可能指向同一个对象。要正确统计对象数量，需要忽略重叠显著的边界框。

### 任务 - 统计库存并忽略重叠

1. 打开你的 `stock-counter` 项目（如果尚未打开）。

1. 在 `processPredictions` 函数上方，添加以下代码：

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    这定义了一个百分比重叠阈值，超过该阈值时，边界框会被视为指向同一个对象。0.20 表示 20% 的重叠。

1. 在此下方、 `processPredictions` 函数上方，添加以下代码来计算两个矩形之间的重叠部分：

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

    这段代码定义了一个 `Point` 结构体来存储图像上的点，以及一个 `Rect` 结构体，用左上角和右下角坐标来定义矩形。接着，它定义了一个 `area` 函数，用左上角和右下角坐标计算矩形的面积。

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. 在 `overlappingArea` 函数下方，声明一个函数，将边界框转换为 `Rect`:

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

    此函数接收对象检测器给出的一个预测结果，提取边界框，并使用边界框上的值来定义一个矩形。右侧坐标由左侧坐标加宽度计算得出。底部坐标由顶部坐标加高度计算得出。

1. 需要比较各个预测结果；如果两个预测结果的重叠部分超过阈值，就需要删除其中一个。重叠阈值是一个百分比，因此需要将它乘以最小边界框的面积，以检查重叠部分是否超过边界框面积的指定百分比，而不是整张图像面积的指定百分比。首先，删除 `processPredictions` 函数的内容。

1. 在空的 `processPredictions` 函数中添加以下内容：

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

    这段代码声明了一个向量，用于存储没有重叠的预测结果。然后，它遍历所有预测结果，并根据边界框创建一个 `Rect` 。

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. 接下来，添加以下代码，将通过检查的预测结果的详细信息发送到串行监视器：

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

    这段代码遍历通过检查的预测结果，并将其详细信息打印到串行监视器。

1. 在此下方，添加代码，将统计到的物品数量打印到串行监视器：

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    接下来可以将此信息发送到 IoT 服务，以便在库存水平较低时发出警报。

1. 上传并运行代码。将摄像头对准货架上的物品，然后按 C 按钮。尝试调整 `overlap_threshold` 值，看看哪些预测结果会被忽略。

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

> 💁 你可以在以下位置找到这段代码： [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) 文件夹。

😀 库存计数程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->