# បកប្រែសំឡេងនិយាយ - ឧបករណ៍ IoT និម្មិត

ក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបកប្រែសំឡេងនិយាយនៅពេលបម្លែងទៅជាអត្ថបទដោយប្រើសេវាសំឡេងនិយាយ បន្ទាប់មកបកប្រែអត្ថបទដោយប្រើសេវា Translator មុននឹងបង្កើតការឆ្លើយតបជាសំឡេងនិយាយ។

## ប្រើសេវាសំឡេងនិយាយដើម្បីបកប្រែសំឡេងនិយាយ

សេវាសំឡេងនិយាយអាចទទួលយកសំឡេងនិយាយ ហើយមិនត្រឹមតែបម្លែងវាទៅជាអត្ថបទក្នុងភាសាដដែលប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងបកប្រែលទ្ធផលទៅជាភាសាផ្សេងទៀតផងដែរ។

### កិច្ចការ - ប្រើសេវាសំឡេងនិយាយដើម្បីបកប្រែសំឡេងនិយាយ

1. បើក `smart-timer` គម្រោងក្នុង VS Code ហើយត្រូវប្រាកដថាបរិស្ថាននិម្មិតត្រូវបានផ្ទុកក្នុងស្ថានីយ។

1. បន្ថែមសេចក្តីថ្លែងការណ៍ import ខាងក្រោម import ដែលមានស្រាប់៖

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    នេះនាំចូលថ្នាក់ដែលប្រើសម្រាប់បកប្រែសំឡេងនិយាយ និង `requests` បណ្ណាល័យដែលនឹងត្រូវប្រើដើម្បីហៅសេវា Translator នៅពេលក្រោយក្នុងមេរៀននេះ។

1. កម្មវិធីកំណត់ម៉ោងឆ្លាតវៃរបស់អ្នកនឹងកំណត់ភាសាចំនួន 2 - ភាសារបស់ម៉ាស៊ីនមេដែលបានប្រើដើម្បីបណ្តុះបណ្តាល LUIS (ភាសាដូចគ្នានេះក៏ត្រូវបានប្រើដើម្បីបង្កើតសារដែលនិយាយទៅកាន់អ្នកប្រើប្រាស់ផងដែរ)ហើយភាសាដែលអ្នកប្រើប្រាស់និយាយ។ ធ្វើបច្ចុប្បន្នភាព `language` អថេរឱ្យជាភាសាដែលអ្នកប្រើប្រាស់នឹងនិយាយ ហើយបន្ថែមអថេរថ្មីមួយឈ្មោះ `server_language` សម្រាប់ភាសាដែលប្រើដើម្បីបណ្តុះបណ្តាល LUIS៖

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    ជំនួស `<user language>` ដោយឈ្មោះមូលដ្ឋានភាសាសម្រាប់ភាសាដែលអ្នកនឹងនិយាយ ឧទាហរណ៍ `fr-FR` សម្រាប់ភាសាបារាំង ឬ `zn-HK` សម្រាប់ភាសាកន្តាំង។

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/km/bing-translate.348aa796d6efe2a9.webp)

1. ជំនួស `recognizer_config` និង `recognizer` សេចក្តីប្រកាសដោយអត្ថបទខាងក្រោម៖

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    វាបង្កើតការកំណត់រចនាសម្ព័ន្ធការបកប្រែ ដើម្បីស្គាល់សំឡេងនិយាយជាភាសារបស់អ្នកប្រើប្រាស់ និងបង្កើតការបកប្រែជាភាសារបស់អ្នកប្រើប្រាស់និងម៉ាស៊ីនមេ។ បន្ទាប់មក វាប្រើការកំណត់រចនាសម្ព័ន្ធនេះដើម្បីបង្កើតឧបករណ៍ស្គាល់ការបកប្រែ - ឧបករណ៍ស្គាល់សំឡេងនិយាយដែលអាចបកប្រែលទ្ធផលនៃការស្គាល់សំឡេងនិយាយទៅជាភាសាច្រើន។

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. ធ្វើបច្ចុប្បន្នភាព `recognized` អនុគមន៍ ដោយជំនួសខ្លឹមសារទាំងមូលរបស់អនុគមន៍ដោយអត្ថបទខាងក្រោម៖

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    កូដនេះពិនិត្យមើលថាតើព្រឹត្តិការណ៍ recognized ត្រូវបានបង្កឡើងដោយសារសំឡេងនិយាយត្រូវបានបកប្រែឬអត់ (ព្រឹត្តិការណ៍នេះអាចកើតឡើងនៅពេលផ្សេងទៀតផងដែរ ដូចជាពេលសំឡេងនិយាយត្រូវបានស្គាល់ ប៉ុន្តែមិនត្រូវបានបកប្រែ)។ ប្រសិនបើសំឡេងនិយាយត្រូវបានបកប្រែ វានឹងស្វែងរកការបកប្រែក្នុងវចនានុក្រម `args.result.translations` ដែលត្រូវនឹងភាសារបស់ម៉ាស៊ីនមេ។

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. ដំណើរការកូដនេះដើម្បីសាកល្បងការបកប្រែ។ ត្រូវប្រាកដថាកម្មវិធី function app របស់អ្នកកំពុងដំណើរការ ហើយស្នើសុំកម្មវិធីកំណត់ម៉ោងជាភាសារបស់អ្នកប្រើប្រាស់ ដោយនិយាយភាសានោះដោយខ្លួនឯង ឬប្រើកម្មវិធីបកប្រែ។

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## បកប្រែអត្ថបទដោយប្រើសេវា Translator

