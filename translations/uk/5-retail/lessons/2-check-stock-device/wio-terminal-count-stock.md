# Підрахунок запасів за допомогою пристрою IoT — Wio Terminal

Комбінацію результатів виявлення та їхніх обмежувальних рамок можна використовувати для підрахунку запасів на зображенні.

## Підрахунок запасів

![4 банки томатної пасти з обмежувальними рамками навколо кожної банки](../../../../../translated_images/uk/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

На зображенні вище обмежувальні рамки трохи перекриваються. Якщо перекриття було б значно більшим, рамки могли б позначати той самий об’єкт. Щоб правильно підрахувати об’єкти, потрібно ігнорувати рамки зі значним перекриттям.

### Завдання — підрахувати запаси, ігноруючи перекриття

1. Відкрийте свій `stock-counter` проєкт, якщо він ще не відкритий.

1. Над функцією `processPredictions` додайте такий код:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Це визначає допустимий відсоток перекриття, після якого обмежувальні рамки вважаються такими, що позначають той самий об’єкт. Значення 0.20 означає перекриття на 20%.

1. Нижче цього коду та над функцією `processPredictions` додайте такий код для обчислення перекриття між двома прямокутниками:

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

    Цей код визначає структуру `Point` для зберігання точок на зображенні та структуру `Rect` для визначення прямокутника за координатами верхнього лівого та нижнього правого кутів. Потім він визначає функцію `area` для обчислення площі прямокутника за координатами верхнього лівого та нижнього правого кутів.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Нижче функції `overlappingArea` оголосіть функцію для перетворення обмежувальної рамки на `Rect`:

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

    Ця функція отримує результат виявлення від детектора об’єктів, витягує обмежувальну рамку та використовує її значення для визначення прямокутника. Праву межу обчислюють як суму лівої межі та ширини. Нижню межу обчислюють як суму верхньої межі та висоти.

1. Потрібно порівняти результати виявлення між собою. Якщо два результати перекриваються більше, ніж допускає порогове значення, один із них потрібно видалити. Поріг перекриття задано у відсотках, тому його потрібно помножити на розмір найменшої обмежувальної рамки, щоб перевірити, чи перевищує перекриття заданий відсоток площі рамки, а не всього зображення. Для початку видаліть вміст функції `processPredictions` .

1. Додайте такий код до порожньої функції `processPredictions` :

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

    Цей код оголошує вектор для зберігання результатів виявлення без перекриттів. Потім він проходить циклом по всіх результатах виявлення, створюючи `Rect` з обмежувальної рамки.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Після цього додайте такий код, щоб надіслати відомості про результати виявлення, які пройшли перевірку, до послідовного монітора:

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

    Цей код проходить циклом по результатах виявлення, які пройшли перевірку, і виводить їхні відомості в послідовний монітор.

1. Нижче цього коду додайте код, щоб вивести кількість підрахованих предметів у послідовний монітор:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Потім ці дані можна надсилати до служби IoT, щоб сповіщати про низький рівень запасів.

1. Завантажте та запустіть код. Наведіть камеру на предмети на полиці й натисніть кнопку C. Спробуйте змінити значення `overlap_threshold` і подивіться, які результати виявлення ігноруватимуться.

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

> 💁 Цей код можна знайти в папці [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Програму для підрахунку запасів успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->