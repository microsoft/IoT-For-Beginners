# ការបំប្លែងសំឡេងទៅជាអត្ថបទ - Wio Terminal

នៅក្នុងផ្នែកនេះនៃមេរៀន អ្នកនឹងសរសេរកូដដើម្បីបំប្លែងសំឡេងក្នុងអូឌីយ៉ូដែលបានថត ទៅជាអត្ថបទដោយប្រើសេវាកម្មសម្គាល់សំឡេង។

## ផ្ញើអូឌីយ៉ូទៅសេវាកម្មសម្គាល់សំឡេង

អាចផ្ញើអូឌីយ៉ូទៅសេវាកម្មសម្គាល់សំឡេងដោយប្រើ REST API។ ដើម្បីប្រើសេវាកម្មនេះ ដំបូងអ្នកត្រូវស្នើសុំសញ្ញាសម្ងាត់ចូលប្រើ បន្ទាប់មកប្រើសញ្ញាសម្ងាត់នោះដើម្បីចូលប្រើ REST API។ សញ្ញាសម្ងាត់ចូលប្រើទាំងនេះផុតកំណត់ក្រោយរយៈពេល ១០ នាទី ដូច្នេះកូដរបស់អ្នកគួរស្នើសុំវាជាប្រចាំ ដើម្បីធានាថាវាតែងតែទាន់សម័យ។

### កិច្ចការ - ទទួលបានសញ្ញាសម្ងាត់ចូលប្រើ

1. បើក `smart-timer` គម្រោង ប្រសិនបើអ្នកមិនទាន់បានបើកវាទេ។

1. បន្ថែម dependencies របស់បណ្ណាល័យខាងក្រោមទៅក្នុង `platformio.ini` ឯកសារ ដើម្បីចូលប្រើ WiFi និងដំណើរការ JSON៖

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុង `config.h` ឯកសារបឋមកថា៖

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    ជំនួស `<SSID>` និង `<PASSWORD>` ដោយប្រើតម្លៃដែលត្រឹមត្រូវសម្រាប់ WiFi របស់អ្នក។

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. ដូចគ្នានឹងការតភ្ជាប់ទៅ Custom Vision ដែរ អ្នកត្រូវប្រើការតភ្ជាប់ HTTPS ដើម្បីភ្ជាប់ទៅសេវាកម្មចេញសញ្ញាសម្ងាត់។ នៅចុងបញ្ចប់នៃ `config.h`បន្ថែមកូដខាងក្រោម៖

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

    នេះគឺជាវិញ្ញាបនបត្រដូចគ្នាដែលអ្នកបានប្រើនៅពេលភ្ជាប់ទៅ Custom Vision។

1. បន្ថែមការបញ្ចូលឯកសារបឋមកថា WiFi និងឯកសារបឋមកថាកំណត់រចនាសម្ព័ន្ធ នៅផ្នែកខាងលើនៃ `main.cpp` ឯកសារ៖

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. បន្ថែមកូដដើម្បីភ្ជាប់ទៅ WiFi ក្នុង `main.cpp` នៅពីលើអនុគមន៍ `setup` ៖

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

1. ហៅអនុគមន៍នេះពីអនុគមន៍ `setup` បន្ទាប់ពីការតភ្ជាប់សៀរៀលត្រូវបានបង្កើតឡើង៖

    ```cpp
    connectWiFi();
    ```

1. បង្កើតឯកសារបឋមកថាថ្មីក្នុងថត `src` ដែលមានឈ្មោះថា `speech_to_text.h`។ ក្នុងឯកសារបឋមកថានេះ បន្ថែមកូដខាងក្រោម៖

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

    កូដនេះរួមបញ្ចូលឯកសារបឋមកថាចាំបាច់មួយចំនួនសម្រាប់ការតភ្ជាប់ HTTP ការកំណត់រចនាសម្ព័ន្ធ និងឯកសារបឋមកថា `mic.h` ហើយកំណត់ថ្នាក់មួយឈ្មោះ `SpeechToText`មុននឹងប្រកាស instance នៃថ្នាក់នោះ ដែលអាចប្រើពេលក្រោយបាន។

1. បន្ថែម fields ចំនួន ២ ខាងក្រោមទៅក្នុងផ្នែក `private` របស់ថ្នាក់នេះ៖

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    នេះ `_token_client` ជា WiFi Client ដែលប្រើ HTTPS ហើយនឹងប្រើសម្រាប់ទទួលបានសញ្ញាសម្ងាត់ចូលប្រើ។ បន្ទាប់មក សញ្ញាសម្ងាត់នេះនឹងត្រូវបានរក្សាទុកក្នុង `_access_token`.

