# ਬੋਲੀ ਤੋਂ ਲਿਖਤ - Wio Terminal

ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਸਪੀਚ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਰਿਕਾਰਡ ਕੀਤੇ ਆਡੀਓ ਵਿੱਚਲੀ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਆਡੀਓ ਸਪੀਚ ਸੇਵਾ ਨੂੰ ਭੇਜੋ

ਆਡੀਓ ਨੂੰ REST API ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਸਪੀਚ ਸੇਵਾ ਨੂੰ ਭੇਜਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਸਪੀਚ ਸੇਵਾ ਵਰਤਣ ਲਈ, ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਐਕਸੈੱਸ ਟੋਕਨ ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਪਵੇਗੀ, ਫਿਰ REST API ਤੱਕ ਪਹੁੰਚਣ ਲਈ ਉਸ ਟੋਕਨ ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪਵੇਗੀ। ਇਹ ਐਕਸੈੱਸ ਟੋਕਨ 10 ਮਿੰਟਾਂ ਬਾਅਦ ਮਿਆਦ ਪੁੱਗ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਡੇ ਕੋਡ ਨੂੰ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਇਨ੍ਹਾਂ ਦੀ ਬੇਨਤੀ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ, ਤਾਂ ਜੋ ਇਹ ਹਮੇਸ਼ਾ ਨਵੇਂ ਹੋਣ।

### ਕਾਰਜ - ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਪ੍ਰੋਜੈਕਟ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਹੇਠ ਲਿਖੀਆਂ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾਵਾਂ ਸ਼ਾਮਲ ਕਰੋ `platformio.ini` WiFi ਤੱਕ ਪਹੁੰਚਣ ਅਤੇ JSON ਸੰਭਾਲਣ ਲਈ ਫ਼ਾਈਲ ਵਿੱਚ:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `config.h` ਹੈਡਰ ਫ਼ਾਈਲ ਵਿੱਚ:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    ਨੂੰ ਬਦਲੋ `<SSID>` ਅਤੇ `<PASSWORD>` ਆਪਣੇ WiFi ਲਈ ਢੁਕਵੀਆਂ ਕਦਰਾਂ ਨਾਲ।

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਵਾਂਗ ਹੀ, ਟੋਕਨ ਜਾਰੀ ਕਰਨ ਵਾਲੀ ਸੇਵਾ ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ HTTPS ਕਨੈਕਸ਼ਨ ਵਰਤਣਾ ਪਵੇਗਾ। ਦੇ ਅੰਤ ਵਿੱਚ `config.h`, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਉਹੀ ਸਰਟੀਫਿਕੇਟ ਹੈ ਜੋ ਤੁਸੀਂ Custom Vision ਨਾਲ ਕਨੈਕਟ ਕਰਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

1. ਦੇ ਉੱਪਰ WiFi ਹੈਡਰ ਫ਼ਾਈਲ ਅਤੇ config ਹੈਡਰ ਫ਼ਾਈਲ ਲਈ include ਸ਼ਾਮਲ ਕਰੋ `main.cpp` ਫ਼ਾਈਲ:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. ਵਿੱਚ WiFi ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ `main.cpp` ਵਿੱਚ, `setup` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ:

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

1. ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ `setup` ਫੰਕਸ਼ਨ ਤੋਂ ਕਾਲ ਕਰੋ, ਜਦੋਂ ਸੀਰੀਅਲ ਕਨੈਕਸ਼ਨ ਸਥਾਪਤ ਹੋ ਜਾਵੇ:

    ```cpp
    connectWiFi();
    ```

1. ਵਿੱਚ ਨਵੀਂ ਹੈਡਰ ਫ਼ਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ ਵਿੱਚ, ਜਿਸਦਾ ਨਾਮ ਹੈ `speech_to_text.h`. ਇਸ ਹੈਡਰ ਫ਼ਾਈਲ ਵਿੱਚ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਸ ਵਿੱਚ HTTP ਕਨੈਕਸ਼ਨ, configuration ਅਤੇ `mic.h` ਹੈਡਰ ਫ਼ਾਈਲ ਲਈ ਕੁਝ ਲੋੜੀਂਦੀਆਂ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਸ਼ਾਮਲ ਹਨ, ਅਤੇ `SpeechToText`ਨਾਮ ਦੀ ਕਲਾਸ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ; ਫਿਰ ਇਸ ਕਲਾਸ ਦੀ ਇੱਕ ਮਿਸਾਲ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਬਾਅਦ ਵਿੱਚ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।

1. ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੇ 2 ਫੀਲਡ ਸ਼ਾਮਲ ਕਰੋ `private` ਇਸ ਕਲਾਸ ਦੇ ਭਾਗ ਵਿੱਚ:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    ਇਹ `_token_client` HTTPS ਵਰਤਣ ਵਾਲਾ WiFi Client ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾਵੇਗੀ। ਫਿਰ ਇਹ ਟੋਕਨ `_access_token`.

1. ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਤਰੀਕਾ ਸ਼ਾਮਲ ਕਰੋ `private` ਭਾਗ ਵਿੱਚ:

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

    ਇਹ ਕੋਡ ਸਪੀਚ ਸਰੋਤ ਦੀ ਲੋਕੇਸ਼ਨ ਵਰਤ ਕੇ ਟੋਕਨ ਜਾਰੀ ਕਰਨ ਵਾਲੀ API ਲਈ URL ਬਣਾਉਂਦਾ ਹੈ। ਫਿਰ ਇਹ ਵੈੱਬ ਬੇਨਤੀ ਕਰਨ ਲਈ ਇੱਕ `HTTPClient` ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਇਸਨੂੰ ਟੋਕਨ ਐਂਡਪੌਇੰਟ ਦੇ ਸਰਟੀਫਿਕੇਟ ਨਾਲ ਸੰਰਚਿਤ WiFi client ਵਰਤਣ ਲਈ ਤਿਆਰ ਕਰਦਾ ਹੈ। ਇਹ API ਕੁੰਜੀ ਨੂੰ ਕਾਲ ਲਈ ਹੈਡਰ ਵਜੋਂ ਸੈੱਟ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਸਰਟੀਫਿਕੇਟ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ POST ਬੇਨਤੀ ਕਰਦਾ ਹੈ ਅਤੇ ਕੋਈ ਵੀ ਤਰੁੱਟੀ ਆਉਣ 'ਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ। ਅੰਤ ਵਿੱਚ ਐਕਸੈੱਸ ਟੋਕਨ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

1. ਦੇ `public` ਭਾਗ ਵਿੱਚ, ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਇੱਕ ਤਰੀਕਾ ਸ਼ਾਮਲ ਕਰੋ। ਬਾਅਦ ਦੇ ਪਾਠਾਂ ਵਿੱਚ ਲਿਖਤ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲਣ ਲਈ ਇਸਦੀ ਲੋੜ ਪਵੇਗੀ।

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. ਦੇ `public` ਭਾਗ ਵਿੱਚ ਇੱਕ `init` ਤਰੀਕਾ ਸ਼ਾਮਲ ਕਰੋ, ਜੋ ਟੋਕਨ client ਨੂੰ ਤਿਆਰ ਕਰਦਾ ਹੈ:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    ਇਹ WiFi client ਉੱਤੇ ਸਰਟੀਫਿਕੇਟ ਸੈੱਟ ਕਰਦਾ ਹੈ, ਫਿਰ ਐਕਸੈੱਸ ਟੋਕਨ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ।

1. ਵਿੱਚ `main.cpp`, ਇਸ ਨਵੀਂ ਹੈਡਰ ਫ਼ਾਈਲ ਨੂੰ include directives ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ਨੂੰ ਸ਼ੁਰੂ ਕਰੋ `SpeechToText` ਕਲਾਸ ਨੂੰ `setup` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ, `mic.init` ਕਾਲ ਤੋਂ ਬਾਅਦ ਪਰ `Ready` ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਉੱਤੇ ਲਿਖੇ ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ:

    ```cpp
    speechToText.init();
    ```

### ਕਾਰਜ - ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੋਂ ਆਡੀਓ ਪੜ੍ਹੋ

