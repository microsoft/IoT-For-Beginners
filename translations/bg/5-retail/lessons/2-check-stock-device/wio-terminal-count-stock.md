# Преброяване на наличностите от вашето IoT устройство – Wio Terminal

Комбинация от прогнозите и ограничителните им рамки може да се използва за преброяване на наличностите в изображение.

## Преброяване на наличностите

![4 кутии доматено пюре с ограничителни рамки около всяка кутия](../../../../../translated_images/bg/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

На изображението по-горе ограничителните рамки леко се припокриват. Ако припокриването беше много по-голямо, рамките може да обозначават един и същ обект. За да преброите правилно обектите, трябва да игнорирате рамките със значително припокриване.

### Задача – преброяване на наличностите без припокриване

1. Отворете своя `stock-counter` проект, ако още не е отворен.

1. Над `processPredictions` функцията добавете следния код:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Това задава допустимия процент на припокриване, преди ограничителните рамки да се считат за един и същ обект. 0.20 означава припокриване от 20%.

1. Под това и над `processPredictions` функцията добавете следния код, за да изчислите припокриването между два правоъгълника:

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

    Този код дефинира структура `Point` за съхраняване на точки в изображението и структура `Rect` за дефиниране на правоъгълник чрез координатите на горния ляв и долния десен ъгъл. След това дефинира `area` функция, която изчислява площта на правоъгълник по координатите на горния ляв и долния десен ъгъл.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Под `overlappingArea` функцията декларирайте функция за преобразуване на ограничителна рамка в `Rect`:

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

    Това взема прогноза от детектора на обекти, извлича ограничителната рамка и използва стойностите ѝ, за да дефинира правоъгълник. Дясната страна се изчислява като лявата страна плюс ширината. Долната страна се изчислява като горната страна плюс височината.

1. Прогнозите трябва да се сравнят една с друга и ако две прогнози се припокриват повече от праговата стойност, едната трябва да бъде изтрита. Прагът на припокриване е процент, затова трябва да се умножи по размера на най-малката ограничителна рамка, за да се провери дали припокриването надвишава зададения процент от рамката, а не зададения процент от цялото изображение. Започнете с изтриване на съдържанието на `processPredictions` функцията.

1. Добавете следното към празната `processPredictions` функция:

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

    Този код декларира вектор за съхраняване на прогнозите, които не се припокриват. След това преминава през всички прогнози, като създава `Rect` от ограничителната рамка.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. След това добавете следния код, за да изпратите подробностите за прогнозите, преминали проверките, към серийния монитор:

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

    Този код преминава през прогнозите, преминали проверките, и отпечатва подробностите им в серийния монитор.

1. Под това добавете код, за да отпечатате броя на преброените елементи в серийния монитор:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    След това те могат да бъдат изпратени към IoT услуга, за да се подаде предупреждение, ако наличностите са ниски.

1. Качете и изпълнете кода си. Насочете камерата към предмети на рафт и натиснете бутона C. Опитайте да коригирате `overlap_threshold` стойността, за да видите как прогнозите се игнорират.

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

> 💁 Кодът се намира в следната [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) папка.

😀 Програмата ви за преброяване на наличностите беше успешна!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->