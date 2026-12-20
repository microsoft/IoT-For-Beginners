# ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ - Wio Terminal

ಪಾಠದ ಈ ಭಾಗದಲ್ಲಿ, ಸೆರೆಹಿಡಿದ ಆಡಿಯೊದಲ್ಲಿನ ಮಾತನ್ನು ಭಾಷಣ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುವ ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಆಡಿಯೊವನ್ನು ಭಾಷಣ ಸೇವೆಗೆ ಕಳುಹಿಸಿ

REST API ಬಳಸಿ ಆಡಿಯೊವನ್ನು ಭಾಷಣ ಸೇವೆಗೆ ಕಳುಹಿಸಬಹುದು. ಭಾಷಣ ಸೇವೆಯನ್ನು ಬಳಸಲು, ಮೊದಲು ನೀವು ಪ್ರವೇಶ ಟೋಕನ್‌ಗಾಗಿ ವಿನಂತಿಸಬೇಕು, ನಂತರ REST API ಅನ್ನು ಪ್ರವೇಶಿಸಲು ಆ ಟೋಕನ್ ಬಳಸಿ. ಈ ಪ್ರವೇಶ ಟೋಕನ್‌ಗಳ ಅವಧಿ 10 ನಿಮಿಷಗಳ ನಂತರ ಮುಗಿಯುತ್ತದೆ, ಆದ್ದರಿಂದ ಅವು ಯಾವಾಗಲೂ ನವೀಕೃತವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಲು ನಿಮ್ಮ ಕೋಡ್ ನಿಯಮಿತವಾಗಿ ಅವುಗಳಿಗಾಗಿ ವಿನಂತಿಸಬೇಕು.

### ಕಾರ್ಯ - ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯಿರಿ

1. ತೆರೆಯಿರಿ `smart-timer` ಪ್ರಾಜೆಕ್ಟ್ ಈಗಾಗಲೇ ತೆರೆದಿಲ್ಲದಿದ್ದರೆ.

1. ಕೆಳಗಿನ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಗಳನ್ನು ಸೇರಿಸಿ `platformio.ini` WiFi ಅನ್ನು ಪ್ರವೇಶಿಸಲು ಮತ್ತು JSON ಅನ್ನು ನಿರ್ವಹಿಸಲು ಫೈಲ್:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಸೇರಿಸಿ `config.h` ಹೆಡರ್ ಫೈಲ್:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    ಬದಲಾಯಿಸಿ `<SSID>` ಮತ್ತು `<PASSWORD>` ನಿಮ್ಮ WiFi ಗಾಗಿ ಸೂಕ್ತ ಮೌಲ್ಯಗಳೊಂದಿಗೆ.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision ಗೆ ಸಂಪರ್ಕಿಸುವಂತೆಯೇ, ಟೋಕನ್ ನೀಡುವ ಸೇವೆಗೆ ಸಂಪರ್ಕಿಸಲು ನೀವು HTTPS ಸಂಪರ್ಕವನ್ನು ಬಳಸಬೇಕಾಗುತ್ತದೆ. ಇದರ ಕೊನೆಯಲ್ಲಿ `config.h`, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಇದು Custom Vision ಗೆ ಸಂಪರ್ಕಿಸುವಾಗ ನೀವು ಬಳಸಿದ ಅದೇ ಪ್ರಮಾಣಪತ್ರವಾಗಿದೆ.

1. WiFi ಹೆಡರ್ ಫೈಲ್ ಮತ್ತು config ಹೆಡರ್ ಫೈಲ್‌ಗಾಗಿ include ಅನ್ನು ಇದರ ಮೇಲ್ಭಾಗಕ್ಕೆ ಸೇರಿಸಿ `main.cpp` ಫೈಲ್:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi ಗೆ ಸಂಪರ್ಕಿಸುವ ಕೋಡ್ ಅನ್ನು ಸೇರಿಸಿ `main.cpp` ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `setup` ಫಂಕ್ಷನ್:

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

