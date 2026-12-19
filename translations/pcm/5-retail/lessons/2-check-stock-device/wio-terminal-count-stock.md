# Count stock wit your IoT device - Wio Terminal

You fit use predictions together wit their bounding boxes to count stock for one image.

## Count stock

![4 tins of tomato paste, each tin get one bounding box around am](../../../../../translated_images/pcm/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

For the image wey dem show above, the bounding boxes overlap small. If dem overlap plenty pass dis, the bounding boxes fit dey point to the same object. To count the objects well, you need ignore boxes wey overlap plenty.

### Task - count stock and ignore overlap

1. Open your `stock-counter` project if you never open am yet.

1. For top of the `processPredictions` function, add dis code:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Dis one set the percentage overlap wey dem go allow before dem count the bounding boxes as the same object. 0.20 mean say dem overlap by 20%.

1. Under dis, and before the `processPredictions` function, add dis code to calculate the overlap between two rectangles:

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

    Dis code define one `Point` struct to store points for the image, and one `Rect` struct to define rectangle with top-left and bottom-right coordinates. E come define one `area` function wey calculate the area of rectangle from top-left and bottom-right coordinates.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Under the `overlappingArea` function, declare one function to change a bounding box to a `Rect`:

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

    Dis one take prediction from the object detector, bring out the bounding box, and use the values for the bounding box to define rectangle. E calculate the right side from the left plus the width. E calculate the bottom as the top plus the height.

1. Dem need compare the predictions wit one another, and if 2 predictions overlap pass the threshold, dem need delete one of dem. The overlap threshold na percentage, so dem need multiply am by the size of the smallest bounding box to check say the overlap pass the given percentage of the bounding box, no be the given percentage of the whole image. Start by deleting wetin dey inside the `processPredictions` function.

1. Add dis to the empty `processPredictions` function:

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

    Dis code declare one vector to store the predictions wey no overlap. E come go through all the predictions and create one `Rect` from the bounding box.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. After dis, add dis code to send details of the predictions wey pass to the serial monitor:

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

    Dis code go through the predictions wey pass and print their details for the serial monitor.

1. Under dis, add code to print the number of items wey dem count for the serial monitor:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    After dat, dem fit send dis to one IoT service to give alert if stock levels low.

1. Upload and run your code. Point the camera at objects for one shelf and press the C button. Try changing the `overlap_threshold` value to see which predictions dem ignore.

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

> 💁 You fit find dis code for the [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) folder.

😀 Your stock counter program don work well!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->