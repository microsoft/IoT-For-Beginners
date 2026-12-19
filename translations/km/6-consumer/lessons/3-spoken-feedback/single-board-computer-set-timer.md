# កំណត់កម្មវិធីកំណត់ម៉ោង - ផ្នែករឹង IoT និម្មិត និង Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងហៅកូដ serverless របស់អ្នក ដើម្បីយល់ពីការនិយាយ និងកំណត់កម្មវិធីកំណត់ម៉ោងនៅលើឧបករណ៍ IoT និម្មិត ឬ Raspberry Pi របស់អ្នក ដោយផ្អែកលើលទ្ធផល។

## កំណត់កម្មវិធីកំណត់ម៉ោង

អត្ថបទដែលទទួលបានពីការហៅបម្លែងសំឡេងទៅជាអត្ថបទ ត្រូវផ្ញើទៅកូដ serverless របស់អ្នក ដើម្បីឱ្យ LUIS ដំណើរការវា ហើយត្រឡប់ចំនួនវិនាទីសម្រាប់កម្មវិធីកំណត់ម៉ោង។ ចំនួនវិនាទីនេះអាចប្រើដើម្បីកំណត់កម្មវិធីកំណត់ម៉ោង។

អាចកំណត់កម្មវិធីកំណត់ម៉ោងដោយប្រើ `threading.Timer` class របស់ Python។ class នេះទទួលយករយៈពេលពន្យារពេល និងមុខងារមួយ ហើយបន្ទាប់ពីរយៈពេលពន្យារពេល មុខងារនោះនឹងត្រូវបានប្រតិបត្តិ។

### កិច្ចការ - ផ្ញើអត្ថបទទៅមុខងារ serverless

1. បើក `smart-timer` project នៅក្នុង VS Code ហើយត្រូវប្រាកដថា virtual environment ត្រូវបានផ្ទុកនៅក្នុង terminal ប្រសិនបើអ្នកកំពុងប្រើឧបករណ៍ IoT និម្មិត។

