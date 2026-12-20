# ភ្ជាប់ឧបករណ៍ IoT របស់អ្នកទៅកាន់ cloud - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងភ្ជាប់ Wio Terminal របស់អ្នកទៅកាន់ IoT Hub ដើម្បីផ្ញើទិន្នន័យ telemetry និងទទួលពាក្យបញ្ជា។

## ភ្ជាប់ឧបករណ៍របស់អ្នកទៅកាន់ IoT Hub

ជំហានបន្ទាប់គឺភ្ជាប់ឧបករណ៍របស់អ្នកទៅកាន់ IoT Hub។

### កិច្ចការ - ភ្ជាប់ទៅកាន់ IoT Hub

1. បើក `soil-moisture-sensor` គម្រោងនៅក្នុង VS Code

1. បើក `platformio.ini` ឯកសារ។ លុប `knolleary/PubSubClient` ភាពអាស្រ័យរបស់បណ្ណាល័យចេញ។ វាត្រូវបានប្រើដើម្បីភ្ជាប់ទៅកាន់ MQTT broker សាធារណៈ ហើយមិនចាំបាច់ប្រើសម្រាប់ភ្ជាប់ទៅកាន់ IoT Hub ទេ។

1. បន្ថែមភាពអាស្រ័យរបស់បណ្ណាល័យដូចខាងក្រោម៖

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    បណ្ណាល័យ `Seeed Arduino RTC` ផ្តល់កូដសម្រាប់ធ្វើអន្តរកម្មជាមួយនាឡិកាពេលវេលាជាក់ស្តែងនៅក្នុង Wio Terminal ដែលប្រើសម្រាប់តាមដានពេលវេលា។ បណ្ណាល័យដែលនៅសល់អនុញ្ញាតឱ្យឧបករណ៍ IoT របស់អ្នកភ្ជាប់ទៅកាន់ IoT Hub។

1. បន្ថែមខ្លឹមសារដូចខាងក្រោមនៅចុងក្រោមនៃ `platformio.ini` ឯកសារ៖

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    វាកំណត់ទង់ compiler ដែលចាំបាច់នៅពេលចងក្រងកូដ Arduino IoT Hub។

1. បើក `config.h` ឯកសារ header។ លុបការកំណត់ MQTT ទាំងអស់ ហើយបន្ថែមថេរដូចខាងក្រោមសម្រាប់ខ្សែអក្សរតភ្ជាប់របស់ឧបករណ៍៖

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    ជំនួស `<connection string>` ដោយខ្សែអក្សរតភ្ជាប់សម្រាប់ឧបករណ៍របស់អ្នកដែលអ្នកបានចម្លងពីមុន។

1. ការតភ្ជាប់ទៅកាន់ IoT Hub ប្រើ token ដែលផ្អែកលើពេលវេលា។ នេះមានន័យថា ឧបករណ៍ IoT ត្រូវដឹងពីពេលវេលាបច្ចុប្បន្ន។ មិនដូចប្រព័ន្ធប្រតិបត្តិការដូចជា Windows, macOS ឬ Linux ទេ មីក្រូកុងត្រូល័រមិនធ្វើសមកាលកម្មពេលវេលាបច្ចុប្បន្នដោយស្វ័យប្រវត្តិតាមអ៊ីនធឺណិតឡើយ។ នេះមានន័យថា អ្នកត្រូវបន្ថែមកូដដើម្បីទទួលពេលវេលាបច្ចុប្បន្នពីម៉ាស៊ីនមេ [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) ។ បន្ទាប់ពីទទួលបានពេលវេលា អ្នកអាចរក្សាទុកវានៅក្នុងនាឡិកាពេលវេលាជាក់ស្តែងរបស់ Wio Terminal ដើម្បីអាចស្នើសុំពេលវេលាត្រឹមត្រូវនៅពេលក្រោយ ដោយសន្មតថាឧបករណ៍មិនដាច់ថាមពល។ បន្ថែមឯកសារថ្មីមួយដែលមានឈ្មោះ `ntp.h` ជាមួយកូដដូចខាងក្រោម៖

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    ព័ត៌មានលម្អិតអំពីកូដនេះមិនស្ថិតក្នុងវិសាលភាពនៃមេរៀននេះទេ។ វាកំណត់មុខងារមួយឈ្មោះ `initTime` ដែលទទួលពេលវេលាបច្ចុប្បន្នពីម៉ាស៊ីនមេ NTP ហើយប្រើវាដើម្បីកំណត់ម៉ោងនៅលើ Wio Terminal។

1. បើក `main.cpp` ឯកសារ ហើយលុបកូដ MQTT ទាំងអស់ រួមទាំង `PubSubClient.h` ឯកសារ header ការប្រកាស `PubSubClient` អថេរ `reconnectMQTTClient` និង `createMQTTClient` method ព្រមទាំងការហៅណាមួយទៅកាន់អថេរ និង method ទាំងនេះ។ ឯកសារនេះគួរមានតែកូដសម្រាប់ភ្ជាប់ទៅ WiFi ទទួលសំណើមដី និងបង្កើតឯកសារ JSON ដែលមានទិន្នន័យនោះប៉ុណ្ណោះ។