1. បន្ថែម method ខាងក្រោមទៅក្នុងផ្នែក `private` ៖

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

    កូដនេះបង្កើត URL សម្រាប់ token issuer API ដោយប្រើទីតាំងរបស់ speech resource។ បន្ទាប់មកវាបង្កើត `HTTPClient` ដើម្បីធ្វើសំណើទៅកាន់គេហទំព័រ ដោយកំណត់ឱ្យវាប្រើ WiFi client ដែលបានកំណត់រចនាសម្ព័ន្ធជាមួយវិញ្ញាបនបត្ររបស់ token endpoints។ វាកំណត់ API key ជា header សម្រាប់ការហៅនេះ។ បន្ទាប់មកវាធ្វើសំណើ POST ដើម្បីទទួលបានវិញ្ញាបនបត្រ ហើយព្យាយាមម្ដងទៀត ប្រសិនបើមានកំហុស។ ចុងក្រោយ វាបញ្ជូនសញ្ញាសម្ងាត់ចូលប្រើត្រឡប់មកវិញ។

1. នៅក្នុងផ្នែក `public` បន្ថែម method ដើម្បីទទួលបានសញ្ញាសម្ងាត់ចូលប្រើ។ វានឹងចាំបាច់ក្នុងមេរៀនក្រោយៗ ដើម្បីបំប្លែងអត្ថបទទៅជាសំឡេង។

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. នៅក្នុងផ្នែក `public` បន្ថែម method `init` ដែលកំណត់រចនាសម្ព័ន្ធ token client៖

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    កូដនេះកំណត់វិញ្ញាបនបត្រនៅលើ WiFi client បន្ទាប់មកទទួលបានសញ្ញាសម្ងាត់ចូលប្រើ។

1. ក្នុង `main.cpp`បន្ថែមឯកសារបឋមកថាថ្មីនេះទៅក្នុងបញ្ជីបញ្ចូល៖

    ```cpp
    #include "speech_to_text.h"
    ```

1. កំណត់ដំបូងឱ្យថ្នាក់ `SpeechToText` នៅចុងបញ្ចប់នៃអនុគមន៍ `setup` បន្ទាប់ពីការហៅទៅ `mic.init` ប៉ុន្តែមុនពេល `Ready` ត្រូវបានសរសេរទៅកាន់ម៉ូនីទ័រសៀរៀល៖

    ```cpp
    speechToText.init();
    ```

### កិច្ចការ - អានអូឌីយ៉ូពីអង្គចងចាំ flash

1. នៅផ្នែកមុននៃមេរៀននេះ អូឌីយ៉ូត្រូវបានថតទុកក្នុងអង្គចងចាំ flash។ អូឌីយ៉ូនេះត្រូវផ្ញើទៅកាន់ Speech Services REST API ដូច្នេះត្រូវអានវាពីអង្គចងចាំ flash។ មិនអាចផ្ទុកវាទៅក្នុង buffer ក្នុងអង្គចងចាំបានទេ ព្រោះវាធំពេក។ ថ្នាក់ `HTTPClient` ដែលប្រើសម្រាប់ធ្វើ REST calls អាចបញ្ជូនទិន្នន័យជាបន្តបន្ទាប់ដោយប្រើ Arduino Stream ដែលជាថ្នាក់អាចផ្ទុកទិន្នន័យជាផ្នែកតូចៗ ហើយផ្ញើផ្នែកនីមួយៗម្តងមួយៗ ជាផ្នែកនៃសំណើ។ រាល់ពេលអ្នកហៅ `read` លើ stream វាបញ្ជូនប្លុកទិន្នន័យបន្ទាប់ត្រឡប់មកវិញ។ អាចបង្កើត Arduino stream ដែលអានពីអង្គចងចាំ flash បាន។ បង្កើតឯកសារថ្មីឈ្មោះ `flash_stream.h` ក្នុងថត `src` ហើយបន្ថែមកូដខាងក្រោមទៅក្នុងវា៖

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

    នេះប្រកាសថ្នាក់ `FlashStream` ដែលទទួលមរតកពីថ្នាក់ Arduino `Stream` ។ នេះជាថ្នាក់អរូបី ដូច្នេះថ្នាក់ដែលទទួលមរតកត្រូវអនុវត្ត method មួយចំនួន មុនពេលអាចបង្កើត instance នៃថ្នាក់នោះបាន ហើយ method ទាំងនេះត្រូវបានកំណត់ក្នុងថ្នាក់នេះ។

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. បន្ថែម fields ខាងក្រោមទៅក្នុងផ្នែក `private` ៖

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    នេះកំណត់ buffer បណ្ដោះអាសន្នសម្រាប់រក្សាទុកទិន្នន័យដែលអានពីអង្គចងចាំ flash ព្រមទាំង fields សម្រាប់រក្សាទុកទីតាំងបច្ចុប្បន្ននៅពេលអានពី buffer អាសយដ្ឋានបច្ចុប្បន្នដែលត្រូវអានពីអង្គចងចាំ flash និងឧបករណ៍អង្គចងចាំ flash។

