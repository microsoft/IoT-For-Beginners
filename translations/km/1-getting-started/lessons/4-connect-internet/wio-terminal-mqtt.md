# គ្រប់គ្រងភ្លើងពេលយប់របស់អ្នកតាមអ៊ីនធឺណិត - Wio Terminal

ឧបករណ៍ IoT ត្រូវសរសេរកូដឱ្យទាក់ទងជាមួយ *test.mosquitto.org* ដោយប្រើ MQTT ដើម្បីផ្ញើតម្លៃ telemetry ដែលមានការអានពីឧបករណ៍ចាប់សញ្ញាពន្លឺ និងទទួលពាក្យបញ្ជាសម្រាប់គ្រប់គ្រង LED។

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងភ្ជាប់ Wio Terminal របស់អ្នកទៅកាន់ MQTT broker មួយ។

## ដំឡើងបណ្ណាល័យ Arduino សម្រាប់ WiFi និង MQTT

ដើម្បីទាក់ទងជាមួយ MQTT broker អ្នកត្រូវដំឡើងបណ្ណាល័យ Arduino មួយចំនួន ដើម្បីប្រើបន្ទះឈីប WiFi នៅក្នុង Wio Terminal និងទាក់ទងជាមួយ MQTT។ នៅពេលអភិវឌ្ឍសម្រាប់ឧបករណ៍ Arduino អ្នកអាចប្រើបណ្ណាល័យជាច្រើនប្រភេទ ដែលមានកូដប្រភពបើកចំហ និងផ្តល់សមត្ថភាពច្រើនយ៉ាង។ Seeed បោះពុម្ពផ្សាយបណ្ណាល័យសម្រាប់ Wio Terminal ដែលអាចឱ្យវាទាក់ទងតាម WiFi។ អ្នកអភិវឌ្ឍន៍ផ្សេងទៀតបានបោះពុម្ពផ្សាយបណ្ណាល័យសម្រាប់ទាក់ទងជាមួយ MQTT broker ហើយអ្នកនឹងប្រើបណ្ណាល័យទាំងនេះជាមួយឧបករណ៍របស់អ្នក។

បណ្ណាល័យទាំងនេះត្រូវបានផ្តល់ជាកូដប្រភព ដែលអាចនាំចូលទៅក្នុង PlatformIO និងចងក្រងសម្រាប់ឧបករណ៍របស់អ្នកដោយស្វ័យប្រវត្តិ។ ដូច្នេះ បណ្ណាល័យ Arduino នឹងដំណើរការលើឧបករណ៍ណាមួយដែលគាំទ្រ Arduino framework ប្រសិនបើឧបករណ៍នោះមានផ្នែករឹងជាក់លាក់ណាមួយដែលបណ្ណាល័យត្រូវការ។ បណ្ណាល័យមួយចំនួន ដូចជាបណ្ណាល័យ WiFi របស់ Seeed គឺសម្រាប់តែផ្នែករឹងជាក់លាក់ប៉ុណ្ណោះ។

អាចដំឡើងបណ្ណាល័យជាសកល និងចងក្រងវានៅពេលចាំបាច់ ឬដំឡើងក្នុងគម្រោងជាក់លាក់មួយ។ សម្រាប់កិច្ចការនេះ បណ្ណាល័យនឹងត្រូវបានដំឡើងក្នុងគម្រោង។

