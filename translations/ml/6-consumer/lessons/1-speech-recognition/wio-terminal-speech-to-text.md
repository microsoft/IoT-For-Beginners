# സ്പീച്ച് ടെക്സ്റ്റിലേക്ക് - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, ക്യാപ്ചർ ചെയ്ത ഓഡിയോയിലെ സംഭാഷണം സ്പീച്ച് സേവനം ഉപയോഗിച്ച് ടെക്സ്റ്റാക്കി മാറ്റുന്നതിനുള്ള കോഡ് നിങ്ങൾ എഴുതും.

## ഓഡിയോ സ്പീച്ച് സേവനത്തിലേക്ക് അയയ്ക്കുക

REST API ഉപയോഗിച്ച് ഓഡിയോ സ്പീച്ച് സേവനത്തിലേക്ക് അയയ്ക്കാം. സ്പീച്ച് സേവനം ഉപയോഗിക്കുന്നതിന്, ആദ്യം ഒരു ആക്സസ് ടോക്കൺ അഭ്യർത്ഥിക്കണം; തുടർന്ന് REST API ആക്സസ് ചെയ്യാൻ ആ ടോക്കൺ ഉപയോഗിക്കണം. ഈ ആക്സസ് ടോക്കണുകളുടെ കാലാവധി 10 മിനിറ്റാണ്. അതിനാൽ അവ എപ്പോഴും കാലികമാണെന്ന് ഉറപ്പാക്കാൻ നിങ്ങളുടെ കോഡ് ഇടയ്ക്കിടെ പുതിയ ടോക്കണുകൾ അഭ്യർത്ഥിക്കണം.

### ചുമതല - ഒരു ആക്സസ് ടോക്കൺ നേടുക

1. തുറക്കുക `smart-timer` പ്രോജക്റ്റ് ഇതിനകം തുറന്നിട്ടില്ലെങ്കിൽ.

1. താഴെപ്പറയുന്ന ലൈബ്രറി ആശ്രിതത്വങ്ങൾ ചേർക്കുക `platformio.ini` WiFi ആക്സസ് ചെയ്യാനും JSON കൈകാര്യം ചെയ്യാനും ഫയൽ:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക `config.h` ഹെഡർ ഫയലിലേക്ക്:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    മാറ്റിസ്ഥാപിക്കുക `<SSID>` കൂടാതെ `<PASSWORD>` നിങ്ങളുടെ WiFi-യ്ക്കുള്ള പ്രസക്തമായ മൂല്യങ്ങൾ ഉപയോഗിച്ച്.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision-ലേക്ക് കണക്റ്റ് ചെയ്യുന്നതുപോലെ, ടോക്കൺ നൽകുന്ന സേവനവുമായി കണക്റ്റ് ചെയ്യാൻ നിങ്ങൾ HTTPS കണക്ഷൻ ഉപയോഗിക്കണം. ഇതിന്റെ അവസാനം `config.h`ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    Custom Vision-ലേക്ക് കണക്റ്റ് ചെയ്യുമ്പോൾ നിങ്ങൾ ഉപയോഗിച്ച അതേ സർട്ടിഫിക്കറ്റാണിത്.

1. WiFi ഹെഡർ ഫയലിന്റെയും കോൺഫിഗറേഷൻ ഹെഡർ ഫയലിന്റെയും include നിർദ്ദേശങ്ങൾ മുകളിലേക്ക് ചേർക്കുക `main.cpp` ഫയലിൽ:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi-യിലേക്ക് കണക്റ്റ് ചെയ്യാനുള്ള കോഡ് ചേർക്കുക `main.cpp` ഇതിൽ, `setup` ഫംഗ്ഷന് മുകളിൽ:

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

1. ഈ ഫംഗ്ഷനിൽ നിന്ന് വിളിക്കുക `setup` സീരിയൽ കണക്ഷൻ സ്ഥാപിച്ചതിനുശേഷമുള്ള ഫംഗ്ഷൻ:

    ```cpp
    connectWiFi();
    ```

1. ഇതിൽ ഒരു പുതിയ ഹെഡർ ഫയൽ സൃഷ്ടിക്കുക `src` ഫോൾഡറിന് `speech_to_text.h`എന്ന് പേരിടുക. ഈ ഹെഡർ ഫയലിൽ, താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ഇതിൽ HTTP കണക്ഷൻ, കോൺഫിഗറേഷൻ, കൂടാതെ `mic.h` ഹെഡർ ഫയൽ എന്നിവയ്ക്കായുള്ള ആവശ്യമായ ചില ഹെഡർ ഫയലുകൾ ഉൾപ്പെടുത്തിയിരിക്കുന്നു; കൂടാതെ `SpeechToText`എന്ന ക്ലാസ് നിർവചിച്ചശേഷം, പിന്നീട് ഉപയോഗിക്കാവുന്ന ആ ക്ലാസിന്റെ ഒരു ഇൻസ്റ്റൻസ് പ്രഖ്യാപിക്കുന്നു.