1. បន្ថែម `#include` directive ដូចខាងក្រោមទៅផ្នែកខាងលើនៃ `main.cpp` ឯកសារ ដើម្បីបញ្ចូលឯកសារ header សម្រាប់បណ្ណាល័យ IoT Hub និងសម្រាប់កំណត់ពេលវេលា៖

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. បន្ថែមការហៅដូចខាងក្រោមនៅចុងបញ្ចប់នៃ `setup` មុខងារ ដើម្បីកំណត់ពេលវេលាបច្ចុប្បន្ន៖

    ```cpp
    initTime();
    ```

1. បន្ថែមការប្រកាសអថេរដូចខាងក្រោមនៅផ្នែកខាងលើនៃឯកសារ នៅក្រោម directive include៖

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    វាប្រកាស `IOTHUB_DEVICE_CLIENT_LL_HANDLE`មួយ ដែលជាឧបករណ៍យោងទៅកាន់ការតភ្ជាប់ជាមួយ IoT Hub។

1. នៅខាងក្រោមនេះ បន្ថែមកូដដូចខាងក្រោម៖

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    វាប្រកាសមុខងារ callback ដែលនឹងត្រូវបានហៅនៅពេលស្ថានភាពការតភ្ជាប់ទៅកាន់ IoT Hub ផ្លាស់ប្តូរ ដូចជាពេលភ្ជាប់ ឬផ្តាច់។ ស្ថានភាពនេះត្រូវបានផ្ញើទៅកាន់ច្រកសៀរៀល។

1. នៅខាងក្រោមនេះ បន្ថែមមុខងារសម្រាប់ភ្ជាប់ទៅកាន់ IoT Hub៖

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    កូដនេះចាប់ផ្ដើមកូដរបស់បណ្ណាល័យ IoT Hub បន្ទាប់មកបង្កើតការតភ្ជាប់ដោយប្រើខ្សែអក្សរតភ្ជាប់នៅក្នុង `config.h` ឯកសារ header។ ការតភ្ជាប់នេះផ្អែកលើ MQTT។ ប្រសិនបើការតភ្ជាប់បរាជ័យ វានឹងត្រូវបានផ្ញើទៅកាន់ច្រកសៀរៀល - ប្រសិនបើអ្នកឃើញវានៅក្នុងលទ្ធផល សូមពិនិត្យខ្សែអក្សរតភ្ជាប់។ ចុងក្រោយ មុខងារ callback សម្រាប់ស្ថានភាពការតភ្ជាប់ត្រូវបានរៀបចំ។