1. ಈ ಫಂಕ್ಷನ್ ಅನ್ನು ಕರೆ ಮಾಡಿ `setup` ಸೀರಿಯಲ್ ಸಂಪರ್ಕ ಸ್ಥಾಪನೆಯಾದ ನಂತರದ ಫಂಕ್ಷನ್:

    ```cpp
    connectWiFi();
    ```

1. ಇದರಲ್ಲಿ ಹೊಸ ಹೆಡರ್ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ `speech_to_text.h`. ಈ ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಇದು HTTP ಸಂಪರ್ಕ, configuration ಮತ್ತು `mic.h` ಹೆಡರ್ ಫೈಲ್‌ಗಾಗಿ ಅಗತ್ಯವಾದ ಕೆಲವು ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಒಳಗೊಂಡಿದ್ದು, ಎಂಬ ವರ್ಗವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ `SpeechToText`, ನಂತರ ಆ ವರ್ಗದ ಒಂದು instance ಅನ್ನು ಘೋಷಿಸುತ್ತದೆ; ಅದನ್ನು ಮುಂದೆ ಬಳಸಬಹುದು.

1. ಕೆಳಗಿನ 2 ಕ್ಷೇತ್ರಗಳನ್ನು ಸೇರಿಸಿ `private` ಈ ವರ್ಗದ ವಿಭಾಗಕ್ಕೆ:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    ದಿ `_token_client` WiFi Client ಆಗಿದ್ದು, HTTPS ಬಳಸುತ್ತದೆ ಮತ್ತು ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯಲು ಬಳಸಲಾಗುತ್ತದೆ. ಈ ಟೋಕನ್ ಅನ್ನು ನಂತರ ಇಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ `_access_token`.

1. ಕೆಳಗಿನ ವಿಧಾನವನ್ನು ಸೇರಿಸಿ `private` ವಿಭಾಗ:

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

    ಈ ಕೋಡ್ ಭಾಷಣ ಸಂಪನ್ಮೂಲದ ಸ್ಥಳವನ್ನು ಬಳಸಿಕೊಂಡು ಟೋಕನ್ ನೀಡುವ API ಗಾಗಿ URL ನಿರ್ಮಿಸುತ್ತದೆ. ನಂತರ ವೆಬ್ ವಿನಂತಿ ಮಾಡಲು ಒಂದು `HTTPClient` ಅನ್ನು ರಚಿಸುತ್ತದೆ; ಟೋಕನ್ endpoint‌ಗಳ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಬಳಸಲು ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ WiFi client ಅನ್ನು ಇದಕ್ಕೆ ಹೊಂದಿಸುತ್ತದೆ. ಕರೆಗಾಗಿ API key ಅನ್ನು header ಆಗಿ ಹೊಂದಿಸುತ್ತದೆ. ನಂತರ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು POST ವಿನಂತಿ ಮಾಡುತ್ತದೆ; ಯಾವುದೇ ದೋಷ ಬಂದರೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುತ್ತದೆ. ಕೊನೆಯಲ್ಲಿ ಪ್ರವೇಶ ಟೋಕನ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ.

1. ಇದಕ್ಕೆ `public` ವಿಭಾಗದಲ್ಲಿ, ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯುವ ವಿಧಾನವನ್ನು ಸೇರಿಸಿ. ಮುಂದಿನ ಪಾಠಗಳಲ್ಲಿ ಪಠ್ಯವನ್ನು ಮಾತಾಗಿ ಪರಿವರ್ತಿಸಲು ಇದು ಅಗತ್ಯವಾಗುತ್ತದೆ.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. ಇದಕ್ಕೆ `public` ವಿಭಾಗದಲ್ಲಿ, ಟೋಕನ್ client ಅನ್ನು ಹೊಂದಿಸುವ ಒಂದು `init` ವಿಧಾನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    ಇದು WiFi client ನಲ್ಲಿ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಹೊಂದಿಸಿ, ನಂತರ ಪ್ರವೇಶ ಟೋಕನ್ ಪಡೆಯುತ್ತದೆ.

