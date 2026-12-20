# ចាត់ថ្នាក់រូបភាពដោយប្រើឧបករណ៍ចាត់ថ្នាក់រូបភាពផ្អែកលើ IoT Edge - ផ្នែករឹង IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងប្រើឧបករណ៍ចាត់ថ្នាក់រូបភាពដែលដំណើរការនៅលើឧបករណ៍ IoT Edge។

## ប្រើឧបករណ៍ចាត់ថ្នាក់ IoT Edge

ឧបករណ៍ IoT អាចត្រូវបានប្តូរទិសឱ្យប្រើឧបករណ៍ចាត់ថ្នាក់រូបភាព IoT Edge។ URL សម្រាប់ឧបករណ៍ចាត់ថ្នាក់រូបភាពគឺ `http://<IP address or name>/image`ដោយជំនួស `<IP address or name>` ដោយអាសយដ្ឋាន IP ឬឈ្មោះម៉ាស៊ីនរបស់កុំព្យូទ័រដែលដំណើរការ IoT Edge។

បណ្ណាល័យ Python សម្រាប់ Custom Vision ដំណើរការតែជាមួយម៉ូដែលដែលបង្ហោះលើ cloud ប៉ុណ្ណោះ មិនមែនម៉ូដែលដែលបង្ហោះលើ IoT Edge ទេ។ នេះមានន័យថា អ្នកត្រូវប្រើ REST API ដើម្បីហៅឧបករណ៍ចាត់ថ្នាក់។

### កិច្ចការ - ប្រើឧបករណ៍ចាត់ថ្នាក់ IoT Edge

1. បើក `fruit-quality-detector` គម្រោងនៅក្នុង VS Code ប្រសិនបើវាមិនទាន់បើក។ ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត សូមប្រាកដថាបរិស្ថាននិម្មិតបានបើកដំណើរការ។

1. បើក `app.py` ឯកសារ ហើយលុបសេចក្តីថ្លែងការណ៍ import ចេញពី `azure.cognitiveservices.vision.customvision.prediction` និង `msrest.authentication`.

1. បន្ថែម import ខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារ៖

    ```python
    import requests
    ```

1. លុបកូដទាំងអស់បន្ទាប់ពីរក្សាទុករូបភាពទៅក្នុងឯកសារ ដោយចាប់ពី `image_file.write(image.read())` រហូតដល់ចុងបញ្ចប់នៃឯកសារ។

1. បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃឯកសារ៖

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    ជំនួស `<URL>` ដោយ URL សម្រាប់ឧបករណ៍ចាត់ថ្នាក់របស់អ្នក។

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. ដំណើរការកូដរបស់អ្នក ដោយតម្រង់កាមេរ៉ាទៅកាន់ផ្លែឈើមួយចំនួន ឬសំណុំរូបភាពសមស្រប ឬឱ្យមានផ្លែឈើមើលឃើញនៅលើ webcam របស់អ្នក ប្រសិនបើកំពុងប្រើផ្នែករឹង IoT និម្មិត។ អ្នកនឹងឃើញលទ្ធផលនៅក្នុងកុងសូល៖

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) ឬ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) ។

😀 កម្មវិធីចាត់ថ្នាក់គុណភាពផ្លែឈើរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->