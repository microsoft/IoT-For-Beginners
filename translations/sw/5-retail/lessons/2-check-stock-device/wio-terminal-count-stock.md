# Hesabu bidhaa kutoka kwenye kifaa chako cha IoT - Wio Terminal

Mchanganyiko wa utabiri na visanduku vyake vya mipaka unaweza kutumiwa kuhesabu bidhaa kwenye picha.

## Hesabu bidhaa

![Makopo 4 ya tomato paste, kila kopo likiwa limezungushiwa kisanduku cha mipaka](../../../../../translated_images/sw/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Katika picha iliyoonyeshwa hapo juu, visanduku vya mipaka vinapishana kidogo. Ikiwa mwingiliano huu ungekuwa mkubwa zaidi, huenda visanduku vya mipaka vingeonyesha kitu kilekile. Ili kuhesabu vitu kwa usahihi, unahitaji kupuuza visanduku vinavyopishana kwa kiasi kikubwa.

### Kazi - hesabu bidhaa huku ukipuuza mwingiliano

1. Fungua `stock-counter` mradi wako ikiwa bado haujaufungua.

1. Juu ya `processPredictions` ongeza msimbo ufuatao:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Hii inafafanua asilimia ya mwingiliano inayoruhusiwa kabla ya visanduku vya mipaka kuhesabiwa kuwa kitu kilekile. 0.20 inafafanua mwingiliano wa 20%.

1. Chini ya hapa, na juu ya `processPredictions` ongeza msimbo ufuatao ili kukokotoa mwingiliano kati ya mistatili miwili:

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

    Msimbo huu unafafanua muundo wa `Point` wa kuhifadhi pointi kwenye picha, na muundo wa `Rect` wa kufafanua mstatili kwa kutumia koordinati ya juu kushoto na ya chini kulia. Kisha unafafanua chaguo la kukokotoa `area` linalokokotoa eneo la mstatili kutokana na koordinati ya juu kushoto na ya chini kulia.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Chini ya `overlappingArea` chaguo la kukokotoa, tangaza chaguo la kukokotoa la kubadilisha kisanduku cha mipaka kuwa `Rect`:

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

    Hii huchukua utabiri kutoka kwa kitambuzi cha vitu, hutoa kisanduku cha mipaka na kutumia thamani zilizo kwenye kisanduku cha mipaka kufafanua mstatili. Upande wa kulia hukokotolewa kwa kujumlisha upande wa kushoto na upana. Chini hukokotolewa kwa kujumlisha juu na urefu.

1. Utabiri unahitaji kulinganishwa na mwingine, na ikiwa utabiri 2 una mwingiliano unaozidi kiwango cha juu, mmoja wao unahitaji kufutwa. Kiwango cha juu cha mwingiliano ni asilimia, kwa hiyo kinahitaji kuzidishwa kwa ukubwa wa kisanduku cha mipaka kilicho kidogo zaidi ili kuthibitisha kwamba mwingiliano unazidi asilimia iliyotolewa ya kisanduku cha mipaka, wala si asilimia iliyotolewa ya picha nzima. Anza kwa kufuta yaliyomo kwenye `processPredictions` chaguo la kukokotoa.

1. Ongeza yafuatayo kwenye `processPredictions` chaguo tupu la kukokotoa:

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

    Msimbo huu hutangaza vekta ya kuhifadhi utabiri ambao hauingiliani. Kisha huzunguka kwenye utabiri wote na kuunda `Rect` kutokana na kisanduku cha mipaka.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Baada ya hapo, ongeza msimbo ufuatao ili kutuma maelezo ya utabiri uliofaulu kwenye kifuatiliaji cha mfululizo:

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

    Msimbo huu huzunguka kwenye utabiri uliofaulu na kuchapisha maelezo yake kwenye kifuatiliaji cha mfululizo.

1. Chini ya hapa, ongeza msimbo wa kuchapisha idadi ya vitu vilivyohesabiwa kwenye kifuatiliaji cha mfululizo:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Kisha hii inaweza kutumwa kwenye huduma ya IoT ili kutoa tahadhari ikiwa viwango vya bidhaa vinapungua.

1. Pakia na endesha msimbo wako. Elekeza kamera kwenye vitu vilivyo kwenye rafu na ubonyeze kitufe cha C. Jaribu kurekebisha thamani ya `overlap_threshold` ili kuona utabiri ukipuuzwa.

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

> Unaweza kupata msimbo huu kwenye folda ya [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Programu yako ya kuhesabu bidhaa imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->