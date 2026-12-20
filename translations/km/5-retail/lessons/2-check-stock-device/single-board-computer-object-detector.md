# ហៅឧបករណ៍រកវត្ថុរបស់អ្នកពីឧបករណ៍ IoT របស់អ្នក - ផ្នែករឹង IoT និម្មិត និង Raspberry Pi

នៅពេលឧបករណ៍រកវត្ថុរបស់អ្នកត្រូវបានបោះពុម្ពផ្សាយរួចហើយ អ្នកអាចប្រើវាពីឧបករណ៍ IoT របស់អ្នកបាន។

## ចម្លងគម្រោងចាត់ថ្នាក់រូបភាព

ផ្នែកភាគច្រើននៃឧបករណ៍រកស្តុករបស់អ្នកគឺដូចគ្នានឹងឧបករណ៍ចាត់ថ្នាក់រូបភាពដែលអ្នកបានបង្កើតក្នុងមេរៀនមុន។

### កិច្ចការ - ចម្លងគម្រោងចាត់ថ្នាក់រូបភាព

1. បង្កើតថតមួយឈ្មោះ `stock-counter` នៅលើកុំព្យូទ័ររបស់អ្នក ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត ឬនៅលើ Raspberry Pi របស់អ្នក។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាអ្នកបានដំឡើងបរិស្ថាននិម្មិត។

1. ដំឡើងផ្នែករឹងកាមេរ៉ា។

    * ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi អ្នកត្រូវដំឡើង PiCamera។ អ្នកក៏ប្រហែលជាចង់ដាក់កាមេរ៉ាឱ្យនៅទីតាំងថេរមួយ ដោយឧទាហរណ៍ ព្យួរខ្សែលើប្រអប់ ឬកំប៉ុង ឬបិទកាមេរ៉ាទៅនឹងប្រអប់ដោយប្រើកាសែតស្អិតពីរជ្រុង។
    * ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត អ្នកត្រូវដំឡើង CounterFit និង CounterFit PyCamera shim។ ប្រសិនបើអ្នកនឹងប្រើរូបភាពថតទុក សូមថតរូបភាពខ្លះដែលឧបករណ៍រកវត្ថុរបស់អ្នកមិនទាន់បានឃើញ។ ប្រសិនបើអ្នកនឹងប្រើកាមេរ៉ាបណ្ដាញ សូមប្រាកដថាវាត្រូវបានដាក់ក្នុងទីតាំងដែលអាចមើលឃើញស្តុកដែលអ្នកកំពុងរក។

1. ធ្វើតាមជំហានពី [មេរៀនទី 2 នៃគម្រោងផលិតកម្ម](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) ដើម្បីថតរូបភាពពីកាមេរ៉ា។

1. ធ្វើតាមជំហានពី [មេរៀនទី 2 នៃគម្រោងផលិតកម្ម](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) ដើម្បីហៅឧបករណ៍ចាត់ថ្នាក់រូបភាព។ កូដភាគច្រើននេះនឹងត្រូវប្រើឡើងវិញសម្រាប់រកវត្ថុ។

## ប្ដូរកូដពីឧបករណ៍ចាត់ថ្នាក់ទៅជាឧបករណ៍រកវត្ថុក្នុងរូបភាព

កូដដែលអ្នកបានប្រើដើម្បីចាត់ថ្នាក់រូបភាព គឺស្រដៀងនឹងកូដសម្រាប់រកវត្ថុណាស់។ ភាពខុសគ្នាសំខាន់គឺមេតូដដែលត្រូវហៅលើ Custom Vision SDK និងលទ្ធផលនៃការហៅនោះ។

### កិច្ចការ - ប្ដូរកូដពីឧបករណ៍ចាត់ថ្នាក់ទៅជាឧបករណ៍រកវត្ថុក្នុងរូបភាព

1. លុបបន្ទាត់កូដទាំងបីដែលចាត់ថ្នាក់រូបភាព និងដំណើរការការព្យាករណ៍៖

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    លុបបន្ទាត់ទាំងបីនេះ។

1. បន្ថែមកូដខាងក្រោម ដើម្បីរកវត្ថុក្នុងរូបភាព៖

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    កូដនេះហៅ `detect_image` មេតូដលើ predictor ដើម្បីដំណើរការឧបករណ៍រកវត្ថុ។ បន្ទាប់មក វាប្រមូលការព្យាករណ៍ទាំងអស់ដែលមានប្រូបាប៊ីលីតេខ្ពស់ជាងកម្រិតកំណត់ ហើយបោះពុម្ពវាទៅកាន់កុងសូល។

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. ដំណើរការកូដនេះ នោះវានឹងថតរូបភាព ផ្ញើវាទៅឧបករណ៍រកវត្ថុ ហើយបង្ហាញវត្ថុដែលបានរកឃើញ។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាបានកំណត់រូបភាពសមស្របនៅក្នុង CounterFit ឬបានជ្រើសរើសកាមេរ៉ាបណ្ដាញរបស់អ្នក។ ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi សូមប្រាកដថាកាមេរ៉ារបស់អ្នកចង្អុលទៅវត្ថុនៅលើធ្នើ។

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 អ្នកប្រហែលជាត្រូវកែតម្រូវ `threshold` ឱ្យសមស្របនឹងរូបភាពរបស់អ្នក។

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/km/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 អ្នកអាចរកកូដនេះនៅក្នុងថត [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) ឬ [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) ។

😀 កម្មវិធីរាប់ស្តុករបស់អ្នកដំណើរការដោយជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->