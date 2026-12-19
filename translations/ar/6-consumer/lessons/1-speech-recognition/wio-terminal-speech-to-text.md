# تحويل الكلام إلى نص - Wio Terminal

في هذا الجزء من الدرس، ستكتب تعليمات برمجية لتحويل الكلام في الصوت المسجّل إلى نص باستخدام خدمة الكلام.

## إرسال الصوت إلى خدمة الكلام

يمكن إرسال الصوت إلى خدمة الكلام باستخدام REST API. لاستخدام خدمة الكلام، عليك أولًا طلب رمز وصول، ثم استخدام هذا الرمز للوصول إلى REST API. تنتهي صلاحية رموز الوصول هذه بعد 10 دقائق، لذا ينبغي أن تطلبها التعليمات البرمجية بانتظام لضمان تحديثها دائمًا.

### المهمة - الحصول على رمز وصول

1. افتح مشروع `smart-timer` إذا لم يكن مفتوحًا بالفعل.

1. أضف تبعيات المكتبات التالية إلى الملف `platformio.ini` للوصول إلى WiFi ومعالجة JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. أضف التعليمات البرمجية التالية إلى ملف `config.h` الرأس:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    استبدل `<SSID>` و `<PASSWORD>` بالقيم المناسبة لشبكة WiFi لديك.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. تمامًا كما هو الحال عند الاتصال بـ Custom Vision، ستحتاج إلى استخدام اتصال HTTPS للاتصال بخدمة إصدار الرمز المميز. في نهاية `config.h`، أضف التعليمات البرمجية التالية:

    ```cpp
    const char *TOKEN_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQAueRcfuAIek/4tmDg0xQwDANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwNjCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBALVGARl56bx3KBUSGuPc4H5uoNFkFH4e7pvTCxRi4j/+z+Xb\r\n"
        "wjEz+5CipDOqjx9/jWjskL5dk7PaQkzItidsAAnDCW1leZBOIi68Lff1bjTeZgMY\r\n"
        "iwdRd3Y39b/lcGpiuP2d23W95YHkMMT8IlWosYIX0f4kYb62rphyfnAjYb/4Od99\r\n"
        "ThnhlAxGtfvSbXcBVIKCYfZgqRvV+5lReUnd1aNjRYVzPOoifgSx2fRyy1+pO1Uz\r\n"
        "aMMNnIOE71bVYW0A1hr19w7kOb0KkJXoALTDDj1ukUEDqQuBfBxReL5mXiu1O7WG\r\n"
        "0vltg0VZ/SZzctBsdBlx1BkmWYBW261KZgBivrql5ELTKKd8qgtHcLQA5fl6JB0Q\r\n"
        "gs5XDaWehN86Gps5JW8ArjGtjcWAIP+X8CQaWfaCnuRm6Bk/03PQWhgdi84qwA0s\r\n"
        "sRfFJwHUPTNSnE8EiGVk2frt0u8PG1pwSQsFuNJfcYIHEv1vOzP7uEOuDydsmCjh\r\n"
        "lxuoK2n5/2aVR3BMTu+p4+gl8alXoBycyLmj3J/PUgqD8SL5fTCUegGsdia/Sa60\r\n"
        "N2oV7vQ17wjMN+LXa2rjj/b4ZlZgXVojDmAjDwIRdDUujQu0RVsJqFLMzSIHpp2C\r\n"
        "Zp7mIoLrySay2YYBu7SiNwL95X6He2kS8eefBBHjzwW/9FxGqry57i71c2cDAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQU1cFnOsKjnfR3UltZEjgp5lVou6UwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQB2oWc93fB8esci/8esixj++N22meiGDjgF\r\n"
        "+rA2LUK5IOQOgcUSTGKSqF9lYfAxPjrqPjDCUPHCURv+26ad5P/BYtXtbmtxJWu+\r\n"
        "cS5BhMDPPeG3oPZwXRHBJFAkY4O4AF7RIAAUW6EzDflUoDHKv83zOiPfYGcpHc9s\r\n"
        "kxAInCedk7QSgXvMARjjOqdakor21DTmNIUotxo8kHv5hwRlGhBJwps6fEVi1Bt0\r\n"
        "trpM/3wYxlr473WSPUFZPgP1j519kLpWOJ8z09wxay+Br29irPcBYv0GMXlHqThy\r\n"
        "8y4m/HyTQeI2IMvMrQnwqPpY+rLIXyviI2vLoI+4xKE4Rn38ZZ8m\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

    هذه هي الشهادة نفسها التي استخدمتها عند الاتصال بـ Custom Vision.

1. أضف توجيه تضمين لملف رأس WiFi وملف رأس التكوين في أعلى الملف `main.cpp` :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. أضف تعليمات برمجية للاتصال بشبكة WiFi في `main.cpp` أعلى الدالة `setup` :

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

1. استدعِ هذه الدالة من الدالة `setup` بعد إنشاء الاتصال التسلسلي:

    ```cpp
    connectWiFi();
    ```

1. أنشئ ملف رأس جديدًا في المجلد `src` واسمه `speech_to_text.h`. أضف التعليمات البرمجية التالية إلى ملف الرأس هذا:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "mic.h"
    
    class SpeechToText
    {
    public:

    private:

    };

    SpeechToText speechToText;
    ```

    يتضمن هذا بعض ملفات الرؤوس الضرورية لاتصال HTTP والتكوين وملف الرأس `mic.h` ، ويعرّف فئة باسم `SpeechToText`، قبل التصريح عن مثيل من هذه الفئة يمكن استخدامه لاحقًا.

