# បកប្រែសំឡេង - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបកប្រែអត្ថបទដោយប្រើសេវាកម្មបកប្រែ។

## បម្លែងអត្ថបទទៅជាសំឡេងដោយប្រើសេវាកម្មបកប្រែ

Speech service REST API មិនគាំទ្រការបកប្រែដោយផ្ទាល់ទេ។ ផ្ទុយទៅវិញ អ្នកអាចប្រើសេវាកម្ម Translator ដើម្បីបកប្រែអត្ថបទដែលបង្កើតដោយសេវាកម្មបម្លែងសំឡេងទៅជាអត្ថបទ និងអត្ថបទនៃការឆ្លើយតបដែលនិយាយចេញ។ សេវាកម្មនេះមាន REST API ដែលអ្នកអាចប្រើដើម្បីបកប្រែអត្ថបទ ប៉ុន្តែដើម្បីធ្វើឱ្យការប្រើប្រាស់កាន់តែងាយស្រួល វានឹងត្រូវបានរុំជាមួយ HTTP trigger មួយទៀតនៅក្នុងកម្មវិធី functions របស់អ្នក។

### កិច្ចការ - បង្កើតមុខងារ serverless ដើម្បីបកប្រែអត្ថបទ

1. បើក `smart-timer-trigger` គម្រោងរបស់អ្នកនៅក្នុង VS Code ហើយបើក terminal ដោយធានាថាបរិស្ថាននិម្មិតត្រូវបានធ្វើឱ្យសកម្ម។ បើមិនដូច្នោះទេ សូមបិទ terminal ហើយបង្កើតវាឡើងវិញ។

1. បើកឯកសារ `local.settings.json` ហើយបន្ថែមការកំណត់សម្រាប់ translator API key និងទីតាំង៖

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    ជំនួស `<key>` ដោយ API key សម្រាប់ធនធានសេវាកម្មបកប្រែរបស់អ្នក។ ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើតធនធានសេវាកម្មបកប្រែ។

1. បន្ថែម HTTP trigger ថ្មីទៅក្នុងកម្មវិធីនេះ ដោយដាក់ឈ្មោះថា `translate-text` ដោយប្រើពាក្យបញ្ជាខាងក្រោមពីក្នុង VS Code terminal នៅក្នុងថត root នៃគម្រោងកម្មវិធី functions៖

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    វានឹងបង្កើត HTTP trigger ឈ្មោះ `translate-text`.

1. ជំនួសខ្លឹមសារនៃឯកសារ `__init__.py` នៅក្នុងថត `translate-text` ដោយខ្លឹមសារខាងក្រោម៖

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    កូដនេះដកស្រង់អត្ថបទ និងភាសាពីសំណើ HTTP។ បន្ទាប់មក វាផ្ញើសំណើទៅ Translator REST API ដោយបញ្ជូនភាសាជាប៉ារ៉ាម៉ែត្រនៃ URL និងអត្ថបទដែលត្រូវបកប្រែជាតួសំណើ។ ចុងក្រោយ វាបញ្ជូនការបកប្រែត្រឡប់មកវិញ។

1. ដំណើរការកម្មវិធី functions របស់អ្នកនៅលើម៉ាស៊ីនមូលដ្ឋាន។ បន្ទាប់មក អ្នកអាចហៅវាដោយប្រើឧបករណ៍ដូចជា curl តាមរបៀបដូចគ្នានឹងការសាកល្បង `text-to-timer` HTTP trigger របស់អ្នកដែរ។ ត្រូវប្រាកដថាបានបញ្ជូនអត្ថបទដែលត្រូវបកប្រែ និងភាសានានាជាតួ JSON៖

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ឧទាហរណ៍នេះបកប្រែ *កំណត់កម្មវិធីកំណត់ម៉ោង ៣០ វិនាទី* ពីភាសាបារាំងទៅជាភាសាអង់គ្លេសអាមេរិក។ វានឹងបញ្ជូនត្រឡប់ *កំណត់កម្មវិធីកំណត់ម៉ោង ៣០ វិនាទី*.

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [កូដ/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ។

### កិច្ចការ - ប្រើមុខងារបកប្រែដើម្បីបកប្រែអត្ថបទ

1. បើក `smart-timer` គម្រោងនៅក្នុង VS Code ប្រសិនបើវាមិនទាន់បើក។

1. កម្មវិធីកំណត់ម៉ោងឆ្លាតវៃរបស់អ្នកនឹងកំណត់ភាសា ២ គឺ ភាសារបស់ម៉ាស៊ីនមេដែលបានប្រើដើម្បីបង្ហាត់ LUIS (ភាសាដដែលនេះក៏ត្រូវបានប្រើដើម្បីបង្កើតសារដែលនិយាយទៅកាន់អ្នកប្រើប្រាស់ផងដែរ)និងភាសាដែលអ្នកប្រើប្រាស់និយាយ។ ធ្វើបច្ចុប្បន្នភាព `LANGUAGE` ថេរ នៅក្នុងឯកសារ `config.h` header ឱ្យជាភាសាដែលអ្នកប្រើប្រាស់នឹងនិយាយ ហើយបន្ថែមថេរថ្មីមួយឈ្មោះ `SERVER_LANGUAGE` សម្រាប់ភាសាដែលបានប្រើដើម្បីបង្ហាត់ LUIS៖

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    ជំនួស `<user language>` ដោយឈ្មោះ locale សម្រាប់ភាសាដែលអ្នកនឹងនិយាយ ឧទាហរណ៍ `fr-FR` សម្រាប់ភាសាបារាំង ឬ `zn-HK` សម្រាប់ភាសាក្វាងទុង។

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/km/bing-translate.348aa796d6efe2a9.webp)