1. ಇದರಲ್ಲಿ `main.cpp`, ಈ ಹೊಸ ಹೆಡರ್ ಫೈಲ್ ಅನ್ನು include ಸೂಚನೆಗಳಿಗೆ ಸೇರಿಸಿ:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ಇದನ್ನು ಪ್ರಾರಂಭಿಸಿ `SpeechToText` ವರ್ಗವನ್ನು ಇದರ ಕೊನೆಯಲ್ಲಿ `setup` ಫಂಕ್ಷನ್, ಇದರ ನಂತರ `mic.init` ಕರೆ, ಆದರೆ ಇದಕ್ಕೂ ಮೊದಲು `Ready` ಅನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ಬರೆಯಲಾಗುತ್ತದೆ:

    ```cpp
    speechToText.init();
    ```

### ಕಾರ್ಯ - ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಆಡಿಯೊ ಓದಿ

1. ಈ ಪಾಠದ ಹಿಂದಿನ ಭಾಗದಲ್ಲಿ, ಆಡಿಯೊವನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಗೆ ರೆಕಾರ್ಡ್ ಮಾಡಲಾಗಿದೆ. ಈ ಆಡಿಯೊವನ್ನು Speech Services REST API ಗೆ ಕಳುಹಿಸಬೇಕಾಗಿರುವುದರಿಂದ, ಅದನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದಬೇಕು. ಇದು ತುಂಬಾ ದೊಡ್ಡದಾಗಿರುವುದರಿಂದ, ಮೆಮೊರಿಯಲ್ಲಿನ ಬಫರ್‌ಗೆ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. REST ಕರೆಗಳನ್ನು ಮಾಡುವ `HTTPClient` ವರ್ಗವು Arduino Stream ಬಳಸಿ ಡೇಟಾವನ್ನು ಸ್ಟ್ರೀಮ್ ಮಾಡಬಹುದು - ಇದು ಡೇಟಾವನ್ನು ಸಣ್ಣ ತುಣುಕುಗಳಾಗಿ ಲೋಡ್ ಮಾಡಿ, ವಿನಂತಿಯ ಭಾಗವಾಗಿ ಒಂದೊಂದಾಗಿ ಕಳುಹಿಸುವ ವರ್ಗವಾಗಿದೆ. ಸ್ಟ್ರೀಮ್‌ನಲ್ಲಿ ಪ್ರತಿ ಬಾರಿ ನೀವು ಕರೆ ಮಾಡಿದಾಗ `read` ಅದು ಮುಂದಿನ ಡೇಟಾ ಬ್ಲಾಕ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದಬಲ್ಲ Arduino stream ರಚಿಸಬಹುದು. ಎಂಬ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `flash_stream.h` ಫೋಲ್ಡರ್‌ನಲ್ಲಿ `src` ಮತ್ತು ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಅದಕ್ಕೆ ಸೇರಿಸಿ:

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

    ಇದು ಇದನ್ನು ಘೋಷಿಸುತ್ತದೆ `FlashStream` ವರ್ಗವನ್ನು; ಇದು Arduino `Stream` ವರ್ಗದಿಂದ ಬಂದಿದೆ. ಇದು ಒಂದು abstract ವರ್ಗವಾಗಿದೆ - ವರ್ಗದ instance ರಚಿಸುವ ಮೊದಲು ಅದರಿಂದ ಪಡೆದ ವರ್ಗಗಳು ಕೆಲವು ವಿಧಾನಗಳನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಬೇಕು; ಈ ವಿಧಾನಗಳನ್ನು ಈ ವರ್ಗದಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಲಾಗಿದೆ.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. ಕೆಳಗಿನ ಕ್ಷೇತ್ರಗಳನ್ನು ಸೇರಿಸಿ `private` ವಿಭಾಗ:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ಇದು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದಿದ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸಲು ತಾತ್ಕಾಲಿಕ ಬಫರ್ ಅನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ಜೊತೆಗೆ, ಬಫರ್‌ನಿಂದ ಓದುವಾಗಿನ ಪ್ರಸ್ತುತ ಸ್ಥಾನ, ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದಬೇಕಾದ ಪ್ರಸ್ತುತ ವಿಳಾಸ ಮತ್ತು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ಸಾಧನವನ್ನು ಸಂಗ್ರಹಿಸಲು ಕ್ಷೇತ್ರಗಳನ್ನೂ ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ.

