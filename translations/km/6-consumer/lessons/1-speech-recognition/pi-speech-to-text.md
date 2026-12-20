# ការបម្លែងសំឡេងទៅជាអត្ថបទ - Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបម្លែងសំឡេងក្នុងទិន្នន័យអូឌីយ៉ូដែលបានថត ទៅជាអត្ថបទ ដោយប្រើសេវាកម្មសម្គាល់សំឡេង។

## ផ្ញើទិន្នន័យអូឌីយ៉ូទៅសេវាកម្មសម្គាល់សំឡេង

អាចផ្ញើទិន្នន័យអូឌីយ៉ូទៅសេវាកម្មសម្គាល់សំឡេងដោយប្រើ REST API។ ដើម្បីប្រើសេវាកម្មនេះ អ្នកត្រូវស្នើសុំ access token ជាមុនសិន បន្ទាប់មកប្រើ token នោះដើម្បីចូលប្រើ REST API។ Access token ទាំងនេះផុតកំណត់បន្ទាប់ពី ១០ នាទី ដូច្នេះកូដរបស់អ្នកគួរស្នើសុំ token ជាប្រចាំ ដើម្បីធានាថាវាទាន់សម័យជានិច្ច។

### កិច្ចការ - ទទួលបាន access token

1. បើក `smart-timer` គម្រោងនៅលើ Pi របស់អ្នក។

1. លុប `play_audio` អនុគមន៍។ អ្នកលែងត្រូវការវាទៀតហើយ ព្រោះអ្នកមិនចង់ឱ្យកម្មវិធីកំណត់ម៉ោងឆ្លាតវៃនិយាយពាក្យដែលអ្នកបាននិយាយត្រឡប់មកវិញទេ។

1. បន្ថែម import ខាងក្រោមទៅផ្នែកខាងលើនៃ `app.py` ឯកសារ៖

    ```python
    import requests
    ```

1. បន្ថែមកូដខាងក្រោមនៅពីលើ `while True` loop ដើម្បីកំណត់ការកំណត់មួយចំនួនសម្រាប់សេវាកម្មសម្គាល់សំឡេង៖

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    ជំនួស `<key>` ដោយ API key សម្រាប់ធនធានសេវាកម្មសម្គាល់សំឡេងរបស់អ្នក។ ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើតធនធានសេវាកម្មសម្គាល់សំឡេង។

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. នៅខាងក្រោមនេះ បន្ថែមអនុគមន៍ខាងក្រោម ដើម្បីទទួលបាន access token៖

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    វាហៅទៅកាន់ endpoint សម្រាប់ចេញ token ដោយបញ្ជូន API key ជា header។ ការហៅនេះត្រឡប់មកវិញនូវ access token ដែលអាចប្រើដើម្បីហៅសេវាកម្មសម្គាល់សំឡេង។

1. នៅខាងក្រោមនេះ កំណត់អនុគមន៍មួយដើម្បីបម្លែងសំឡេងក្នុងទិន្នន័យអូឌីយ៉ូដែលបានថត ទៅជាអត្ថបទ ដោយប្រើ REST API៖

    ```python
    def convert_speech_to_text(buffer):
    ```

1. នៅក្នុងអនុគមន៍នេះ រៀបចំ URL និង headers របស់ REST API៖

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    វាបង្កើត URL ដោយប្រើទីតាំងរបស់ធនធានសេវាកម្មសម្គាល់សំឡេង។ បន្ទាប់មក វាបំពេញ headers ដោយប្រើ access token ពីអនុគមន៍ `get_access_token` ព្រមទាំងអត្រាគំរូដែលប្រើសម្រាប់ថតសំឡេង។ ចុងក្រោយ វាកំណត់ប៉ារ៉ាម៉ែត្រមួយចំនួនដើម្បីបញ្ជូនជាមួយ URL ដែលមានភាសានៅក្នុងសំឡេង។

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម ដើម្បីហៅ REST API និងទទួលអត្ថបទត្រឡប់មកវិញ៖

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    វាហៅទៅកាន់ URL ហើយបំប្លែងតម្លៃ JSON ដែលបានទទួលក្នុងការឆ្លើយតប។ តម្លៃ `RecognitionStatus` ក្នុងការឆ្លើយតបបញ្ជាក់ថា តើការហៅនេះអាចស្រង់សំឡេងទៅជាអត្ថបទបានជោគជ័យឬអត់ ហើយប្រសិនបើវា `Success` ជោគជ័យ អត្ថបទនឹងត្រូវបានត្រឡប់ពីអនុគមន៍ បើមិនដូច្នោះទេ ខ្សែអក្សរទទេនឹងត្រូវបានត្រឡប់។

1. នៅពីលើ `while True:` loop កំណត់អនុគមន៍មួយដើម្បីដំណើរការអត្ថបទដែលត្រឡប់មកពីសេវាកម្មបម្លែងសំឡេងទៅជាអត្ថបទ។ សម្រាប់ពេលនេះ អនុគមន៍នេះគ្រាន់តែបោះពុម្ពអត្ថបទទៅកាន់ console ប៉ុណ្ណោះ។

    ```python
    def process_text(text):
        print(text)
    ```

1. ជាចុងក្រោយ ជំនួសការហៅទៅកាន់ `play_audio` នៅក្នុង `while True` loop ដោយការហៅទៅកាន់អនុគមន៍ `convert_speech_to_text` ដោយបញ្ជូនអត្ថបទទៅកាន់អនុគមន៍ `process_text` ៖

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. ដំណើរការកូដ។ ចុចប៊ូតុង ហើយនិយាយទៅក្នុងមីក្រូហ្វូន។ លែងប៊ូតុងនៅពេលអ្នកនិយាយចប់ នោះសំឡេងនឹងត្រូវបានបម្លែងទៅជាអត្ថបទ និងបោះពុម្ពទៅកាន់ console។

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    សាកល្បងប្រយោគប្រភេទផ្សេងៗគ្នា រួមទាំងប្រយោគដែលមានពាក្យស្តាប់ទៅដូចគ្នា ប៉ុន្តែមានអត្ថន័យខុសគ្នា។ ឧទាហរណ៍ ប្រសិនបើអ្នកនិយាយភាសាអង់គ្លេស សូមនិយាយថា 'I want to buy two bananas and an apple too' ហើយសង្កេតមើលថា វានឹងប្រើ to, two និង too ឱ្យបានត្រឹមត្រូវ ដោយផ្អែកលើបរិបទនៃពាក្យ មិនមែនផ្អែកតែទៅលើសំឡេងរបស់វាទេ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) ។

😀 កម្មវិធីបម្លែងសំឡេងទៅជាអត្ថបទរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->