1. أضف الحقلين التاليين إلى القسم `private` في هذه الفئة:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    إن `_token_client` هو عميل WiFi يستخدم HTTPS وسيُستخدم للحصول على رمز الوصول. وبعد ذلك سيُخزّن هذا الرمز في `_access_token`.

1. أضف الطريقة التالية إلى القسم `private` :

    ```cpp
    String getAccessToken()
    {
        char url[128];
        sprintf(url, TOKEN_URL, SPEECH_LOCATION);
    
        HTTPClient httpClient;
        httpClient.begin(_token_client, url);
    
        httpClient.addHeader("Ocp-Apim-Subscription-Key", SPEECH_API_KEY);
        int httpResultCode = httpClient.POST("{}");
    
        if (httpResultCode != 200)
        {
            Serial.println("Error getting access token, trying again...");
            delay(10000);
            return getAccessToken();
        }
    
        Serial.println("Got access token.");
        String result = httpClient.getString();
    
        httpClient.end();
    
        return result;
    }
    ```

    تنشئ هذه التعليمات البرمجية عنوان URL لواجهة API الخاصة بإصدار الرمز المميز باستخدام موقع مورد الكلام. ثم تنشئ كائن `HTTPClient` لإجراء طلب الويب، وتهيئه لاستخدام عميل WiFi الذي تم ضبطه باستخدام شهادة نقاط نهاية الرمز المميز. وتعيّن مفتاح API كترويسة للطلب. ثم تنفذ طلب POST للحصول على الشهادة، مع إعادة المحاولة عند حدوث أي أخطاء. وأخيرًا، تُرجع رمز الوصول.

1. إلى القسم `public` أضف طريقة للحصول على رمز الوصول. ستكون هذه الطريقة مطلوبة في الدروس اللاحقة لتحويل النص إلى كلام.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. إلى القسم `public` أضف طريقة `init` لإعداد عميل الرمز المميز:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    تعيّن هذه الطريقة الشهادة لعميل WiFi، ثم تحصل على رمز الوصول.

1. في `main.cpp`، أضف ملف الرأس الجديد هذا إلى توجيهات التضمين:

    ```cpp
    #include "speech_to_text.h"
    ```