1. ਇਸ ਪਾਠ ਦੇ ਪਹਿਲੇ ਹਿੱਸੇ ਵਿੱਚ, ਆਡੀਓ ਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਵਿੱਚ ਰਿਕਾਰਡ ਕੀਤਾ ਗਿਆ ਸੀ। ਇਸ ਆਡੀਓ ਨੂੰ Speech Services REST API ਨੂੰ ਭੇਜਣਾ ਪਵੇਗਾ, ਇਸ ਲਈ ਇਸਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੋਂ ਪੜ੍ਹਨ ਦੀ ਲੋੜ ਹੈ। ਇਸਨੂੰ ਮੈਮੋਰੀ ਵਿੱਚਲੇ ਬਫ਼ਰ ਵਿੱਚ ਲੋਡ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਦਾ, ਕਿਉਂਕਿ ਇਹ ਬਹੁਤ ਵੱਡਾ ਹੋਵੇਗਾ। REST ਕਾਲਾਂ ਕਰਨ ਵਾਲੀ `HTTPClient` ਕਲਾਸ Arduino Stream ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਡਾਟਾ ਸਟ੍ਰੀਮ ਕਰ ਸਕਦੀ ਹੈ—ਇਹ ਇੱਕ ਅਜਿਹੀ ਕਲਾਸ ਹੈ ਜੋ ਡਾਟੇ ਨੂੰ ਛੋਟੇ ਹਿੱਸਿਆਂ ਵਿੱਚ ਲੋਡ ਕਰ ਸਕਦੀ ਹੈ ਅਤੇ ਬੇਨਤੀ ਦੇ ਹਿੱਸੇ ਵਜੋਂ ਇੱਕ ਵਾਰ ਵਿੱਚ ਇੱਕ ਹਿੱਸਾ ਭੇਜਦੀ ਹੈ। ਹਰ ਵਾਰ ਜਦੋਂ ਤੁਸੀਂ ਸਟ੍ਰੀਮ ਉੱਤੇ `read` ਕਰਦੇ ਹੋ, ਇਹ ਡਾਟੇ ਦਾ ਅਗਲਾ ਬਲਾਕ ਵਾਪਸ ਕਰਦੀ ਹੈ। ਇੱਕ Arduino stream ਬਣਾਈ ਜਾ ਸਕਦੀ ਹੈ ਜੋ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੋਂ ਪੜ੍ਹ ਸਕਦੀ ਹੈ। ਨਾਂ ਦੀ ਨਵੀਂ ਫ਼ਾਈਲ ਬਣਾਓ `flash_stream.h` ਵਿੱਚ `src` ਫੋਲਡਰ ਵਿੱਚ, ਅਤੇ ਇਸ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ `FlashStream` ਕਲਾਸ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ Arduino `Stream` ਕਲਾਸ ਤੋਂ ਵਿਰਾਸਤ ਲੈਂਦੀ ਹੈ। ਇਹ ਇੱਕ abstract ਕਲਾਸ ਹੈ—ਕਲਾਸ ਦੀ ਮਿਸਾਲ ਬਣਾਈ ਜਾ ਸਕਣ ਤੋਂ ਪਹਿਲਾਂ ਇਸ ਤੋਂ ਬਣੀਆਂ ਕਲਾਸਾਂ ਨੂੰ ਕੁਝ ਤਰੀਕੇ ਲਾਗੂ ਕਰਨੇ ਪੈਂਦੇ ਹਨ; ਇਹ ਤਰੀਕੇ ਇਸ ਕਲਾਸ ਵਿੱਚ ਪਰਿਭਾਸ਼ਿਤ ਕੀਤੇ ਗਏ ਹਨ।

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤੇ ਫੀਲਡ ਸ਼ਾਮਲ ਕਰੋ `private` ਭਾਗ ਵਿੱਚ:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ਇਹ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੋਂ ਪੜ੍ਹੇ ਡਾਟੇ ਨੂੰ ਸੰਭਾਲਣ ਲਈ ਇੱਕ ਅਸਥਾਈ ਬਫ਼ਰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ। ਨਾਲ ਹੀ, ਬਫ਼ਰ ਤੋਂ ਪੜ੍ਹਦੇ ਸਮੇਂ ਮੌਜੂਦਾ ਸਥਿਤੀ, ਫਲੈਸ਼ ਮੈਮੋਰੀ ਤੋਂ ਪੜ੍ਹਨ ਲਈ ਮੌਜੂਦਾ ਪਤਾ ਅਤੇ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਡਿਵਾਈਸ ਨੂੰ ਸੰਭਾਲਣ ਵਾਲੇ ਫੀਲਡ ਵੀ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ।

