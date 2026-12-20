# Speech to text - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် ဖမ်းယူထားသော အသံထဲမှ စကားသံကို Speech Service ကို အသုံးပြု၍ စာသားအဖြစ် ပြောင်းလဲရန် ကုဒ်ရေးသားရပါမည်။

## အသံကို Speech Service သို့ ပို့ခြင်း

အသံကို REST API ကို အသုံးပြု၍ Speech Service သို့ ပို့နိုင်သည်။ Speech Service ကို အသုံးပြုရန် ဦးစွာ access token တစ်ခု တောင်းခံရပြီး၊ ထို့နောက် ထို token ကို အသုံးပြု၍ REST API ကို အသုံးပြုရပါမည်။ Access token များသည် ၁၀ မိနစ်ကြာပြီးနောက် သက်တမ်းကုန်သွားသဖြင့်၊ ၎င်းတို့ အမြဲနောက်ဆုံးအခြေအနေဖြစ်နေစေရန် ကုဒ်က ပုံမှန်တောင်းခံသင့်သည်။

### လုပ်ငန်း - access token ရယူခြင်း

1. ဖွင့်ပါ `smart-timer` project ကို ဖွင့်မထားသေးပါက။

1. အောက်ပါ library dependencies များကို ထည့်ပါ `platformio.ini` WiFi ကို အသုံးပြုရန်နှင့် JSON ကို ကိုင်တွယ်ရန် file ထဲသို့ -

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. အောက်ပါကုဒ်ကို ထည့်ပါ `config.h` header file ထဲသို့ -

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    အစားထိုးပါ `<SSID>` နှင့် `<PASSWORD>` သင့် WiFi အတွက် သင့်လျော်သော တန်ဖိုးများဖြင့်။

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision သို့ ချိတ်ဆက်သကဲ့သို့ token ထုတ်ပေးသည့် service သို့ ချိတ်ဆက်ရန် HTTPS connection ကို အသုံးပြုရပါမည်။ ၏ အဆုံးတွင် `config.h`အောက်ပါကုဒ်ကို ထည့်ပါ -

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

    ဤသည်မှာ Custom Vision သို့ ချိတ်ဆက်ရာတွင် သင်အသုံးပြုခဲ့သော certificate ပင်ဖြစ်သည်။

1. ၏ အပေါ်ဆုံးတွင် WiFi header file နှင့် config header file အတွက် include ကို ထည့်ပါ `main.cpp` file ထဲသို့ -

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi သို့ ချိတ်ဆက်ရန် ကုဒ်ကို ထည့်ပါ `main.cpp` ထဲတွင်၊ `setup` function မတိုင်မီ -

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

1. ဤ function ကို ခေါ်ပါ `setup` serial connection တည်ဆောက်ပြီးနောက် function ထဲတွင် -

    ```cpp
    connectWiFi();
    ```

1. ဖိုင်တွဲထဲတွင် header file အသစ်တစ်ခု ဖန်တီးပါ `src` အမည်ပေးပါ `speech_to_text.h`။ ဤ header file ထဲသို့ အောက်ပါကုဒ်ကို ထည့်ပါ -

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

    ဤတွင် HTTP connection၊ configuration နှင့် `mic.h` header file အတွက် လိုအပ်သော header file အချို့ကို ထည့်သွင်းထားပြီး၊ `SpeechToText`ဟုခေါ်သော class တစ်ခုကို သတ်မှတ်ကာ နောက်ပိုင်းတွင် အသုံးပြုနိုင်မည့် ထို class ၏ instance တစ်ခုကို ကြေညာထားသည်။

1. အောက်ပါ field ၂ ခုကို ထည့်ပါ `private` ဤ class ၏ section ထဲသို့ -

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    သည် `_token_client` သည် HTTPS ကို အသုံးပြုသည့် WiFi Client ဖြစ်ပြီး access token ကို ရယူရန် အသုံးပြုမည်ဖြစ်သည်။ ထို့နောက် ဤ token ကို `_access_token`.