1. នៅខាងលើ `process_text` function សូមប្រកាសមុខងារមួយឈ្មោះ `get_timer_time` ដើម្បីហៅ REST endpoint ដែលអ្នកបានបង្កើត៖

    ```python
    def get_timer_time(text):
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុងមុខងារនេះ ដើម្បីកំណត់ URL ដែលត្រូវហៅ៖

    ```python
    url = '<URL>'
    ```

    ជំនួស `<URL>` ដោយ URL នៃ REST endpoint របស់អ្នកដែលអ្នកបានបង្កើតនៅក្នុងមេរៀនមុន មិនថានៅលើកុំព្យូទ័ររបស់អ្នក ឬនៅក្នុង cloud នោះទេ។

1. បន្ថែមកូដខាងក្រោម ដើម្បីកំណត់អត្ថបទជាលក្ខណៈសម្បត្តិដែលត្រូវបានបញ្ជូនជា JSON ទៅក្នុងការហៅ៖

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. នៅខាងក្រោមនេះ ទាញយក `seconds` ពី response payload ដោយត្រឡប់តម្លៃ 0 ប្រសិនបើការហៅបរាជ័យ៖

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    ការហៅ HTTP ដែលជោគជ័យនឹងត្រឡប់ status code ក្នុងចន្លោះ 200 ហើយកូដ serverless របស់អ្នកនឹងត្រឡប់ 200 ប្រសិនបើអត្ថបទត្រូវបានដំណើរការ និងទទួលស្គាល់ថាជា intent កំណត់កម្មវិធីកំណត់ម៉ោង។

### កិច្ចការ - កំណត់កម្មវិធីកំណត់ម៉ោងនៅលើ background thread

1. បន្ថែមសេចក្តីថ្លែងការណ៍ import ខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារ ដើម្បីនាំចូលបណ្ណាល័យ threading របស់ Python៖

    ```python
    import threading
    ```

1. នៅខាងលើ `process_text` function បន្ថែមមុខងារមួយដើម្បីនិយាយចម្លើយ។ សម្រាប់ពេលនេះ វានឹងគ្រាន់តែសរសេរទៅកាន់ console ប៉ុណ្ណោះ ប៉ុន្តែនៅពេលក្រោយក្នុងមេរៀននេះ វានឹងនិយាយអត្ថបទនោះ។

    ```python
    def say(text):
        print(text)
    ```

1. នៅខាងក្រោមនេះ បន្ថែមមុខងារមួយដែលកម្មវិធីកំណត់ម៉ោងនឹងហៅ ដើម្បីប្រកាសថាកម្មវិធីកំណត់ម៉ោងបានបញ្ចប់៖

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    មុខងារនេះទទួលយកចំនួននាទី និងវិនាទីសម្រាប់កម្មវិធីកំណត់ម៉ោង ហើយបង្កើតប្រយោគមួយដើម្បីប្រាប់ថាកម្មវិធីកំណត់ម៉ោងបានបញ្ចប់។ វានឹងពិនិត្យចំនួននាទី និងវិនាទី ហើយបញ្ចូលឯកតាពេលវេលានីមួយៗតែនៅពេលដែលវាមានតម្លៃប៉ុណ្ណោះ។ ឧទាហរណ៍ ប្រសិនបើចំនួននាទីស្មើ 0 នោះមានតែវិនាទីប៉ុណ្ណោះដែលត្រូវបញ្ចូលក្នុងសារ។ បន្ទាប់មក ប្រយោគនេះត្រូវបានផ្ញើទៅកាន់ `say` function។

1. នៅខាងក្រោមនេះ បន្ថែម `create_timer` function ខាងក្រោម ដើម្បីបង្កើតកម្មវិធីកំណត់ម៉ោង៖

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    មុខងារនេះទទួលយកចំនួនវិនាទីសរុបសម្រាប់កម្មវិធីកំណត់ម៉ោង ដែលនឹងត្រូវផ្ញើក្នុង command ហើយបម្លែងវាទៅជានាទី និងវិនាទី។ បន្ទាប់មក វាបង្កើត និងចាប់ផ្តើម timer object ដោយប្រើចំនួនវិនាទីសរុប ហើយបញ្ជូន `announce_timer` function និងបញ្ជីមួយដែលមាននាទី និងវិនាទី។ នៅពេល timer ផុតកំណត់ វានឹងហៅ `announce_timer` function ហើយបញ្ជូនធាតុក្នុងបញ្ជីនេះជាប៉ារ៉ាម៉ែត្រ ដោយធាតុទីមួយក្នុងបញ្ជីត្រូវបានបញ្ជូនជា `minutes` parameter ហើយធាតុទីពីរជា `seconds` parameter។

1. ទៅចុងបញ្ចប់នៃ `create_timer` function បន្ថែមកូដមួយចំនួនដើម្បីបង្កើតសារសម្រាប់និយាយទៅកាន់អ្នកប្រើ ដើម្បីប្រកាសថាកម្មវិធីកំណត់ម៉ោងកំពុងចាប់ផ្តើម៖

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    ម្តងទៀត វាបញ្ចូលតែឯកតាពេលវេលាដែលមានតម្លៃប៉ុណ្ណោះ។ បន្ទាប់មក ប្រយោគនេះត្រូវបានផ្ញើទៅកាន់ `say` function។

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃ `process_text` function ដើម្បីទាញយករយៈពេលកម្មវិធីកំណត់ម៉ោងពីអត្ថបទ បន្ទាប់មកបង្កើតកម្មវិធីកំណត់ម៉ោង៖

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    កម្មវិធីកំណត់ម៉ោងនឹងត្រូវបានបង្កើត លុះត្រាតែចំនួនវិនាទីធំជាង 0។

1. ដំណើរការកម្មវិធី ហើយត្រូវប្រាកដថា function app ក៏កំពុងដំណើរការដែរ។ កំណត់កម្មវិធីកំណត់ម៉ោងមួយចំនួន ហើយលទ្ធផលនឹងបង្ហាញថាកម្មវិធីកំណត់ម៉ោងត្រូវបានកំណត់ ហើយបន្ទាប់មកបង្ហាញនៅពេលវាផុតកំណត់៖

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ឬ [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) folder។

😀 កម្មវិធីកំណត់ម៉ោងរបស់អ្នកដំណើរការដោយជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->