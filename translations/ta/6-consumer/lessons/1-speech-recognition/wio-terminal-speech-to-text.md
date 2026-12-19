# உரையிலிருந்து பேச்சு - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், பதிவுசெய்யப்பட்ட ஒலியில் உள்ள பேச்சை Speech Service-ஐப் பயன்படுத்தி உரையாக மாற்றுவதற்கான குறியீட்டை எழுதுவீர்கள்.

## ஒலியை Speech Service-க்கு அனுப்புதல்

REST API-ஐப் பயன்படுத்தி ஒலியை Speech Service-க்கு அனுப்பலாம். Speech Service-ஐப் பயன்படுத்த, முதலில் அணுகல் டோக்கனைக் கோர வேண்டும்; பின்னர் அந்த டோக்கனைப் பயன்படுத்தி REST API-ஐ அணுக வேண்டும். இந்த அணுகல் டோக்கன்களின் காலாவதி 10 நிமிடங்களில் முடிவடையும். எனவே, அவை எப்போதும் புதுப்பித்த நிலையில் இருப்பதை உறுதிசெய்ய, உங்கள் குறியீடு அவற்றைத் தொடர்ந்து கோர வேண்டும்.

### பணி - அணுகல் டோக்கனைப் பெறுதல்

1. திறக்கவும் `smart-timer` திட்டம் ஏற்கெனவே திறக்கப்படவில்லை என்றால்.

1. பின்வரும் நூலகச் சார்புகளைச் சேர்க்கவும் `platformio.ini` WiFi-ஐ அணுகவும் JSON-ஐக் கையாளவும் கோப்பு:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. பின்வரும் குறியீட்டைச் சேர்க்கவும் `config.h` தலைப்பு கோப்பு:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    மாற்றவும் `<SSID>` மற்றும் `<PASSWORD>` உங்கள் WiFi-க்கான பொருத்தமான மதிப்புகளுடன்.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision-உடன் இணைப்பது போலவே, டோக்கன் வழங்கும் சேவையுடன் இணைக்க HTTPS இணைப்பைப் பயன்படுத்த வேண்டும். இதன் இறுதியில் `config.h`, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    Custom Vision-உடன் இணைக்கும்போது நீங்கள் பயன்படுத்திய அதே சான்றிதழ் இதுவாகும்.

1. WiFi தலைப்பு கோப்பு மற்றும் config தலைப்பு கோப்புக்கான include-ஐ, கோப்பின் தொடக்கத்தில் சேர்க்கவும் `main.cpp` கோப்பு:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi-உடன் இணைப்பதற்கான குறியீட்டைச் சேர்க்கவும் `main.cpp` இதற்கு முன்பு `setup` செயல்பாடு:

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

1. இந்தச் செயல்பாட்டிலிருந்து இந்தச் செயல்பாட்டை அழைக்கவும் `setup` தொடர் இணைப்பு நிறுவப்பட்ட பிறகு:

    ```cpp
    connectWiFi();
    ```

1. புதிய தலைப்பு கோப்பை உருவாக்கவும் `src` கோப்புறையில், அதற்கு `speech_to_text.h`என்று பெயரிடவும். இந்தத் தலைப்பு கோப்பில், பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இது HTTP இணைப்பு, உள்ளமைவு மற்றும் `mic.h` தலைப்பு கோப்புக்குத் தேவையான சில தலைப்பு கோப்புகளைச் சேர்த்து, பின்னர் `SpeechToText`என்ற வகுப்பை வரையறுக்கிறது; அந்த வகுப்பின் ஓர் இன்ஸ்டன்ஸையும் அறிவிக்கிறது. அதை பின்னர் பயன்படுத்தலாம்.

1. பின்வரும் 2 புலங்களைச் சேர்க்கவும் `private` இந்த வகுப்பின் பிரிவில்:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    என்பது `_token_client` HTTPS-ஐப் பயன்படுத்தும் WiFi Client ஆகும்; அணுகல் டோக்கனைப் பெற இது பயன்படுத்தப்படும். பின்னர் இந்த டோக்கன் இதில் சேமிக்கப்படும் `_access_token`.