1. ហៅមុខងារនេះក្នុង `setup` មុខងារ នៅខាងក្រោមការហៅទៅកាន់ `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. ដូចគ្នានឹង MQTT client ដែរ កូដនេះដំណើរការលើ thread តែមួយ ដូច្នេះត្រូវការពេលវេលាដើម្បីដំណើរការសារដែល hub ផ្ញើមក និងសារដែលផ្ញើទៅ hub។ បន្ថែមខ្លឹមសារដូចខាងក្រោមនៅផ្នែកខាងលើនៃ `loop` មុខងារ ដើម្បីធ្វើដូចនេះ៖

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. បង្កើត និងបញ្ចូលកូដនេះ។ អ្នកនឹងឃើញការតភ្ជាប់នៅក្នុង serial monitor៖

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    នៅក្នុងលទ្ធផល អ្នកអាចឃើញពេលវេលា NTP ត្រូវបានទាញយក បន្ទាប់មក device client ភ្ជាប់។ ការភ្ជាប់អាចចំណាយពេលពីរបីវិនាទី ដូច្នេះអ្នកអាចឃើញសំណើមដីនៅក្នុងលទ្ធផល ខណៈពេលឧបករណ៍កំពុងភ្ជាប់។

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ផ្ញើ telemetry

ឥឡូវនេះឧបករណ៍របស់អ្នកបានភ្ជាប់ហើយ អ្នកអាចផ្ញើ telemetry ទៅកាន់ IoT Hub ជំនួសឱ្យ MQTT broker។

### កិច្ចការ - ផ្ញើ telemetry

1. បន្ថែមមុខងារដូចខាងក្រោមនៅពីលើមុខងារ `setup` ៖

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    កូដនេះបង្កើតសារ IoT Hub ពីខ្សែអក្សរដែលបានបញ្ជូនជាប៉ារ៉ាម៉ែត្រ ផ្ញើវាទៅ hub បន្ទាប់មកសម្អាតវត្ថុសារ។

1. ហៅកូដនេះក្នុងមុខងារ `loop` ភ្លាមៗបន្ទាប់ពីបន្ទាត់ដែលផ្ញើ telemetry ទៅកាន់ច្រកសៀរៀល៖

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## គ្រប់គ្រងពាក្យបញ្ជា

ឧបករណ៍របស់អ្នកត្រូវគ្រប់គ្រងពាក្យបញ្ជាពីកូដម៉ាស៊ីនមេ ដើម្បីបញ្ជា relay។ ពាក្យបញ្ជានេះត្រូវបានផ្ញើជាសំណើ direct method។

## កិច្ចការ - គ្រប់គ្រងសំណើ direct method

1. បន្ថែមកូដដូចខាងក្រោមមុនមុខងារ `connectIoTHub` ៖

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    កូដនេះកំណត់មុខងារ callback ដែលបណ្ណាល័យ IoT Hub អាចហៅនៅពេលទទួលសំណើ direct method។ method ដែលត្រូវបានស្នើសុំត្រូវបានបញ្ជូននៅក្នុងប៉ារ៉ាម៉ែត្រ `method_name` ។ មុខងារនេះបង្ហាញឈ្មោះ method ដែលត្រូវបានហៅទៅកាន់ច្រកសៀរៀល បន្ទាប់មកបើក ឬបិទ relay អាស្រ័យលើឈ្មោះ method។

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. បន្ថែមកូដដូចខាងក្រោមនៅចុងបញ្ចប់នៃមុខងារ `directMethodCallback` ៖

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    សំណើ direct method ត្រូវការចម្លើយតប ហើយចម្លើយតបមានពីរផ្នែក - ចម្លើយតបជាអត្ថបទ និងកូដត្រឡប់។ កូដនេះនឹងបង្កើតលទ្ធផលជាឯកសារ JSON ដូចខាងក្រោម៖

    ```JSON
    {
        "Result": ""
    }
    ```

    បន្ទាប់មក វាត្រូវបានចម្លងទៅក្នុងប៉ារ៉ាម៉ែត្រ `response` ហើយទំហំចម្លើយតបនេះត្រូវបានកំណត់ក្នុងប៉ារ៉ាម៉ែត្រ `response_size` ។ បន្ទាប់មក កូដនេះត្រឡប់ `IOTHUB_CLIENT_OK` ដើម្បីបង្ហាញថា method ត្រូវបានគ្រប់គ្រងត្រឹមត្រូវ។

1. ភ្ជាប់ callback ដោយបន្ថែមខ្លឹមសារដូចខាងក្រោមនៅចុងបញ្ចប់នៃមុខងារ `connectIoTHub` ៖

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. មុខងារ `loop` នឹងហៅមុខងារ `IoTHubDeviceClient_LL_DoWork` ដើម្បីដំណើរការព្រឹត្តិការណ៍ដែល IoT Hub ផ្ញើមក។ វាត្រូវបានហៅរៀងរាល់ 10 វិនាទីប៉ុណ្ណោះ ដោយសារតែ `delay`នេះមានន័យថា direct method ត្រូវបានដំណើរការរៀងរាល់ 10 វិនាទីប៉ុណ្ណោះ។ ដើម្បីធ្វើឱ្យវាមានប្រសិទ្ធភាពជាងនេះ ការពន្យារពេល 10 វិនាទីអាចបែងចែកជាការពន្យារពេលខ្លីៗជាច្រើន ដោយហៅ `IoTHubDeviceClient_LL_DoWork` រាល់ពេល។ ដើម្បីធ្វើដូចនេះ បន្ថែមកូដដូចខាងក្រោមនៅពីលើមុខងារ `loop` ៖

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    កូដនេះនឹងធ្វើរង្វិលជុំម្តងហើយម្តងទៀត ដោយហៅ `IoTHubDeviceClient_LL_DoWork` ហើយពន្យារពេល 100ms រាល់លើក។ វានឹងធ្វើបែបនេះច្រើនដងតាមដែលចាំបាច់ ដើម្បីពន្យារពេលតាមរយៈពេលដែលបានកំណត់ក្នុងប៉ារ៉ាម៉ែត្រ  `delay_time` ។ នេះមានន័យថា ឧបករណ៍រង់ចាំយ៉ាងច្រើនត្រឹម 100ms ប៉ុណ្ណោះ ដើម្បីដំណើរការសំណើ direct method។

1. ក្នុងមុខងារ `loop` លុបការហៅទៅកាន់ `IoTHubDeviceClient_LL_DoWork`ចេញ ហើយជំនួសការហៅ `delay(10000)` ដោយខ្លឹមសារដូចខាងក្រោម ដើម្បីហៅមុខងារថ្មីនេះ៖

    ```cpp
    work_delay(10000);
    ```

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [កូដ/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ។

😀 កម្មវិធីឧបករណ៍ចាប់សំណើមដីរបស់អ្នកបានភ្ជាប់ទៅកាន់ IoT Hub ហើយ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->