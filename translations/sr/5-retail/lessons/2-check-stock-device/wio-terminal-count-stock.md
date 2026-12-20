# Бројање залиха помоћу IoT уређаја — Wio Terminal

Комбинација предвиђања и њихових граничних оквира може се користити за бројање залиха на слици.

## Бројање залиха

![4 конзерве парадајз-пиреа са граничним оквирима око сваке конзерве](../../../../../translated_images/sr/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

На слици изнад гранични оквири се мало преклапају. Ако би се много више преклапали, могли би да означавају исти објекат. Да бисте исправно пребројали објекте, треба да занемарите оквире који се значајно преклапају.

### Задатак — бројање залиха уз занемаривање преклапања

1. Отворите свој `stock-counter` пројекат ако већ није отворен.

1. Изнад `processPredictions` функције додајте следећи код:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Овим се дефинише дозвољени проценат преклапања пре него што се гранични оквири сматрају оквирима истог објекта. Вредност 0.20 означава преклапање од 20%.

1. Испод овога, а изнад `processPredictions` функције додајте следећи код да бисте израчунали преклапање између два правоугаоника:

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

    Овај код дефинише структуру `Point` за чување тачака на слици и структуру `Rect` за дефинисање правоугаоника помоћу горње леве и доње десне координате. Затим дефинише функцију `area` која израчунава површину правоугаоника на основу горње леве и доње десне координате.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Испод `overlappingArea` функције декларишите функцију за претварање граничног оквира у `Rect`:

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

    Ова функција узима предвиђање детектора објеката, издваја гранични оквир и користи вредности из њега за дефинисање правоугаоника. Десна страна се израчунава сабирањем леве стране и ширине. Доња страна се израчунава сабирањем горње стране и висине.

1. Предвиђања треба упоредити међусобно, а ако се два предвиђања преклапају више од задатог прага, једно од њих треба обрисати. Праг преклапања је проценат, па га треба помножити површином најмањег граничног оквира како би се проверило да ли преклапање премашује задати проценат оквира, а не задати проценат целе слике. Почните тако што ћете обрисати садржај функције `processPredictions` .

1. Додајте следеће у празну `processPredictions` функцију:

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

    Овај код декларише вектор за чување предвиђања која се не преклапају. Затим пролази кроз сва предвиђања и прави структуру `Rect` на основу граничног оквира.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Затим додајте следећи код да бисте послали детаље о предвиђањима која су прошла проверу на серијски монитор:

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

    Овај код пролази кроз предвиђања која су прошла проверу и исписује њихове детаље на серијски монитор.

1. Испод тога додајте код за испис броја пребројаних предмета на серијски монитор:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Ове информације затим могу да се пошаљу IoT услузи како би се послало упозорење када залихе падну на низак ниво.

1. Отпремите и покрените код. Усмерите камеру ка предметима на полици и притисните дугме C. Покушајте да промените вредност `overlap_threshold` да бисте видели која се предвиђања занемарују.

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

> 💁 Овај код можете пронаћи у фасцикли [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Ваш програм за бројање залиха успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->