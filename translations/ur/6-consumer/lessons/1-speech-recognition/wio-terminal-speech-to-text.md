# اسپیچ سے متن — Wio Terminal

سبق کے اس حصے میں، آپ اسپیچ سروس کے ذریعے ریکارڈ شدہ آڈیو میں موجود بولی کو متن میں تبدیل کرنے کے لیے کوڈ لکھیں گے۔

## آڈیو اسپیچ سروس کو بھیجیں

آڈیو REST API کے ذریعے اسپیچ سروس کو بھیجی جا سکتی ہے۔ اسپیچ سروس استعمال کرنے کے لیے، پہلے آپ کو ایک رسائی ٹوکن کی درخواست کرنا ہوگی، پھر REST API تک رسائی کے لیے وہ ٹوکن استعمال کریں۔ ان رسائی ٹوکنز کی میعاد 10 منٹ بعد ختم ہو جاتی ہے، اس لیے آپ کے کوڈ کو انہیں باقاعدگی سے طلب کرنا چاہیے تاکہ وہ ہمیشہ تازہ ترین رہیں۔

### کام — رسائی ٹوکن حاصل کریں

1. کھولیں `smart-timer` پروجیکٹ، اگر وہ پہلے سے کھلا ہوا نہیں ہے۔

1. درج ذیل لائبریری انحصارات شامل کریں `platformio.ini` فائل میں تاکہ WiFi تک رسائی حاصل ہو اور JSON کو سنبھالا جا سکے:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. درج ذیل کوڈ شامل کریں `config.h` ہیڈر فائل میں:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    تبدیل کریں `<SSID>` اور `<PASSWORD>` اپنے WiFi کی متعلقہ قدروں سے۔

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision سے کنیکٹ ہونے کی طرح، ٹوکن جاری کرنے والی سروس سے کنیکٹ ہونے کے لیے آپ کو HTTPS کنکشن استعمال کرنا ہوگا۔ `config.h`کے آخر میں درج ذیل کوڈ شامل کریں:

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

    یہی وہ سرٹیفکیٹ ہے جو آپ نے Custom Vision سے کنیکٹ ہوتے وقت استعمال کیا تھا۔

1. فائل کے شروع میں WiFi ہیڈر فائل اور config ہیڈر فائل کے لیے include شامل کریں `main.cpp` فائل میں:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi سے کنیکٹ ہونے کے لیے کوڈ شامل کریں `main.cpp` میں، `setup` فنکشن سے پہلے:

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

1. اس فنکشن کو کال کریں `setup` فنکشن میں، serial کنکشن قائم ہونے کے بعد:

    ```cpp
    connectWiFi();
    ```

1. میں ایک نئی ہیڈر فائل بنائیں `src` فولڈر میں، جس کا نام ہو `speech_to_text.h`۔ اس ہیڈر فائل میں درج ذیل کوڈ شامل کریں:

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

    اس میں HTTP کنکشن، کنفیگریشن اور `mic.h` ہیڈر فائل کے لیے کچھ ضروری ہیڈر فائلیں شامل ہیں، اور `SpeechToText`نام کی ایک کلاس کی تعریف کی گئی ہے، پھر اس کلاس کا ایک انسٹنس ڈکلیئر کیا گیا ہے جسے بعد میں استعمال کیا جا سکتا ہے۔

1. اس کلاس کے `private` سیکشن میں درج ذیل 2 فیلڈز شامل کریں:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    یہ `_token_client` ایک WiFi Client ہے جو HTTPS استعمال کرتا ہے اور رسائی ٹوکن حاصل کرنے کے لیے استعمال ہوگا۔ پھر یہ ٹوکن `_access_token`.

