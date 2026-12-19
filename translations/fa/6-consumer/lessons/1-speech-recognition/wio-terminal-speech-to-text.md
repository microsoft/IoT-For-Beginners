# گفتار به متن - Wio Terminal

در این بخش از درس، کدی می‌نویسید تا گفتار موجود در صدای ضبط‌شده را با استفاده از سرویس گفتار به متن تبدیل کنید.

## ارسال صدا به سرویس گفتار

صدا را می‌توان با استفاده از REST API به سرویس گفتار ارسال کرد. برای استفاده از سرویس گفتار، ابتدا باید یک توکن دسترسی درخواست کنید و سپس از آن توکن برای دسترسی به REST API استفاده کنید. اعتبار این توکن‌های دسترسی پس از ۱۰ دقیقه منقضی می‌شود؛ بنابراین کد شما باید مرتباً آن‌ها را درخواست کند تا همیشه به‌روز باشند.

### وظیفه - دریافت توکن دسترسی

1. پروژهٔ `smart-timer` را باز کنید، اگر از قبل باز نیست.

1. وابستگی‌های کتابخانه‌ای زیر را به فایل `platformio.ini` اضافه کنید تا به WiFi دسترسی داشته باشید و JSON را مدیریت کنید:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. کد زیر را به فایل سربرگ `config.h` اضافه کنید:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    مقادیر مربوط به WiFi خود را جایگزین `<SSID>` و `<PASSWORD>` کنید.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. درست مانند اتصال به Custom Vision، برای اتصال به سرویس صدور توکن باید از اتصال HTTPS استفاده کنید. در انتهای `config.h`، کد زیر را اضافه کنید:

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

    این همان گواهی‌ای است که هنگام اتصال به Custom Vision استفاده کردید.

1. یک دستور include برای فایل سربرگ WiFi و فایل سربرگ پیکربندی، در ابتدای فایل `main.cpp` اضافه کنید:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. کدی برای اتصال به WiFi در `main.cpp` و بالای تابع `setup` اضافه کنید:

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

1. این تابع را از تابع `setup` فراخوانی کنید، پس از برقرار شدن اتصال سریال:

    ```cpp
    connectWiFi();
    ```

1. یک فایل سربرگ جدید در پوشهٔ `src` با نام `speech_to_text.h`ایجاد کنید. کد زیر را به این فایل سربرگ اضافه کنید:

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

    این کد چند فایل سربرگ ضروری برای اتصال HTTP، پیکربندی و فایل سربرگ `mic.h` را وارد می‌کند و کلاسی به نام `SpeechToText`تعریف می‌کند؛ سپس یک نمونه از آن کلاس را تعریف می‌کند که بعداً می‌توان از آن استفاده کرد.

1. دو فیلد زیر را به بخش `private` این کلاس اضافه کنید:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    فیلد `_token_client` یک WiFi Client است که از HTTPS استفاده می‌کند و برای دریافت توکن دسترسی به کار می‌رود. سپس این توکن در `_access_token`.

1. ذخیره می‌شود. متد زیر را به بخش `private` اضافه کنید:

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

    این کد با استفاده از مکان منبع گفتار، URL مربوط به API صادرکنندهٔ توکن را می‌سازد. سپس یک `HTTPClient` برای انجام درخواست وب ایجاد می‌کند و آن را طوری تنظیم می‌کند که از WiFi Client پیکربندی‌شده با گواهی نقاط پایانی توکن استفاده کند. کلید API را به‌عنوان سربرگ درخواست تنظیم می‌کند. سپس برای دریافت گواهی، درخواست POST می‌فرستد و در صورت بروز هرگونه خطا دوباره تلاش می‌کند. در پایان، توکن دسترسی برگردانده می‌شود.

1. به بخش `public` یک متد برای دریافت توکن دسترسی اضافه کنید. در درس‌های بعد برای تبدیل متن به گفتار به این متد نیاز خواهید داشت.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. به بخش `public` یک متد `init` اضافه کنید تا کلاینت توکن را راه‌اندازی کند:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    این کد گواهی را روی WiFi Client تنظیم می‌کند و سپس توکن دسترسی را دریافت می‌کند.

