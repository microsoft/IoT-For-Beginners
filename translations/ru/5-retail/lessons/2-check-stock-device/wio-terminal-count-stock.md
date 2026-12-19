# Подсчёт товаров с устройства IoT — Wio Terminal

Предсказания вместе с ограничивающими рамками можно использовать для подсчёта товаров на изображении.

## Подсчёт товаров

![4 банки томатной пасты, вокруг каждой банки ограничивающая рамка](../../../../../translated_images/ru/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

На изображении выше ограничивающие рамки немного перекрываются. Если бы это перекрытие было гораздо больше, рамки могли бы указывать на один и тот же объект. Чтобы правильно подсчитать объекты, нужно игнорировать рамки со значительным перекрытием.

### Задание — подсчёт товаров с игнорированием перекрытий

1. Откройте свой `stock-counter` проект, если он ещё не открыт.

1. Над `processPredictions` функцией добавьте следующий код:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Здесь задаётся допустимое процентное перекрытие, при превышении которого ограничивающие рамки считаются относящимися к одному объекту. Значение 0.20 задаёт перекрытие в 20%.

1. Ниже этого и выше `processPredictions` функции добавьте следующий код для вычисления области перекрытия двух прямоугольников:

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

    Этот код объявляет структуру `Point` для хранения точек на изображении и структуру `Rect` для определения прямоугольника по координатам верхнего левого и нижнего правого углов. Затем он объявляет `area` функцию, которая вычисляет площадь прямоугольника по координатам верхнего левого и нижнего правого углов.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Ниже `overlappingArea` функции объявите функцию для преобразования ограничивающей рамки в `Rect`:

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

    Функция получает предсказание от детектора объектов, извлекает ограничивающую рамку и использует её значения для определения прямоугольника. Правая сторона вычисляется как сумма левой стороны и ширины. Нижняя сторона вычисляется как сумма верхней стороны и высоты.

1. Предсказания нужно сравнить друг с другом и, если перекрытие двух предсказаний превышает пороговое значение, удалить одно из них. Порог перекрытия задан в процентах, поэтому для проверки того, что перекрытие превышает заданный процент от ограничивающей рамки, а не от всего изображения, его нужно умножить на размер наименьшей ограничивающей рамки. Для начала удалите содержимое `processPredictions` функции.

1. Добавьте следующий код в пустую `processPredictions` функцию:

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

    Этот код объявляет вектор для хранения предсказаний, которые не перекрываются. Затем он перебирает все предсказания, создавая `Rect` на основе ограничивающей рамки.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Затем добавьте следующий код, чтобы отправлять сведения о прошедших проверку предсказаниях в последовательный монитор:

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

    Этот код перебирает прошедшие проверку предсказания и выводит сведения о них в последовательный монитор.

1. Ниже добавьте код для вывода количества подсчитанных товаров в последовательный монитор:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Затем эти данные можно отправлять в службу IoT, чтобы получать оповещения при низком уровне запасов.

1. Загрузите и запустите код. Направьте камеру на предметы на полке и нажмите кнопку C. Попробуйте изменить `overlap_threshold` значение, чтобы посмотреть, какие предсказания будут игнорироваться.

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

> 💁 Этот код можно найти в папке [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Программа для подсчёта товаров готова!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->