✅ អ្នកអាចស្វែងយល់បន្ថែមអំពីការគ្រប់គ្រងបណ្ណាល័យ និងរបៀបស្វែងរក និងដំឡើងបណ្ណាល័យនៅក្នុង [ឯកសារណែនាំអំពីបណ្ណាល័យ PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### កិច្ចការ - ដំឡើងបណ្ណាល័យ Arduino សម្រាប់ WiFi និង MQTT

ដំឡើងបណ្ណាល័យ Arduino។

1. បើកគម្រោង nightlight នៅក្នុង VS Code។

1. បន្ថែមអត្ថបទខាងក្រោមនៅចុងបញ្ចប់នៃ `platformio.ini` ឯកសារ៖

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    នេះនាំចូលបណ្ណាល័យ WiFi របស់ Seeed។ សញ្ញា `@ <number>` នេះសំដៅទៅលើលេខកំណែជាក់លាក់មួយរបស់បណ្ណាល័យ។

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. បន្ថែមអត្ថបទខាងក្រោមទៅក្នុង `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    នេះនាំចូល [PubSubClient](https://github.com/knolleary/pubsubclient), កម្មវិធី MQTT client របស់ Arduino

## ភ្ជាប់ទៅ WiFi

ឥឡូវនេះ Wio Terminal អាចភ្ជាប់ទៅ WiFi បានហើយ។

### កិច្ចការ - ភ្ជាប់ទៅ WiFi

ភ្ជាប់ Wio Terminal ទៅ WiFi។

1. បង្កើតឯកសារថ្មីមួយនៅក្នុងថត `src` ដែលមានឈ្មោះថា `config.h`. អ្នកអាចធ្វើដូចនេះដោយជ្រើសរើសថត `src` ឬឯកសារ `main.cpp` ដែលនៅខាងក្នុង ហើយជ្រើសរើសប៊ូតុង **ឯកសារថ្មី** ពីកម្មវិធីរុករកឯកសារ។ ប៊ូតុងនេះបង្ហាញតែនៅពេលទស្សន៍ទ្រនិចរបស់អ្នកនៅពីលើកម្មវិធីរុករកឯកសារប៉ុណ្ណោះ។

    ![ប៊ូតុងបង្កើតឯកសារថ្មី](../../../../../translated_images/km/vscode-new-file-button.182702340fe6723c.webp)

1. បន្ថែមកូដខាងក្រោមទៅក្នុងឯកសារនេះ ដើម្បីកំណត់ថេរសម្រាប់ព័ត៌មានសម្ងាត់ WiFi របស់អ្នក៖

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    ជំនួស `<SSID>` ដោយ SSID នៃ WiFi របស់អ្នក។ ជំនួស `<PASSWORD>` ដោយពាក្យសម្ងាត់ WiFi របស់អ្នក។

1. បើកឯកសារ `main.cpp` ឯកសារ

1. បន្ថែមបញ្ជា `#include` ទាំងនេះនៅផ្នែកខាងលើនៃឯកសារ៖

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    វារួមបញ្ចូលឯកសារបឋមកថាសម្រាប់បណ្ណាល័យដែលអ្នកបានបន្ថែមពីមុន ព្រមទាំងឯកសារបឋមកថា config ផងដែរ។ ឯកសារបឋមកថាទាំងនេះចាំបាច់ ដើម្បីប្រាប់ PlatformIO ឱ្យបញ្ចូលកូដពីបណ្ណាល័យ។ បើមិនបញ្ចូលឯកសារបឋមកថាទាំងនេះដោយផ្ទាល់ទេ កូដមួយចំនួននឹងមិនត្រូវបានចងក្រង ហើយអ្នកនឹងជួបកំហុសក្នុងកម្មវិធីចងក្រង។

1. បន្ថែមកូដខាងក្រោមនៅពីលើអនុគមន៍ `setup` ៖

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    កូដនេះធ្វើរង្វិលជុំខណៈពេលឧបករណ៍មិនទាន់ភ្ជាប់ទៅ WiFi ហើយព្យាយាមភ្ជាប់ដោយប្រើ SSID និងពាក្យសម្ងាត់ពីឯកសារបឋមកថា config។

1. បន្ថែមការហៅទៅអនុគមន៍នេះនៅខាងក្រោមអនុគមន៍ `setup` បន្ទាប់ពីបានកំណត់រចនាសម្ព័ន្ធ pins រួច។

    ```cpp
    connectWiFi();
    ```

1. បញ្ចូលកូដនេះទៅក្នុងឧបករណ៍របស់អ្នក ដើម្បីពិនិត្យថាការភ្ជាប់ WiFi ដំណើរការឬអត់។ អ្នកគួរតែឃើញអត្ថបទនេះនៅក្នុង serial monitor។

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## ភ្ជាប់ទៅ MQTT

នៅពេល Wio Terminal ភ្ជាប់ទៅ WiFi រួច វាអាចភ្ជាប់ទៅ MQTT broker បាន។

### កិច្ចការ - ភ្ជាប់ទៅ MQTT

ភ្ជាប់ទៅ MQTT broker។

1. បន្ថែមកូដខាងក្រោមនៅខាងក្រោមនៃ `config.h` ឯកសារ ដើម្បីកំណត់ព័ត៌មានលម្អិតនៃការតភ្ជាប់ទៅ MQTT broker៖

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    ជំនួស `<ID>` ដោយ ID តែមួយគត់ ដែលនឹងត្រូវប្រើជាឈ្មោះ client របស់ឧបករណ៍នេះ និងនៅពេលក្រោយសម្រាប់ topics ដែលឧបករណ៍នេះបោះពុម្ពផ្សាយ និងជាវ។ *test.mosquitto.org* broker ជាសាធារណៈ ហើយមានមនុស្សជាច្រើនប្រើប្រាស់ រួមទាំងសិស្សផ្សេងទៀតដែលកំពុងធ្វើកិច្ចការនេះ។ ការប្រើឈ្មោះ MQTT client និងឈ្មោះ topic ដែលមានលក្ខណៈតែមួយគត់ ធានាថាកូដរបស់អ្នកមិនប៉ះទង្គិចជាមួយកូដរបស់អ្នកដទៃឡើយ។ អ្នកក៏ត្រូវការ ID នេះផងដែរ នៅពេលបង្កើតកូដ server នៅពេលក្រោយក្នុងកិច្ចការនេះ។

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. បើកឯកសារ `main.cpp` ហើយបន្ថែមកូដខាងក្រោមពីក្រោមអនុគមន៍ `connectWiFi` និងពីលើអនុគមន៍ `setup` ៖

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    កូដនេះបង្កើត WiFi client ដោយប្រើបណ្ណាល័យ WiFi របស់ Wio Terminal ហើយប្រើវាដើម្បីបង្កើត MQTT client។

1. នៅខាងក្រោមកូដនេះ បន្ថែមអត្ថបទខាងក្រោម៖

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    អនុគមន៍នេះសាកល្បងការតភ្ជាប់ទៅ MQTT broker ហើយភ្ជាប់ឡើងវិញ ប្រសិនបើមិនទាន់បានភ្ជាប់។ វាធ្វើរង្វិលជុំជាបន្តបន្ទាប់នៅពេលមិនទាន់បានភ្ជាប់ ហើយព្យាយាមភ្ជាប់ដោយប្រើឈ្មោះ client តែមួយគត់ដែលបានកំណត់ក្នុងឯកសារបឋមកថា config។

    If the connection fails, it retries after 5 seconds.

1. បន្ថែមកូដខាងក្រោមនៅពីក្រោមអនុគមន៍ `reconnectMQTTClient` ៖

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    កូដនេះកំណត់ MQTT broker សម្រាប់ client ព្រមទាំងកំណត់ callback សម្រាប់ពេលទទួលសារ។ បន្ទាប់មក វាព្យាយាមភ្ជាប់ទៅ broker។

1. ហៅអនុគមន៍ `createMQTTClient` ក្នុងអនុគមន៍ `setup` បន្ទាប់ពី WiFi បានភ្ជាប់រួច។

1. ជំនួសអនុគមន៍ `loop` ទាំងមូលដោយកូដខាងក្រោម៖

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    កូដនេះចាប់ផ្ដើមដោយភ្ជាប់ឡើងវិញទៅ MQTT broker។ ការតភ្ជាប់ទាំងនេះអាចដាច់បានយ៉ាងងាយ ដូច្នេះគួរតែពិនិត្យ និងភ្ជាប់ឡើងវិញជាប្រចាំ ប្រសិនបើចាំបាច់។ បន្ទាប់មក វាហៅ `loop` method លើ MQTT client ដើម្បីដំណើរការសារណាមួយដែលកំពុងមកដល់លើ topic ដែលបានជាវ។ កម្មវិធីនេះដំណើរការដោយខ្សែស្រឡាយតែមួយ ដូច្នេះមិនអាចទទួលសារនៅលើខ្សែស្រឡាយផ្ទៃខាងក្រោយបានទេ។ ហេតុនេះ ត្រូវបែងចែកពេលវេលានៅលើខ្សែស្រឡាយមេ ដើម្បីដំណើរការសារណាមួយដែលកំពុងរង់ចាំតាមការតភ្ជាប់បណ្ដាញ។

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. បញ្ចូលកូដទៅក្នុង Wio Terminal របស់អ្នក ហើយប្រើ Serial Monitor ដើម្បីមើលឧបករណ៍ភ្ជាប់ទៅ WiFi និង MQTT។

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 អ្នកអាចរកកូដនេះនៅក្នុងថត [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ។

😀 អ្នកបានភ្ជាប់ឧបករណ៍របស់អ្នកទៅ MQTT broker ដោយជោគជ័យ។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->