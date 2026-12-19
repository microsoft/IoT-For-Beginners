# ហៅឧបករណ៍រកវត្ថុរបស់អ្នកពីឧបករណ៍ IoT របស់អ្នក - Wio Terminal

នៅពេលឧបករណ៍រកវត្ថុរបស់អ្នកត្រូវបានបោះពុម្ពផ្សាយរួចហើយ អ្នកអាចប្រើវាពីឧបករណ៍ IoT របស់អ្នកបាន។

## ចម្លងគម្រោងចាត់ថ្នាក់រូបភាព

ផ្នែកភាគច្រើននៃឧបករណ៍រកស្តុករបស់អ្នក គឺដូចគ្នានឹងកម្មវិធីចាត់ថ្នាក់រូបភាពដែលអ្នកបានបង្កើតក្នុងមេរៀនមុន។

### កិច្ចការ - ចម្លងគម្រោងចាត់ថ្នាក់រូបភាព

1. ភ្ជាប់ ArduCam ទៅ Wio Terminal របស់អ្នក ដោយអនុវត្តតាមជំហានពី [មេរៀនទី 2 នៃគម្រោងផលិតកម្ម](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    អ្នកក៏អាចចង់ដាក់កាមេរ៉ាឱ្យនៅទីតាំងតែមួយ ដូចជាព្យួរខ្សែពីលើប្រអប់ ឬកំប៉ុង ឬបិទកាមេរ៉ាទៅនឹងប្រអប់ដោយប្រើកាសែតស្អិតពីរជ្រុង។

1. បង្កើតគម្រោង Wio Terminal ថ្មីស្រឡាងដោយប្រើ PlatformIO។ ដាក់ឈ្មោះគម្រោងនេះថា `stock-counter`.

1. អនុវត្តជំហានដូចគ្នានឹង [មេរៀនទី 2 នៃគម្រោងផលិតកម្ម](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ដើម្បីថតរូបភាពពីកាមេរ៉ា។

1. អនុវត្តជំហានដូចគ្នានឹង [មេរៀនទី 2 នៃគម្រោងផលិតកម្ម](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ដើម្បីហៅកម្មវិធីចាត់ថ្នាក់រូបភាព។ កូដភាគច្រើននេះនឹងត្រូវយកមកប្រើឡើងវិញ ដើម្បីរកឃើញវត្ថុ។

## ប្តូរកូដពីកម្មវិធីចាត់ថ្នាក់ទៅជាកម្មវិធីរកឃើញរូបភាព

កូដដែលអ្នកបានប្រើដើម្បីចាត់ថ្នាក់រូបភាព គឺស្រដៀងនឹងកូដសម្រាប់រកឃើញវត្ថុ។ ភាពខុសគ្នាសំខាន់គឺ URL ដែលត្រូវហៅ ដែលអ្នកទទួលបានពី Custom Vision និងលទ្ធផលនៃការហៅនោះ។

### កិច្ចការ - ប្តូរកូដពីកម្មវិធីចាត់ថ្នាក់ទៅជាកម្មវិធីរកឃើញរូបភាព

1. បន្ថែមសេចក្តីណែនាំ include ខាងក្រោមទៅផ្នែកខាងលើនៃ `main.cpp` ឯកសារ៖

    ```cpp
    #include <vector>
    ```

1. ប្តូរឈ្មោះ `classifyImage` អនុគមន៍ទៅជា `detectStock`ដោយប្តូរទាំងឈ្មោះអនុគមន៍ និងការហៅអនុគមន៍ក្នុង `buttonPressed` អនុគមន៍។

1. នៅខាងលើ `detectStock` អនុគមន៍ សូមប្រកាសកម្រិតកំណត់មួយ ដើម្បីត្រងការរកឃើញដែលមានប្រូបាប៊ីលីតេទាបចេញ៖

    ```cpp
    const float threshold = 0.3f;
    ```

    ខុសពីកម្មវិធីចាត់ថ្នាក់រូបភាពដែលត្រឡប់លទ្ធផលតែមួយសម្រាប់ស្លាកនីមួយៗ ឧបករណ៍រកវត្ថុនឹងត្រឡប់លទ្ធផលច្រើន ដូច្នេះត្រូវត្រងលទ្ធផលដែលមានប្រូបាប៊ីលីតេទាបចេញ។

1. នៅខាងលើ `detectStock` អនុគមន៍ សូមប្រកាសអនុគមន៍មួយដើម្បីដំណើរការការព្យាករណ៍៖

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    វាទទួលយកបញ្ជីការព្យាករណ៍ ហើយបង្ហាញវានៅលើម៉ូនីទ័រសៀរៀល។

1. ក្នុង `detectStock` អនុគមន៍ សូមជំនួសខ្លឹមសារនៃ `for` រង្វិលជុំដែលដំណើរការឆ្លងកាត់ការព្យាករណ៍ ដោយកូដខាងក្រោម៖

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    វាដំណើរការឆ្លងកាត់ការព្យាករណ៍ ដោយប្រៀបធៀបប្រូបាប៊ីលីតេទៅនឹងកម្រិតកំណត់។ ការព្យាករណ៍ទាំងអស់ដែលមានប្រូបាប៊ីលីតេខ្ពស់ជាងកម្រិតកំណត់ នឹងត្រូវបានបន្ថែមទៅក្នុង `list` ហើយបញ្ជូនទៅកាន់ `processPredictions` អនុគមន៍។

1. ផ្ទុកឡើង និងដំណើរការកូដរបស់អ្នក។ តម្រង់កាមេរ៉ាទៅវត្ថុនៅលើធ្នើ ហើយចុចប៊ូតុង C។ អ្នកនឹងឃើញលទ្ធផលនៅក្នុងម៉ូនីទ័រសៀរៀល៖

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 អ្នកប្រហែលជាត្រូវកែតម្រូវ `threshold` ឱ្យសមស្របនឹងរូបភាពរបស់អ្នក។

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/km/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) ។

😀 កម្មវិធីរាប់ស្តុករបស់អ្នកបានដំណើរការដោយជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->