1. ਦੇ `private` ਭਾਗ ਵਿੱਚ, ਹੇਠਾਂ ਦਿੱਤਾ ਤਰੀਕਾ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    ਇਹ ਕੋਡ ਮੌਜੂਦਾ ਪਤੇ ਤੋਂ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਪੜ੍ਹਦਾ ਹੈ ਅਤੇ ਡਾਟੇ ਨੂੰ ਬਫ਼ਰ ਵਿੱਚ ਸੰਭਾਲਦਾ ਹੈ। ਫਿਰ ਇਹ ਪਤਾ ਵਧਾਉਂਦਾ ਹੈ, ਤਾਂ ਜੋ ਅਗਲੀ ਕਾਲ ਮੈਮੋਰੀ ਦਾ ਅਗਲਾ ਬਲਾਕ ਪੜ੍ਹੇ। ਬਫ਼ਰ ਦਾ ਆਕਾਰ ਉਸ ਸਭ ਤੋਂ ਵੱਡੇ ਹਿੱਸੇ ਦੇ ਆਧਾਰ 'ਤੇ ਰੱਖਿਆ ਗਿਆ ਹੈ, ਜਿਸਨੂੰ `HTTPClient` ਇੱਕ ਵਾਰ ਵਿੱਚ REST API ਨੂੰ ਭੇਜੇਗਾ।

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ਇਸ ਕਲਾਸ ਦੇ `public` ਭਾਗ ਵਿੱਚ ਇੱਕ constructor ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    ਇਹ constructor ਸਾਰੇ ਫੀਲਡਾਂ ਨੂੰ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਬਲਾਕ ਦੇ ਸ਼ੁਰੂ ਤੋਂ ਪੜ੍ਹਨਾ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਤਿਆਰ ਕਰਦਾ ਹੈ ਅਤੇ ਡਾਟੇ ਦਾ ਪਹਿਲਾ ਹਿੱਸਾ ਬਫ਼ਰ ਵਿੱਚ ਲੋਡ ਕਰਦਾ ਹੈ।

1. ਨੂੰ ਲਾਗੂ ਕਰੋ `write` ਤਰੀਕਾ। ਇਹ ਸਟ੍ਰੀਮ ਸਿਰਫ਼ ਡਾਟਾ ਪੜ੍ਹੇਗੀ, ਇਸ ਲਈ ਇਹ ਕੁਝ ਨਹੀਂ ਕਰੇਗਾ ਅਤੇ 0 ਵਾਪਸ ਕਰੇਗਾ:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. ਨੂੰ ਲਾਗੂ ਕਰੋ `peek` ਤਰੀਕਾ। ਇਹ ਸਟ੍ਰੀਮ ਨੂੰ ਅੱਗੇ ਵਧਾਏ ਬਿਨਾਂ ਮੌਜੂਦਾ ਸਥਿਤੀ ਵਾਲਾ ਡਾਟਾ ਵਾਪਸ ਕਰਦਾ ਹੈ। `peek` ਨੂੰ ਕਈ ਵਾਰ ਕਾਲ ਕਰਨ 'ਤੇ ਹਮੇਸ਼ਾ ਉਹੀ ਡਾਟਾ ਵਾਪਸ ਆਵੇਗਾ, ਜਦੋਂ ਤੱਕ ਸਟ੍ਰੀਮ ਤੋਂ ਕੋਈ ਡਾਟਾ ਪੜ੍ਹਿਆ ਨਾ ਜਾਵੇ।

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. ਨੂੰ ਲਾਗੂ ਕਰੋ `available` ਫੰਕਸ਼ਨ। ਇਹ ਸਟ੍ਰੀਮ ਤੋਂ ਪੜ੍ਹੇ ਜਾ ਸਕਣ ਵਾਲੇ ਬਾਈਟਾਂ ਦੀ ਗਿਣਤੀ ਵਾਪਸ ਕਰਦਾ ਹੈ, ਜਾਂ ਜੇ ਸਟ੍ਰੀਮ ਪੂਰੀ ਹੋ ਗਈ ਹੋਵੇ ਤਾਂ -1 ਵਾਪਸ ਕਰਦਾ ਹੈ। ਇਸ ਕਲਾਸ ਲਈ, ਉਪਲਬਧ ਵੱਧ ਤੋਂ ਵੱਧ ਡਾਟਾ HTTPClient ਦੇ ਹਿੱਸੇ ਦੇ ਆਕਾਰ ਤੋਂ ਵੱਧ ਨਹੀਂ ਹੋਵੇਗਾ। ਜਦੋਂ ਇਹ ਸਟ੍ਰੀਮ HTTP client ਵਿੱਚ ਵਰਤੀ ਜਾਂਦੀ ਹੈ, ਇਹ ਉਪਲਬਧ ਡਾਟੇ ਦੀ ਮਾਤਰਾ ਜਾਣਨ ਲਈ ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ, ਫਿਰ REST API ਨੂੰ ਭੇਜਣ ਲਈ ਇੰਨਾ ਡਾਟਾ ਮੰਗਦਾ ਹੈ। ਅਸੀਂ ਨਹੀਂ ਚਾਹੁੰਦੇ ਕਿ ਹਰ ਹਿੱਸਾ HTTP client ਦੇ ਹਿੱਸੇ ਦੇ ਆਕਾਰ ਤੋਂ ਵੱਡਾ ਹੋਵੇ, ਇਸ ਲਈ ਜੇ ਇਸ ਤੋਂ ਵੱਧ ਡਾਟਾ ਉਪਲਬਧ ਹੋਵੇ ਤਾਂ ਹਿੱਸੇ ਦਾ ਆਕਾਰ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਜੇ ਘੱਟ ਹੋਵੇ, ਤਾਂ ਉਪਲਬਧ ਡਾਟਾ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਸਾਰਾ ਡਾਟਾ ਸਟ੍ਰੀਮ ਹੋ ਜਾਣ 'ਤੇ -1 ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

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

