# ឌិកូដទិន្នន័យ GPS - Wio Terminal

ក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងឌិកូដសារប្រយោគ NMEA ដែល Wio Terminal អានពីឧបករណ៍ចាប់សញ្ញា GPS ហើយស្រង់រយៈទទឹង និងរយៈបណ្តោយចេញ។

## ឌិកូដទិន្នន័យ GPS

នៅពេលអានទិន្នន័យ NMEA ដើមពីច្រកសៀរៀលរួចហើយ អ្នកអាចឌិកូដវាដោយប្រើបណ្ណាល័យ NMEA ប្រភពបើកចំហ។

### កិច្ចការ - ឌិកូដទិន្នន័យ GPS

សរសេរកម្មវិធីឱ្យឧបករណ៍ឌិកូដទិន្នន័យ GPS។

1. បើក `gps-sensor` គម្រោងកម្មវិធី ប្រសិនបើវាមិនទាន់បើកនៅឡើយទេ

1. បន្ថែមភាពអាស្រ័យលើបណ្ណាល័យសម្រាប់ [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ទៅក្នុងគម្រោង `platformio.ini` ឯកសារ។ បណ្ណាល័យនេះមានកូដសម្រាប់ឌិកូដទិន្នន័យ NMEA។

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. នៅក្នុង `main.cpp`, បន្ថែមសេចក្តីណែនាំ include សម្រាប់បណ្ណាល័យ TinyGPSPlus៖

    ```cpp
    #include <TinyGPS++.h>
    ```

1. នៅខាងក្រោមការប្រកាសរបស់ `Serial3`ប្រកាសវត្ថុ TinyGPSPlus ដើម្បីដំណើរការសារប្រយោគ NMEA៖

    ```cpp
    TinyGPSPlus gps;
    ```

1. ផ្លាស់ប្តូរខ្លឹមសារនៃ `printGPSData` អនុគមន៍ទៅជាដូចខាងក្រោម៖

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    កូដនេះអានតួអក្សរបន្ទាប់ពីច្រកសៀរៀល UART ទៅក្នុង `gps` ឧបករណ៍ឌិកូដ NMEA។ បន្ទាប់ពីតួអក្សរនីមួយៗ វានឹងពិនិត្យថាតើឧបករណ៍ឌិកូដបានអានសារប្រយោគត្រឹមត្រូវឬអត់ រួចពិនិត្យថាតើវាបានអានទីតាំងត្រឹមត្រូវឬអត់។ ប្រសិនបើទីតាំងត្រឹមត្រូវ វានឹងផ្ញើទីតាំងនោះទៅម៉ូនីទ័រសៀរៀល ព្រមទាំងចំនួនផ្កាយរណបដែលបានរួមចំណែកក្នុងការកំណត់ទីតាំងនេះ។

1. បង្កើតកូដ ហើយផ្ទុកឡើងទៅកាន់ Wio Terminal។

1. នៅពេលផ្ទុកឡើងរួច អ្នកអាចតាមដានទិន្នន័យទីតាំង GPS ដោយប្រើម៉ូនីទ័រសៀរៀល។

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុង [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) ថតឯកសារ។

😀 កម្មវិធីឧបករណ៍ចាប់សញ្ញា GPS របស់អ្នកដែលមានការឌិកូដទិន្នន័យ បានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->