1. ក្នុងផ្នែក `private` បន្ថែម method ខាងក្រោម៖

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    កូដនេះអានទិន្នន័យពីអង្គចងចាំ flash តាមអាសយដ្ឋានបច្ចុប្បន្ន ហើយរក្សាទុកទិន្នន័យក្នុង buffer។ បន្ទាប់មក វាបង្កើនអាសយដ្ឋាន ដូច្នេះការហៅលើកបន្ទាប់នឹងអានប្លុកអង្គចងចាំបន្ទាប់។ ទំហំ buffer ត្រូវបានកំណត់ដោយយោងតាមផ្នែកទិន្នន័យធំបំផុតដែល `HTTPClient` នឹងផ្ញើទៅកាន់ REST API ក្នុងពេលតែមួយ។

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ក្នុងផ្នែក `public` របស់ថ្នាក់នេះ បន្ថែម constructor មួយ៖

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    constructor នេះកំណត់ fields ទាំងអស់ឱ្យចាប់ផ្ដើមអានពីដើមប្លុកអង្គចងចាំ flash ហើយផ្ទុកផ្នែកទិន្នន័យដំបូងចូលក្នុង buffer។

1. អនុវត្ត method `write` ។ stream នេះអានតែទិន្នន័យប៉ុណ្ណោះ ដូច្នេះ method នេះមិនចាំបាច់ធ្វើអ្វីទេ ហើយត្រឡប់ 0៖

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. អនុវត្ត method `peek` ។ វាបញ្ជូនទិន្នន័យនៅទីតាំងបច្ចុប្បន្នត្រឡប់មកវិញ ដោយមិនផ្លាស់ទីទីតាំងរបស់ stream។ ការហៅ `peek` ច្រើនដងនឹងបញ្ជូនទិន្នន័យដដែលជានិច្ច ប្រសិនបើគ្មានទិន្នន័យណាមួយត្រូវបានអានពី stream។

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. អនុវត្តអនុគមន៍ `available` ។ អនុគមន៍នេះបញ្ជូនចំនួនបៃដែលអាចអានពី stream ឬ -1 ប្រសិនបើ stream បានបញ្ចប់។ សម្រាប់ថ្នាក់នេះ ចំនួនដែលអាចអានបានអតិបរមាមិនលើសទំហំផ្នែកទិន្នន័យរបស់ HTTPClient ទេ។ នៅពេលប្រើ stream នេះក្នុង HTTP client វានឹងហៅអនុគមន៍នេះដើម្បីពិនិត្យមើលថាមានទិន្នន័យប៉ុន្មានដែលអាចអានបាន បន្ទាប់មកស្នើសុំទិន្នន័យចំនួននោះ ដើម្បីផ្ញើទៅ REST API។ យើងមិនចង់ឱ្យផ្នែកទិន្នន័យនីមួយៗធំជាងទំហំផ្នែកទិន្នន័យរបស់ HTTP client ទេ ដូច្នេះប្រសិនបើមានទិន្នន័យលើសពីទំហំកំណត់ នោះវានឹងបញ្ជូនទំហំផ្នែកទិន្នន័យដែលបានកំណត់ត្រឡប់មកវិញ។ បើតិចជាងនោះ វានឹងបញ្ជូនចំនួនទិន្នន័យដែលមាន។ នៅពេលទិន្នន័យទាំងអស់ត្រូវបានបញ្ជូនតាម stream រួច វានឹងបញ្ជូន -1 ត្រឡប់មកវិញ។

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

1. អនុវត្ត method `read` ដើម្បីបញ្ជូនបៃបន្ទាប់ពី buffer ត្រឡប់មកវិញ ហើយបង្កើនទីតាំង។ ប្រសិនបើទីតាំងលើសទំហំ buffer វានឹងបញ្ចូលប្លុកបន្ទាប់ពីអង្គចងចាំ flash ទៅក្នុង buffer ហើយកំណត់ទីតាំងឡើងវិញ។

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