1. താഴെപ്പറയുന്ന 2 ഫീൽഡുകൾ ചേർക്കുക `private` ഈ ക്ലാസിന്റെ വിഭാഗത്തിലേക്ക്:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    എന്നത് `_token_client` HTTPS ഉപയോഗിക്കുന്ന WiFi Client ആണ്; ആക്സസ് ടോക്കൺ നേടാൻ ഇത് ഉപയോഗിക്കും. തുടർന്ന് ഈ ടോക്കൺ ഇവിടെ സംഭരിക്കും `_access_token`.

1. താഴെപ്പറയുന്ന മെത്തഡ് ചേർക്കുക `private` വിഭാഗത്തിലേക്ക്:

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

    ഈ കോഡ് സ്പീച്ച് റിസോഴ്സിന്റെ ലൊക്കേഷൻ ഉപയോഗിച്ച് ടോക്കൺ നൽകുന്ന API-യുടെ URL നിർമ്മിക്കുന്നു. തുടർന്ന് വെബ് അഭ്യർത്ഥന നടത്താൻ ഒരു `HTTPClient` സൃഷ്ടിക്കുകയും, ടോക്കൺ എൻഡ്‌പോയിന്റുകളുടെ സർട്ടിഫിക്കറ്റ് ഉപയോഗിക്കുന്നതിന് ക്രമീകരിച്ച WiFi client അതിൽ സജ്ജീകരിക്കുകയും ചെയ്യുന്നു. അഭ്യർത്ഥനയുടെ ഹെഡറായി API കീ സജ്ജീകരിക്കുന്നു. തുടർന്ന് സർട്ടിഫിക്കറ്റ് നേടാൻ POST അഭ്യർത്ഥന നടത്തുകയും, പിശകുകൾ ലഭിച്ചാൽ വീണ്ടും ശ്രമിക്കുകയും ചെയ്യുന്നു. ഒടുവിൽ ആക്സസ് ടോക്കൺ തിരികെ നൽകുന്നു.

1. ഇതിലേക്ക് `public` വിഭാഗത്തിൽ, ആക്സസ് ടോക്കൺ നേടാനുള്ള ഒരു മെത്തഡ് ചേർക്കുക. പിന്നീടുള്ള പാഠങ്ങളിൽ ടെക്സ്റ്റ് സ്പീച്ചാക്കി മാറ്റാൻ ഇത് ആവശ്യമായി വരും.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. ഇതിലേക്ക് `public` വിഭാഗത്തിൽ, ഒരു `init` ടോക്കൺ ക്ലയന്റ് സജ്ജീകരിക്കുന്ന മെത്തഡ് ചേർക്കുക:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    ഇത് WiFi client-ൽ സർട്ടിഫിക്കറ്റ് സജ്ജീകരിച്ചശേഷം ആക്സസ് ടോക്കൺ നേടുന്നു.

1. ഇതിൽ `main.cpp`പുതിയ ഹെഡർ ഫയൽ include നിർദ്ദേശങ്ങളിലേക്ക് ചേർക്കുക:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ഇനിഷ്യലൈസ് ചെയ്യുക `SpeechToText` ക്ലാസ്, ഇതിന്റെ അവസാനം `setup` ഫംഗ്ഷനിൽ, `mic.init` വിളിപ്പിനുശേഷവും എന്നാൽ `Ready` സീരിയൽ മോണിറ്ററിലേക്ക് എഴുതുന്നതിന് മുമ്പും:

    ```cpp
    speechToText.init();
    ```

### ചുമതല - ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് ഓഡിയോ വായിക്കുക

