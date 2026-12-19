# স্পিচ থেকে টেক্সট - Wio Terminal

এই পাঠের এই অংশে, স্পিচ সার্ভিস ব্যবহার করে ধারণ করা অডিওর কথাকে টেক্সটে রূপান্তর করার কোড লিখবেন।

## অডিওটি স্পিচ সার্ভিসে পাঠান

REST API ব্যবহার করে অডিওটি স্পিচ সার্ভিসে পাঠানো যায়। স্পিচ সার্ভিস ব্যবহার করতে হলে, প্রথমে একটি অ্যাক্সেস টোকেনের জন্য অনুরোধ করতে হবে, তারপর REST API অ্যাক্সেস করতে সেই টোকেন ব্যবহার করতে হবে। এই অ্যাক্সেস টোকেনগুলোর মেয়াদ ১০ মিনিট পর শেষ হয়, তাই কোডে নিয়মিত সেগুলোর জন্য অনুরোধ করা উচিত, যাতে সেগুলো সব সময় হালনাগাদ থাকে।

### কাজ - একটি অ্যাক্সেস টোকেন সংগ্রহ করুন

1. খুলুন `smart-timer` প্রজেক্টটি, যদি আগে থেকেই খোলা না থাকে।

1. নিচের লাইব্রেরি নির্ভরতাগুলো যোগ করুন `platformio.ini` WiFi অ্যাক্সেস করতে এবং JSON সামলাতে ফাইলটিতে:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. নিচের কোডটি যোগ করুন `config.h` হেডার ফাইলে:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    প্রতিস্থাপন করুন `<SSID>` এবং `<PASSWORD>` আপনার WiFi-এর প্রাসঙ্গিক মানগুলো দিয়ে।

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision-এর সঙ্গে সংযোগ করার মতোই, টোকেন ইস্যুকারী সার্ভিসে সংযোগ করতে HTTPS সংযোগ ব্যবহার করতে হবে। এর শেষে `config.h`নিচের কোডটি যোগ করুন:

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

    Custom Vision-এ সংযোগ করার সময় আপনি যে সার্টিফিকেটটি ব্যবহার করেছিলেন, এটি সেটিই।

1. ফাইলের শুরুতে WiFi হেডার ফাইল এবং কনফিগারেশন হেডার ফাইলের জন্য একটি include যোগ করুন `main.cpp` ফাইলে:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi-তে সংযোগ করার কোড যোগ করুন `main.cpp` এর আগে `setup` ফাংশনে:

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

1. এই ফাংশনটি কল করুন `setup` সিরিয়াল সংযোগ স্থাপিত হওয়ার পর ফাংশনে:

    ```cpp
    connectWiFi();
    ```

1. এখানে একটি নতুন হেডার ফাইল তৈরি করুন `src` ফোল্ডারের নাম দিন `speech_to_text.h`। এই হেডার ফাইলে, নিচের কোডটি যোগ করুন:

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

    এতে HTTP সংযোগ ও কনফিগারেশনের জন্য কিছু প্রয়োজনীয় হেডার ফাইল এবং `mic.h` হেডার ফাইল অন্তর্ভুক্ত করা হয়েছে; পাশাপাশি `SpeechToText`নামে একটি ক্লাস নির্ধারণ করা হয়েছে, এরপর সেই ক্লাসের একটি ইনস্ট্যান্স ঘোষণা করা হয়েছে, যা পরে ব্যবহার করা যাবে।

1. নিচের ২টি ফিল্ড যোগ করুন `private` এই ক্লাসের সেকশনে:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    টি `_token_client` হলো একটি WiFi Client, যা HTTPS ব্যবহার করে এবং অ্যাক্সেস টোকেন সংগ্রহ করতে কাজে লাগবে। এই টোকেনটি এরপর এখানে সংরক্ষণ করা হবে `_access_token`.

1. নিচের মেথডটি যোগ করুন `private` সেকশনে:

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

    এই কোডটি স্পিচ রিসোর্সের অবস্থান ব্যবহার করে টোকেন ইস্যুকারী API-এর URL তৈরি করে। এরপর এটি একটি `HTTPClient` ওয়েব অনুরোধ করার জন্য তৈরি করে এবং টোকেন এন্ডপয়েন্টের সার্টিফিকেট দিয়ে কনফিগার করা WiFi client ব্যবহার করার জন্য সেটিকে প্রস্তুত করে। এটি অনুরোধের হেডার হিসেবে API key সেট করে। এরপর সার্টিফিকেট পেতে POST অনুরোধ পাঠায় এবং কোনো ত্রুটি হলে আবার চেষ্টা করে। সবশেষে অ্যাক্সেস টোকেনটি ফেরত দেয়।

1. এখানে `public` সেকশনে, অ্যাক্সেস টোকেন পাওয়ার জন্য একটি মেথড যোগ করুন। পরবর্তী পাঠগুলোতে টেক্সটকে স্পিচে রূপান্তর করতে এটি প্রয়োজন হবে।

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. এখানে `public` সেকশনে, একটি `init` মেথড যোগ করুন, যা টোকেন ক্লায়েন্ট সেট আপ করবে:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    এটি WiFi client-এ সার্টিফিকেট সেট করে, তারপর অ্যাক্সেস টোকেন সংগ্রহ করে।

