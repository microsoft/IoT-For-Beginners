# ផ្នែករឹង

អក្សរ **T** នៅក្នុង IoT គឺ **Things** ហើយសំដៅទៅលើឧបករណ៍ដែលធ្វើអន្តរកម្មជាមួយពិភពជុំវិញយើង។ គម្រោងនីមួយៗផ្អែកលើផ្នែករឹងជាក់ស្តែងដែលមានសម្រាប់សិស្ស និងអ្នកចូលចិត្តសាកល្បង។ យើងមានជម្រើសផ្នែករឹង IoT ពីរប្រភេទសម្រាប់ប្រើ ដោយអាស្រ័យលើចំណង់ចំណូលចិត្តផ្ទាល់ខ្លួន ចំណេះដឹង ឬចំណង់ចំណូលចិត្តផ្នែកភាសាសរសេរកម្មវិធី គោលដៅសិក្សា និងភាពអាចរកបាន។ យើងក៏បានផ្ដល់កំណែ «ផ្នែករឹងនិម្មិត» សម្រាប់អ្នកដែលមិនមានផ្នែករឹង ឬចង់ស្វែងយល់បន្ថែមមុននឹងសម្រេចចិត្តទិញផងដែរ។

> 💁 អ្នកមិនចាំបាច់ទិញផ្នែករឹង IoT ណាមួយដើម្បីបំពេញលំហាត់ទាំងនេះទេ។ អ្នកអាចធ្វើអ្វីៗគ្រប់យ៉ាងដោយប្រើផ្នែករឹង IoT និម្មិត។

ជម្រើសផ្នែករឹងរូបវន្តមាន Arduino ឬ Raspberry Pi។ វេទិកានីមួយៗមានគុណសម្បត្តិ និងគុណវិបត្តិរៀងៗខ្លួន ហើយចំណុចទាំងនេះត្រូវបានលើកឡើងទាំងអស់ក្នុងមេរៀនដំបូងមួយ។ ប្រសិនបើអ្នកមិនទាន់បានសម្រេចចិត្តជ្រើសរើសវេទិកាផ្នែករឹងទេ អ្នកអាចពិនិត្យមើល [មេរៀនទីពីរនៃគម្រោងដំបូង](./1-getting-started/lessons/2-deeper-dive/README.md) ដើម្បីសម្រេចថាវេទិកាផ្នែករឹងណាដែលអ្នកចាប់អារម្មណ៍ចង់សិក្សាជាងគេ។

ផ្នែករឹងជាក់លាក់ត្រូវបានជ្រើសរើសដើម្បីកាត់បន្ថយភាពស្មុគស្មាញនៃមេរៀន និងលំហាត់។ ទោះបីជាផ្នែករឹងផ្សេងទៀតអាចដំណើរការបានក៏ដោយ ក៏យើងមិនអាចធានាថាលំហាត់ទាំងអស់នឹងគាំទ្រឧបករណ៍របស់អ្នកដោយមិនចាំបាច់មានផ្នែករឹងបន្ថែមនោះទេ។ ឧទាហរណ៍ ឧបករណ៍ Arduino ជាច្រើនមិនមាន WiFi ដែលចាំបាច់សម្រាប់ភ្ជាប់ទៅ cloud ទេ ដូច្នេះហើយបានជាជ្រើសរើស Wio terminal ព្រោះវាមាន WiFi ស្រាប់។

អ្នកក៏ត្រូវការរបស់របរមិនមែនបច្ចេកទេសមួយចំនួនដែរ ដូចជាដី ឬដើមរុក្ខជាតិក្នុងផើង និងផ្លែឈើ ឬបន្លែ។

## ទិញឧបករណ៍ជាកញ្ចប់