1. အောက်ပါ method ကို ထည့်ပါ `private` section ထဲသို့ -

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

    ဤကုဒ်သည် speech resource ၏ တည်နေရာကို အသုံးပြု၍ token issuer API အတွက် URL ကို တည်ဆောက်သည်။ ထို့နောက် web request ပြုလုပ်ရန် `HTTPClient` တစ်ခုကို ဖန်တီးပြီး၊ token endpoint ၏ certificate ဖြင့် သတ်မှတ်ထားသော WiFi client ကို အသုံးပြုရန် ပြင်ဆင်ပေးသည်။ API key ကို request header အဖြစ် သတ်မှတ်ပေးသည်။ ထို့နောက် certificate ရယူရန် POST request ပြုလုပ်ပြီး error တစ်စုံတစ်ရာရရှိပါက ထပ်ကြိုးစားသည်။ နောက်ဆုံးတွင် access token ကို ပြန်ပေးသည်။

1. ၏ `public` section ထဲသို့ access token ရယူရန် method တစ်ခု ထည့်ပါ။ နောင်လာမည့်သင်ခန်းစာများတွင် စာသားကို စကားသံအဖြစ် ပြောင်းလဲရန် ၎င်းကို လိုအပ်မည်ဖြစ်သည်။

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. ၏ `public` တစ်ခု `init` token client ကို ပြင်ဆင်သတ်မှတ်ပေးသည့် method ကို section ထဲသို့ ထည့်ပါ -

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    ဤသည်က WiFi client တွင် certificate ကို သတ်မှတ်ပြီးနောက် access token ကို ရယူသည်။

1. တွင် `main.cpp`ဤ header file အသစ်ကို include ညွှန်ကြားချက်များထဲသို့ ထည့်ပါ -

    ```cpp
    #include "speech_to_text.h"
    ```

1. ကို စတင်ပြင်ဆင်ပါ `SpeechToText` class ကို ၏ အဆုံးတွင် `setup` function ထဲတွင်၊ `mic.init` ခေါ်ဆိုမှု ပြီးနောက်၊ သို့သော် `Ready` ကို serial monitor သို့ မရေးမီ -

    ```cpp
    speechToText.init();
    ```

### လုပ်ငန်း - flash memory မှ အသံဖတ်ခြင်း

1. ဤသင်ခန်းစာ၏ အစောပိုင်းအပိုင်းတွင် အသံကို flash memory ထဲသို့ မှတ်တမ်းတင်ခဲ့သည်။ ဤအသံကို Speech Services REST API သို့ ပို့ရမည်ဖြစ်သဖြင့် flash memory မှ ဖတ်ယူရန် လိုအပ်သည်။ အရွယ်အစားကြီးလွန်းသဖြင့် memory buffer ထဲသို့ တစ်ခါတည်း တင်၍မရပါ။ REST call များပြုလုပ်သည့် `HTTPClient` class သည် Arduino Stream ကို အသုံးပြု၍ ဒေတာကို stream လုပ်နိုင်သည်။ Arduino Stream သည် ဒေတာများကို အပိုင်းငယ်များဖြင့် တင်နိုင်ပြီး request ၏ အစိတ်အပိုင်းအဖြစ် တစ်ကြိမ်လျှင် အပိုင်းတစ်ခုစီ ပို့ပေးသည့် class ဖြစ်သည်။ Stream တစ်ခုတွင် `read` ကို ခေါ်တိုင်း နောက်ထပ် data block ကို ပြန်ပေးသည်။ Flash memory မှ ဖတ်နိုင်သည့် Arduino stream တစ်ခုကို ဖန်တီးနိုင်သည်။ အမည်ကို ခေါ်သော file အသစ်တစ်ခုကို ဖန်တီးပါ `flash_stream.h` ဖိုင်တွဲထဲတွင် `src` ပြီးလျှင် အောက်ပါကုဒ်ကို ထည့်ပါ -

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

    ကို ကြေညာထားသည် `FlashStream` class ဖြစ်ပြီး Arduino ၏ `Stream` class မှ ဆင်းသက်လာသည်။ ဤသည် abstract class ဖြစ်သည်။ ဆင်းသက်လာသော class များကို instance ပြုလုပ်နိုင်ရန် method အချို့ကို အကောင်အထည်ဖော်ရမည်ဖြစ်ပြီး၊ ထို method များကို ဤ class ထဲတွင် သတ်မှတ်ထားသည်။

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. အောက်ပါ field များကို ထည့်ပါ `private` section ထဲသို့ -

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ဤသည် flash memory မှ ဖတ်ယူထားသော ဒေတာကို သိမ်းဆည်းရန် ယာယီ buffer တစ်ခုကို သတ်မှတ်ပေးသည်။ ထို့အပြင် buffer မှ ဖတ်ရာတွင် လက်ရှိတည်နေရာ၊ flash memory မှ ဖတ်ရမည့် လက်ရှိလိပ်စာနှင့် flash memory စက်ပစ္စည်းတို့ကို သိမ်းဆည်းရန် field များကိုလည်း သတ်မှတ်ပေးသည်။