1. ഈ പാഠത്തിന്റെ മുമ്പത്തെ ഒരു ഭാഗത്ത് ഓഡിയോ ഫ്ലാഷ് മെമ്മറിയിൽ റെക്കോർഡ് ചെയ്തിരുന്നു. ഈ ഓഡിയോ Speech Services REST API-യിലേക്ക് അയയ്ക്കേണ്ടതിനാൽ, ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് വായിക്കേണ്ടതുണ്ട്. മെമ്മറിയിലുള്ള ബഫറിലേക്ക് ഇത് ലോഡ് ചെയ്യാൻ കഴിയില്ല, കാരണം അതിന് വളരെ വലുപ്പമുണ്ടാകും. REST അഭ്യർത്ഥനകൾ നടത്തുന്ന `HTTPClient` ക്ലാസിന് Arduino Stream ഉപയോഗിച്ച് ഡാറ്റ സ്ട്രീം ചെയ്യാനാകും. ചെറിയ ഭാഗങ്ങളായി ഡാറ്റ ലോഡ് ചെയ്ത്, അഭ്യർത്ഥനയുടെ ഭാഗമായി ഓരോ ഭാഗവും ഓരോന്നായി അയയ്ക്കാൻ കഴിയുന്ന ക്ലാസാണിത്. ഒരു സ്ട്രീമിൽ `read` വിളിക്കുമ്പോഴെല്ലാം അടുത്ത ഡാറ്റാ ബ്ലോക്ക് തിരികെ ലഭിക്കും. ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് വായിക്കാൻ കഴിയുന്ന ഒരു Arduino stream സൃഷ്ടിക്കാം. എന്ന പേരിൽ ഒരു പുതിയ ഫയൽ സൃഷ്ടിക്കുക `flash_stream.h` ഇതിലെ `src` ഫോൾഡറിൽ, തുടർന്ന് അതിലേക്ക് താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ഇത് പ്രഖ്യാപിക്കുന്നത് `FlashStream` ക്ലാസാണ്; ഇത് Arduino `Stream` ക്ലാസിൽ നിന്ന് ഉരുത്തിരിഞ്ഞതാണ്. ഇതൊരു അമൂർത്ത ക്ലാസാണ്. ക്ലാസ് ഇൻസ്റ്റാൻഷ്യേറ്റ് ചെയ്യുന്നതിന് മുമ്പ്, ഉരുത്തിരിഞ്ഞ ക്ലാസുകൾ ചില മെത്തഡുകൾ നടപ്പിലാക്കണം; ഈ ക്ലാസിൽ അവ നിർവചിച്ചിരിക്കുന്നു.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. താഴെപ്പറയുന്ന ഫീൽഡുകൾ ചേർക്കുക `private` വിഭാഗത്തിലേക്ക്:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് വായിച്ച ഡാറ്റ സൂക്ഷിക്കാൻ ഒരു താൽക്കാലിക ബഫറും, ബഫറിൽ നിന്ന് വായിക്കുമ്പോഴുള്ള നിലവിലെ സ്ഥാനം, ഫ്ലാഷ് മെമ്മറിയിൽ നിന്ന് വായിക്കേണ്ട നിലവിലെ വിലാസം, ഫ്ലാഷ് മെമ്മറി ഉപകരണം എന്നിവ സൂക്ഷിക്കാനുള്ള ഫീൽഡുകളും ഇത് നിർവചിക്കുന്നു.

1. ഇതിലെ `private` വിഭാഗത്തിൽ, താഴെപ്പറയുന്ന മെത്തഡ് ചേർക്കുക:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    ഈ കോഡ് നിലവിലെ വിലാസത്തിൽ നിന്ന് ഫ്ലാഷ് മെമ്മറി വായിച്ച്, ഡാറ്റ ഒരു ബഫറിൽ സംഭരിക്കുന്നു. തുടർന്ന് വിലാസം വർധിപ്പിക്കുന്നതിനാൽ, അടുത്ത വിളി അടുത്ത മെമ്മറി ബ്ലോക്ക് വായിക്കും. ഒരേസമയം REST API-യിലേക്ക് അയയ്ക്കുന്ന ഏറ്റവും വലിയ ഡാറ്റാ ഭാഗത്തിന്റെ വലുപ്പത്തെ അടിസ്ഥാനമാക്കിയാണ് ബഫറിന്റെ വലുപ്പം നിശ്ചയിക്കുന്നത് `HTTPClient` അയയ്ക്കും.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ഇതിലെ `public` ഈ ക്ലാസിന്റെ വിഭാഗത്തിൽ, ഒരു കൺസ്ട്രക്ടർ ചേർക്കുക:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    ഈ കൺസ്ട്രക്ടർ എല്ലാ ഫീൽഡുകളും ഫ്ലാഷ് മെമ്മറി ബ്ലോക്കിന്റെ തുടക്കത്തിൽ നിന്ന് വായിക്കാൻ സജ്ജീകരിക്കുകയും, ഡാറ്റയുടെ ആദ്യ ഭാഗം ബഫറിലേക്ക് ലോഡ് ചെയ്യുകയും ചെയ്യുന്നു.