1. میں محفوظ کیا جائے گا۔ `private` سیکشن میں درج ذیل میتھڈ شامل کریں:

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

    یہ کوڈ اسپیچ ریسورس کے مقام کو استعمال کرتے ہوئے ٹوکن جاری کرنے والے API کا URL بناتا ہے۔ پھر ویب درخواست بھیجنے کے لیے ایک `HTTPClient` بناتا ہے، اور اسے ٹوکن اینڈ پوائنٹس کے سرٹیفکیٹ کے ساتھ تشکیل دیے گئے WiFi کلائنٹ کو استعمال کرنے کے لیے سیٹ کرتا ہے۔ یہ درخواست کے لیے API کلید کو ہیڈر کے طور پر سیٹ کرتا ہے۔ پھر سرٹیفکیٹ حاصل کرنے کے لیے POST درخواست بھیجتا ہے، اور کسی بھی خرابی کی صورت میں دوبارہ کوشش کرتا ہے۔ آخر میں رسائی ٹوکن واپس کیا جاتا ہے۔

1. کے `public` سیکشن میں، رسائی ٹوکن حاصل کرنے کے لیے ایک میتھڈ شامل کریں۔ بعد کے اسباق میں متن کو اسپیچ میں تبدیل کرنے کے لیے اس کی ضرورت ہوگی۔

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. کے `public` سیکشن میں، ایک `init` میتھڈ شامل کریں جو ٹوکن کلائنٹ سیٹ اپ کرے:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    یہ WiFi کلائنٹ پر سرٹیفکیٹ سیٹ کرتا ہے، پھر رسائی ٹوکن حاصل کرتا ہے۔

1. میں `main.cpp`اس نئی ہیڈر فائل کو include ہدایات میں شامل کریں:

    ```cpp
    #include "speech_to_text.h"
    ```

1. کلاس کو `SpeechToText` فنکشن کے اختتام پر، `setup` کال کے بعد لیکن `mic.init` کو `Ready` serial monitor پر لکھنے سے پہلے، شروع کریں:

    ```cpp
    speechToText.init();
    ```

### کام — فلیش میموری سے آڈیو پڑھیں

1. اس سبق کے پہلے حصے میں، آڈیو فلیش میموری میں ریکارڈ کی گئی تھی۔ اس آڈیو کو Speech Services REST API کو بھیجنا ہوگا، اس لیے اسے فلیش میموری سے پڑھنے کی ضرورت ہے۔ اسے میموری کے بفر میں لوڈ نہیں کیا جا سکتا، کیونکہ یہ بہت بڑا ہوگا۔ `HTTPClient` کلاس جو REST کالز کرتی ہے، Arduino Stream کے ذریعے ڈیٹا اسٹریم کر سکتی ہے—یہ ایک ایسی کلاس ہے جو ڈیٹا کو چھوٹے حصوں میں لوڈ کر سکتی ہے اور درخواست کے حصے کے طور پر انہیں ایک وقت میں ایک کرکے بھیجتی ہے۔ جب بھی آپ `read` کو اسٹریم پر کال کرتے ہیں تو یہ ڈیٹا کا اگلا حصہ واپس کرتا ہے۔ ایک Arduino stream بنائی جا سکتی ہے جو فلیش میموری سے پڑھ سکے۔ ایک نئی فائل بنائیں جس کا نام ہو `flash_stream.h` میں `src` فولڈر، اور اس میں درج ذیل کوڈ شامل کریں:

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

    یہ `FlashStream` کلاس ڈکلیئر کرتا ہے، جو Arduino `Stream` کلاس سے ماخوذ ہے۔ یہ ایک abstract کلاس ہے—اس کلاس کو انسٹینشیٹ کرنے سے پہلے ماخوذ کلاسوں کو چند میتھڈز لاگو کرنے ہوتے ہیں، اور یہ میتھڈز اسی کلاس میں متعین کیے گئے ہیں۔

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. درج ذیل فیلڈز شامل کریں `private` سیکشن میں:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    یہ فلیش میموری سے پڑھے گئے ڈیٹا کو محفوظ کرنے کے لیے ایک عارضی بفر متعین کرتا ہے، ساتھ ہی بفر سے پڑھتے وقت موجودہ پوزیشن، فلیش میموری سے پڑھنے کے لیے موجودہ ایڈریس، اور فلیش میموری ڈیوائس کو محفوظ کرنے والے فیلڈز بھی متعین کرتا ہے۔