1. ಇದರಲ್ಲಿ `private` ವಿಭಾಗಕ್ಕೆ, ಕೆಳಗಿನ ವಿಧಾನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    ಈ ಕೋಡ್ ಪ್ರಸ್ತುತ ವಿಳಾಸದಲ್ಲಿರುವ ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಓದಿ, ಡೇಟಾವನ್ನು ಬಫರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ನಂತರ ವಿಳಾಸವನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಮುಂದಿನ ಕರೆ ಮುಂದಿನ ಮೆಮೊರಿ ಬ್ಲಾಕ್ ಅನ್ನು ಓದುತ್ತದೆ. ಬಫರ್‌ನ ಗಾತ್ರವು `HTTPClient` ಒಂದು ಬಾರಿಗೆ REST API ಗೆ ಕಳುಹಿಸುವ ಅತಿ ದೊಡ್ಡ ತುಣುಕಿನ ಗಾತ್ರವನ್ನು ಆಧರಿಸಿದೆ.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ಇದರಲ್ಲಿ `public` ಈ ವರ್ಗದ ವಿಭಾಗಕ್ಕೆ, constructor ಸೇರಿಸಿ:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    ಈ constructor ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿ ಬ್ಲಾಕ್‌ನ ಆರಂಭದಿಂದ ಓದಲು ಹೊಂದಿಸುತ್ತದೆ ಮತ್ತು ಡೇಟಾದ ಮೊದಲ ತುಣುಕನ್ನು ಬಫರ್‌ಗೆ ಲೋಡ್ ಮಾಡುತ್ತದೆ.

1. ಇದನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಿ `write` ವಿಧಾನ. ಈ stream ಡೇಟಾವನ್ನು ಮಾತ್ರ ಓದುತ್ತದೆ, ಆದ್ದರಿಂದ ಇದು ಏನನ್ನೂ ಮಾಡದೆ 0 ಹಿಂತಿರುಗಿಸಬಹುದು:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. ಇದನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಿ `peek` ವಿಧಾನ. ಇದು stream ಅನ್ನು ಮುಂದಕ್ಕೆ ಕದಲಿಸದೆ, ಪ್ರಸ್ತುತ ಸ್ಥಾನದಲ್ಲಿರುವ ಡೇಟಾವನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಕರೆ ಮಾಡಿದರೆ `peek` ಸ್ಟ್ರೀಮ್‌ನಿಂದ ಯಾವುದೇ ಡೇಟಾವನ್ನು ಓದದಿರುವವರೆಗೆ, ಎಷ್ಟು ಬಾರಿ ಕರೆ ಮಾಡಿದರೂ ಯಾವಾಗಲೂ ಅದೇ ಡೇಟಾ ಹಿಂತಿರುಗುತ್ತದೆ.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. ಇದನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಿ `available` ಫಂಕ್ಷನ್. ಇದು stream ನಿಂದ ಎಷ್ಟು ಬೈಟ್‌ಗಳನ್ನು ಓದಬಹುದು ಎಂಬುದನ್ನು ಹಿಂತಿರುಗಿಸುತ್ತದೆ; stream ಪೂರ್ಣಗೊಂಡಿದ್ದರೆ -1 ಹಿಂತಿರುಗಿಸುತ್ತದೆ. ಈ ವರ್ಗಕ್ಕೆ, ಲಭ್ಯವಿರುವ ಗರಿಷ್ಠ ಪ್ರಮಾಣವು HTTPClient ನ chunk ಗಾತ್ರಕ್ಕಿಂತ ಹೆಚ್ಚಿರುವುದಿಲ್ಲ. HTTP client ನಲ್ಲಿ ಈ stream ಬಳಸಿದಾಗ, ಎಷ್ಟು ಡೇಟಾ ಲಭ್ಯವಿದೆ ಎಂಬುದನ್ನು ನೋಡಲು ಇದು ಈ ಫಂಕ್ಷನ್ ಅನ್ನು ಕರೆದು, ನಂತರ REST API ಗೆ ಕಳುಹಿಸಲು ಅಷ್ಟೇ ಪ್ರಮಾಣದ ಡೇಟಾವನ್ನು ಕೇಳುತ್ತದೆ. ಪ್ರತಿಯೊಂದು chunk ಕೂಡ HTTP client ನ chunk ಗಾತ್ರಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಬಾರದು. ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಲಭ್ಯವಿದ್ದರೆ, chunk ಗಾತ್ರವನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ. ಕಡಿಮೆ ಇದ್ದರೆ, ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣವನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ. ಎಲ್ಲಾ ಡೇಟಾವನ್ನು stream ಮಾಡಿದ ನಂತರ, -1 ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.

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

