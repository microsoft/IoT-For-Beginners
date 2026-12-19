# អត្ថបទទៅជាសំឡេង - ឧបករណ៍ IoT និម្មិត

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបម្លែងអត្ថបទទៅជាសំឡេងដោយប្រើសេវាកម្មសំឡេង។

## បម្លែងអត្ថបទទៅជាសំឡេង

SDK សេវាកម្មសំឡេងដែលអ្នកបានប្រើក្នុងមេរៀនមុន ដើម្បីបម្លែងសំឡេងទៅជាអត្ថបទ ក៏អាចប្រើដើម្បីបម្លែងអត្ថបទត្រឡប់ទៅជាសំឡេងបានដែរ។ នៅពេលស្នើសុំសំឡេង អ្នកត្រូវផ្ដល់សំឡេងដែលត្រូវប្រើ ព្រោះសំឡេងអាចត្រូវបានបង្កើតដោយប្រើសំឡេងនិយាយខុសៗគ្នាជាច្រើន។

ភាសានីមួយៗគាំទ្រសំឡេងនិយាយខុសៗគ្នាជាច្រើន ហើយអ្នកអាចទទួលបានបញ្ជីសំឡេងនិយាយដែលគាំទ្រសម្រាប់ភាសានីមួយៗពី SDK សេវាកម្មសំឡេង។

### កិច្ចការ - បម្លែងអត្ថបទទៅជាសំឡេង

1. បើក `smart-timer` គម្រោងក្នុង VS Code ហើយត្រូវប្រាកដថាបរិស្ថាននិម្មិតត្រូវបានផ្ទុកនៅក្នុងស្ថានីយ។

1. នាំចូល `SpeechSynthesizer` ពី `azure.cognitiveservices.speech` កញ្ចប់ ដោយបន្ថែមវាទៅក្នុងបញ្ជី import ដែលមានស្រាប់៖

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. នៅខាងលើ `say` អនុគមន៍ បង្កើតការកំណត់រចនាសម្ព័ន្ធសំឡេង ដើម្បីប្រើជាមួយឧបករណ៍បង្កើតសំឡេងនិយាយ៖

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    វាប្រើ API key ទីតាំង និងភាសាដូចគ្នានឹងដែលបានប្រើដោយឧបករណ៍សម្គាល់សំឡេង។

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោមដើម្បីទទួលបានសំឡេងនិយាយមួយ ហើយកំណត់វាទៅក្នុងការកំណត់រចនាសម្ព័ន្ធសំឡេង៖

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    វាទាញយកបញ្ជីសំឡេងនិយាយដែលមានទាំងអស់ បន្ទាប់មកស្វែងរកសំឡេងនិយាយដំបូងដែលត្រូវនឹងភាសាដែលកំពុងប្រើ។

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. ធ្វើបច្ចុប្បន្នភាពខ្លឹមសាររបស់ `say` អនុគមន៍ ដើម្បីបង្កើត SSML សម្រាប់ការឆ្លើយតប៖

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. នៅខាងក្រោមនេះ បញ្ឈប់ការសម្គាល់សំឡេង និយាយ SSML បន្ទាប់មកចាប់ផ្ដើមការសម្គាល់សំឡេងឡើងវិញ៖

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    ការសម្គាល់សំឡេងត្រូវបានបញ្ឈប់នៅពេលអត្ថបទកំពុងត្រូវបាននិយាយ ដើម្បីជៀសវាងកុំឱ្យការប្រកាសអំពីការចាប់ផ្ដើមកម្មវិធីកំណត់ម៉ោងត្រូវបានចាប់សម្គាល់ បញ្ជូនទៅ LUIS ហើយអាចត្រូវបានបកស្រាយថាជាសំណើសម្រាប់កំណត់កម្មវិធីកំណត់ម៉ោងថ្មី។

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. ដំណើរការកម្មវិធី ហើយត្រូវប្រាកដថា Function App ក៏កំពុងដំណើរការដែរ។ កំណត់កម្មវិធីកំណត់ម៉ោងខ្លះៗ នោះអ្នកនឹងឮការឆ្លើយតបជាសំឡេងប្រាប់ថាកម្មវិធីកំណត់ម៉ោងរបស់អ្នកត្រូវបានកំណត់រួចហើយ បន្ទាប់មកនឹងមានការឆ្លើយតបជាសំឡេងមួយទៀតនៅពេលកម្មវិធីកំណត់ម៉ោងផុតកំណត់។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) ។

😀 កម្មវិធីកំណត់ម៉ោងរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->