1. ၏ `private` section ထဲတွင် အောက်ပါ method ကို ထည့်ပါ -

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    ဤကုဒ်သည် လက်ရှိလိပ်စာမှ flash memory ကို ဖတ်ပြီး ဒေတာကို buffer ထဲတွင် သိမ်းဆည်းသည်။ ထို့နောက် လိပ်စာကို တိုးမြှင့်ပေးသဖြင့် နောက်တစ်ကြိမ်ခေါ်ဆိုပါက memory ၏ နောက်ထပ် block ကို ဖတ်မည်ဖြစ်သည်။ Buffer ၏ အရွယ်အစားကို `HTTPClient` က REST API သို့ တစ်ကြိမ်လျှင် ပို့မည့် အကြီးဆုံးအပိုင်းအရွယ်အစားအပေါ် မူတည်၍ သတ်မှတ်ထားသည်။

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ဤ class ၏ `public` section ထဲတွင် constructor တစ်ခု ထည့်ပါ -

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    ဤ constructor သည် flash memory block ၏အစမှ စတင်ဖတ်ရှုနိုင်ရန် field အားလုံးကို ပြင်ဆင်ပေးပြီး ဒေတာ၏ ပထမအပိုင်းကို buffer ထဲသို့ တင်ပေးသည်။

1. ကို အကောင်အထည်ဖော်ပါ `write` method ကို။ ဤ stream သည် ဒေတာကိုသာ ဖတ်မည်ဖြစ်သောကြောင့် ဤ method သည် ဘာမှမလုပ်ဘဲ 0 ကို ပြန်ပေးနိုင်သည် -

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. ကို အကောင်အထည်ဖော်ပါ `peek` method ကို။ ဤသည် stream ကို ရှေ့သို့မရွှေ့ဘဲ လက်ရှိတည်နေရာရှိ ဒေတာကို ပြန်ပေးသည်။ `peek` ကို အကြိမ်များစွာ ခေါ်သော်လည်း stream မှ ဒေတာမဖတ်သရွေ့ အမြဲတူညီသောဒေတာကို ပြန်ပေးမည်။

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. ကို အကောင်အထည်ဖော်ပါ `available` function ကို။ ဤသည် stream မှ ဖတ်နိုင်သည့် byte အရေအတွက်ကို ပြန်ပေးသည်၊ သို့မဟုတ် stream ပြီးဆုံးပါက -1 ကို ပြန်ပေးသည်။ ဤ class အတွက် အများဆုံးရရှိနိုင်သည့် ဒေတာပမာဏသည် HTTPClient ၏ chunk size ထက် မပိုပါ။ ဤ stream ကို HTTP client တွင် အသုံးပြုသည့်အခါ ၎င်းသည် ရရှိနိုင်သော ဒေတာပမာဏကို သိရန် ဤ function ကို ခေါ်ပြီး၊ ထိုပမာဏအတိုင်း ဒေတာကို တောင်းခံကာ REST API သို့ ပို့သည်။ Chunk တစ်ခုစီသည် HTTP client ၏ chunk size ထက် ပိုမကြီးစေလိုပါ။ ထို့ကြောင့် ထိုအရွယ်အစားထက် ပိုရရှိနိုင်ပါက chunk size ကို ပြန်ပေးသည်။ ပိုနည်းပါက ရရှိနိုင်သည့်ပမာဏကို ပြန်ပေးသည်။ ဒေတာအားလုံးကို stream လုပ်ပြီးသွားပါက -1 ကို ပြန်ပေးသည်။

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

1. ကို အကောင်အထည်ဖော်ပါ `read` buffer မှ နောက် byte ကို ပြန်ပေးပြီး position ကို တိုးမြှင့်ပေးမည့် method ကို။ Position သည် buffer အရွယ်အစားထက် ကျော်လွန်ပါက flash memory မှ နောက်ထပ် block ကို buffer ထဲသို့ ဖြည့်ပြီး position ကို ပြန်လည်သတ်မှတ်ပေးသည်။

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

1. ၏ `speech_to_text.h` header file ထဲသို့ ဤ header file အသစ်အတွက် include ညွှန်ကြားချက်ကို ထည့်ပါ -

    ```cpp
    #include "flash_stream.h"
    ```

