# ថតរូប - Raspberry Pi

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងបន្ថែមឧបករណ៍ចាប់សញ្ញាកាមេរ៉ាទៅ Raspberry Pi របស់អ្នក ហើយអានរូបភាពពីវា។

## ផ្នែករឹង

Raspberry Pi ត្រូវការកាមេរ៉ាមួយ។

កាមេរ៉ាដែលអ្នកនឹងប្រើគឺ [ម៉ូឌុលកាមេរ៉ា Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/). កាមេរ៉ានេះត្រូវបានរចនាឡើងឱ្យដំណើរការជាមួយ Raspberry Pi ហើយភ្ជាប់តាមរយៈឧបករណ៍ភ្ជាប់ពិសេសនៅលើ Pi។

> 💁 កាមេរ៉ានេះប្រើ [Camera Serial Interface ដែលជាពិធីការរបស់ Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface)ដែលគេស្គាល់ថា MIPI-CSI។ នេះជាពិធីការពិសេសសម្រាប់បញ្ជូនរូបភាព

## ភ្ជាប់កាមេរ៉ា

អាចភ្ជាប់កាមេរ៉ាទៅ Raspberry Pi ដោយប្រើខ្សែបូ។

### កិច្ចការ - ភ្ជាប់កាមេរ៉ា

![កាមេរ៉ា Raspberry Pi](../../../../../translated_images/km/pi-camera-module.4278753c31bd6e75.webp)

1. បិទ Pi។