1. ਨੂੰ ਲਾਗੂ ਕਰੋ `read` ਤਰੀਕਾ, ਜੋ ਬਫ਼ਰ ਤੋਂ ਅਗਲਾ ਬਾਈਟ ਵਾਪਸ ਕਰਦਾ ਹੈ ਅਤੇ ਸਥਿਤੀ ਵਧਾਉਂਦਾ ਹੈ। ਜੇ ਸਥਿਤੀ ਬਫ਼ਰ ਦੇ ਆਕਾਰ ਤੋਂ ਵੱਧ ਜਾਂਦੀ ਹੈ, ਤਾਂ ਇਹ ਬਫ਼ਰ ਵਿੱਚ ਫਲੈਸ਼ ਮੈਮੋਰੀ ਦਾ ਅਗਲਾ ਬਲਾਕ ਭਰਦਾ ਹੈ ਅਤੇ ਸਥਿਤੀ ਨੂੰ ਮੁੜ ਸੈੱਟ ਕਰਦਾ ਹੈ।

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

1. ਵਿੱਚ `speech_to_text.h` ਹੈਡਰ ਫ਼ਾਈਲ, ਇਸ ਨਵੀਂ ਹੈਡਰ ਫ਼ਾਈਲ ਲਈ include directive ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    #include "flash_stream.h"
    ```

### ਕਾਰਜ - ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲੋ

1. REST API ਰਾਹੀਂ ਆਡੀਓ Speech Service ਨੂੰ ਭੇਜ ਕੇ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਿਆ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ REST API ਦਾ ਸਰਟੀਫਿਕੇਟ ਟੋਕਨ ਜਾਰੀ ਕਰਨ ਵਾਲੀ ਸੇਵਾ ਤੋਂ ਵੱਖਰਾ ਹੈ, ਇਸ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `config.h` ਹੈਡਰ ਫ਼ਾਈਲ ਵਿੱਚ ਇਸ ਸਰਟੀਫਿਕੇਟ ਨੂੰ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਲਈ ਸ਼ਾਮਲ ਕਰੋ:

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

1. ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਤੋਂ ਬਿਨਾਂ ਸਪੀਚ URL ਲਈ ਇੱਕ constant ਸ਼ਾਮਲ ਕਰੋ। ਪੂਰਾ URL ਬਣਾਉਣ ਲਈ ਇਸਨੂੰ ਬਾਅਦ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਅਤੇ ਭਾਸ਼ਾ ਨਾਲ ਜੋੜਿਆ ਜਾਵੇਗਾ।

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ਵਿੱਚ `speech_to_text.h` ਹੈਡਰ ਫ਼ਾਈਲ ਦੇ `private` ਭਾਗ ਵਿੱਚ `SpeechToText` ਕਲਾਸ, ਸਪੀਚ ਸਰਟੀਫਿਕੇਟ ਵਰਤਣ ਵਾਲੇ WiFi Client ਲਈ ਇੱਕ ਫੀਲਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰੋ:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ਵਿੱਚ `init` ਤਰੀਕੇ ਵਿੱਚ, ਇਸ WiFi Client ਉੱਤੇ ਸਰਟੀਫਿਕੇਟ ਸੈੱਟ ਕਰੋ:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `public` ਦੇ `SpeechToText` ਭਾਗ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ, ਤਾਂ ਜੋ ਬੋਲੀ ਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਣ ਵਾਲਾ ਤਰੀਕਾ ਪਰਿਭਾਸ਼ਿਤ ਹੋ ਸਕੇ:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. ਇਸ ਤਰੀਕੇ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ। ਇਹ ਸਪੀਚ ਸਰਟੀਫਿਕੇਟ ਨਾਲ ਸੰਰਚਿਤ WiFi client ਵਰਤ ਕੇ HTTP client ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਲੋਕੇਸ਼ਨ ਤੇ ਭਾਸ਼ਾ ਨਾਲ ਸੈੱਟ ਕੀਤਾ ਸਪੀਚ URL ਵਰਤਦਾ ਹੈ:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. ਕਨੈਕਸ਼ਨ ਉੱਤੇ ਕੁਝ ਹੈਡਰ ਸੈੱਟ ਕਰਨੇ ਪੈਂਦੇ ਹਨ:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    ਇਹ ਐਕਸੈੱਸ ਟੋਕਨ ਵਰਤ ਕੇ authorization ਲਈ ਹੈਡਰ ਸੈੱਟ ਕਰਦਾ ਹੈ, sample rate ਵਰਤ ਕੇ ਆਡੀਓ ਫਾਰਮੈਟ ਸੈੱਟ ਕਰਦਾ ਹੈ ਅਤੇ ਇਹ ਵੀ ਸੈੱਟ ਕਰਦਾ ਹੈ ਕਿ client ਨਤੀਜਾ JSON ਵਜੋਂ ਚਾਹੁੰਦਾ ਹੈ।

1. ਇਸ ਤੋਂ ਬਾਅਦ, REST API ਕਾਲ ਕਰਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ਇਹ ਇੱਕ `FlashStream` ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ REST API ਨੂੰ ਡਾਟਾ ਸਟ੍ਰੀਮ ਕਰਨ ਲਈ ਕਰਦਾ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ ਜਵਾਬ ਕੋਡ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ।

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client ਬੰਦ ਕਰਨ ਅਤੇ ਲਿਖਤ ਵਾਪਸ ਕਰਨ ਲਈ ਇਸ ਤਰੀਕੇ ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    httpClient.end();

    return text;
    ```