### လုပ်ငန်း - စကားသံကို စာသားအဖြစ် ပြောင်းလဲခြင်း

1. အသံကို REST API မှတစ်ဆင့် Speech Service သို့ ပို့ခြင်းဖြင့် စကားသံကို စာသားအဖြစ် ပြောင်းလဲနိုင်သည်။ ဤ REST API တွင် token issuer နှင့် မတူညီသော certificate ရှိသဖြင့် အောက်ပါကုဒ်ကို ထည့်ပါ `config.h` ဤ certificate ကို သတ်မှတ်ရန် header file ထဲသို့ -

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

1. တည်နေရာမပါသော speech URL အတွက် constant တစ်ခုကို ဤ file ထဲသို့ ထည့်ပါ။ နောက်ပိုင်းတွင် တည်နေရာနှင့် ဘာသာစကားတို့ကို ပေါင်းစပ်၍ URL အပြည့်အစုံကို ရယူမည်ဖြစ်သည်။

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ၏ `speech_to_text.h` header file ထဲတွင်၊ `private` ၏ section ထဲတွင် `SpeechToText` class အတွက် speech certificate ကို အသုံးပြုသည့် WiFi Client field တစ်ခုကို သတ်မှတ်ပါ -

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ၏ `init` method ထဲတွင် ဤ WiFi Client တွင် certificate ကို သတ်မှတ်ပါ -

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. အောက်ပါကုဒ်ကို ထည့်ပါ `public` ၏ section ထဲသို့ `SpeechToText` class ထဲတွင် စကားသံကို စာသားအဖြစ် ပြောင်းလဲရန် method တစ်ခု သတ်မှတ်ရန် -

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. speech certificate ဖြင့် သတ်မှတ်ထားသော WiFi client ကို အသုံးပြုပြီး၊ တည်နေရာနှင့် ဘာသာစကားတို့ သတ်မှတ်ထားသော speech URL ကို အသုံးပြုသည့် HTTP client တစ်ခု ဖန်တီးရန် ဤ method ထဲသို့ အောက်ပါကုဒ်ကို ထည့်ပါ -

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Connection တွင် header အချို့ သတ်မှတ်ရန် လိုအပ်သည် -

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    ဤသည် access token ကို အသုံးပြု၍ authorization အတွက် header များကို သတ်မှတ်ပေးသည်။ sample rate ကို အသုံးပြု၍ audio format ကို သတ်မှတ်ပြီး client သည် ရလဒ်ကို JSON အဖြစ် မျှော်လင့်ကြောင်းလည်း သတ်မှတ်ပေးသည်။

1. ထို့နောက် REST API call ပြုလုပ်ရန် အောက်ပါကုဒ်ကို ထည့်ပါ -

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ဤသည် `FlashStream` တစ်ခုကို ဖန်တီးပြီး ၎င်းကို အသုံးပြု၍ REST API သို့ ဒေတာကို stream လုပ်ပေးသည်။

1. ဤအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ -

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

    ဤကုဒ်သည် တုံ့ပြန်မှုကုဒ်ကို စစ်ဆေးသည်။

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client ကို ပိတ်ပြီး စာသားကို ပြန်ပေးရန် ဤ method ၏ အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ -

    ```cpp
    httpClient.end();

    return text;
    ```

1. တွင် `main.cpp` ဤအသစ်ကို ခေါ်ပါ `convertSpeechToText` method ကို `processAudio` function ထဲတွင်၊ ထို့နောက် စကားသံမှရရှိသောစာသားကို serial monitor တွင် မှတ်တမ်းတင်ပါ -

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ဤကုဒ်ကို build လုပ်ပြီး သင့် Wio Terminal သို့ upload လုပ်ကာ serial monitor မှတစ်ဆင့် စမ်းသပ်ပါ။ serial monitor တွင် `Ready` ကို မြင်ရသည်နှင့် C ခလုတ်ကို နှိပ်ပါ (ဘယ်ဘက်တွင်ရှိပြီး power switch နှင့် အနီးဆုံးခလုတ်)၊ ထို့နောက် စကားပြောပါ။ အသံကို ၄ စက္ကန့်ကြာ ဖမ်းယူပြီးနောက် စာသားအဖြစ် ပြောင်းလဲမည်ဖြစ်သည်။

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

> 💁 ဤကုဒ်ကို [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ဖိုင်တွဲထဲတွင် ရှာတွေ့နိုင်သည်။

😀 သင့် speech-to-text ပရိုဂရမ် အောင်မြင်ပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->