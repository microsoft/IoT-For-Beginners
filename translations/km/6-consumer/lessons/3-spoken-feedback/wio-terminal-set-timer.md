# កំណត់ម៉ោង - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងហៅកូដ serverless របស់អ្នក ដើម្បីស្វែងយល់ពីការនិយាយ ហើយកំណត់ម៉ោងនៅលើ Wio Terminal របស់អ្នក ដោយផ្អែកលើលទ្ធផល។

## កំណត់ម៉ោង

អត្ថបទដែលទទួលបានត្រឡប់មកពីការហៅបម្លែងសំឡេងទៅជាអត្ថបទ ត្រូវផ្ញើទៅកាន់កូដ serverless របស់អ្នក ដើម្បីឱ្យ LUIS ដំណើរការ ហើយទទួលបានចំនួនវិនាទីសម្រាប់កម្មវិធីកំណត់ម៉ោង។ ចំនួនវិនាទីនេះអាចប្រើដើម្បីកំណត់ម៉ោង។

មីក្រូកុងត្រូល័រមិនមានការគាំទ្រដើមសម្រាប់ខ្សែស្រឡាយច្រើននៅក្នុង Arduino ទេ ដូច្នេះមិនមានថ្នាក់កម្មវិធីកំណត់ម៉ោងស្តង់ដារដូចដែលអ្នកអាចជួបប្រទះនៅពេលសរសេរកូដក្នុង Python ឬភាសាកម្រិតខ្ពស់ផ្សេងទៀតឡើយ។ ជំនួសមកវិញ អ្នកអាចប្រើបណ្ណាល័យកម្មវិធីកំណត់ម៉ោងដែលដំណើរការដោយវាស់រយៈពេលដែលកន្លងផុតក្នុង `loop` មុខងារ ហើយហៅមុខងារនានានៅពេលដល់ពេលកំណត់។

### កិច្ចការ - ផ្ញើអត្ថបទទៅមុខងារ serverless

1. បើក `smart-timer` គម្រោងនៅក្នុង VS Code ប្រសិនបើវាមិនទាន់បើក។

1. បើក `config.h` ឯកសារបឋមកថា ហើយបន្ថែម URL សម្រាប់កម្មវិធីមុខងាររបស់អ្នក៖

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    ជំនួស `<URL>` ដោយ URL សម្រាប់កម្មវិធីមុខងាររបស់អ្នក ដែលអ្នកបានទទួលនៅជំហានចុងក្រោយនៃមេរៀនមុន ដោយចង្អុលទៅអាសយដ្ឋាន IP របស់ម៉ាស៊ីនក្នុងតំបន់របស់អ្នក ដែលកំពុងដំណើរការកម្មវិធីមុខងារ។

1. បង្កើតឯកសារថ្មីនៅក្នុងថត `src` ដែលមានឈ្មោះថា `language_understanding.h`។ វានឹងប្រើសម្រាប់កំណត់ថ្នាក់មួយ ដើម្បីផ្ញើសំឡេងនិយាយដែលបានស្គាល់ទៅកាន់កម្មវិធីមុខងាររបស់អ្នក ហើយបម្លែងវាទៅជាចំនួនវិនាទីដោយប្រើ LUIS។

1. បន្ថែមកូដខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារនេះ៖

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    វារួមបញ្ចូលឯកសារបឋមកថាមួយចំនួនដែលត្រូវការ។

1. កំណត់ថ្នាក់មួយដែលមានឈ្មោះថា `LanguageUnderstanding`ហើយប្រកាស instance មួយនៃថ្នាក់នេះ៖

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. ដើម្បីហៅកម្មវិធី functions របស់អ្នក អ្នកត្រូវប្រកាស WiFi client មួយ។ បន្ថែមកូដខាងក្រោមទៅក្នុងផ្នែក `private` របស់ថ្នាក់៖

    ```cpp
    WiFiClient _client;
    ```