1. பின்வரும் முறையைச் சேர்க்கவும் `private` பிரிவில்:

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

    இந்தக் குறியீடு பேச்சு வளத்தின் இருப்பிடத்தைப் பயன்படுத்தி, token issuer API-க்கான URL-ஐ உருவாக்குகிறது. பின்னர் வலைக் கோரிக்கையைச் செய்ய ஒரு `HTTPClient` உருவாக்கி, token endpoints சான்றிதழுடன் உள்ளமைக்கப்பட்ட WiFi client-ஐப் பயன்படுத்துமாறு அமைக்கிறது. கோரிக்கைக்கான தலைப்பாக API key-ஐ அமைக்கிறது. பின்னர் சான்றிதழைப் பெற POST கோரிக்கையைச் செய்து, ஏதேனும் பிழைகள் ஏற்பட்டால் மீண்டும் முயற்சிக்கிறது. இறுதியாக, அணுகல் டோக்கனைத் திருப்பி அனுப்புகிறது.

1. இதன் `public` பிரிவில், அணுகல் டோக்கனைப் பெறுவதற்கான ஒரு முறையைச் சேர்க்கவும். அடுத்தடுத்த பாடங்களில் உரையைப் பேச்சாக மாற்ற இது தேவைப்படும்.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. இதன் `public` பிரிவில், ஒரு `init` முறையைச் சேர்த்து token client-ஐ அமைக்கவும்:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    இது WiFi client-இல் சான்றிதழை அமைத்து, பின்னர் அணுகல் டோக்கனைப் பெறுகிறது.

1. இல் `main.cpp`, இந்தப் புதிய தலைப்பு கோப்பை include directives-இல் சேர்க்கவும்:

    ```cpp
    #include "speech_to_text.h"
    ```

1. இதைத் தொடக்கநிலைப்படுத்தவும் `SpeechToText` வகுப்பை, இதன் `setup` செயல்பாட்டின் முடிவில், `mic.init` அழைப்புக்குப் பிறகும், `Ready` தொடர் மானிட்டரில் எழுதப்படுவதற்கு முன்பும்:

    ```cpp
    speechToText.init();
    ```

### பணி - ஃபிளாஷ் நினைவகத்திலிருந்து ஒலியைப் படித்தல்

1. இந்தப் பாடத்தின் முந்தைய பகுதியில், ஒலி ஃபிளாஷ் நினைவகத்தில் பதிவுசெய்யப்பட்டது. இந்த ஒலியை Speech Services REST API-க்கு அனுப்ப வேண்டும்; எனவே, அதை ஃபிளாஷ் நினைவகத்திலிருந்து படிக்க வேண்டும். ஒலி மிகவும் பெரியதாக இருப்பதால், அதை நினைவகத்தில் உள்ள இடையகத்தில் ஏற்ற முடியாது. REST அழைப்புகளைச் செய்யும் `HTTPClient` வகுப்பு, Arduino Stream-ஐப் பயன்படுத்தி தரவைப் பகுதிகளாகப் படித்து அனுப்பலாம். ஒவ்வொரு முறையும் `read` எனும் stream-இல் அழைக்கும்போது, அது அடுத்த தரவுத் தொகுதியைத் திருப்பி அனுப்பும். ஃபிளாஷ் நினைவகத்திலிருந்து படிக்கக்கூடிய Arduino stream-ஐ உருவாக்கலாம். ஒரு புதிய கோப்பை உருவாக்கி, அதற்கு `flash_stream.h` என்று பெயரிட்டு `src` கோப்புறையில், பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இது `FlashStream` வகுப்பை அறிவிக்கிறது; Arduino `Stream` வகுப்பிலிருந்து பெறப்படுகிறது. இது ஒரு abstract வகுப்பு. இதிலிருந்து பெறப்படும் வகுப்புகளை instantiate செய்வதற்கு முன், அவை சில முறைகளைச் செயல்படுத்த வேண்டும்; அந்த முறைகள் இந்த வகுப்பில் வரையறுக்கப்பட்டுள்ளன.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. பின்வரும் புலங்களைச் சேர்க்கவும் `private` பிரிவில்:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    இது ஃபிளாஷ் நினைவகத்திலிருந்து படித்த தரவைச் சேமிக்க ஒரு தற்காலிக இடையகத்தை வரையறுக்கிறது. இடையகத்திலிருந்து படிக்கும்போதான தற்போதைய நிலை, ஃபிளாஷ் நினைவகத்திலிருந்து படிக்க வேண்டிய தற்போதைய முகவரி, ஃபிளாஷ் நினைவகச் சாதனம் ஆகியவற்றைச் சேமிப்பதற்கான புலங்களையும் வரையறுக்கிறது.

