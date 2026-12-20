# រកឃើញភាពជិត — Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបន្ថែមឧបករណ៍ចាប់សញ្ញាជិតទៅ Wio Terminal របស់អ្នក ហើយអានចម្ងាយពីវា។

## ផ្នែករឹង

Wio Terminal ត្រូវការឧបករណ៍ចាប់សញ្ញាជិតមួយ។

ឧបករណ៍ចាប់សញ្ញាដែលអ្នកនឹងប្រើគឺ [ឧបករណ៍ចាប់សញ្ញាចម្ងាយ Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). ឧបករណ៍ចាប់សញ្ញានេះប្រើម៉ូឌុលវាស់ចម្ងាយដោយឡាស៊ែរ ដើម្បីរកចម្ងាយ។ ឧបករណ៍ចាប់សញ្ញានេះមានចម្ងាយវាស់ចាប់ពី 10mm ដល់ 2000mm (1cm - 2m)ហើយនឹងរាយការណ៍តម្លៃក្នុងចន្លោះនេះបានយ៉ាងត្រឹមត្រូវ ដោយចម្ងាយលើសពី 1000mm នឹងត្រូវរាយការណ៍ជា 8109mm។

ឧបករណ៍វាស់ចម្ងាយដោយឡាស៊ែរស្ថិតនៅខាងក្រោយឧបករណ៍ចាប់សញ្ញា គឺនៅជ្រុងម្ខាងទៀតនៃរន្ធ Grove។

នេះជាឧបករណ៍ចាប់សញ្ញា I<sup>2</sup>C។

### ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា Time of Flight

ឧបករណ៍ចាប់សញ្ញា Grove Time of Flight អាចភ្ជាប់ទៅ Wio Terminal បាន។

#### កិច្ចការ - ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា Time of Flight

ភ្ជាប់ឧបករណ៍ចាប់សញ្ញា Time of Flight។

![ឧបករណ៍ចាប់សញ្ញា Grove Time of Flight](../../../../../translated_images/km/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. ដោតចុងម្ខាងនៃខ្សែ Grove ទៅក្នុងរន្ធនៅលើឧបករណ៍ចាប់សញ្ញា Time of Flight។ វាអាចដោតចូលបានតែមួយទិសប៉ុណ្ណោះ។

1. នៅពេល Wio Terminal ផ្តាច់ចេញពីកុំព្យូទ័រ ឬប្រភពថាមពលផ្សេងទៀត សូមភ្ជាប់ចុងម្ខាងទៀតនៃខ្សែ Grove ទៅនឹងរន្ធ Grove ខាងឆ្វេងរបស់ Wio Terminal នៅពេលអ្នកមើលអេក្រង់។ នេះគឺជារន្ធដែលនៅជិតបំផុតនឹងប៊ូតុងថាមពល។ វាជារន្ធឌីជីថល និង I<sup>2</sup>C រួមបញ្ចូលគ្នា។

![ឧបករណ៍ចាប់សញ្ញា Grove Time of Flight ភ្ជាប់នឹងរន្ធខាងឆ្វេង](../../../../../translated_images/km/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. ឥឡូវនេះ អ្នកអាចភ្ជាប់ Wio Terminal ទៅកុំព្យូទ័ររបស់អ្នកបាន។

## សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញា Time of Flight

ឥឡូវនេះ អាចសរសេរកម្មវិធីឱ្យ Wio Terminal ប្រើឧបករណ៍ចាប់សញ្ញា Time of Flight ដែលបានភ្ជាប់បាន។

### កិច្ចការ - សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញា Time of Flight

1. បង្កើតគម្រោង Wio Terminal ថ្មីទាំងស្រុងដោយប្រើ PlatformIO។ ដាក់ឈ្មោះគម្រោងនេះថា `distance-sensor`. បន្ថែមកូដក្នុង `setup` អនុគមន៍ ដើម្បីកំណត់រចនាសម្ព័ន្ធច្រកសៀរៀល។

1. បន្ថែមការពឹងផ្អែកលើបណ្ណាល័យឧបករណ៍ចាប់សញ្ញាចម្ងាយ Seeed Grove Time of Flight ទៅក្នុង `platformio.ini` ឯកសារ៖

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. នៅក្នុង `main.cpp`បន្ថែមកូដខាងក្រោមសេចក្តីណែនាំ include ដែលមានស្រាប់ ដើម្បីប្រកាស instance មួយនៃ `Seeed_vl53l0x` ថ្នាក់ សម្រាប់ធ្វើអន្តរកម្មជាមួយឧបករណ៍ចាប់សញ្ញា Time of Flight៖

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. បន្ថែមកូដខាងក្រោមនៅចុងបញ្ចប់នៃ `setup` អនុគមន៍ ដើម្បីចាប់ផ្តើមឧបករណ៍ចាប់សញ្ញា៖

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. នៅក្នុង `loop` អនុគមន៍ អានតម្លៃពីឧបករណ៍ចាប់សញ្ញា៖

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    កូដនេះចាប់ផ្តើមរចនាសម្ព័ន្ធទិន្នន័យមួយសម្រាប់អានទិន្នន័យចូល បន្ទាប់មកបញ្ជូនវាទៅកាន់ `PerformSingleRangingMeasurement` វិធីសាស្ត្រ ដែលនឹងបំពេញវាជាមួយនឹងការវាស់ចម្ងាយ។

1. នៅខាងក្រោមនេះ សរសេរការវាស់ចម្ងាយចេញ បន្ទាប់មកពន្យារពេល 1 វិនាទី៖

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. បង្កើត អាប់ឡូដ និងដំណើរការកូដនេះ។ អ្នកនឹងអាចមើលការវាស់ចម្ងាយតាមម៉ូនីទ័រសៀរៀលបាន។ ដាក់វត្ថុនៅជិតឧបករណ៍ចាប់សញ្ញា នោះអ្នកនឹងឃើញការវាស់ចម្ងាយ៖

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    ឧបករណ៍វាស់ចម្ងាយស្ថិតនៅខាងក្រោយឧបករណ៍ចាប់សញ្ញា ដូច្នេះត្រូវប្រាកដថាអ្នកប្រើផ្នែកត្រឹមត្រូវនៅពេលវាស់ចម្ងាយ។

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/km/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) ។

😀 កម្មវិធីឧបករណ៍ចាប់សញ្ញាជិតរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->