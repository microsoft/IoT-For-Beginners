# ការបម្លែងសំឡេងទៅជាអត្ថបទ - ឧបករណ៍ IoT និម្មិត

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបម្លែងសំឡេងដែលបានថតពីមីក្រូហ្វូនរបស់អ្នកទៅជាអត្ថបទ ដោយប្រើសេវាកម្មសំឡេង។

## បម្លែងសំឡេងទៅជាអត្ថបទ

នៅលើ Windows, Linux និង macOS អាចប្រើ SDK របស់សេវាកម្មសំឡេងសម្រាប់ Python ដើម្បីស្តាប់សំឡេងពីមីក្រូហ្វូនរបស់អ្នក ហើយបម្លែងសំឡេងដែលបានរកឃើញទៅជាអត្ថបទ។ វានឹងស្តាប់ជាបន្តបន្ទាប់ ដោយរកឃើញកម្រិតសំឡេង និងផ្ញើសំឡេងទៅបម្លែងជាអត្ថបទនៅពេលកម្រិតសំឡេងធ្លាក់ចុះ ដូចជានៅចុងបញ្ចប់នៃឃ្លានិយាយមួយ។

### កិច្ចការ - បម្លែងសំឡេងទៅជាអត្ថបទ

1. បង្កើតកម្មវិធី Python ថ្មីមួយនៅលើកុំព្យូទ័ររបស់អ្នក ក្នុងថតដែលមានឈ្មោះ `smart-timer` ដែលមានឯកសារតែមួយឈ្មោះ `app.py` និងបរិស្ថាននិម្មិត Python មួយ។

1. ដំឡើងកញ្ចប់ Pip សម្រាប់សេវាកម្មសំឡេង។ ត្រូវប្រាកដថាអ្នកដំឡើងវាពីស្ថានីយដែលបានធ្វើឱ្យបរិស្ថាននិម្មិតសកម្ម។

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ ប្រសិនបើអ្នកទទួលបានកំហុសដូចខាងក្រោម៖
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > អ្នកត្រូវធ្វើបច្ចុប្បន្នភាព Pip។ ធ្វើដូចនេះដោយប្រើពាក្យបញ្ជាខាងក្រោម បន្ទាប់មកព្យាយាមដំឡើងកញ្ចប់ម្ដងទៀត
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. បន្ថែមការនាំចូលខាងក្រោមទៅក្នុងឯកសារ `app.py` ៖

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    វានាំចូលថ្នាក់មួយចំនួនដែលប្រើសម្រាប់សម្គាល់សំឡេងនិយាយ។

1. បន្ថែមកូដខាងក្រោមដើម្បីប្រកាសការកំណត់រចនាសម្ព័ន្ធមួយចំនួន៖

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    ជំនួស `<key>` ដោយសោ API សម្រាប់សេវាកម្មសំឡេងរបស់អ្នក។ ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើតធនធានសេវាកម្មសំឡេង។

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. បន្ថែមកូដខាងក្រោមដើម្បីបង្កើតឧបករណ៍សម្គាល់សំឡេងនិយាយ៖

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. ឧបករណ៍សម្គាល់សំឡេងនិយាយដំណើរការនៅលើខ្សែស្រឡាយផ្ទៃខាងក្រោយ ដោយស្តាប់សំឡេង ហើយបម្លែងសំឡេងនិយាយណាមួយក្នុងនោះទៅជាអត្ថបទ។ អ្នកអាចទទួលបានអត្ថបទដោយប្រើមុខងារ callback ដែលជាមុខងារដែលអ្នកកំណត់ ហើយបញ្ជូនទៅឧបករណ៍សម្គាល់។ រាល់ពេលរកឃើញសំឡេងនិយាយ មុខងារ callback នឹងត្រូវបានហៅ។ បន្ថែមកូដខាងក្រោមដើម្បីកំណត់មុខងារ callback ហើយបញ្ជូនវាទៅឧបករណ៍សម្គាល់ ព្រមទាំងកំណត់មុខងារដើម្បីដំណើរការអត្ថបទ និងសរសេរវាទៅកុងសូល៖

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. ឧបករណ៍សម្គាល់ចាប់ផ្តើមស្តាប់តែនៅពេលអ្នកបើកវាដោយច្បាស់លាស់ប៉ុណ្ណោះ។ បន្ថែមកូដខាងក្រោមដើម្បីចាប់ផ្តើមការសម្គាល់។ វាដំណើរការនៅផ្ទៃខាងក្រោយ ដូច្នេះកម្មវិធីរបស់អ្នកក៏ត្រូវមានរង្វិលជុំគ្មានទីបញ្ចប់ដែលរង់ចាំ ដើម្បីឱ្យកម្មវិធីបន្តដំណើរការ។

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. ដំណើរការកម្មវិធីនេះ។ និយាយចូលមីក្រូហ្វូនរបស់អ្នក ហើយសំឡេងដែលបានបម្លែងទៅជាអត្ថបទនឹងបង្ហាញនៅកុងសូល។

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    សាកល្បងប្រយោគប្រភេទផ្សេងៗ ក៏ដូចជាប្រយោគដែលមានពាក្យស្តាប់ទៅដូចគ្នា ប៉ុន្តែមានអត្ថន័យខុសគ្នា។ ឧទាហរណ៍ ប្រសិនបើអ្នកនិយាយជាភាសាអង់គ្លេស ចូរនិយាយថា 'I want to buy two bananas and an apple too' ហើយសង្កេតមើលថាវាប្រើ to, two និង too បានត្រឹមត្រូវ ដោយផ្អែកលើបរិបទនៃពាក្យ មិនមែនផ្អែកតែលើសំឡេងរបស់វាប៉ុណ្ណោះទេ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ថត។

😀 កម្មវិធីបម្លែងសំឡេងទៅជាអត្ថបទរបស់អ្នកបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->