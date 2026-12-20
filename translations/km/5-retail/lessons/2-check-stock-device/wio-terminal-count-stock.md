# រាប់ស្តុកពីឧបករណ៍ IoT របស់អ្នក - Wio Terminal

ការរួមបញ្ចូលការព្យាករណ៍ និងប្រអប់ព័ទ្ធជុំវិញរបស់វា អាចប្រើដើម្បីរាប់ស្តុកក្នុងរូបភាព។

## រាប់ស្តុក

![កំប៉ុងបិទភ្ជាប់ប៉េងប៉ោះ ៤ កំប៉ុង ដែលមានប្រអប់ព័ទ្ធជុំវិញកំប៉ុងនីមួយៗ](../../../../../translated_images/km/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

ក្នុងរូបភាពខាងលើ ប្រអប់ព័ទ្ធជុំវិញមានការត្រួតគ្នាតិចតួច។ ប្រសិនបើការត្រួតគ្នានេះធំជាងនេះច្រើន ប្រអប់ព័ទ្ធជុំវិញអាចបង្ហាញថាជាវត្ថុតែមួយ។ ដើម្បីរាប់វត្ថុបានត្រឹមត្រូវ អ្នកត្រូវមិនរាប់បញ្ចូលប្រអប់ដែលមានការត្រួតគ្នាច្រើន។

### កិច្ចការ - រាប់ស្តុកដោយមិនរាប់ការត្រួតគ្នា

1. បើក `stock-counter` គម្រោងរបស់អ្នក ប្រសិនបើវាមិនទាន់បានបើក។

1. នៅពីលើ `processPredictions` function, បន្ថែមកូដខាងក្រោម៖

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    នេះកំណត់ភាគរយនៃការត្រួតគ្នាដែលអនុញ្ញាត មុនពេលចាត់ទុកប្រអប់ព័ទ្ធជុំវិញថាជាវត្ថុតែមួយ។ 0.20 កំណត់ការត្រួតគ្នា 20%។

1. ខាងក្រោមនេះ និងនៅពីលើ `processPredictions` function, បន្ថែមកូដខាងក្រោម ដើម្បីគណនាការត្រួតគ្នារវាងចតុកោណកែងពីរ៖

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

    កូដនេះកំណត់ `Point` struct ដើម្បីរក្សាទុកចំណុចនៅលើរូបភាព និង `Rect` struct ដើម្បីកំណត់ចតុកោណកែងដោយប្រើកូអរដោនេជ្រុងខាងលើឆ្វេង និងជ្រុងខាងក្រោមស្តាំ។ បន្ទាប់មក វាកំណត់ `area` function ដែលគណនាផ្ទៃក្រឡាចតុកោណកែងពីកូអរដោនេជ្រុងខាងលើឆ្វេង និងជ្រុងខាងក្រោមស្តាំ។

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. នៅខាងក្រោម `overlappingArea` function, ប្រកាស function ដើម្បីបម្លែងប្រអប់ព័ទ្ធជុំវិញទៅជា `Rect`:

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

    នេះយកការព្យាករណ៍ពីឧបករណ៍រកវត្ថុ ស្រង់ប្រអប់ព័ទ្ធជុំវិញ ហើយប្រើតម្លៃនៅលើប្រអប់ព័ទ្ធជុំវិញដើម្បីកំណត់ចតុកោណកែង។ ផ្នែកខាងស្តាំត្រូវបានគណនាពីផ្នែកខាងឆ្វេងបូកនឹងទទឹង។ ផ្នែកខាងក្រោមត្រូវបានគណនាដោយយកផ្នែកខាងលើបូកនឹងកម្ពស់។

1. ការព្យាករណ៍ត្រូវតែប្រៀបធៀបគ្នាទៅវិញទៅមក ហើយប្រសិនបើការព្យាករណ៍ពីរមានការត្រួតគ្នាលើសពីកម្រិតកំណត់ ត្រូវលុបមួយក្នុងចំណោមវា។ កម្រិតកំណត់នៃការត្រួតគ្នាគឺជាភាគរយ ដូច្នេះត្រូវគុណនឹងទំហំប្រអប់ព័ទ្ធជុំវិញតូចជាងគេ ដើម្បីពិនិត្យថាការត្រួតគ្នាលើសពីភាគរយដែលបានកំណត់នៃប្រអប់ព័ទ្ធជុំវិញ មិនមែនភាគរយដែលបានកំណត់នៃរូបភាពទាំងមូលទេ។ ចាប់ផ្តើមដោយលុបមាតិកានៃ `processPredictions` function។

1. បន្ថែមកូដខាងក្រោមទៅក្នុង `processPredictions` function ទទេ៖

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

    កូដនេះប្រកាស vector ដើម្បីរក្សាទុកការព្យាករណ៍ដែលមិនត្រួតគ្នា។ បន្ទាប់មក វាធ្វើរង្វិលជុំលើការព្យាករណ៍ទាំងអស់ ដោយបង្កើត `Rect` ពីប្រអប់ព័ទ្ធជុំវិញ។

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. បន្ទាប់ពីនេះ បន្ថែមកូដខាងក្រោម ដើម្បីផ្ញើព័ត៌មានលម្អិតនៃការព្យាករណ៍ដែលបានឆ្លងកាត់ទៅកាន់ម៉ូនីទ័រសៀរៀល៖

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

    កូដនេះធ្វើរង្វិលជុំលើការព្យាករណ៍ដែលបានឆ្លងកាត់ ហើយបោះពុម្ពព័ត៌មានលម្អិតរបស់វាទៅកាន់ម៉ូនីទ័រសៀរៀល។

1. ខាងក្រោមនេះ បន្ថែមកូដដើម្បីបោះពុម្ពចំនួនវត្ថុដែលបានរាប់ទៅកាន់ម៉ូនីទ័រសៀរៀល៖

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    បន្ទាប់មក អ្នកអាចផ្ញើវាទៅសេវា IoT ដើម្បីជូនដំណឹង ប្រសិនបើកម្រិតស្តុកទាប។

1. ផ្ទុកឡើង និងដំណើរការកូដរបស់អ្នក។ តម្រង់កាមេរ៉ាទៅវត្ថុនៅលើធ្នើ ហើយចុចប៊ូតុង C។ សាកល្បងកែតម្រូវ `overlap_threshold` តម្លៃ ដើម្បីមើលការព្យាករណ៍ដែលត្រូវបានមិនអើពើ។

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

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ។

😀 កម្មវិធីរាប់ស្តុករបស់អ្នកទទួលបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->