1. کے `private` سیکشن میں درج ذیل میتھڈ شامل کریں:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    یہ کوڈ موجودہ ایڈریس سے فلیش میموری پڑھتا ہے اور ڈیٹا کو بفر میں محفوظ کرتا ہے۔ پھر یہ ایڈریس میں اضافہ کرتا ہے، تاکہ اگلی کال میموری کا اگلا حصہ پڑھے۔ بفر کا سائز اس سب سے بڑے حصے کی بنیاد پر رکھا گیا ہے جسے `HTTPClient` ایک وقت میں REST API کو بھیجے گا۔

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. اس کلاس کے `public` سیکشن میں ایک کنسٹرکٹر شامل کریں:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    یہ کنسٹرکٹر تمام فیلڈز کو اس طرح سیٹ کرتا ہے کہ فلیش میموری بلاک کے آغاز سے پڑھنا شروع ہو، اور ڈیٹا کا پہلا حصہ بفر میں لوڈ کرتا ہے۔

1. میتھڈ لاگو کریں۔ یہ اسٹریم صرف ڈیٹا پڑھے گی، اس لیے یہ کچھ نہیں کرے گا اور 0 واپس کرے گا: `write` موجودہ پوزیشن پر موجود ڈیٹا واپس کرتا ہے، بغیر اسٹریم کو آگے بڑھائے۔

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. میتھڈ لاگو کریں۔ یہ موجودہ پوزیشن پر موجود ڈیٹا واپس کرتا ہے، بغیر اسٹریم کو آگے بڑھائے۔ `peek` کو کئی بار کال کرنے پر ہمیشہ ایک ہی ڈیٹا واپس ہوگا، جب تک اسٹریم سے کوئی ڈیٹا نہ پڑھا جائے۔ `peek` میتھڈ لاگو کریں۔ یہ بتاتا ہے کہ اسٹریم سے کتنے بائٹس پڑھے جا سکتے ہیں، یا اسٹریم مکمل ہونے پر -1 واپس کرتا ہے۔ اس کلاس کے لیے، دستیاب زیادہ سے زیادہ مقدار HTTPClient کے chunk size سے زیادہ نہیں ہوگی۔ جب یہ اسٹریم HTTP کلائنٹ میں استعمال ہوتی ہے تو یہ دستیاب ڈیٹا کی مقدار معلوم کرنے کے لیے اس فنکشن کو کال کرتا ہے، پھر REST API کو بھیجنے کے لیے اتنی مقدار میں ڈیٹا مانگتا ہے۔ ہم نہیں چاہتے کہ ہر chunk، HTTP کلائنٹ کے chunk size سے بڑا ہو، اس لیے اگر اس سے زیادہ ڈیٹا دستیاب ہو تو chunk size واپس کیا جاتا ہے۔ اگر کم ہو تو دستیاب مقدار واپس کی جاتی ہے۔ تمام ڈیٹا اسٹریم ہو جانے پر -1 واپس کیا جاتا ہے۔

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. میتھڈ لاگو کریں `available` بفر سے اگلا بائٹ واپس کرنے کے لیے، اور پوزیشن میں اضافہ کریں۔ اگر پوزیشن بفر کے سائز سے بڑھ جائے تو یہ فلیش میموری سے اگلا حصہ بفر میں لوڈ کرتا ہے اور پوزیشن کو دوبارہ سیٹ کرتا ہے۔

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

1. میں `read` اس نئی ہیڈر فائل کے لیے include ہدایت شامل کریں:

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