1. ਵਿੱਚ `main.cpp` ਇਸ ਨਵੇਂ `convertSpeechToText` ਤਰੀਕੇ ਨੂੰ `processAudio` ਫੰਕਸ਼ਨ ਵਿੱਚ ਕਾਲ ਕਰੋ, ਫਿਰ ਬੋਲੀ ਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਉੱਤੇ ਲਿਖੋ:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ਇਹ ਕੋਡ ਬਣਾਓ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal ਉੱਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਰਾਹੀਂ ਜਾਂਚੋ। ਜਦੋਂ ਤੁਸੀਂ `Ready` ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਵੇਖੋ, ਤਾਂ C ਬਟਨ ਦਬਾਓ (ਇਹ ਖੱਬੇ ਪਾਸੇ ਵਾਲਾ ਬਟਨ ਹੈ, ਜੋ ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ ਹੈ), ਅਤੇ ਬੋਲੋ। 4 ਸਕਿੰਟਾਂ ਦਾ ਆਡੀਓ ਰਿਕਾਰਡ ਕੀਤਾ ਜਾਵੇਗਾ, ਫਿਰ ਇਸਨੂੰ ਲਿਖਤ ਵਿੱਚ ਬਦਲਿਆ ਜਾਵੇਗਾ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਬੋਲੀ ਤੋਂ ਲਿਖਤ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->