![ឡូហ្គោ Seeed studios](../../translated_images/km/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios បានរៀបចំផ្នែករឹងទាំងអស់ជាកញ្ចប់ងាយស្រួលទិញ ដោយសប្បុរសយ៉ាងខ្លាំង៖

### Arduino - Wio Terminal

**[IoT សម្រាប់អ្នកចាប់ផ្ដើមដំបូង ជាមួយ Seeed និង Microsoft - ឧបករណ៍ចាប់ផ្ដើម Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![ឧបករណ៍ផ្នែករឹង Wio Terminal](../../translated_images/km/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT សម្រាប់អ្នកចាប់ផ្ដើមដំបូង ជាមួយ Seeed និង Microsoft - ឧបករណ៍ចាប់ផ្ដើម Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![ឧបករណ៍ផ្នែករឹង Raspberry Pi Terminal](../../translated_images/km/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

កូដឧបករណ៍ទាំងអស់សម្រាប់ Arduino គឺសរសេរជា C++។ ដើម្បីបំពេញលំហាត់ទាំងអស់ អ្នកនឹងត្រូវការរបស់ដូចខាងក្រោម៖

### ផ្នែករឹង Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *ជាជម្រើស* - ខ្សែ USB-C ឬអាដាប់ទ័រ USB-A ទៅ USB-C។ Wio terminal មានរន្ធ USB-C ហើយភ្ជាប់មកជាមួយខ្សែ USB-C ទៅ USB-A។ ប្រសិនបើកុំព្យូទ័រ PC ឬ Mac របស់អ្នកមានតែរន្ធ USB-C អ្នកនឹងត្រូវការខ្សែ USB-C ឬអាដាប់ទ័រ USB-A ទៅ USB-C។

### ឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍ធ្វើសកម្មភាពជាក់លាក់សម្រាប់ Arduino

ឧបករណ៍ទាំងនេះប្រើជាមួយឧបករណ៍ Arduino Wio terminal ប៉ុណ្ណោះ ហើយមិនពាក់ព័ន្ធនឹងការប្រើ Raspberry Pi ទេ។

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [ខ្សែ Jumper សម្រាប់ Breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* កាស ឬឧបករណ៍បំពងសំឡេងផ្សេងទៀតដែលមានរន្ធ 3.5mm ឬឧបករណ៍បំពងសំឡេង JST ដូចជា៖
  * [ឧបករណ៍បំពងសំឡេងបិទជិត Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* កាត microSD ទំហំ 16GB ឬតិចជាងនេះ ព្រមទាំងឧបករណ៍ភ្ជាប់ដើម្បីប្រើកាត SD ជាមួយកុំព្យូទ័ររបស់អ្នក ប្រសិនបើកុំព្យូទ័រមិនមានឧបករណ៍ភ្ជាប់ស្រាប់។ **ចំណាំ** - Wio Terminal គាំទ្រតែកាត SD ទំហំរហូតដល់ 16GB ប៉ុណ្ណោះ ហើយមិនគាំទ្រទំហំធំជាងនេះទេ។

## Raspberry Pi

កូដឧបករណ៍ទាំងអស់សម្រាប់ Raspberry Pi គឺសរសេរជា Python។ ដើម្បីបំពេញលំហាត់ទាំងអស់ អ្នកនឹងត្រូវការរបស់ដូចខាងក្រោម៖

### ផ្នែករឹង Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 កំណែចាប់ពី Pi 2B ឡើងទៅគួរតែដំណើរការជាមួយលំហាត់ក្នុងមេរៀនទាំងនេះ។ ប្រសិនបើអ្នកគ្រោងនឹងដំណើរការ VS Code ដោយផ្ទាល់លើ Pi នោះត្រូវការ Pi 4 ដែលមាន RAM ទំហំ 2GB ឬច្រើនជាងនេះ។ ប្រសិនបើអ្នកនឹងចូលប្រើ Pi ពីចម្ងាយ នោះ Pi 2B ឡើងទៅគ្រប់ម៉ូដែលនឹងដំណើរការបាន។
* កាត microSD (អ្នកអាចទិញឧបករណ៍ Raspberry Pi ជាកញ្ចប់ដែលមានកាត microSD មកជាមួយ)ព្រមទាំងឧបករណ៍ភ្ជាប់ដើម្បីប្រើកាត SD ជាមួយកុំព្យូទ័ររបស់អ្នក ប្រសិនបើកុំព្យូទ័រមិនមានឧបករណ៍ភ្ជាប់ស្រាប់។
* ប្រភពផ្គត់ផ្គង់ថាមពល USB (អ្នកអាចទិញឧបករណ៍ Raspberry Pi 4 ជាកញ្ចប់ដែលមានប្រភពផ្គត់ផ្គង់ថាមពលមកជាមួយ). ប្រសិនបើអ្នកប្រើ Raspberry Pi 4 អ្នកត្រូវការប្រភពផ្គត់ផ្គង់ថាមពល USB-C ចំណែកឧបករណ៍ជំនាន់មុនត្រូវការប្រភពផ្គត់ផ្គង់ថាមពល micro-USB។

### ឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍ធ្វើសកម្មភាពជាក់លាក់សម្រាប់ Raspberry Pi

ឧបករណ៍ទាំងនេះប្រើជាមួយ Raspberry Pi ប៉ុណ្ណោះ ហើយមិនពាក់ព័ន្ធនឹងការប្រើឧបករណ៍ Arduino ទេ។

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [ម៉ូឌុលកាមេរ៉ា Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* មីក្រូហ្វូន និងឧបករណ៍បំពងសំឡេង៖

  ប្រើមួយក្នុងចំណោមឧបករណ៍ខាងក្រោម (ឬឧបករណ៍សមមូល):
  * មីក្រូហ្វូន USB ណាមួយជាមួយឧបករណ៍បំពងសំឡេង USB ណាមួយ ឬឧបករណ៍បំពងសំឡេងដែលមានខ្សែរន្ធ 3.5mm ឬប្រើការបញ្ចេញសំឡេង HDMI ប្រសិនបើ Raspberry Pi របស់អ្នកភ្ជាប់ទៅម៉ូនីទ័រ ឬទូរទស្សន៍ដែលមានឧបករណ៍បំពងសំឡេង
  * កាស USB ណាមួយដែលមានមីក្រូហ្វូនភ្ជាប់មកជាមួយ
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ជាមួយ
    * កាស ឬឧបករណ៍បំពងសំឡេងផ្សេងទៀតដែលមានរន្ធ 3.5mm ឬឧបករណ៍បំពងសំឡេង JST ដូចជា៖
    * [ឧបករណ៍បំពងសំឡេងបិទជិត Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [ឧបករណ៍បំពងសំឡេង និងមីក្រូហ្វូន USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [ឧបករណ៍ចាប់សញ្ញាពន្លឺ Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [ប៊ូតុង Grove](https://www.seeedstudio.com/Grove-Button.html)

## ឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍ធ្វើសកម្មភាព

ឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍ធ្វើសកម្មភាពភាគច្រើនដែលត្រូវការត្រូវបានប្រើទាំងក្នុងផ្លូវសិក្សា Arduino និង Raspberry Pi៖

* [Grove LED](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) ចំនួន 2
* [ឧបករណ៍ចាប់សញ្ញាសំណើម និងសីតុណ្ហភាព Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [ឧបករណ៍ចាប់សញ្ញាសំណើមដីប្រភេទ capacitive Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [រ៉ឺឡេ Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [Grove GPS (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [ឧបករណ៍ចាប់សញ្ញាចម្ងាយ Time of flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## ផ្នែករឹងជាជម្រើស

មេរៀនស្ដីពីការស្រោចទឹកដោយស្វ័យប្រវត្តិដំណើរការដោយប្រើរ៉ឺឡេ។ ជាជម្រើស អ្នកអាចភ្ជាប់រ៉ឺឡេនេះទៅនឹងម៉ាស៊ីនបូមទឹកដែលដំណើរការដោយ USB ដោយប្រើផ្នែករឹងដែលមានរាយខាងក្រោម។

* [ម៉ាស៊ីនបូមទឹក 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [ស្ថានីយ USB](https://www.adafruit.com/product/3628)
* បំពង់ស៊ីលីកូន
* ខ្សែពណ៌ក្រហម និងខ្មៅ
* ទួណឺវីសក្បាលសំប៉ែតតូច

## ផ្នែករឹងនិម្មិត

ផ្លូវសិក្សាផ្នែករឹងនិម្មិតនឹងផ្ដល់កម្មវិធីសាកល្បងសម្រាប់ឧបករណ៍ចាប់សញ្ញា និងឧបករណ៍ធ្វើសកម្មភាព ដែលត្រូវបានអនុវត្តដោយប្រើ Python។ អាស្រ័យលើផ្នែករឹងដែលអ្នកមាន អ្នកអាចដំណើរការវាលើឧបករណ៍អភិវឌ្ឍន៍ធម្មតារបស់អ្នក ដូចជា Mac ឬ PC ឬដំណើរការវាលើ Raspberry Pi ហើយធ្វើត្រាប់តែផ្នែករឹងដែលអ្នកមិនមានប៉ុណ្ណោះ។ ឧទាហរណ៍ ប្រសិនបើអ្នកមានកាមេរ៉ា Raspberry Pi ប៉ុន្តែមិនមានឧបករណ៍ចាប់សញ្ញា Grove អ្នកអាចដំណើរការកូដឧបករណ៍និម្មិតលើ Pi របស់អ្នក និងធ្វើត្រាប់ឧបករណ៍ចាប់សញ្ញា Grove ប៉ុន្តែប្រើកាមេរ៉ារូបវន្ត។

ផ្នែករឹងនិម្មិតនឹងប្រើ [គម្រោង CounterFit](https://github.com/CounterFit-IoT/CounterFit).

ដើម្បីបំពេញមេរៀនទាំងនេះ អ្នកត្រូវមានកាមេរ៉ាបណ្ដាញ មីក្រូហ្វូន និងឧបករណ៍បញ្ចេញសំឡេង ដូចជាឧបករណ៍បំពងសំឡេង ឬកាស។ ឧបករណ៍ទាំងនេះអាចមានស្រាប់ក្នុងម៉ាស៊ីន ឬជាឧបករណ៍ខាងក្រៅ ហើយត្រូវកំណត់រចនាសម្ព័ន្ធឱ្យដំណើរការជាមួយប្រព័ន្ធប្រតិបត្តិការរបស់អ្នក និងអាចប្រើបានពីគ្រប់កម្មវិធី។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->