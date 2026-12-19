# ចាត់ថ្នាក់រូបភាព - ផ្នែករឹង IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងផ្ញើរូបភាពដែលថតដោយកាមេរ៉ាទៅសេវា Custom Vision ដើម្បីចាត់ថ្នាក់វា។

## ផ្ញើរូបភាពទៅ Custom Vision

សេវា Custom Vision មាន Python SDK ដែលអ្នកអាចប្រើដើម្បីចាត់ថ្នាក់រូបភាព។

### កិច្ចការ - ផ្ញើរូបភាពទៅ Custom Vision

1. បើកថត `fruit-quality-detector` នៅក្នុង VS Code។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាបរិស្ថាននិម្មិតកំពុងដំណើរការនៅក្នុង terminal។

1. Python SDK សម្រាប់ផ្ញើរូបភាពទៅ Custom Vision មានជាកញ្ចប់ Pip។ ដំឡើងវាដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. បន្ថែមសេចក្តីថ្លែងការណ៍ import ខាងក្រោមនៅផ្នែកខាងលើនៃ `app.py` ឯកសារ៖

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    វានាំចូលម៉ូឌុលមួយចំនួនពីបណ្ណាល័យ Custom Vision ដែលមួយប្រើសម្រាប់ផ្ទៀងផ្ទាត់ដោយប្រើ prediction key ហើយមួយទៀតផ្តល់ថ្នាក់ prediction client ដែលអាចហៅ Custom Vision បាន។

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃឯកសារ៖

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    ជំនួស `<prediction_url>` ដោយ URL ដែលអ្នកបានចម្លងពី *ប្រអប់ Prediction URL* មុននេះនៅក្នុងមេរៀននេះ។ ជំនួស `<prediction key>` ដោយ prediction key ដែលអ្នកបានចម្លងពីប្រអប់ដូចគ្នា។

1. Prediction URL ដែលបានផ្តល់ដោយប្រអប់ *Prediction URL* ត្រូវបានរចនាឡើងសម្រាប់ប្រើនៅពេលហៅ REST endpoint ដោយផ្ទាល់។ Python SDK ប្រើផ្នែកខ្លះនៃ URL នៅកន្លែងផ្សេងៗគ្នា។ បន្ថែមកូដខាងក្រោម ដើម្បីបំបែក URL នេះជាផ្នែកៗដែលត្រូវការ៖

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    វាបំបែក URL ហើយដកយក endpoint របស់ `https://<location>.api.cognitive.microsoft.com`ចេញ រួមទាំង project ID និងឈ្មោះនៃ iteration ដែលបានបោះពុម្ពផ្សាយ។

1. បង្កើតវត្ថុ predictor ដើម្បីធ្វើការទស្សន៍ទាយ ដោយប្រើកូដខាងក្រោម៖

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    វត្ថុ `prediction_credentials` ប្រើសម្រាប់រុំ prediction key។ បន្ទាប់មក វត្ថុទាំងនេះត្រូវបានប្រើដើម្បីបង្កើតវត្ថុ prediction client ដែលភ្ជាប់ទៅ endpoint។

1. ផ្ញើរូបភាពទៅ custom vision ដោយប្រើកូដខាងក្រោម៖

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    វាបង្វិលទីតាំងអានរូបភាពត្រឡប់ទៅដើមវិញ រួចផ្ញើវាទៅ prediction client។

1. ចុងក្រោយ បង្ហាញលទ្ធផលដោយប្រើកូដខាងក្រោម៖

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    វានឹងធ្វើរង្វិលជុំលើការទស្សន៍ទាយទាំងអស់ដែលបានត្រឡប់មកវិញ ហើយបង្ហាញវានៅលើ terminal។ តម្លៃប្រូបាប៊ីលីតេដែលបានត្រឡប់មកវិញជាចំនួនទសភាគពី 0 ដល់ 1 ដោយ 0 មានន័យថាមានឱកាស 0% ដែលត្រូវនឹងស្លាក ហើយ 1 មានន័យថាមានឱកាស 100%។

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. ដំណើរការកូដរបស់អ្នក ដោយតម្រង់កាមេរ៉ាទៅផ្លែឈើ ឬរូបភាពសមស្រប ឬផ្លែឈើដែលមើលឃើញនៅលើ webcam ប្រសិនបើកំពុងប្រើផ្នែករឹង IoT និម្មិត។ អ្នកនឹងឃើញលទ្ធផលនៅក្នុងកុងសូល៖

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    អ្នកនឹងអាចមើលឃើញរូបភាពដែលបានថត និងតម្លៃទាំងនេះនៅក្នុងផ្ទាំង **ការទស្សន៍ទាយ** នៅក្នុង Custom Vision។

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/km/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) ឬ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) ។

😀 កម្មវិធីចាត់ថ្នាក់គុណភាពផ្លែឈើរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->