1. នៅក្នុងផ្នែក `public` ប្រកាស method មួយដែលមានឈ្មោះថា `GetTimerDuration` សម្រាប់ហៅកម្មវិធី functions៖

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. នៅក្នុង method `GetTimerDuration` បន្ថែមកូដខាងក្រោម ដើម្បីបង្កើត JSON ដែលត្រូវផ្ញើទៅកម្មវិធី functions៖

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    វាបម្លែងអត្ថបទដែលបានបញ្ជូនទៅកាន់ method `GetTimerDuration` ទៅជា JSON ដូចខាងក្រោម៖

    ```json
    {
        "text" : "<text>"
    }
    ```

    ដែល `<text>` ជាអត្ថបទដែលបានបញ្ជូនទៅកាន់មុខងារ។

1. ខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម ដើម្បីហៅកម្មវិធី functions៖

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    វាធ្វើសំណើ POST ទៅកាន់កម្មវិធី functions ដោយបញ្ជូនតួ JSON និងទទួលកូដឆ្លើយតប។

1. បន្ថែមកូដខាងក្រោមនៅពីក្រោមនេះ៖

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    កូដនេះពិនិត្យកូដឆ្លើយតប។ ប្រសិនបើវាជា 200 (ជោគជ័យ)នោះចំនួនវិនាទីសម្រាប់កម្មវិធីកំណត់ម៉ោងនឹងត្រូវបានទាញយកពីតួឆ្លើយតប។ បើមិនដូច្នោះទេ កំហុសមួយនឹងត្រូវបានបញ្ជូនទៅម៉ូនីទ័រសៀរៀល ហើយចំនួនវិនាទីនឹងត្រូវកំណត់ជា 0។

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃ method នេះ ដើម្បីបិទការតភ្ជាប់ HTTP ហើយត្រឡប់ចំនួនវិនាទី៖

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. នៅក្នុងឯកសារ `main.cpp` បញ្ចូលឯកសារបឋមកថាថ្មីនេះ៖

    ```cpp
    #include "speech_to_text.h"
    ```

1. នៅចុងបញ្ចប់នៃមុខងារ `processAudio` ហៅ method `GetTimerDuration` ដើម្បីទទួលបានរយៈពេលកម្មវិធីកំណត់ម៉ោង៖

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    វាបម្លែងអត្ថបទពីការហៅទៅកាន់ថ្នាក់ `SpeechToText` ទៅជាចំនួនវិនាទីសម្រាប់កម្មវិធីកំណត់ម៉ោង។

### កិច្ចការ - កំណត់ម៉ោង

ចំនួនវិនាទីអាចប្រើដើម្បីកំណត់ម៉ោង។

1. បន្ថែមភាពអាស្រ័យលើបណ្ណាល័យខាងក្រោមទៅក្នុងឯកសារ `platformio.ini` ដើម្បីបន្ថែមបណ្ណាល័យសម្រាប់កំណត់ម៉ោង៖

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. បន្ថែមសេចក្តីណែនាំ include សម្រាប់បណ្ណាល័យនេះទៅក្នុងឯកសារ `main.cpp` ៖

    ```cpp
    #include <arduino-timer.h>
    ```

1. នៅពីលើមុខងារ `processAudio` បន្ថែមកូដខាងក្រោម៖

    ```cpp
    auto timer = timer_create_default();
    ```

    កូដនេះប្រកាសកម្មវិធីកំណត់ម៉ោងមួយដែលមានឈ្មោះថា `timer`.

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម៖

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    មុខងារ `say` នេះនៅទីបំផុតនឹងបម្លែងអត្ថបទទៅជាសំឡេង ប៉ុន្តែឥឡូវនេះ វាគ្រាន់តែសរសេរអត្ថបទដែលបានបញ្ជូនទៅក្នុងម៉ូនីទ័រសៀរៀលប៉ុណ្ណោះ។

1. នៅខាងក្រោមមុខងារ `say` បន្ថែមកូដខាងក្រោម៖

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    នេះគឺជាមុខងារ callback ដែលនឹងត្រូវហៅនៅពេលកម្មវិធីកំណត់ម៉ោងផុតកំណត់។ វាទទួលសារមួយដើម្បីប្រាប់ថាពេលណាកម្មវិធីកំណត់ម៉ោងផុតកំណត់។ កម្មវិធីកំណត់ម៉ោងអាចដំណើរការម្តងហើយម្តងទៀតបាន ហើយអាចគ្រប់គ្រងដោយតម្លៃត្រឡប់របស់ callback នេះ — វាត្រឡប់ `false`ដើម្បីប្រាប់កម្មវិធីកំណត់ម៉ោងកុំឱ្យដំណើរការម្តងទៀត។

1. បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃមុខងារ `processAudio` ៖

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    កូដនេះពិនិត្យចំនួនវិនាទីសរុប ហើយប្រសិនបើវាជា 0 នោះវាចាកចេញពីការហៅមុខងារ ដូច្នេះមិនមានកម្មវិធីកំណត់ម៉ោងណាមួយត្រូវបានកំណត់ទេ។ បន្ទាប់មក វាបម្លែងចំនួនវិនាទីសរុបទៅជានាទី និងវិនាទី។

1. នៅខាងក្រោមកូដនេះ បន្ថែមកូដខាងក្រោម ដើម្បីបង្កើតសារប្រាប់ពេលកម្មវិធីកំណត់ម៉ោងចាប់ផ្តើម៖

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. នៅខាងក្រោមនេះ បន្ថែមកូដស្រដៀងគ្នា ដើម្បីបង្កើតសារប្រាប់ពេលកម្មវិធីកំណត់ម៉ោងផុតកំណត់៖

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. បន្ទាប់ពីនេះ បង្ហាញសារថាកម្មវិធីកំណត់ម៉ោងបានចាប់ផ្តើម៖

    ```cpp
    say(begin_message);
    ```

1. នៅចុងបញ្ចប់នៃមុខងារនេះ ចាប់ផ្តើមកម្មវិធីកំណត់ម៉ោង៖

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    វាធ្វើឱ្យកម្មវិធីកំណត់ម៉ោងចាប់ផ្តើម។ កម្មវិធីកំណត់ម៉ោងត្រូវបានកំណត់ដោយប្រើមីលីវិនាទី ដូច្នេះចំនួនវិនាទីសរុបត្រូវបានគុណនឹង 1,000 ដើម្បីបម្លែងទៅជាមីលីវិនាទី។ មុខងារ `timerExpired` ត្រូវបានបញ្ជូនជាមុខងារ callback ហើយ `end_message` ត្រូវបានបញ្ជូនជាអាគុយម៉ង់សម្រាប់បញ្ជូនទៅ callback។ callback នេះទទួលតែអាគុយម៉ង់ `void *` ប៉ុណ្ណោះ ដូច្នេះខ្សែអក្សរត្រូវបានបម្លែងទៅជាទម្រង់សមស្រប។

1. ចុងក្រោយ កម្មវិធីកំណត់ម៉ោងត្រូវ *ដំណើរការរាប់ចង្វាក់*, ហើយវាត្រូវបានធ្វើនៅក្នុងមុខងារ `loop` ។ បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃមុខងារ `loop` ៖

    ```cpp
    timer.tick();
    ```

1. បង្កើតកូដនេះ បង្ហោះវាទៅ Wio Terminal របស់អ្នក ហើយសាកល្បងវាតាមរយៈម៉ូនីទ័រសៀរៀល។ នៅពេលអ្នកឃើញ `Ready` នៅក្នុងម៉ូនីទ័រសៀរៀល សូមចុចប៊ូតុង C (ប៊ូតុងនៅខាងឆ្វេងបំផុត ជិតកុងតាក់ថាមពល)ហើយនិយាយ។ សំឡេងរយៈពេល 4 វិនាទីនឹងត្រូវបានថត បម្លែងទៅជាអត្ថបទ បន្ទាប់មកផ្ញើទៅកម្មវិធីមុខងាររបស់អ្នក ហើយកម្មវិធីកំណត់ម៉ោងនឹងត្រូវបានកំណត់។ សូមប្រាកដថាកម្មវិធី functions របស់អ្នកកំពុងដំណើរការក្នុងមូលដ្ឋាន។

    អ្នកនឹងឃើញពេលកម្មវិធីកំណត់ម៉ោងចាប់ផ្តើម និងពេលវាបញ្ចប់។

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) ។

😀 កម្មវិធីកំណត់ម៉ោងរបស់អ្នកដំណើរការដោយជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->