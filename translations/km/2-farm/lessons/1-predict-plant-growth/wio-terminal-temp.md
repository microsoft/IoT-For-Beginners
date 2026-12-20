# វាស់សីតុណ្ហភាព - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបន្ថែមឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាពទៅក្នុង Wio Terminal របស់អ្នក ហើយអានតម្លៃសីតុណ្ហភាពពីវា។

## ផ្នែករឹង

Wio Terminal ត្រូវការឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព។

ឧបករណ៍ចាប់សញ្ញាដែលអ្នកនឹងប្រើគឺជា [ឧបករណ៍ចាប់សំណើម និងសីតុណ្ហភាព DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ដែលរួមបញ្ចូលឧបករណ៍ចាប់សញ្ញាចំនួន 2 ក្នុងកញ្ចប់តែមួយ។ វាមានប្រជាប្រិយភាពគួរសម ដោយមានឧបករណ៍ចាប់សញ្ញាជាច្រើនដែលអាចរកទិញបានជាលក្ខណៈពាណិជ្ជកម្ម និងរួមបញ្ចូលការចាប់សីតុណ្ហភាព សំណើម ហើយពេលខ្លះក៏មានសម្ពាធបរិយាកាសផងដែរ។ សមាសធាតុឧបករណ៍ចាប់សីតុណ្ហភាពគឺជា (NTC) ទែម៉៊ីស្ទ័រមេគុណសីតុណ្ហភាពអវិជ្ជមាន ដែលជាទែម៉៊ីស្ទ័រមួយប្រភេទដែលរេស៊ីស្តង់ថយចុះនៅពេលសីតុណ្ហភាពកើនឡើង។

នេះជាឧបករណ៍ចាប់សញ្ញាឌីជីថល ដូច្នេះវាមាន ADC ភ្ជាប់មកជាមួយ ដើម្បីបង្កើតសញ្ញាឌីជីថលដែលមានទិន្នន័យសីតុណ្ហភាព និងសំណើម ដែលមីក្រូកុងត្រូល័រអាចអានបាន។

### ភ្ជាប់ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព

ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព Grove អាចភ្ជាប់ទៅនឹងច្រកឌីជីថលរបស់ Wio Terminal។

#### កិច្ចការ - ភ្ជាប់ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព

ភ្ជាប់ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព។

![ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព Grove](../../../../../translated_images/km/grove-dht11.07f8eafceee17004.webp)

1. ដោតចុងម្ខាងនៃខ្សែ Grove ទៅក្នុងរន្ធរបស់ឧបករណ៍ចាប់សំណើម និងសីតុណ្ហភាព។ វាអាចដោតចូលបានតែមួយទិសប៉ុណ្ណោះ។

1. ខណៈពេល Wio Terminal មិនទាន់ភ្ជាប់ទៅកុំព្យូទ័រ ឬប្រភពថាមពលផ្សេងទៀត សូមភ្ជាប់ចុងម្ខាងទៀតនៃខ្សែ Grove ទៅនឹងរន្ធ Grove ខាងស្តាំរបស់ Wio Terminal នៅពេលអ្នកមើលអេក្រង់។ នេះជារន្ធដែលនៅឆ្ងាយបំផុតពីប៊ូតុងថាមពល។

![ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព Grove ដែលភ្ជាប់ទៅនឹងរន្ធខាងស្តាំ](../../../../../translated_images/km/wio-temperature-sensor.2934928f38c7f79a.webp)

## សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព

ឥឡូវនេះ អាចសរសេរកម្មវិធីឱ្យ Wio Terminal ប្រើឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាពដែលបានភ្ជាប់។

### កិច្ចការ៖ សរសេរកម្មវិធីសម្រាប់ឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាព

សរសេរកម្មវិធីឱ្យឧបករណ៍។

1. បង្កើតគម្រោង Wio Terminal ថ្មីស្រឡាងដោយប្រើ PlatformIO។ ដាក់ឈ្មោះគម្រោងនេះថា `temperature-sensor`. បន្ថែមកូដក្នុង `setup` អនុគមន៍ ដើម្បីកំណត់រចនាសម្ព័ន្ធច្រកសៀរៀល។

    > ⚠️ អ្នកអាចយោងទៅតាម [សេចក្តីណែនាំសម្រាប់បង្កើតគម្រោង PlatformIO នៅក្នុងគម្រោងទី 1 មេរៀនទី 1 ប្រសិនបើចាំបាច់](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. បន្ថែមភាពអាស្រ័យរបស់បណ្ណាល័យ Seeed Grove Humidity and Temperature ទៅក្នុងគម្រោង `platformio.ini` ឯកសារ៖

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ អ្នកអាចយោងទៅតាម [សេចក្តីណែនាំសម្រាប់បន្ថែមបណ្ណាល័យទៅក្នុងគម្រោង PlatformIO នៅក្នុងគម្រោងទី 1 មេរៀនទី 4 ប្រសិនបើចាំបាច់](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. បន្ថែម `#include` សេចក្តីប្រកាសខាងក្រោមទៅផ្នែកខាងលើនៃឯកសារ នៅក្រោម `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    វានាំចូលឯកសារដែលត្រូវការសម្រាប់ធ្វើអន្តរកម្មជាមួយឧបករណ៍ចាប់សញ្ញា។ `DHT.h` ឯកសារបឋមកថាមានកូដសម្រាប់ឧបករណ៍ចាប់សញ្ញាផ្ទាល់ ហើយការបន្ថែម `SPI.h` បឋមកថាធានាថាកូដដែលត្រូវការសម្រាប់ទាក់ទងជាមួយឧបករណ៍ចាប់សញ្ញា ត្រូវបានភ្ជាប់នៅពេលចងក្រងកម្មវិធី។

1. មុនអនុគមន៍`setup` សូមប្រកាសឧបករណ៍ចាប់សញ្ញា DHT៖

    ```cpp
    DHT dht(D0, DHT11);
    ```

    វាប្រកាសអាំងស្តង់ស៍នៃ `DHT` ថ្នាក់ដែលគ្រប់គ្រងឧបករណ៍ចាប់សញ្ញា **D**igital **H**umidity និង **T**emperature។ វាភ្ជាប់ទៅច្រក `D0`, រន្ធ Grove ខាងស្តាំរបស់ Wio Terminal។ ប៉ារ៉ាម៉ែត្រទីពីរប្រាប់កូដអំពីឧបករណ៍ចាប់សញ្ញាដែលកំពុងប្រើ គឺ *DHT11* ឧបករណ៍ចាប់សញ្ញា - បណ្ណាល័យដែលអ្នកកំពុងប្រើគាំទ្រប្រភេទផ្សេងទៀតនៃឧបករណ៍ចាប់សញ្ញានេះផងដែរ។

1. ក្នុងអនុគមន៍ `setup` សូមបន្ថែមកូដដើម្បីរៀបចំការតភ្ជាប់សៀរៀល៖

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. នៅចុងបញ្ចប់នៃអនុគមន៍ `setup` បន្ទាប់ពី `delay`ចុងក្រោយ សូមបន្ថែមការហៅមុខងារដើម្បីចាប់ផ្តើមឧបករណ៍ចាប់សញ្ញា DHT៖

    ```cpp
    dht.begin();
    ```

1. ក្នុងអនុគមន៍ `loop` សូមបន្ថែមកូដដើម្បីហៅឧបករណ៍ចាប់សញ្ញា និងបោះពុម្ពសីតុណ្ហភាពទៅកាន់ច្រកសៀរៀល៖

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    កូដនេះប្រកាសអារេទទេមួយដែលមាន float ចំនួន 2 ហើយបញ្ជូនវាទៅការហៅ `readTempAndHumidity` លើអាំងស្តង់ស៍ `DHT` ។ ការហៅនេះបំពេញអារេដោយតម្លៃចំនួន 2 គឺសំណើមត្រូវបានដាក់ក្នុងធាតុទី 0 នៃអារេ (សូមចងចាំថា ក្នុង C++ អារេរាប់ចាប់ពី 0 ដូច្នេះធាតុទី 0 គឺជាធាតុ «ទីមួយ» ក្នុងអារេ)ហើយសីតុណ្ហភាពត្រូវបានដាក់ក្នុងធាតុទី 1។

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. ស្ថាបនា និងផ្ទុកកូដឡើងទៅ Wio Terminal។

    > ⚠️ អ្នកអាចយោងទៅតាម [សេចក្តីណែនាំសម្រាប់បង្កើតគម្រោង PlatformIO នៅក្នុងគម្រោងទី 1 មេរៀនទី 1 ប្រសិនបើចាំបាច់](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. បន្ទាប់ពីផ្ទុកឡើងរួច អ្នកអាចតាមដានសីតុណ្ហភាពដោយប្រើម៉ូនីទ័រសៀរៀល៖

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) ។

😀 កម្មវិធីឧបករណ៍ចាប់សញ្ញាសីតុណ្ហភាពរបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->