1. در فایل `main.cpp`این فایل سربرگ جدید را به دستورهای include اضافه کنید:

    ```cpp
    #include "speech_to_text.h"
    ```

1. کلاس `SpeechToText` را در انتهای تابع `setup` و پس از فراخوانی `mic.init` اما پیش از اینکه `Ready` در نمایشگر سریال نوشته شود، مقداردهی اولیه کنید:

    ```cpp
    speechToText.init();
    ```

### وظیفه - خواندن صدا از حافظهٔ فلش

1. در بخش قبلی این درس، صدا در حافظهٔ فلش ضبط شد. این صدا باید به REST API سرویس گفتار ارسال شود؛ بنابراین باید از حافظهٔ فلش خوانده شود. نمی‌توان آن را در یک بافر حافظه بارگذاری کرد، چون حجمش بیش از حد بزرگ است. کلاس `HTTPClient` که درخواست‌های REST را ارسال می‌کند، می‌تواند با استفاده از Arduino Stream داده‌ها را به‌صورت جریانی ارسال کند؛ این کلاس داده‌ها را در قطعه‌های کوچک بارگذاری می‌کند و هر قطعه را جداگانه، به‌عنوان بخشی از درخواست، می‌فرستد. هر بار که `read` را روی یک جریان فراخوانی می‌کنید، بلوک بعدی داده را برمی‌گرداند. می‌توان یک جریان Arduino ایجاد کرد که از حافظهٔ فلش بخواند. فایلی جدید با نام `flash_stream.h` در پوشهٔ `src` ایجاد کنید و کد زیر را به آن اضافه کنید:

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

    این کد کلاس `FlashStream` را تعریف می‌کند که از کلاس Arduino `Stream` ارث‌بری می‌کند. این یک کلاس انتزاعی است؛ کلاس‌های مشتق‌شده باید پیش از نمونه‌سازی، چند متد را پیاده‌سازی کنند و این متدها در این کلاس تعریف شده‌اند.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. فیلدهای زیر را به بخش `private` اضافه کنید:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    این کد یک بافر موقت برای ذخیرهٔ داده‌های خوانده‌شده از حافظهٔ فلش تعریف می‌کند و همچنین فیلدهایی برای نگهداری موقعیت فعلی هنگام خواندن از بافر، نشانی فعلی برای خواندن از حافظهٔ فلش و دستگاه حافظهٔ فلش دارد.

1. در بخش `private` متد زیر را اضافه کنید:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    این کد از حافظهٔ فلش، در نشانی فعلی، داده می‌خواند و آن را در یک بافر ذخیره می‌کند. سپس نشانی را افزایش می‌دهد تا فراخوانی بعدی بلوک بعدی حافظه را بخواند. اندازهٔ بافر بر اساس بزرگ‌ترین قطعه‌ای تعیین می‌شود که `HTTPClient` در هر بار به REST API ارسال می‌کند.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. در بخش `public` این کلاس، یک سازنده اضافه کنید:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    این سازنده همهٔ فیلدها را طوری تنظیم می‌کند که خواندن از ابتدای بلوک حافظهٔ فلش آغاز شود و نخستین قطعهٔ داده را در بافر بارگذاری می‌کند.

1. متد `write` را پیاده‌سازی کنید. این جریان فقط داده‌ها را می‌خواند؛ بنابراین این متد کاری انجام نمی‌دهد و مقدار 0 را برمی‌گرداند:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. متد `peek` را پیاده‌سازی کنید. این متد دادهٔ موقعیت فعلی را بدون جلو بردن جریان برمی‌گرداند. فراخوانی `peek` چندین بار، تا زمانی که هیچ داده‌ای از جریان خوانده نشود، همیشه همان داده را برمی‌گرداند.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. تابع `available` را پیاده‌سازی کنید. این تابع تعداد بایت‌هایی را که می‌توان از جریان خواند برمی‌گرداند، یا اگر جریان به پایان رسیده باشد، مقدار ‎-1 را برمی‌گرداند. در این کلاس، حداکثر دادهٔ در دسترس از اندازهٔ قطعهٔ HTTPClient بیشتر نخواهد بود. وقتی از این جریان در کلاینت HTTP استفاده می‌شود، این تابع را فراخوانی می‌کند تا مقدار دادهٔ در دسترس را بررسی کند و سپس همان مقدار داده را برای ارسال به REST API درخواست می‌کند. نمی‌خواهیم اندازهٔ هیچ قطعه‌ای از اندازهٔ قطعهٔ کلاینت HTTP بیشتر باشد؛ بنابراین اگر مقدار بیشتری در دسترس باشد، اندازهٔ قطعه برگردانده می‌شود. اگر کمتر باشد، مقدار دادهٔ در دسترس برگردانده می‌شود. پس از اینکه همهٔ داده‌ها به‌صورت جریانی ارسال شدند، مقدار ‎-1 برگردانده می‌شود.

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