1. ಇದನ್ನು ಕಾರ್ಯಗತಗೊಳಿಸಿ `read` ಬಫರ್‌ನಿಂದ ಮುಂದಿನ ಬೈಟ್ ಅನ್ನು ಹಿಂತಿರುಗಿಸಿ, ಸ್ಥಾನವನ್ನು ಹೆಚ್ಚಿಸುವ ವಿಧಾನ. ಸ್ಥಾನವು ಬಫರ್‌ನ ಗಾತ್ರವನ್ನು ಮೀರಿದರೆ, ಇದು ಫ್ಲ್ಯಾಶ್ ಮೆಮೊರಿಯಿಂದ ಮುಂದಿನ ಬ್ಲಾಕ್ ಅನ್ನು ಬಫರ್‌ಗೆ ತುಂಬಿ, ಸ್ಥಾನವನ್ನು ಮರುಹೊಂದಿಸುತ್ತದೆ.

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

1. ಇದರಲ್ಲಿ `speech_to_text.h` ಹೆಡರ್ ಫೈಲ್‌ಗೆ, ಈ ಹೊಸ ಹೆಡರ್ ಫೈಲ್‌ಗಾಗಿ include ಸೂಚನೆಯನ್ನು ಸೇರಿಸಿ:

    ```cpp
    #include "flash_stream.h"
    ```

### ಕಾರ್ಯ - ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ

1. REST API ಮೂಲಕ ಆಡಿಯೊವನ್ನು Speech Service ಗೆ ಕಳುಹಿಸುವ ಮೂಲಕ ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಬಹುದು. ಈ REST API ಯ ಪ್ರಮಾಣಪತ್ರವು ಟೋಕನ್ ನೀಡುವ ಸೇವೆಯ ಪ್ರಮಾಣಪತ್ರಕ್ಕಿಂತ ಭಿನ್ನವಾಗಿದೆ, ಆದ್ದರಿಂದ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದಕ್ಕೆ ಸೇರಿಸಿ `config.h` ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಹೆಡರ್ ಫೈಲ್:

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