1. បន្ថែម translator API key និងទីតាំងនៅខាងក្រោម `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    ជំនួស `<KEY>` ដោយ API key សម្រាប់ធនធានសេវាកម្មបកប្រែរបស់អ្នក។ ជំនួស `<LOCATION>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើតធនធានសេវាកម្មបកប្រែ។

1. បន្ថែម URL របស់ translator trigger នៅខាងក្រោម `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    ជំនួស `<URL>` ដោយ URL សម្រាប់ `translate-text` HTTP trigger នៅក្នុងកម្មវិធី functions របស់អ្នក។ វានឹងដូចគ្នានឹងតម្លៃសម្រាប់ `TEXT_TO_TIMER_FUNCTION_URL`ដែរ លើកលែងតែឈ្មោះ function គឺ `translate-text` ជំនួសឱ្យ `text-to-timer`.

1. បន្ថែមឯកសារថ្មីទៅក្នុងថត `src` ឈ្មោះ `text_translator.h`.

1. ឯកសារថ្មីនេះ `text_translator.h` header នឹងមាន class សម្រាប់បកប្រែអត្ថបទ។ បន្ថែមខ្លឹមសារខាងក្រោមទៅក្នុងឯកសារនេះ ដើម្បីប្រកាស class នេះ៖

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    នេះប្រកាស `TextTranslator` class រួមជាមួយ instance នៃ class នេះ។ Class មាន field តែមួយសម្រាប់ WiFi client។

1. នៅក្នុងផ្នែក `public` របស់ class នេះ បន្ថែម method សម្រាប់បកប្រែអត្ថបទ៖

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    method នេះទទួលយកភាសាដែលត្រូវបកប្រែចេញពី និងភាសាដែលត្រូវបកប្រែទៅ។ នៅពេលដំណើរការសំឡេង សំឡេងនឹងត្រូវបានបកប្រែពីភាសារបស់អ្នកប្រើប្រាស់ទៅជាភាសារបស់ម៉ាស៊ីនមេ LUIS ហើយនៅពេលផ្តល់ការឆ្លើយតប វានឹងបកប្រែពីភាសារបស់ម៉ាស៊ីនមេ LUIS ទៅជាភាសារបស់អ្នកប្រើប្រាស់។

1. នៅក្នុង method នេះ បន្ថែមកូដដើម្បីបង្កើតតួ JSON ដែលមានអត្ថបទដែលត្រូវបកប្រែ និងភាសានានា៖

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោមដើម្បីផ្ញើតួសំណើទៅកម្មវិធីមុខងារ serverless៖

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. បន្ទាប់មក បន្ថែមកូដដើម្បីទទួលបានការឆ្លើយតប៖

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. ចុងក្រោយ បន្ថែមកូដដើម្បីបិទការតភ្ជាប់ និងបញ្ជូនអត្ថបទដែលបានបកប្រែត្រឡប់៖

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### កិច្ចការ - បកប្រែសំឡេងដែលបានស្គាល់ និងការឆ្លើយតប

1. បើក `main.cpp` ឯកសារ។

1. បន្ថែមបញ្ជា include នៅផ្នែកខាងលើនៃឯកសារ សម្រាប់ `TextTranslator` ឯកសារ header របស់ class៖

    ```cpp
    #include "text_translator.h"
    ```

1. អត្ថបទដែលនិយាយនៅពេលកំណត់ ឬផុតកំណត់កម្មវិធីកំណត់ម៉ោង ត្រូវតែបកប្រែ។ ដើម្បីធ្វើដូចនេះ បន្ថែមខាងក្រោមជាបន្ទាត់ទីមួយនៃ `say` function៖

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    វានឹងបកប្រែអត្ថបទទៅជាភាសារបស់អ្នកប្រើប្រាស់។

1. នៅក្នុង `processAudio` function អត្ថបទត្រូវបានទាញយកពីសំឡេងដែលបានថតដោយការហៅ `String text = speechToText.convertSpeechToText();` ។ បន្ទាប់ពីការហៅនេះ សូមបកប្រែអត្ថបទ៖

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    វានឹងបកប្រែអត្ថបទពីភាសារបស់អ្នកប្រើប្រាស់ទៅជាភាសាដែលបានប្រើនៅលើម៉ាស៊ីនមេ។

1. បង្កើតកូដនេះ បង្ហោះវាទៅ Wio Terminal របស់អ្នក ហើយសាកល្បងវាតាមរយៈ serial monitor។ នៅពេលអ្នកឃើញ `Ready` នៅក្នុង serial monitor សូមចុចប៊ូតុង C (ប៊ូតុងនៅខាងឆ្វេង ដែលនៅជិតបំផុតនឹងកុងតាក់បិទបើកថាមពល)ហើយនិយាយ។ ត្រូវប្រាកដថាកម្មវិធី functions របស់អ្នកកំពុងដំណើរការ ហើយស្នើសុំកំណត់កម្មវិធីកំណត់ម៉ោងជាភាសារបស់អ្នកប្រើប្រាស់ ដោយនិយាយភាសានោះដោយខ្លួនឯង ឬប្រើកម្មវិធីបកប្រែ។

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [កូដ/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ។

😀 កម្មវិធីកំណត់ម៉ោងពហុភាសារបស់អ្នកដំណើរការជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->