1. هيّئ الفئة `SpeechToText` في نهاية الدالة `setup` ، بعد استدعاء `mic.init` وقبل كتابة `Ready` إلى الشاشة التسلسلية:

    ```cpp
    speechToText.init();
    ```

### المهمة - قراءة الصوت من ذاكرة الفلاش

1. في جزء سابق من هذا الدرس، سُجّل الصوت في ذاكرة الفلاش. يجب إرسال هذا الصوت إلى REST API لخدمات الكلام، لذا يجب قراءته من ذاكرة الفلاش. لا يمكن تحميله إلى مخزن مؤقت في الذاكرة لأنه سيكون كبيرًا جدًا. يمكن للفئة `HTTPClient` التي تنفذ استدعاءات REST بث البيانات باستخدام Arduino Stream، وهي فئة يمكنها تحميل البيانات في أجزاء صغيرة وإرسال كل جزء على حدة ضمن الطلب. وفي كل مرة تستدعي فيها `read` على دفق، تُرجع الكتلة التالية من البيانات. يمكن إنشاء دفق Arduino يقرأ من ذاكرة الفلاش. أنشئ ملفًا جديدًا باسم `flash_stream.h` في المجلد `src` وأضف إليه التعليمات البرمجية التالية:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <HTTPClient.h>
    #include <sfud.h>

    #include "config.h"
    
    class FlashStream : public Stream
    {
    public:
        virtual size_t write(uint8_t val)
        {    
        }
    
        virtual int available()
        {
        }
    
        virtual int read()
        {
        }
    
        virtual int peek()
        {
        }
    private:
    
    };
    ```

    يصرّح هذا عن الفئة `FlashStream` المشتقة من فئة Arduino `Stream` . هذه فئة مجردة، أي إن على الفئات المشتقة تنفيذ بعض الطرق قبل إنشاء مثيل من الفئة، وقد عُرّفت هذه الطرق في هذه الفئة.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. أضف الحقول التالية إلى القسم `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    يعرّف هذا مخزنًا مؤقتًا مؤقتًا لتخزين البيانات المقروءة من ذاكرة الفلاش، بالإضافة إلى حقول لتخزين الموضع الحالي عند القراءة من المخزن المؤقت، والعنوان الحالي للقراءة من ذاكرة الفلاش، وجهاز ذاكرة الفلاش.

1. في القسم `private` ، أضف الطريقة التالية:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    تقرأ هذه التعليمات البرمجية من ذاكرة الفلاش عند العنوان الحالي، وتخزّن البيانات في مخزن مؤقت. ثم تزيد العنوان، بحيث تقرأ الاستدعاءة التالية كتلة الذاكرة التالية. ويُحدَّد حجم المخزن المؤقت وفقًا لأكبر جزء يمكن أن ترسله `HTTPClient` إلى REST API في المرة الواحدة.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. في القسم `public` من هذه الفئة، أضف مُنشئًا:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    يهيئ هذا المُنشئ جميع الحقول لبدء القراءة من بداية كتلة ذاكرة الفلاش، ويحمّل أول جزء من البيانات إلى المخزن المؤقت.

1. نفّذ الطريقة `write` . سيقرأ هذا الدفق البيانات فقط، لذا يمكن ألا تفعل هذه الطريقة شيئًا وأن تُرجع 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. نفّذ الطريقة `peek` . تُرجع هذه الطريقة البيانات الموجودة عند الموضع الحالي من دون تحريك الدفق. وسيؤدي استدعاء `peek` مرات متعددة إلى إرجاع البيانات نفسها دائمًا ما دامت لم تُقرأ أي بيانات من الدفق.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. نفّذ الدالة `available` . تُرجع هذه الدالة عدد البايتات التي يمكن قراءتها من الدفق، أو ‎-1 إذا اكتمل الدفق. في هذه الفئة، لن يتجاوز الحد الأقصى للبيانات المتاحة حجم الجزء الذي يحدده HTTPClient. عند استخدام هذا الدفق في عميل HTTP، يستدعي العميل هذه الدالة لمعرفة مقدار البيانات المتاحة، ثم يطلب هذا المقدار لإرساله إلى REST API. لا نريد أن يتجاوز حجم أي جزء حجم الجزء الذي يحدده عميل HTTP؛ لذا إذا كانت البيانات المتاحة أكثر من ذلك، يُرجع حجم الجزء. وإذا كانت أقل، يُرجع مقدار البيانات المتاحة. وبعد بث جميع البيانات، يُرجع ‎-1.

    ```cpp
    virtual int available()
    {
        int remaining = BUFFER_SIZE - ((_flash_address - HTTP_TCP_BUFFER_SIZE) + _pos);
        int bytes_available = min(HTTP_TCP_BUFFER_SIZE, remaining);

        if (bytes_available == 0)
        {
            bytes_available = -1;
        }

        return bytes_available;
    }
    ```