1. ភ្ជាប់ខ្សែបូដែលភ្ជាប់មកជាមួយកាមេរ៉ាទៅកាមេរ៉ា។ ដើម្បីធ្វើដូចនេះ សូមទាញឃ្លីបប្លាស្ទិកខ្មៅនៅក្នុងប្រដាប់កាន់ថ្នមៗ ដើម្បីឱ្យវារបើកចេញបន្តិច បន្ទាប់មករុញខ្សែចូលក្នុងរន្ធ ដោយឱ្យផ្នែកពណ៌ខៀវបែរចេញពីកញ្ចក់ និងបន្ទះម្ជុលដែកបែរទៅរកកញ្ចក់។ នៅពេលរុញចូលដល់ទីតាំង សូមរុញឃ្លីបប្លាស្ទិកខ្មៅត្រឡប់ទៅទីតាំងដើមវិញ។

    អ្នកអាចមើលចលនាបង្ហាញពីរបៀបបើកឃ្លីប និងបញ្ចូលខ្សែនៅក្នុងឯកសារ [ការណែនាំអំពីការចាប់ផ្តើមប្រើ Raspberry Pi ជាមួយម៉ូឌុលកាមេរ៉ា](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![ខ្សែបូដែលបានបញ្ចូលទៅក្នុងម៉ូឌុលកាមេរ៉ា](../../../../../translated_images/km/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. ដក Grove Base Hat ចេញពី Pi។

1. បញ្ចូនខ្សែបូតាមរន្ធកាមេរ៉ានៅលើ Grove Base Hat។ ត្រូវប្រាកដថាផ្នែកពណ៌ខៀវនៃខ្សែបែរទៅរករន្ធអាណាឡូកដែលមានស្លាក **A0**, **A1** ជាដើម។

    ![ខ្សែបូដែលបញ្ចូនកាត់ Grove Base Hat](../../../../../translated_images/km/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. បញ្ចូលខ្សែបូទៅក្នុងរន្ធកាមេរ៉ានៅលើ Pi។ ម្តងទៀត សូមទាញឃ្លីបប្លាស្ទិកខ្មៅឡើង បញ្ចូលខ្សែ រួចរុញឃ្លីបត្រឡប់ចូលវិញ។ ផ្នែកពណ៌ខៀវនៃខ្សែគួរតែបែរទៅរករន្ធ USB និង Ethernet។

    ![ខ្សែបូដែលបានភ្ជាប់ទៅនឹងរន្ធកាមេរ៉ានៅលើ Pi](../../../../../translated_images/km/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. ដំឡើង Grove Base Hat ត្រឡប់វិញ

## សរសេរកម្មវិធីសម្រាប់កាមេរ៉ា

ឥឡូវនេះអាចសរសេរកម្មវិធីឱ្យ Raspberry Pi ប្រើកាមេរ៉ាបាន ដោយប្រើបណ្ណាល័យ Python [PiCamera](https://pypi.org/project/picamera/) .

### កិច្ចការ - បើកមុខងារកាមេរ៉ាចាស់

ជាអកុសល នៅពេលចេញផ្សាយ Raspberry Pi OS Bullseye កម្មវិធីកាមេរ៉ាដែលភ្ជាប់មកជាមួយប្រព័ន្ធប្រតិបត្តិការបានផ្លាស់ប្តូរ ដែលមានន័យថា តាមលំនាំដើម PiCamera លែងដំណើរការទៀតហើយ។ កម្មវិធីជំនួសមួយឈ្មោះ PiCamera2 កំពុងស្ថិតក្នុងការអភិវឌ្ឍ ប៉ុន្តែមិនទាន់រួចរាល់សម្រាប់ប្រើនៅឡើយទេ។

សម្រាប់ពេលនេះ អ្នកអាចកំណត់ Pi របស់អ្នកទៅជាមុខងារកាមេរ៉ាចាស់ ដើម្បីឱ្យ PiCamera ដំណើរការ។ រន្ធកាមេរ៉ាក៏ត្រូវបានបិទតាមលំនាំដើមដែរ ប៉ុន្តែការបើកកម្មវិធីកាមេរ៉ាចាស់នឹងបើករន្ធនេះដោយស្វ័យប្រវត្តិ។

1. បើក Pi ហើយរង់ចាំឱ្យវាចាប់ផ្ដើមដំណើរការ

1. បើក VS Code ដោយផ្ទាល់នៅលើ Pi ឬភ្ជាប់តាមរយៈផ្នែកបន្ថែម Remote SSH។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមពីស្ថានីយ៖

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    វានឹងបិទបើកការកំណត់មួយ ដើម្បីបើកកម្មវិធីកាមេរ៉ាចាស់ បន្ទាប់មកចាប់ផ្ដើម Pi ឡើងវិញ ដើម្បីឱ្យការកំណត់នោះមានប្រសិទ្ធភាព។

1. រង់ចាំឱ្យ Pi ចាប់ផ្ដើមឡើងវិញ រួចបើក VS Code ម្ដងទៀត។

### កិច្ចការ - សរសេរកម្មវិធីសម្រាប់កាមេរ៉ា

សរសេរកម្មវិធីសម្រាប់ឧបករណ៍។

1. ពីស្ថានីយ បង្កើតថតថ្មីមួយនៅក្នុង `pi` ថត home របស់អ្នកប្រើ ដែលមានឈ្មោះ `fruit-quality-detector`. បង្កើតឯកសារមួយនៅក្នុងថតនេះ ដែលមានឈ្មោះ `app.py`.

1. បើកថតនេះនៅក្នុង VS Code

1. ដើម្បីប្រើកាមេរ៉ា អ្នកអាចប្រើបណ្ណាល័យ Python PiCamera។ ដំឡើងកញ្ចប់ Pip សម្រាប់វា ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    pip3 install picamera
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុងឯកសារ `app.py` របស់អ្នក៖

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    កូដនេះនាំចូលបណ្ណាល័យមួយចំនួនដែលត្រូវការ រួមទាំងបណ្ណាល័យ `PiCamera` ។

1. បន្ថែមកូដខាងក្រោមនេះ ដើម្បីចាប់ផ្ដើមកាមេរ៉ា៖

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    កូដនេះបង្កើតវត្ថុ PiCamera ហើយកំណត់គុណភាពបង្ហាញជា 640x480។ ទោះបីជាគាំទ្រគុណភាពបង្ហាញខ្ពស់ជាងនេះក៏ដោយ (រហូតដល់ 3280x2464)កម្មវិធីចាត់ថ្នាក់រូបភាពដំណើរការជាមួយរូបភាពតូចជាងនេះច្រើន (227x227) ដូច្នេះមិនចាំបាច់ថត និងផ្ញើរូបភាពដែលមានទំហំធំជាងនេះទេ។

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/km/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    កាមេរ៉ាត្រូវការពេលពីរបីវិនាទីដើម្បីចាប់ផ្ដើម ដូច្នេះ `time.sleep(2)`

1. បន្ថែមកូដខាងក្រោមនេះ ដើម្បីចាប់យករូបភាពជាទិន្នន័យគោលពីរ៖

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    កូដនេះបង្កើតវត្ថុ `BytesIO` មួយសម្រាប់ផ្ទុកទិន្នន័យគោលពីរ។ រូបភាពត្រូវបានអានពីកាមេរ៉ាជាឯកសារ JPEG ហើយរក្សាទុកក្នុងវត្ថុនេះ។ វត្ថុនេះមានសូចនាករទីតាំង ដើម្បីដឹងថាវាស្ថិតនៅត្រង់ណាក្នុងទិន្នន័យ ហើយអាចសរសេរទិន្នន័យបន្ថែមនៅចុងក្រោយបាន ប្រសិនបើចាំបាច់ ដូច្នេះបន្ទាត់ `image.seek(0)` នេះផ្លាស់ទីទីតាំងត្រឡប់ទៅដើមវិញ ដើម្បីឱ្យអាចអានទិន្នន័យទាំងអស់នៅពេលក្រោយ។

1. ខាងក្រោមនេះ បន្ថែមកូដដូចខាងក្រោម ដើម្បីរក្សាទុករូបភាពទៅក្នុងឯកសារ៖

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    កូដនេះបើកឯកសារមួយឈ្មោះ `image.jpg` សម្រាប់សរសេរ បន្ទាប់មកអានទិន្នន័យទាំងអស់ពីវត្ថុ `BytesIO` ហើយសរសេរទិន្នន័យនោះទៅក្នុងឯកសារ។

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. តម្រង់កាមេរ៉ាទៅវត្ថុណាមួយ ហើយដំណើរការកូដនេះ។

1. រូបភាពមួយនឹងត្រូវបានថត ហើយរក្សាទុកជា `image.jpg` នៅក្នុងថតបច្ចុប្បន្ន។ អ្នកនឹងឃើញឯកសារនេះនៅក្នុងកម្មវិធីរុករកឯកសាររបស់ VS Code។ ជ្រើសរើសឯកសារដើម្បីមើលរូបភាព។ ប្រសិនបើត្រូវការបង្វិល សូមកែបន្ទាត់ `camera.rotation = 0` តាមតម្រូវការ ហើយថតរូបម្ដងទៀត។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) ។

😀 កម្មវិធីកាមេរ៉ារបស់អ្នកដំណើរការបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->