1. এ `main.cpp`এই নতুন হেডার ফাইলটি include নির্দেশনাগুলোতে যোগ করুন:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ইনিশিয়ালাইজ করুন `SpeechToText` ফাংশনের শেষে `setup` কলের পরে, কিন্তু `mic.init` লেখার আগে `Ready` সিরিয়াল মনিটরে:

    ```cpp
    speechToText.init();
    ```

### কাজ - ফ্ল্যাশ মেমোরি থেকে অডিও পড়ুন

1. এই পাঠের আগের একটি অংশে, অডিও ফ্ল্যাশ মেমোরিতে রেকর্ড করা হয়েছিল। এই অডিওটি Speech Services REST API-তে পাঠাতে হবে, তাই এটি ফ্ল্যাশ মেমোরি থেকে পড়তে হবে। এটি মেমোরির বাফারে লোড করা যাবে না, কারণ আকারে খুব বড় হবে। REST কল করা `HTTPClient` Arduino Stream ব্যবহার করে ডেটা স্ট্রিম করতে পারে—এটি এমন একটি ক্লাস, যা ছোট ছোট অংশে ডেটা লোড করে এবং অনুরোধের অংশ হিসেবে একবারে একটি অংশ পাঠায়। স্ট্রিমে প্রতিবার `read` কল করলে পরবর্তী ডেটার ব্লকটি ফেরত দেয়। ফ্ল্যাশ মেমোরি থেকে পড়ার জন্য একটি Arduino stream তৈরি করা যায়। নামে একটি নতুন ফাইল তৈরি করুন `flash_stream.h` এখানে `src` ফোল্ডারে, এবং তাতে নিচের কোডটি যোগ করুন:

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

    এটি `FlashStream` ক্লাসটি ঘোষণা করে, যা Arduino `Stream` ক্লাস থেকে উত্তরাধিকার পেয়েছে। এটি একটি abstract class—ক্লাসটি ইনস্ট্যানশিয়েট করার আগে এর থেকে উদ্ভূত ক্লাসগুলোকে কয়েকটি মেথড বাস্তবায়ন করতে হয়, আর এই ক্লাসেই সেই মেথডগুলো সংজ্ঞায়িত করা হয়েছে।

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. নিচের ফিল্ডগুলো যোগ করুন `private` সেকশনে:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    এটি ফ্ল্যাশ মেমোরি থেকে পড়া ডেটা সংরক্ষণের জন্য একটি অস্থায়ী বাফার নির্ধারণ করে। পাশাপাশি, বাফার থেকে পড়ার সময় বর্তমান অবস্থান, ফ্ল্যাশ মেমোরি থেকে পড়ার বর্তমান ঠিকানা এবং ফ্ল্যাশ মেমোরি ডিভাইস সংরক্ষণের জন্য ফিল্ডও নির্ধারণ করে।

1. এখানে `private` সেকশনে, নিচের মেথডটি যোগ করুন:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    এই কোডটি বর্তমান ঠিকানায় ফ্ল্যাশ মেমোরি থেকে পড়ে এবং ডেটা বাফারে সংরক্ষণ করে। এরপর ঠিকানাটি বাড়িয়ে দেয়, যাতে পরের কলটি মেমোরির পরবর্তী ব্লক পড়ে। বাফারের আকার নির্ধারণ করা হয় সবচেয়ে বড় ডেটা অংশের ভিত্তিতে, যা `HTTPClient` একবারে REST API-তে পাঠাবে।

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. এখানে `public` এই ক্লাসের সেকশনে, একটি কনস্ট্রাক্টর যোগ করুন:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    এই কনস্ট্রাক্টরটি ফ্ল্যাশ মেমোরি ব্লকের শুরু থেকে পড়া শুরু করার জন্য সব ফিল্ড সেট করে এবং ডেটার প্রথম অংশটি বাফারে লোড করে।

1. বাস্তবায়ন করুন `write` মেথডটি। এই stream শুধু ডেটা পড়বে, তাই এটি কিছু না করে ০ ফেরত দিতে পারে:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. বাস্তবায়ন করুন `peek` মেথডটি। এটি stream-কে এগিয়ে না নিয়ে বর্তমান অবস্থানের ডেটা ফেরত দেয়। `peek` একাধিকবার কল করলেও, যতক্ষণ stream থেকে কোনো ডেটা পড়া না হচ্ছে, প্রতিবার একই ডেটা ফেরত দেবে।

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. বাস্তবায়ন করুন `available` ফাংশনটি। এটি stream থেকে কত বাইট পড়া যাবে তা ফেরত দেয়, অথবা stream সম্পূর্ণ হলে -1 ফেরত দেয়। এই ক্লাসে, সর্বোচ্চ উপলভ্য ডেটার পরিমাণ HTTPClient-এর chunk size-এর বেশি হবে না। HTTP client-এ এই stream ব্যবহার করা হলে, কত ডেটা উপলভ্য আছে তা জানতে এই ফাংশনটি কল করা হয়, তারপর সেই পরিমাণ ডেটা REST API-তে পাঠানোর জন্য অনুরোধ করা হয়। প্রতিটি chunk যেন HTTP client-এর chunk size-এর চেয়ে বড় না হয়, তাই তার চেয়ে বেশি ডেটা থাকলে chunk size ফেরত দেওয়া হয়। কম থাকলে, উপলভ্য পরিমাণ ফেরত দেওয়া হয়। সব ডেটা stream করা হয়ে গেলে, -1 ফেরত দেওয়া হয়।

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