សេវាសំឡេងនិយាយមិនគាំទ្រការបកប្រែអត្ថបទត្រឡប់ទៅជាសំឡេងនិយាយទេ។ ផ្ទុយទៅវិញ អ្នកអាចប្រើសេវា Translator ដើម្បីបកប្រែអត្ថបទ។ សេវានេះមាន REST API ដែលអ្នកអាចប្រើដើម្បីបកប្រែអត្ថបទ។

### កិច្ចការ - ប្រើធនធាន Translator ដើម្បីបកប្រែអត្ថបទ

1. បន្ថែមសោ API របស់ Translator នៅខាងក្រោម `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    ជំនួស `<key>` ដោយសោ API សម្រាប់ធនធានសេវា Translator របស់អ្នក។

1. នៅខាងលើ `say` អនុគមន៍ កំណត់អនុគមន៍ `translate_text` ដែលនឹងបកប្រែអត្ថបទពីភាសារបស់ម៉ាស៊ីនមេទៅជាភាសារបស់អ្នកប្រើប្រាស់៖

    ```python
    def translate_text(text):
    ```

1. នៅក្នុងអនុគមន៍នេះ កំណត់ URL និងបឋមកថាសម្រាប់ការហៅ REST API៖

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL សម្រាប់ API នេះមិនអាស្រ័យលើទីតាំងទេ ផ្ទុយទៅវិញ ទីតាំងត្រូវបានបញ្ជូនជាបឋមកថា។ សោ API ត្រូវបានប្រើដោយផ្ទាល់ ដូច្នេះមិនដូចសេវាសំឡេងនិយាយទេ មិនចាំបាច់ទទួលយកសញ្ញាសម្ងាត់ចូលប្រើពី token issuer API ឡើយ។

1. នៅខាងក្រោមនេះ កំណត់ប៉ារ៉ាម៉ែត្រ និងតួខ្លឹមសារសម្រាប់ការហៅ៖

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    នេះ `params` កំណត់ប៉ារ៉ាម៉ែត្រដែលត្រូវបញ្ជូនទៅការហៅ API ដោយបញ្ជូនភាសាដើម និងភាសាគោលដៅ។ ការហៅនេះនឹងបកប្រែអត្ថបទជាភាសា `from` ទៅជាភាសា `to` ។

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. ហៅ REST API ហើយទទួលបានការឆ្លើយតប៖

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    ការឆ្លើយតបដែលទទួលបានគឺជា JSON array ដែលមានធាតុមួយផ្ទុកការបកប្រែ។ ធាតុនេះមាន array សម្រាប់ការបកប្រែរបស់ធាតុទាំងអស់ដែលបានបញ្ជូនក្នុងតួខ្លឹមសារ។

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. ត្រឡប់ `test` លក្ខណសម្បត្តិពីការបកប្រែដំបូងនៃធាតុដំបូងក្នុង array៖

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. ធ្វើបច្ចុប្បន្នភាព `say` អនុគមន៍ ដើម្បីបកប្រែអត្ថបទដែលត្រូវនិយាយ មុនពេលបង្កើត SSML៖

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    កូដនេះក៏បោះពុម្ពកំណែដើម និងកំណែដែលបានបកប្រែរបស់អត្ថបទទៅកាន់កុងសូលផងដែរ។

1. ដំណើរការកូដរបស់អ្នក។ ត្រូវប្រាកដថាកម្មវិធី function app របស់អ្នកកំពុងដំណើរការ ហើយស្នើសុំកម្មវិធីកំណត់ម៉ោងជាភាសារបស់អ្នកប្រើប្រាស់ ដោយនិយាយភាសានោះដោយខ្លួនឯង ឬប្រើកម្មវិធីបកប្រែ។

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 ដោយសាររបៀបនិយាយអ្វីមួយខុសៗគ្នាទៅតាមភាសានីមួយៗ ការបកប្រែដែលអ្នកទទួលបានអាចខុសបន្តិចបន្តួចពីឧទាហរណ៍ដែលអ្នកបានផ្តល់ឱ្យ LUIS។ ប្រសិនបើដូច្នេះ សូមបន្ថែមឧទាហរណ៍បន្ថែមទៅក្នុង LUIS បណ្តុះបណ្តាលឡើងវិញ រួចបោះពុម្ពផ្សាយម៉ូដែលឡើងវិញ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [កូដ/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) ។

😀 កម្មវិធីកំណត់ម៉ោងពហុភាសារបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->