1. இதன் `private` பிரிவில், பின்வரும் முறையைச் சேர்க்கவும்:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    இந்தக் குறியீடு தற்போதைய முகவரியில் உள்ள ஃபிளாஷ் நினைவகத்திலிருந்து தரவைப் படித்து, அதை இடையகத்தில் சேமிக்கிறது. பின்னர் முகவரியை அதிகரிக்கிறது; இதனால் அடுத்த அழைப்பு நினைவகத்தின் அடுத்த தொகுதியைப் படிக்கும். இடையகத்தின் அளவு, REST API-க்கு ஒரே நேரத்தில் அனுப்பப்படும் மிகப்பெரிய தரவுத் தொகுதியின் அளவை அடிப்படையாகக் கொண்டு அமைக்கப்படுகிறது. `HTTPClient` REST API-க்கு அனுப்பும்

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. இந்த வகுப்பின் `public` பிரிவில், ஒரு கட்டமைப்பியைச் சேர்க்கவும்:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    இந்தக் கட்டமைப்பி, ஃபிளாஷ் நினைவகத் தொகுதியின் தொடக்கத்திலிருந்து படிக்கத் தொடங்கும் வகையில் எல்லாப் புலங்களையும் அமைத்து, முதல் தரவுத் தொகுதியை இடையகத்தில் ஏற்றுகிறது.

1. செயல்படுத்தவும் `write` முறையை. இந்த stream தரவை மட்டுமே படிக்கும் என்பதால், இந்த முறை எதுவும் செய்யாமல் 0-ஐத் திருப்பி அனுப்பலாம்:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. செயல்படுத்தவும் `peek` முறையை. இது stream-ஐ நகர்த்தாமல், தற்போதைய நிலையில் உள்ள தரவைத் திருப்பி அனுப்பும். stream-இலிருந்து தரவு எதுவும் படிக்கப்படாத வரை, `peek` என்பதைப் பலமுறை அழைத்தாலும் எப்போதும் அதே தரவு திரும்பும்.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. செயல்படுத்தவும் `available` செயல்பாட்டை. இது stream-இலிருந்து படிக்கக்கூடிய பைட்டுகளின் எண்ணிக்கையைத் திருப்பி அனுப்பும்; stream முடிந்திருந்தால் -1-ஐத் திருப்பி அனுப்பும். இந்த வகுப்பில், அதிகபட்சமாகக் கிடைக்கக்கூடிய தரவு HTTPClient-இன் தரவுத் தொகுதி அளவைவிட அதிகமாக இருக்காது. HTTP client-இல் இந்த stream பயன்படுத்தப்படும்போது, எவ்வளவு தரவு கிடைக்கிறது என்பதை அறிய இந்தச் செயல்பாட்டை அழைத்து, அந்த அளவு தரவை REST API-க்கு அனுப்பக் கோரும். ஒவ்வொரு தரவுத் தொகுதியும் HTTP client-இன் தொகுதி அளவைவிடப் பெரிதாக இருக்கக் கூடாது. அதைவிட அதிகத் தரவு கிடைத்தால், தொகுதி அளவே திருப்பப்படும். குறைவாக இருந்தால், கிடைக்கும் அளவு திருப்பப்படும். எல்லாத் தரவும் stream செய்யப்பட்ட பிறகு, -1 திருப்பப்படும்.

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

1. செயல்படுத்தவும் `read` இடையகத்திலிருந்து அடுத்த பைட்டைத் திருப்பி அனுப்பி, நிலையை அதிகரிக்கும் முறையை. நிலை இடையகத்தின் அளவை மீறினால், அது ஃபிளாஷ் நினைவகத்திலிருந்து அடுத்த தரவுத் தொகுதியை இடையகத்தில் நிரப்பி, நிலையை மீட்டமைக்கிறது.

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