1. বাস্তবায়ন করুন `read` বাফার থেকে পরবর্তী বাইট ফেরত দেওয়ার জন্য মেথডটি, এবং অবস্থান এক বাড়ান। অবস্থান বাফারের আকার ছাড়িয়ে গেলে, এটি ফ্ল্যাশ মেমোরি থেকে পরবর্তী ব্লক দিয়ে বাফারটি পূরণ করে এবং অবস্থান আবার শূন্য করে।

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

1. এখানে `speech_to_text.h` হেডার ফাইলে, এই নতুন হেডার ফাইলের জন্য একটি include নির্দেশনা যোগ করুন:

    ```cpp
    #include "flash_stream.h"
    ```

### কাজ - স্পিচকে টেক্সটে রূপান্তর করুন

1. REST API-এর মাধ্যমে অডিওটি Speech Service-এ পাঠিয়ে স্পিচকে টেক্সটে রূপান্তর করা যায়। এই REST API-তে টোকেন ইস্যুকারীর থেকে আলাদা সার্টিফিকেট ব্যবহৃত হয়, তাই নিচের কোডটি যোগ করুন `config.h` এই সার্টিফিকেটটি নির্ধারণ করতে হেডার ফাইলে:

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

1. অবস্থান ছাড়া speech URL-এর জন্য এই ফাইলে একটি constant যোগ করুন। পরে সম্পূর্ণ URL পেতে এটিকে অবস্থান ও ভাষার সঙ্গে যুক্ত করা হবে।

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. এখানে `speech_to_text.h` হেডার ফাইলে, `private` এর সেকশনে `SpeechToText` ক্লাসে, speech certificate ব্যবহার করে এমন একটি WiFi Client-এর জন্য ফিল্ড নির্ধারণ করুন:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. এখানে `init` মেথডে, এই WiFi Client-এ সার্টিফিকেট সেট করুন:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. নিচের কোডটি যোগ করুন `public` এর সেকশনে `SpeechToText` কথাকে টেক্সটে রূপান্তর করার জন্য একটি মেথড নির্ধারণ করতে ক্লাসে:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. speech certificate দিয়ে কনফিগার করা WiFi client ব্যবহার করে এবং অবস্থান ও ভাষা-সহ সেট করা speech URL ব্যবহার করে HTTP client তৈরি করতে এই মেথডে নিচের কোডটি যোগ করুন:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. সংযোগে কয়েকটি হেডার সেট করতে হবে:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    এটি অ্যাক্সেস টোকেন ব্যবহার করে authorization-এর হেডার সেট করে, sample rate ব্যবহার করে অডিওর ফরম্যাট নির্ধারণ করে এবং সেট করে যে client ফলাফল JSON হিসেবে প্রত্যাশা করবে।

1. এরপর, REST API কল করার জন্য নিচের কোডটি যোগ করুন:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    এটি একটি `FlashStream` তৈরি করে এবং REST API-তে ডেটা stream করতে সেটি ব্যবহার করে।

1. এর নিচে, নিচের কোডটি যোগ করুন:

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

    এই কোডটি response code পরীক্ষা করে।

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client বন্ধ করতে এবং টেক্সট ফেরত দিতে এই মেথডের শেষে নিচের কোডটি যোগ করুন:

    ```cpp
    httpClient.end();

    return text;
    ```

1. এ `main.cpp` এই নতুন `convertSpeechToText` মেথডটি কল করুন `processAudio` ফাংশনে, তারপর স্পিচটি সিরিয়াল মনিটরে লিখুন:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. এই কোডটি বিল্ড করুন, আপনার Wio Terminal-এ আপলোড করুন এবং সিরিয়াল মনিটরের মাধ্যমে পরীক্ষা করুন। সিরিয়াল মনিটরে `Ready` দেখা গেলে, C বোতামটি চাপুন (বাম পাশেরটি, পাওয়ার সুইচের সবচেয়ে কাছেরটি)এবং কথা বলুন। ৪ সেকেন্ডের অডিও ধারণ করা হবে, তারপর তা টেক্সটে রূপান্তরিত হবে।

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

> 💁 এই কোডটি এখানে পাওয়া যাবে [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ফোল্ডারে।

😀 আপনার স্পিচ থেকে টেক্সট প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->