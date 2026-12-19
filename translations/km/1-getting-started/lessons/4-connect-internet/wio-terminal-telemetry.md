# គ្រប់គ្រងអំពូលពេលយប់របស់អ្នកតាមអ៊ីនធឺណិត - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងផ្ញើទិន្នន័យ telemetry ដែលមានកម្រិតពន្លឺពី Wio Terminal របស់អ្នកទៅកាន់ MQTT broker។

## ដំឡើងបណ្ណាល័យ JSON សម្រាប់ Arduino

វិធីដ៏ពេញនិយមមួយក្នុងការផ្ញើសារតាម MQTT គឺប្រើ JSON។ មានបណ្ណាល័យ JSON សម្រាប់ Arduino ដែលធ្វើឱ្យការអាន និងសរសេរឯកសារ JSON កាន់តែងាយស្រួល។

### កិច្ចការ

ដំឡើងបណ្ណាល័យ JSON សម្រាប់ Arduino។

1. បើកគម្រោង nightlight ក្នុង VS Code។

1. បន្ថែមអត្ថបទខាងក្រោមជាបន្ទាត់បន្ថែមទៅក្នុង `lib_deps` បញ្ជីនៅក្នុង `platformio.ini` ឯកសារ៖

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    វានាំចូល [ArduinoJson](https://arduinojson.org), ដែលជាបណ្ណាល័យ JSON សម្រាប់ Arduino។

## បោះពុម្ពផ្សាយទិន្នន័យ telemetry

ជំហានបន្ទាប់គឺបង្កើតឯកសារ JSON ដែលមានទិន្នន័យ telemetry ហើយផ្ញើវាទៅកាន់ MQTT broker។

### កិច្ចការ - បោះពុម្ពផ្សាយទិន្នន័យ telemetry

បោះពុម្ពផ្សាយទិន្នន័យ telemetry ទៅកាន់ MQTT broker។

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃ `config.h` ឯកសារ ដើម្បីកំណត់ឈ្មោះប្រធានបទ telemetry សម្រាប់ MQTT broker៖

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    អថេរ `CLIENT_TELEMETRY_TOPIC` គឺជាប្រធានបទដែលឧបករណ៍នឹងបោះពុម្ពផ្សាយកម្រិតពន្លឺទៅកាន់។

1. បើក `main.cpp` ឯកសារ

1. បន្ថែម `#include` សេចក្តីណែនាំខាងក្រោមទៅផ្នែកខាងលើនៃឯកសារ៖

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. បន្ថែមកូដខាងក្រោមនៅក្នុង `loop` អនុគមន៍ នៅមុន `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    កូដនេះអានកម្រិតពន្លឺ ហើយបង្កើតឯកសារ JSON ដោយប្រើ ArduinoJson ដែលផ្ទុកកម្រិតពន្លឺនេះ។ បន្ទាប់មក ឯកសារនេះត្រូវបានសៀរៀលទៅជាខ្សែអក្សរ ហើយបោះពុម្ពផ្សាយលើប្រធានបទ MQTT សម្រាប់ទិន្នន័យ telemetry ដោយកម្មវិធីអតិថិជន MQTT។

1. បង្ហោះកូដទៅកាន់ Wio Terminal របស់អ្នក ហើយប្រើ Serial Monitor ដើម្បីមើលកម្រិតពន្លឺដែលកំពុងត្រូវបានផ្ញើទៅកាន់ MQTT broker។

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) ថត។

😀 អ្នកបានផ្ញើទិន្នន័យ telemetry ពីឧបករណ៍របស់អ្នកដោយជោគជ័យ។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->