1. இதன் `speech_to_text.h` தலைப்பு கோப்பில், இந்தப் புதிய தலைப்பு கோப்புக்கான include directive-ஐச் சேர்க்கவும்:

    ```cpp
    #include "flash_stream.h"
    ```

### பணி - பேச்சை உரையாக மாற்றுதல்

1. REST API வழியாக Speech Service-க்கு ஒலியை அனுப்புவதன் மூலம் பேச்சை உரையாக மாற்றலாம். இந்த REST API, token issuer-ஐவிட வேறுபட்ட சான்றிதழைப் பயன்படுத்துகிறது. எனவே, பின்வரும் குறியீட்டைச் சேர்க்கவும் `config.h` இந்தச் சான்றிதழை வரையறுக்க தலைப்பு கோப்பில்:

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

1. இருப்பிடம் இல்லாத பேச்சு URL-க்கான மாறிலியை இந்தக் கோப்பில் சேர்க்கவும். முழு URL-ஐப் பெற, பின்னர் இது இருப்பிடம் மற்றும் மொழியுடன் இணைக்கப்படும்.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. இதன் `speech_to_text.h` தலைப்பு கோப்பில், `private` பிரிவில் உள்ள `SpeechToText` வகுப்பில், பேச்சுச் சான்றிதழைப் பயன்படுத்தும் WiFi Client-க்கான புலத்தை வரையறுக்கவும்:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. இதன் `init` முறையில், இந்த WiFi Client-இல் சான்றிதழை அமைக்கவும்:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. பின்வரும் குறியீட்டைச் சேர்க்கவும் `public` பிரிவில் உள்ள `SpeechToText` வகுப்பில், பேச்சை உரையாக மாற்றும் முறையை வரையறுக்க:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. பேச்சுச் சான்றிதழுடன் அமைக்கப்பட்ட WiFi client-ஐப் பயன்படுத்தி HTTP client-ஐ உருவாக்கவும்; மேலும் இருப்பிடம் மற்றும் மொழியைக் கொண்டு அமைக்கப்பட்ட பேச்சு URL-ஐப் பயன்படுத்தவும் இந்த முறையில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. இணைப்பில் சில தலைப்புகளை அமைக்க வேண்டும்:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    இது அணுகல் டோக்கனைப் பயன்படுத்தி அங்கீகாரத்திற்கான தலைப்புகளையும், மாதிரி வீதத்தைப் பயன்படுத்தி ஒலி வடிவத்திற்கான தலைப்பையும் அமைக்கிறது. மேலும், முடிவு JSON வடிவில் வர வேண்டும் என client எதிர்பார்ப்பதையும் அமைக்கிறது.

1. இதற்குப் பிறகு, REST API அழைப்பைச் செய்வதற்கு பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    இது ஒரு `FlashStream` உருவாக்கி, REST API-க்கு தரவை stream செய்ய அதைப் பயன்படுத்துகிறது.

1. இதற்குக் கீழே, பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு பதில் குறியீட்டைச் சரிபார்க்கிறது.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP client-ஐ மூடி, உரையைத் திருப்பி அனுப்ப இந்த முறையின் முடிவில் பின்வரும் குறியீட்டைச் சேர்க்கவும்:

    ```cpp
    httpClient.end();

    return text;
    ```

1. இல் `main.cpp` இந்தப் புதிய `convertSpeechToText` முறையை `processAudio` செயல்பாட்டில் அழைத்து, பின்னர் பேச்சைத் தொடர் மானிட்டரில் பதிவு செய்யவும்:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. இந்தக் குறியீட்டை உருவாக்கி, உங்கள் Wio Terminal-இல் பதிவேற்றி, தொடர் மானிட்டர் வழியாகச் சோதித்துப் பாருங்கள். தொடர் மானிட்டரில் `Ready` எனத் தெரிந்ததும், C பொத்தானை அழுத்தி (அதாவது, மின்சார மாற்றிக்கு மிக அருகில் இடது பக்கத்தில் இருப்பதை)பேசவும். 4 விநாடிகள் ஒலி பதிவுசெய்யப்பட்டு, பின்னர் உரையாக மாற்றப்படும்.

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

> 💁 இந்தக் குறியீட்டை இங்கே காணலாம் [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) கோப்புறையில்.

😀 உங்கள் பேச்சை உரையாக மாற்றும் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->