1. ಸ್ಥಳವಿಲ್ಲದ speech URL ಗಾಗಿ ಈ ಫೈಲ್‌ಗೆ ಒಂದು constant ಸೇರಿಸಿ. ಪೂರ್ಣ URL ಪಡೆಯಲು ಇದನ್ನು ನಂತರ ಸ್ಥಳ ಮತ್ತು ಭಾಷೆಯೊಂದಿಗೆ ಸಂಯೋಜಿಸಲಾಗುತ್ತದೆ.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ಇದರಲ್ಲಿ `speech_to_text.h` ಹೆಡರ್ ಫೈಲ್‌ನ `private` ವಿಭಾಗದಲ್ಲಿ `SpeechToText` ವರ್ಗದಲ್ಲಿ, speech ಪ್ರಮಾಣಪತ್ರವನ್ನು ಬಳಸುವ WiFi Client ಗಾಗಿ ಒಂದು ಕ್ಷೇತ್ರವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಿ:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ಇದರಲ್ಲಿ `init` ವಿಧಾನದಲ್ಲಿ, ಈ WiFi Client ನಲ್ಲಿ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಹೊಂದಿಸಿ:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದಕ್ಕೆ ಸೇರಿಸಿ `public` ವಿಭಾಗಕ್ಕೆ `SpeechToText` ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ವಿಧಾನವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ವರ್ಗ:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. speech ಪ್ರಮಾಣಪತ್ರದೊಂದಿಗೆ ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ WiFi client ಅನ್ನು ಬಳಸಿಕೊಂಡು, ಸ್ಥಳ ಮತ್ತು ಭಾಷೆಯೊಂದಿಗೆ ಹೊಂದಿಸಿದ speech URL ಅನ್ನು ಬಳಸುವ HTTP client ರಚಿಸಲು, ಈ ವಿಧಾನಕ್ಕೆ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. ಸಂಪರ್ಕದಲ್ಲಿ ಕೆಲವು headers ಹೊಂದಿಸಬೇಕು:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    ಇದು ಪ್ರವೇಶ ಟೋಕನ್ ಬಳಸಿ authorization ಗಾಗಿ headers ಹೊಂದಿಸುತ್ತದೆ, sample rate ಬಳಸಿ audio format ಹೊಂದಿಸುತ್ತದೆ ಮತ್ತು client ಫಲಿತಾಂಶವನ್ನು JSON ಆಗಿ ನಿರೀಕ್ಷಿಸುತ್ತದೆ ಎಂದು ಹೊಂದಿಸುತ್ತದೆ.

1. ಇದರ ನಂತರ, REST API ಕರೆ ಮಾಡಲು ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    ಇದು ಒಂದು `FlashStream` ಅನ್ನು ರಚಿಸಿ, ಅದನ್ನು REST API ಗೆ ಡೇಟಾ ಸ್ಟ್ರೀಮ್ ಮಾಡಲು ಬಳಸುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ ಪ್ರತಿಕ್ರಿಯೆ ಕೋಡ್ ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client ಅನ್ನು ಮುಚ್ಚಿ, ಪಠ್ಯವನ್ನು ಹಿಂತಿರುಗಿಸಲು ಈ ವಿಧಾನದ ಕೊನೆಯಲ್ಲಿ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    httpClient.end();

    return text;
    ```

1. ಇದರಲ್ಲಿ `main.cpp` ಈ ಹೊಸದನ್ನು ಕರೆ ಮಾಡಿ `convertSpeechToText` ವಿಧಾನವನ್ನು ಇದರಲ್ಲಿರುವ `processAudio` ಫಂಕ್ಷನ್‌ನಲ್ಲಿ, ನಂತರ ಮಾತಿನ ಫಲಿತಾಂಶವನ್ನು ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ಗೆ ಬರೆಯಿರಿ:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು build ಮಾಡಿ, ನಿಮ್ಮ Wio Terminal ಗೆ upload ಮಾಡಿ ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ. ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ನೀವು ಇದನ್ನು ನೋಡಿದ ನಂತರ `Ready` ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ, C ಬಟನ್ ಒತ್ತಿ (ಎಡಭಾಗದಲ್ಲಿರುವ, ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಅತ್ಯಂತ ಹತ್ತಿರದ ಬಟನ್), ಮತ್ತು ಮಾತನಾಡಿ. 4 ಸೆಕೆಂಡುಗಳ ಆಡಿಯೊ ಸೆರೆಹಿಡಿಯಲಾಗುತ್ತದೆ, ನಂತರ ಅದನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಲಾಗುತ್ತದೆ.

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಮಾತನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸುವ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->