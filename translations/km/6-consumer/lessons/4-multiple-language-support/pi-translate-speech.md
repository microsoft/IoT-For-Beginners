# បកប្រែសំឡេង - Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបកប្រែអត្ថបទដោយប្រើសេវាបកប្រែ។

## បម្លែងអត្ថបទទៅជាសំឡេងដោយប្រើសេវាបកប្រែ

REST API របស់សេវាសំឡេងមិនគាំទ្រការបកប្រែដោយផ្ទាល់ទេ។ ជំនួសមកវិញ អ្នកអាចប្រើសេវា Translator ដើម្បីបកប្រែអត្ថបទដែលបង្កើតដោយសេវាបម្លែងសំឡេងទៅជាអត្ថបទ និងអត្ថបទនៃការឆ្លើយតបជាសំឡេង។ សេវានេះមាន REST API ដែលអ្នកអាចប្រើដើម្បីបកប្រែអត្ថបទ។

### កិច្ចការ - ប្រើធនធាន Translator ដើម្បីបកប្រែអត្ថបទ

1. កម្មវិធីកំណត់ម៉ោងឆ្លាតវៃរបស់អ្នកនឹងកំណត់ភាសា 2 ភាសា គឺភាសារបស់ម៉ាស៊ីនមេដែលត្រូវបានប្រើដើម្បីបណ្តុះបណ្តាល LUIS (ភាសាដូចគ្នានេះក៏ត្រូវបានប្រើដើម្បីបង្កើតសារសម្រាប់និយាយទៅកាន់អ្នកប្រើផងដែរ)និងភាសាដែលអ្នកប្រើនិយាយ។ ធ្វើបច្ចុប្បន្នភាព `language` អថេរ ឱ្យកំណត់ជាភាសាដែលអ្នកប្រើនឹងនិយាយ ហើយបន្ថែមអថេរថ្មីមួយឈ្មោះ `server_language` សម្រាប់ភាសាដែលប្រើដើម្បីបណ្តុះបណ្តាល LUIS៖

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ជំនួស `<user language>` ដោយឈ្មោះមូលដ្ឋានភាសាសម្រាប់ភាសាដែលអ្នកនឹងនិយាយ ឧទាហរណ៍ `fr-FR` សម្រាប់ភាសាបារាំង ឬ `zn-HK` សម្រាប់ភាសាកាតាំង។

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/km/bing-translate.348aa796d6efe2a9.webp)

1. បន្ថែមសោ API របស់ Translator នៅខាងក្រោម `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ជំនួស `<key>` ដោយសោ API សម្រាប់ធនធានសេវា Translator របស់អ្នក។

1. នៅខាងលើ `say` អនុគមន៍ កំណត់ `translate_text` អនុគមន៍ដែលនឹងបកប្រែអត្ថបទពីភាសាម៉ាស៊ីនមេទៅជាភាសាអ្នកប្រើ៖

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ភាសាដើម និងភាសាគោលដៅត្រូវបានបញ្ជូនទៅអនុគមន៍នេះ។ កម្មវិធីរបស់អ្នកត្រូវបម្លែងពីភាសាអ្នកប្រើទៅជាភាសាម៉ាស៊ីនមេនៅពេលសម្គាល់សំឡេង ហើយពីភាសាម៉ាស៊ីនមេទៅជាភាសាអ្នកប្រើនៅពេលផ្តល់មតិត្រឡប់ជាសំឡេង។

1. នៅក្នុងអនុគមន៍នេះ កំណត់ URL និងបឋមកថាសម្រាប់ការហៅ REST API៖

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL សម្រាប់ API នេះមិនកំណត់តាមទីតាំងជាក់លាក់ទេ។ ផ្ទុយទៅវិញ ទីតាំងត្រូវបានបញ្ជូនជាបឋមកថា។ សោ API ត្រូវបានប្រើដោយផ្ទាល់ ដូច្នេះមិនដូចសេវាសំឡេងទេ អ្នកមិនចាំបាច់ទទួលយកថូខឹនចូលប្រើពី token issuer API ឡើយ។

1. ខាងក្រោមនេះ កំណត់ប៉ារ៉ាម៉ែត្រ និងតួសំណើសម្រាប់ការហៅ៖

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ប៉ារ៉ាម៉ែត្រ `params` កំណត់ប៉ារ៉ាម៉ែត្រដែលត្រូវបញ្ជូនទៅការហៅ API ដោយបញ្ជូនភាសាដើម និងភាសាគោលដៅ។ ការហៅនេះនឹងបកប្រែអត្ថបទនៅក្នុងភាសា `from` ទៅជាភាសា `to` ។

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. ធ្វើការហៅទៅ REST API ហើយទទួលការឆ្លើយតប៖

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ការឆ្លើយតបដែលត្រឡប់មកវិញគឺជាអារេ JSON ដែលមានធាតុមួយផ្ទុកការបកប្រែ។ ធាតុនេះមានអារេសម្រាប់ការបកប្រែធាតុទាំងអស់ដែលបានបញ្ជូនក្នុងតួសំណើ។

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. ត្រឡប់ `test` លក្ខណៈសម្បត្តិពីការបកប្រែដំបូងនៃធាតុដំបូងក្នុងអារេ៖

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ធ្វើបច្ចុប្បន្នភាព `while True` រង្វិលជុំ ដើម្បីបកប្រែអត្ថបទពីការហៅទៅ `convert_speech_to_text` ពីភាសាអ្នកប្រើទៅជាភាសាម៉ាស៊ីនមេ៖

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    កូដនេះក៏បោះពុម្ពកំណែដើម និងកំណែដែលបានបកប្រែរបស់អត្ថបទទៅកុងសូលផងដែរ។

1. ធ្វើបច្ចុប្បន្នភាព `say` អនុគមន៍ ដើម្បីបកប្រែអត្ថបទដែលត្រូវនិយាយពីភាសាម៉ាស៊ីនមេទៅជាភាសាអ្នកប្រើ៖

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    កូដនេះក៏បោះពុម្ពកំណែដើម និងកំណែដែលបានបកប្រែរបស់អត្ថបទទៅកុងសូលផងដែរ។

1. ដំណើរការកូដរបស់អ្នក។ សូមប្រាកដថា​កម្មវិធីមុខងាររបស់អ្នកកំពុងដំណើរការ ហើយស្នើសុំកំណត់ម៉ោងជាភាសាអ្នកប្រើ ដោយនិយាយភាសានោះដោយខ្លួនឯង ឬប្រើកម្មវិធីបកប្រែ។

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 ដោយសារវិធីនិយាយអ្វីមួយមានភាពខុសគ្នាទៅតាមភាសានីមួយៗ អ្នកអាចទទួលបានការបកប្រែដែលខុសបន្តិចបន្តួចពីឧទាហរណ៍ដែលអ្នកបានផ្តល់ឱ្យ LUIS។ ប្រសិនបើដូច្នេះមែន សូមបន្ថែមឧទាហរណ៍បន្ថែមទៅក្នុង LUIS បណ្តុះបណ្តាលឡើងវិញ រួចបោះពុម្ពផ្សាយម៉ូដែលឡើងវិញ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) ។

😀 កម្មវិធីកំណត់ម៉ោងពហុភាសារបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->