1. متد `read` را پیاده‌سازی کنید تا بایت بعدی را از بافر برگرداند و موقعیت را افزایش دهد. اگر موقعیت از اندازهٔ بافر فراتر برود، بافر را با بلوک بعدی حافظهٔ فلش پر می‌کند و موقعیت را بازنشانی می‌کند.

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

1. در فایل سربرگ `speech_to_text.h` یک دستور include برای این فایل سربرگ جدید اضافه کنید:

    ```cpp
    #include "flash_stream.h"
    ```

### وظیفه - تبدیل گفتار به متن

1. می‌توان گفتار را با ارسال صدا به سرویس گفتار از طریق REST API به متن تبدیل کرد. گواهی این REST API با گواهی صادرکنندهٔ توکن متفاوت است؛ بنابراین کد زیر را به فایل سربرگ `config.h` اضافه کنید تا این گواهی تعریف شود:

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

1. یک ثابت برای URL گفتار، بدون مکان، به این فایل اضافه کنید. بعداً این مقدار با مکان و زبان ترکیب می‌شود تا URL کامل به دست آید.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. در فایل سربرگ `speech_to_text.h` در بخش `private` کلاس `SpeechToText` فیلدی برای WiFi Client با استفاده از گواهی گفتار تعریف کنید:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. در متد `init` گواهی را روی این WiFi Client تنظیم کنید:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. کد زیر را به بخش `public` کلاس `SpeechToText` اضافه کنید تا متدی برای تبدیل گفتار به متن تعریف شود:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. کد زیر را به این متد اضافه کنید تا یک کلاینت HTTP ایجاد شود که از WiFi Client پیکربندی‌شده با گواهی گفتار و از URL گفتاری استفاده می‌کند که مکان و زبان به آن افزوده شده‌اند:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. باید چند سربرگ روی اتصال تنظیم شوند:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    این کد سربرگ‌های مربوط به مجوزدهی با استفاده از توکن دسترسی و قالب صدا با استفاده از نرخ نمونه‌برداری را تنظیم می‌کند و مشخص می‌کند که کلاینت نتیجه را به‌صورت JSON می‌خواهد.

1. پس از آن، کد زیر را برای انجام فراخوانی REST API اضافه کنید:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    این کد یک `FlashStream` ایجاد می‌کند و از آن برای ارسال داده‌ها به‌صورت جریانی به REST API استفاده می‌کند.

1. در ادامه، کد زیر را اضافه کنید:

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

    این کد کد پاسخ را بررسی می‌کند.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. کد زیر را به انتهای این متد اضافه کنید تا کلاینت HTTP بسته شود و متن برگردانده شود:

    ```cpp
    httpClient.end();

    return text;
    ```

1. در فایل `main.cpp` این متد جدید `convertSpeechToText` را در تابع `processAudio` فراخوانی کنید و سپس گفتار را در نمایشگر سریال ثبت کنید:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. این کد را بسازید، آن را در Wio Terminal بارگذاری کنید و از طریق نمایشگر سریال آزمایش کنید. وقتی عبارت `Ready` را در نمایشگر سریال دیدید، دکمهٔ C را فشار دهید (همان دکمه‌ای که در سمت چپ و نزدیک‌تر به کلید روشن/خاموش قرار دارد)و صحبت کنید. چهار ثانیه صدا ضبط می‌شود و سپس به متن تبدیل خواهد شد.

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

> 💁 این کد را می‌توانید در پوشهٔ [کد گفتار به متن/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) پیدا کنید.

😀 برنامهٔ تبدیل گفتار به متن شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->