1. നടപ്പിലാക്കുക `write` മെത്തഡ്. ഈ സ്ട്രീം ഡാറ്റ വായിക്കുക മാത്രമേ ചെയ്യൂ; അതിനാൽ ഈ മെത്തഡ് ഒന്നും ചെയ്യാതെ 0 തിരികെ നൽകാം:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. നടപ്പിലാക്കുക `peek` മെത്തഡ്. സ്ട്രീമിനെ മുന്നോട്ട് നീക്കാതെ, നിലവിലെ സ്ഥാനത്തെ ഡാറ്റ ഇത് തിരികെ നൽകുന്നു. വിളിക്കുന്നത് `peek` സ്ട്രീമിൽ നിന്ന് ഡാറ്റ വായിക്കാത്തിടത്തോളം, പലതവണ വിളിച്ചാലും എല്ലായ്പ്പോഴും ഒരേ ഡാറ്റയായിരിക്കും തിരികെ ലഭിക്കുക.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. നടപ്പിലാക്കുക `available` ഫംഗ്ഷൻ. സ്ട്രീമിൽ നിന്ന് എത്ര ബൈറ്റുകൾ വായിക്കാനാകുമെന്ന്, അല്ലെങ്കിൽ സ്ട്രീം പൂർത്തിയായാൽ -1 എന്നും ഇത് തിരികെ നൽകുന്നു. ഈ ക്ലാസിൽ, ലഭ്യമായ പരമാവധി അളവ് HTTPClient-ന്റെ ചങ്ക് വലുപ്പത്തിൽ കൂടുതലാകില്ല. HTTP client-ൽ ഈ സ്ട്രീം ഉപയോഗിക്കുമ്പോൾ, എത്ര ഡാറ്റ ലഭ്യമാണെന്ന് കാണാൻ ഇത് ഈ ഫംഗ്ഷൻ വിളിക്കുകയും തുടർന്ന് അത്രയും ഡാറ്റ REST API-യിലേക്ക് അയയ്ക്കാൻ അഭ്യർത്ഥിക്കുകയും ചെയ്യുന്നു. ഓരോ ചങ്കും HTTP client-ന്റെ ചങ്ക് വലുപ്പത്തേക്കാൾ വലുതാകരുത്. അതിനാൽ അതിലധികം ഡാറ്റ ലഭ്യമാണെങ്കിൽ ചങ്ക് വലുപ്പം തിരികെ നൽകും. അതിൽ കുറവാണെങ്കിൽ ലഭ്യമായ അളവ് തിരികെ നൽകും. ഡാറ്റ മുഴുവൻ സ്ട്രീം ചെയ്തുകഴിഞ്ഞാൽ -1 തിരികെ നൽകും.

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

1. നടപ്പിലാക്കുക `read` ബഫറിൽ നിന്നുള്ള അടുത്ത ബൈറ്റ് തിരികെ നൽകുന്നതിനും സ്ഥാനസൂചിക വർധിപ്പിക്കുന്നതിനുമായി മെത്തഡ്. സ്ഥാനം ബഫറിന്റെ വലുപ്പം കവിയുകയാണെങ്കിൽ, ഫ്ലാഷ് മെമ്മറിയിൽ നിന്നുള്ള അടുത്ത ബ്ലോക്ക് ഉപയോഗിച്ച് ബഫർ നിറയ്ക്കുകയും സ്ഥാനസൂചിക പുനഃസജ്ജമാക്കുകയും ചെയ്യുന്നു.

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

1. ഇതിൽ `speech_to_text.h` ഹെഡർ ഫയലിൽ, ഈ പുതിയ ഹെഡർ ഫയലിനായി ഒരു include നിർദ്ദേശം ചേർക്കുക:

    ```cpp
    #include "flash_stream.h"
    ```

### ചുമതല - സംഭാഷണം ടെക്സ്റ്റാക്കി മാറ്റുക

1. REST API വഴി Speech Service-ലേക്ക് ഓഡിയോ അയച്ച് സംഭാഷണം ടെക്സ്റ്റാക്കി മാറ്റാം. ഈ REST API-യിൽ ടോക്കൺ നൽകുന്ന സേവനത്തിന്റേതിൽ നിന്ന് വ്യത്യസ്തമായ സർട്ടിഫിക്കറ്റാണ് ഉപയോഗിക്കുന്നത്. അതിനാൽ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക `config.h` ഈ സർട്ടിഫിക്കറ്റ് നിർവചിക്കാൻ ഹെഡർ ഫയലിലേക്ക്:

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