1. کام — اسپیچ کو متن میں تبدیل کریں `speech_to_text.h` اسپیچ کو REST API کے ذریعے Speech Service کو آڈیو بھیج کر متن میں تبدیل کیا جا سکتا ہے۔ اس REST API کا سرٹیفکیٹ ٹوکن جاری کرنے والے سرٹیفکیٹ سے مختلف ہے، اس لیے یہ سرٹیفکیٹ متعین کرنے کے لیے درج ذیل کوڈ شامل کریں

    ```cpp
    #include "flash_stream.h"
    ```

### ہیڈر فائل میں:

1. اس فائل میں اسپیچ URL کے لیے ایک مستقل شامل کریں، جس میں مقام شامل نہ ہو۔ مکمل URL حاصل کرنے کے لیے بعد میں اسے مقام اور زبان کے ساتھ ملایا جائے گا۔ `config.h` میں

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

1. ہیڈر فائل کے

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. سیکشن میں، `speech_to_text.h` کلاس کے لیے اسپیچ سرٹیفکیٹ استعمال کرنے والا WiFi Client فیلڈ متعین کریں: `private` میتھڈ میں اس WiFi Client پر سرٹیفکیٹ سیٹ کریں: `SpeechToText` کے

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. سیکشن میں درج ذیل کوڈ شامل کریں `init` کلاس میں اسپیچ کو متن میں تبدیل کرنے کے لیے ایک میتھڈ متعین کریں:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. اس میتھڈ میں درج ذیل کوڈ شامل کریں تاکہ اسپیچ سرٹیفکیٹ کے ساتھ تشکیل دیے گئے WiFi کلائنٹ کو استعمال کرتے ہوئے HTTP کلائنٹ بنایا جائے، اور مقام اور زبان کے ساتھ سیٹ کیا گیا اسپیچ URL استعمال ہو: `public` کنکشن پر کچھ ہیڈرز سیٹ کرنے کی ضرورت ہے: `SpeechToText` یہ رسائی ٹوکن کے ذریعے authorization، sample rate کے ذریعے آڈیو فارمیٹ کے ہیڈرز سیٹ کرتا ہے، اور یہ بھی متعین کرتا ہے کہ کلائنٹ کو نتیجہ JSON کی صورت میں درکار ہے۔

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. اس کے بعد، REST API کال کرنے کے لیے درج ذیل کوڈ شامل کریں:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. یہ ایک

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    بناتا ہے اور اسے REST API پر ڈیٹا اسٹریم کرنے کے لیے استعمال کرتا ہے۔

1. اس کے نیچے درج ذیل کوڈ شامل کریں:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    یہ کوڈ جواب کا کوڈ چیک کرتا ہے۔ `FlashStream` اس میتھڈ کے آخر میں HTTP کلائنٹ بند کرنے اور متن واپس کرنے کے لیے درج ذیل کوڈ شامل کریں:

1. میں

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

    اس نئے

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. میتھڈ کو

    ```cpp
    httpClient.end();

    return text;
    ```

1. فنکشن میں کال کریں، پھر اسپیچ کو serial monitor پر لاگ کریں: `main.cpp` یہ کوڈ بنائیں، اسے اپنے Wio Terminal پر اپ لوڈ کریں اور serial monitor کے ذریعے آزمائیں۔ جب آپ کو `convertSpeechToText` serial monitor میں نظر آئے، تو C بٹن دبائیں `processAudio` جو بائیں جانب ہے اور پاور سوئچ کے سب سے قریب ہے

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ، اور بولیں۔ 4 سیکنڈ کی آڈیو ریکارڈ ہوگی، پھر اسے متن میں تبدیل کیا جائے گا۔ `Ready` 💁 آپ کو یہ کوڈ یہاں مل سکتا ہے: (code-speech-to-text)wio-terminal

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

> فولڈر میں۔ [😀 آپ کا اسپیچ سے متن بنانے کا پروگرام کامیاب رہا/—](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ۔

😀 آپ کا اسپیچ سے متن بنانے کا پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->