1. نفّذ الطريقة `read` لإرجاع البايت التالي من المخزن المؤقت مع زيادة الموضع. إذا تجاوز الموضع حجم المخزن المؤقت، فستملؤه الطريقة بالكتلة التالية من ذاكرة الفلاش وتعيد تعيين الموضع.

    ```cpp
    virtual int read()
    {
        int retVal = _buffer[_pos++];

        if (_pos == HTTP_TCP_BUFFER_SIZE)
        {
            populateBuffer();
        }

        return retVal;
    }
    ```

1. في ملف الرأس `speech_to_text.h` ، أضف توجيه تضمين لملف الرأس الجديد هذا:

    ```cpp
    #include "flash_stream.h"
    ```

### المهمة - تحويل الكلام إلى نص

1. يمكن تحويل الكلام إلى نص بإرسال الصوت إلى Speech Service عبر REST API. تستخدم REST API هذه شهادة مختلفة عن شهادة خدمة إصدار الرمز المميز، لذا أضف التعليمات البرمجية التالية إلى ملف الرأس `config.h` لتعريف هذه الشهادة:

    ```cpp
    const char *SPEECH_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQCq+mxcpjxFFB6jvh98dTFzANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwMTCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBAMedcDrkXufP7pxVm1FHLDNA9IjwHaMoaY8arqqZ4Gff4xyr\r\n"
        "RygnavXL7g12MPAx8Q6Dd9hfBzrfWxkF0Br2wIvlvkzW01naNVSkHp+OS3hL3W6n\r\n"
        "l/jYvZnVeJXjtsKYcXIf/6WtspcF5awlQ9LZJcjwaH7KoZuK+THpXCMtzD8XNVdm\r\n"
        "GW/JI0C/7U/E7evXn9XDio8SYkGSM63aLO5BtLCv092+1d4GGBSQYolRq+7Pd1kR\r\n"
        "EkWBPm0ywZ2Vb8GIS5DLrjelEkBnKCyy3B0yQud9dpVsiUeE7F5sY8Me96WVxQcb\r\n"
        "OyYdEY/j/9UpDlOG+vA+YgOvBhkKEjiqygVpP8EZoMMijephzg43b5Qi9r5UrvYo\r\n"
        "o19oR/8pf4HJNDPF0/FJwFVMW8PmCBLGstin3NE1+NeWTkGt0TzpHjgKyfaDP2tO\r\n"
        "4bCk1G7pP2kDFT7SYfc8xbgCkFQ2UCEXsaH/f5YmpLn4YPiNFCeeIida7xnfTvc4\r\n"
        "7IxyVccHHq1FzGygOqemrxEETKh8hvDR6eBdrBwmCHVgZrnAqnn93JtGyPLi6+cj\r\n"
        "WGVGtMZHwzVvX1HvSFG771sskcEjJxiQNQDQRWHEh3NxvNb7kFlAXnVdRkkvhjpR\r\n"
        "GchFhTAzqmwltdWhWDEyCMKC2x/mSZvZtlZGY+g37Y72qHzidwtyW7rBetZJAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQUDyBd16FXlduSzyvQx8J3BM5ygHYwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQAlFvNh7QgXVLAZSsNR2XRmIn9iS8OHFCBA\r\n"
        "WxKJoi8YYQafpMTkMqeuzoL3HWb1pYEipsDkhiMnrpfeYZEA7Lz7yqEEtfgHcEBs\r\n"
        "K9KcStQGGZRfmWU07hPXHnFz+5gTXqzCE2PBMlRgVUYJiA25mJPXfB00gDvGhtYa\r\n"
        "+mENwM9Bq1B9YYLyLjRtUz8cyGsdyTIG/bBM/Q9jcV8JGqMU/UjAdh1pFyTnnHEl\r\n"
        "Y59Npi7F87ZqYYJEHJM2LGD+le8VsHjgeWX2CJQko7klXvcizuZvUEDTjHaQcs2J\r\n"
        "+kPgfyMIOY1DMJ21NxOJ2xPRC/wAh/hzSBRVtoAnyuxtkZ4VjIOh\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. أضف ثابتًا إلى هذا الملف لعنوان URL الخاص بالكلام من دون الموقع. سيُجمع هذا العنوان لاحقًا مع الموقع واللغة للحصول على عنوان URL الكامل.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. في ملف الرأس `speech_to_text.h` ، ضمن القسم `private` في الفئة `SpeechToText` ، عرّف حقلًا لعميل WiFi يستخدم شهادة الكلام:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. في الطريقة `init` ، عيّن الشهادة لعميل WiFi هذا:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. أضف التعليمات البرمجية التالية إلى القسم `public` في الفئة `SpeechToText` لتعريف طريقة لتحويل الكلام إلى نص:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. أضف التعليمات البرمجية التالية إلى هذه الطريقة لإنشاء عميل HTTP باستخدام عميل WiFi المُهيّأ بشهادة الكلام، واستخدام عنوان URL الخاص بالكلام المحدد مع الموقع واللغة:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. يجب تعيين بعض الترويسات للاتصال:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    تعيّن هذه الترويسات الخاصة بالتفويض باستخدام رمز الوصول، وتنسيق الصوت باستخدام معدل أخذ العينات، وتحدد أن العميل يتوقع النتيجة بصيغة JSON.

1. بعد ذلك، أضف التعليمات البرمجية التالية لإجراء استدعاء REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ينشئ هذا كائنًا من نوع `FlashStream` ويستخدمه لبث البيانات إلى REST API.

1. أضف التعليمات البرمجية التالية أدناه:

    ```cpp
    String text = "";

    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        text = obj["DisplayText"].as<String>();
    }
    else if (httpResponseCode == 401)
    {
        Serial.println("Access token expired, trying again with a new token");
        _access_token = getAccessToken();
        return convertSpeechToText();
    }
    else
    {
        Serial.print("Failed to convert text to speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    تتحقق هذه التعليمات البرمجية من رمز الاستجابة.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. أضف التعليمات البرمجية التالية إلى نهاية هذه الطريقة لإغلاق عميل HTTP وإرجاع النص:

    ```cpp
    httpClient.end();

    return text;
    ```

1. في `main.cpp` استدعِ هذه الطريقة الجديدة `convertSpeechToText` في الدالة `processAudio` ، ثم اطبع الكلام على الشاشة التسلسلية:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. أنشئ هذه التعليمات البرمجية، وحمّلها إلى Wio Terminal واختبرها عبر الشاشة التسلسلية. عندما ترى `Ready` على الشاشة التسلسلية، اضغط على الزر C (وهو الزر الموجود على الجانب الأيسر، والأقرب إلى مفتاح الطاقة)، وتحدث. سيُسجّل الصوت لمدة 4 ثوانٍ، ثم سيُحوّل إلى نص.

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
    ```

> 💁 يمكنك العثور على هذه التعليمات البرمجية في المجلد [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 نجح برنامج تحويل الكلام إلى نص!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->