1. ലൊക്കേഷൻ ഇല്ലാത്ത സ്പീച്ച് URL-നായി ഈ ഫയലിൽ ഒരു കോൺസ്റ്റന്റ് ചേർക്കുക. പൂർണ്ണ URL ലഭിക്കാൻ പിന്നീട് ഇത് ലൊക്കേഷനും ഭാഷയും ചേർത്ത് ഉപയോഗിക്കും.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ഇതിലെ `speech_to_text.h` ഹെഡർ ഫയലിൽ, `private` ഇതിന്റെ വിഭാഗത്തിൽ `SpeechToText` ക്ലാസ്, സ്പീച്ച് സർട്ടിഫിക്കറ്റ് ഉപയോഗിക്കുന്ന WiFi Client-നുള്ള ഒരു ഫീൽഡ് നിർവചിക്കുക:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ഇതിലെ `init` മെത്തഡിൽ, ഈ WiFi Client-ൽ സർട്ടിഫിക്കറ്റ് സജ്ജീകരിക്കുക:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക `public` ഇതിന്റെ വിഭാഗത്തിലേക്ക് `SpeechToText` സംഭാഷണം ടെക്സ്റ്റാക്കി മാറ്റാനുള്ള മെത്തഡ് നിർവചിക്കുന്ന ക്ലാസ്:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. സ്പീച്ച് സർട്ടിഫിക്കറ്റ് ഉപയോഗിച്ച് ക്രമീകരിച്ച WiFi client-ഉം, ലൊക്കേഷനും ഭാഷയും ചേർത്ത് സജ്ജീകരിച്ച സ്പീച്ച് URL-ഉം ഉപയോഗിച്ച് ഒരു HTTP client സൃഷ്ടിക്കാൻ ഈ മെത്തഡിലേക്ക് താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. കണക്ഷനിൽ ചില ഹെഡറുകൾ സജ്ജീകരിക്കേണ്ടതുണ്ട്:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    ഇത് ആക്സസ് ടോക്കൺ ഉപയോഗിച്ചുള്ള ഓതറൈസേഷൻ, സാമ്പിൾ റേറ്റ് ഉപയോഗിച്ചുള്ള ഓഡിയോ ഫോർമാറ്റ് എന്നിവയ്ക്കുള്ള ഹെഡറുകൾ സജ്ജീകരിക്കുകയും, ഫലം JSON ആയി ലഭിക്കുമെന്ന് ക്ലയന്റിനെ അറിയിക്കുകയും ചെയ്യുന്നു.

1. തുടർന്ന് REST API കോൾ നടത്താൻ താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ഇത് ഒരു `FlashStream` സൃഷ്ടിച്ച്, REST API-യിലേക്ക് ഡാറ്റ സ്ട്രീം ചെയ്യാൻ അത് ഉപയോഗിക്കുന്നു.

1. ഇതിന് താഴെ, താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    ഈ കോഡ് പ്രതികരണ കോഡ് പരിശോധിക്കുന്നു.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client അടച്ചശേഷം ടെക്സ്റ്റ് തിരികെ നൽകാൻ, ഈ മെത്തഡിന്റെ അവസാനം താഴെപ്പറയുന്ന കോഡ് ചേർക്കുക:

    ```cpp
    httpClient.end();

    return text;
    ```

1. ഇതിൽ `main.cpp` ഈ പുതിയത് വിളിക്കുക `convertSpeechToText` മെത്തഡ്, ഇതിലെ `processAudio` ഫംഗ്ഷനിൽ; തുടർന്ന് സ്പീച്ച് ടെക്സ്റ്റ് സീരിയൽ മോണിറ്ററിൽ ലോഗ് ചെയ്യുക:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് Wio Terminal-ലേക്ക് അപ്‌ലോഡ് ചെയ്ത് സീരിയൽ മോണിറ്ററിലൂടെ പരീക്ഷിക്കുക. സീരിയൽ മോണിറ്ററിൽ `Ready` എന്ന് കാണുമ്പോൾ C ബട്ടൺ അമർത്തുക (ഇടതുവശത്തുള്ള, പവർ സ്വിച്ചിനോട് ഏറ്റവും അടുത്തുള്ള ബട്ടൺ)എന്നിട്ട് സംസാരിക്കുക. 4 സെക്കൻഡ് ഓഡിയോ ക്യാപ്ചർ ചെയ്ത് പിന്നീട് ടെക്സ്റ്റാക്കി മാറ്റും.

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

> ഈ കോഡ് ഇവിടെ കണ്ടെത്താം [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ഫോൾഡറിൽ.

😀 നിങ്ങളുടെ സ്പീച്ച്-ടു-ടെക്സ്റ്റ് പ്രോഗ്രാം വിജയകരമായി പ്രവർത്തിച്ചു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->