# ការបំប្លែងអត្ថបទទៅជាសំឡេង - Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបំប្លែងអត្ថបទទៅជាសំឡេង ដោយប្រើសេវាកម្មសម្គាល់សំឡេង។

## បំប្លែងអត្ថបទទៅជាសំឡេងដោយប្រើសេវាកម្មសម្គាល់សំឡេង

អាចផ្ញើអត្ថបទទៅសេវាកម្មសម្គាល់សំឡេងតាមរយៈ REST API ដើម្បីទទួលបានសំឡេងជាឯកសារអូឌីយ៉ូ ដែលអាចចាក់នៅលើឧបករណ៍ IoT របស់អ្នក។ នៅពេលស្នើសុំសំឡេង អ្នកត្រូវផ្ដល់សំឡេងដែលត្រូវប្រើ ព្រោះអាចបង្កើតសំឡេងនិយាយដោយប្រើសំឡេងផ្សេងៗគ្នាជាច្រើន។

ភាសានីមួយៗគាំទ្រសំឡេងផ្សេងៗគ្នាជាច្រើន ហើយអ្នកអាចផ្ញើសំណើ REST ទៅសេវាកម្មសម្គាល់សំឡេង ដើម្បីទទួលបានបញ្ជីសំឡេងដែលគាំទ្រសម្រាប់ភាសានីមួយៗ។

### កិច្ចការ - ទទួលបានសំឡេង

1. បើក `smart-timer` គម្រោងនៅក្នុង VS Code។

1. បន្ថែមកូដខាងក្រោមនៅពីលើ `say` អនុគមន៍ ដើម្បីស្នើសុំបញ្ជីសំឡេងសម្រាប់ភាសាមួយ៖

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    កូដនេះកំណត់អនុគមន៍មួយដែលមានឈ្មោះថា `get_voice` ដែលប្រើសេវាកម្មសម្គាល់សំឡេង ដើម្បីទទួលបានបញ្ជីសំឡេង។ បន្ទាប់មក វាស្វែងរកសំឡេងទីមួយដែលត្រូវនឹងភាសាដែលកំពុងប្រើ។

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### កិច្ចការ - បំប្លែងអត្ថបទទៅជាសំឡេង

1. នៅខាងក្រោមនេះ កំណត់ថេរសម្រាប់ទម្រង់អូឌីយ៉ូដែលត្រូវទាញយកពីសេវាកម្មសម្គាល់សំឡេង។ នៅពេលស្នើសុំអូឌីយ៉ូ អ្នកអាចធ្វើដូច្នេះជាទម្រង់ផ្សេងៗគ្នាជាច្រើន។

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    ទម្រង់ដែលអ្នកអាចប្រើបាន អាស្រ័យលើផ្នែករឹងរបស់អ្នក។ ប្រសិនបើអ្នកជួបប្រទះ `Invalid sample rate` កំហុសនៅពេលចាក់អូឌីយ៉ូ សូមប្ដូរវាទៅតម្លៃផ្សេងទៀត។ អ្នកអាចរកឃើញបញ្ជីតម្លៃដែលគាំទ្រនៅក្នុង [ឯកសារ REST API សម្រាប់ការបំប្លែងអត្ថបទទៅជាសំឡេងនៅលើ Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)។ អ្នកត្រូវប្រើ `riff` ទម្រង់អូឌីយ៉ូ ហើយតម្លៃដែលត្រូវសាកល្បងគឺ `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` និង `riff-48khz-16bit-mono-pcm`.

1. នៅខាងក្រោមនេះ ប្រកាសអនុគមន៍មួយដែលមានឈ្មោះថា `get_speech` ដែលនឹងបំប្លែងអត្ថបទទៅជាសំឡេងដោយប្រើ REST API របស់សេវាកម្មសម្គាល់សំឡេង៖

    ```python
    def get_speech(text):
    ```

1. នៅក្នុងអនុគមន៍ `get_speech` កំណត់ URL ដែលត្រូវហៅ និងបឋមកថាដែលត្រូវផ្ញើ៖

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    វាកំណត់បឋមកថាឱ្យប្រើសញ្ញាសម្គាល់ការចូលប្រើដែលបានបង្កើត កំណត់ខ្លឹមសារជា SSML និងកំណត់ទម្រង់អូឌីយ៉ូដែលត្រូវការ។

1. នៅខាងក្រោមនេះ កំណត់ SSML ដែលត្រូវផ្ញើទៅ REST API៖

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML នេះកំណត់ភាសា និងសំឡេងដែលត្រូវប្រើ រួមទាំងអត្ថបទដែលត្រូវបំប្លែង។

1. ចុងក្រោយ បន្ថែមកូដនៅក្នុងអនុគមន៍នេះ ដើម្បីផ្ញើសំណើ REST និងត្រឡប់ទិន្នន័យអូឌីយ៉ូជាប៊ីណារី៖

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### កិច្ចការ - ចាក់សំឡេង

1. នៅខាងក្រោមអនុគមន៍ `get_speech` កំណត់អនុគមន៍ថ្មីមួយ ដើម្បីចាក់សំឡេងដែលបានត្រឡប់មកពីការហៅ REST API៖

    ```python
    def play_speech(speech):
    ```

1. ទិន្នន័យ `speech` ដែលបានបញ្ជូនទៅអនុគមន៍នេះ នឹងជាទិន្នន័យអូឌីយ៉ូជាប៊ីណារីដែលបានត្រឡប់មកពី REST API។ ប្រើកូដខាងក្រោមដើម្បីបើកវាជាឯកសារ wave ហើយបញ្ជូនវាទៅ PyAudio ដើម្បីចាក់សំឡេង៖

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    កូដនេះប្រើស្ទ្រីម PyAudio ដូចគ្នានឹងការចាប់យកសំឡេងដែរ។ ភាពខុសគ្នានៅទីនេះគឺ ស្ទ្រីមត្រូវបានកំណត់ជាស្ទ្រីមលទ្ធផល ហើយទិន្នន័យត្រូវបានអានពីទិន្នន័យអូឌីយ៉ូ និងបញ្ជូនទៅកាន់ស្ទ្រីម។

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. ជំនួសខ្លឹមសាររបស់ `say` អនុគមន៍ដោយកូដខាងក្រោម៖

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    កូដនេះបំប្លែងអត្ថបទទៅជាសំឡេងដែលជាទិន្នន័យអូឌីយ៉ូជាប៊ីណារី ហើយចាក់សំឡេងនោះ។

1. ដំណើរការកម្មវិធី ហើយត្រូវប្រាកដថាកម្មវិធីអនុគមន៍ក៏កំពុងដំណើរការដែរ។ កំណត់កម្មវិធីកំណត់ម៉ោងមួយចំនួន នោះអ្នកនឹងឮការឆ្លើយតបជាសំឡេងដែលប្រាប់ថាកម្មវិធីកំណត់ម៉ោងរបស់អ្នកត្រូវបានកំណត់ហើយ បន្ទាប់មកនឹងមានការឆ្លើយតបជាសំឡេងមួយទៀតនៅពេលកម្មវិធីកំណត់ម៉ោងចប់។

    ប្រសិនបើអ្នកជួបប្រទះ `Invalid sample rate` កំហុស សូមប្ដូរ `playback_format` ដូចដែលបានពណ៌នាខាងលើ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) ។

😀 កម្មវិធីកំណត់ម៉ោងរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->