1. ក្នុង `speech_to_text.h` ឯកសារបឋមកថា បន្ថែមបញ្ជា include សម្រាប់ឯកសារបឋមកថាថ្មីនេះ៖

    ```cpp
    #include "flash_stream.h"
    ```

### កិច្ចការ - បំប្លែងសំឡេងទៅជាអត្ថបទ

1. អាចបំប្លែងសំឡេងទៅជាអត្ថបទដោយផ្ញើអូឌីយ៉ូទៅ Speech Service តាមរយៈ REST API។ REST API នេះប្រើវិញ្ញាបនបត្រខុសពី token issuer ដូច្នេះបន្ថែមកូដខាងក្រោមទៅក្នុង `config.h` ឯកសារបឋមកថា ដើម្បីកំណត់វិញ្ញាបនបត្រនេះ៖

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

1. បន្ថែម constant មួយទៅក្នុងឯកសារនេះសម្រាប់ speech URL ដែលមិនទាន់មាន location។ ពេលក្រោយ វានឹងត្រូវបញ្ចូលជាមួយ location និងភាសា ដើម្បីទទួលបាន URL ពេញលេញ។

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ក្នុង `speech_to_text.h` ឯកសារបឋមកថា នៅក្នុងផ្នែក `private` នៃថ្នាក់ `SpeechToText` កំណត់ field មួយសម្រាប់ WiFi Client ដែលប្រើវិញ្ញាបនបត្រ speech៖

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ក្នុង `init` method កំណត់វិញ្ញាបនបត្រនៅលើ WiFi Client នេះ៖

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុងផ្នែក `public` នៃថ្នាក់ `SpeechToText` ដើម្បីកំណត់ method សម្រាប់បំប្លែងសំឡេងទៅជាអត្ថបទ៖

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. បន្ថែមកូដខាងក្រោមទៅក្នុង method នេះ ដើម្បីបង្កើត HTTP client ដោយប្រើ WiFi client ដែលបានកំណត់រចនាសម្ព័ន្ធជាមួយវិញ្ញាបនបត្រ speech និងប្រើ speech URL ដែលបានកំណត់ជាមួយ location និងភាសា៖

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. ត្រូវកំណត់ headers មួយចំនួនលើការតភ្ជាប់៖

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    នេះកំណត់ headers សម្រាប់ការផ្ទៀងផ្ទាត់ដោយប្រើសញ្ញាសម្ងាត់ចូលប្រើ កំណត់ទម្រង់អូឌីយ៉ូដោយប្រើ sample rate ហើយកំណត់ឱ្យ client រំពឹងថាលទ្ធផលនឹងជា JSON។

1. បន្ទាប់ពីនេះ បន្ថែមកូដខាងក្រោមដើម្បីធ្វើ REST API call៖

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    នេះបង្កើត `FlashStream` ហើយប្រើវាដើម្បីបញ្ជូនទិន្នន័យទៅ REST API ជាបន្តបន្ទាប់។

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម៖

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

    កូដនេះពិនិត្យមើល response code។

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. បន្ថែមកូដខាងក្រោមទៅចុងបញ្ចប់នៃ method នេះ ដើម្បីបិទ HTTP client ហើយបញ្ជូនអត្ថបទត្រឡប់មកវិញ៖

    ```cpp
    httpClient.end();

    return text;
    ```

1. ក្នុង `main.cpp` ហៅ method ថ្មីនេះ `convertSpeechToText` ក្នុងអនុគមន៍ `processAudio` បន្ទាប់មកកត់ត្រាសំឡេងដែលបានបម្លែងទៅជាអត្ថបទទៅកាន់ម៉ូនីទ័រសៀរៀល៖

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Build កូដនេះ បញ្ចូលវាទៅក្នុង Wio Terminal របស់អ្នក ហើយសាកល្បងវាតាមរយៈម៉ូនីទ័រសៀរៀល។ នៅពេលអ្នកឃើញ `Ready` នៅក្នុងម៉ូនីទ័រសៀរៀល សូមចុចប៊ូតុង C (ដែលនៅខាងឆ្វេង ជិតបំផុតនឹងកុងតាក់ថាមពល)ហើយនិយាយ។ អូឌីយ៉ូរយៈពេល ៤ វិនាទីនឹងត្រូវបានថត បន្ទាប់មកបំប្លែងទៅជាអត្ថបទ។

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

> 💁 អ្នកអាចរកឃើញកូដនេះក្នុងថត [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ។

😀 កម្មវិធីបំប្លែងសំឡេងរបស់អ្នកទៅជាអត្ថបទបានជោគជ័យ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->