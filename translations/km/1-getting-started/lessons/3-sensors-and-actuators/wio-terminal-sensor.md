# បន្ថែមឧបករណ៍ចាប់សញ្ញា - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងប្រើឧបករណ៍ចាប់សញ្ញាពន្លឺនៅលើ Wio Terminal របស់អ្នក។

## ផ្នែករឹង

ឧបករណ៍ចាប់សញ្ញាសម្រាប់មេរៀននេះគឺជា **ឧបករណ៍ចាប់សញ្ញាពន្លឺ** ដែលប្រើ [photodiode](https://wikipedia.org/wiki/Photodiode) ដើម្បីបម្លែងពន្លឺទៅជាសញ្ញាអគ្គិសនី។ នេះជាឧបករណ៍ចាប់សញ្ញាអាណាឡូកដែលបញ្ជូនតម្លៃចំនួនគត់ពី 0 ដល់ 1,023 ដើម្បីបង្ហាញបរិមាណពន្លឺដែលទាក់ទងគ្នា ហើយមិនត្រូវនឹងឯកតារង្វាស់ស្តង់ដារណាមួយដូចជា [lux](https://wikipedia.org/wiki/Lux).

ឧបករណ៍ចាប់សញ្ញាពន្លឺត្រូវបានដំឡើងនៅក្នុង Wio Terminal ហើយអាចមើលឃើញតាមរយៈបង្អួចប្លាស្ទិកថ្លានៅខាងក្រោយ។

![ឧបករណ៍ចាប់សញ្ញាពន្លឺនៅផ្នែកខាងក្រោយរបស់ Wio Terminal](../../../../../translated_images/km/wio-light-sensor.b1f529f3c95f5165.webp)

## សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញាពន្លឺ

ឥឡូវនេះ អាចសរសេរកម្មវិធីឱ្យឧបករណ៍ប្រើឧបករណ៍ចាប់សញ្ញាពន្លឺដែលមានស្រាប់បាន។

### កិច្ចការ

សរសេរកម្មវិធីសម្រាប់ឧបករណ៍។

1. បើកគម្រោង nightlight នៅក្នុង VS Code ដែលអ្នកបានបង្កើតក្នុងផ្នែកមុននៃកិច្ចការនេះ

1. បន្ថែមបន្ទាត់ខាងក្រោមទៅផ្នែកខាងក្រោមនៃ `setup` អនុគមន៍៖

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    បន្ទាត់នេះកំណត់រចនាសម្ព័ន្ធជើងដែលប្រើសម្រាប់ទំនាក់ទំនងជាមួយផ្នែករឹងរបស់ឧបករណ៍ចាប់សញ្ញា។

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. លុបមាតិកានៃ `loop` អនុគមន៍។

1. បន្ថែមកូដខាងក្រោមទៅក្នុង `loop` អនុគមន៍ដែលឥឡូវទទេ។

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    កូដនេះអានតម្លៃអាណាឡូកពីជើង `WIO_LIGHT` ។ វាអានតម្លៃពី 0 ដល់ 1,023 ពីឧបករណ៍ចាប់សញ្ញាពន្លឺដែលមាននៅលើបន្ទះ។ បន្ទាប់មក តម្លៃនេះត្រូវបានបញ្ជូនទៅកាន់ច្រកសៀរៀល ដូច្នេះអ្នកអាចអានវានៅក្នុង Serial Monitor នៅពេលកូដនេះកំពុងដំណើរការ។ `Serial.print` សរសេរអត្ថបទដោយមិនបន្ថែមបន្ទាត់ថ្មីនៅខាងចុង ដូច្នេះបន្ទាត់នីមួយៗនឹងចាប់ផ្ដើមដោយ `Light value:` ហើយបញ្ចប់ដោយតម្លៃពន្លឺជាក់ស្តែង។

1. បន្ថែមការពន្យារពេលខ្លីមួយវិនាទី (1,000ms) នៅចុងបញ្ចប់នៃ `loop` ព្រោះមិនចាំបាច់ពិនិត្យកម្រិតពន្លឺជាបន្តបន្ទាប់ទេ។ ការពន្យារពេលជួយកាត់បន្ថយការប្រើប្រាស់ថាមពលរបស់ឧបករណ៍។

    ```cpp
    delay(1000);
    ```

1. ភ្ជាប់ Wio Terminal ទៅកុំព្យូទ័ររបស់អ្នកម្ដងទៀត ហើយផ្ទុកកូដថ្មីឡើង ដូចដែលអ្នកបានធ្វើពីមុន។

1. ភ្ជាប់ Serial Monitor។ តម្លៃពន្លឺនឹងបង្ហាញនៅក្នុងស្ថានីយ។ បិទបាំង និងបើកឱ្យឃើញឧបករណ៍ចាប់សញ្ញាពន្លឺនៅខាងក្រោយ Wio Terminal ហើយតម្លៃនឹងផ្លាស់ប្ដូរ។

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) ។

😀 ការបន្ថែមឧបករណ៍ចាប់សញ្ញាទៅក្នុងកម្មវិធី nightlight របស់អ្នកបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->