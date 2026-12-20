# Speech to text - Wio Terminal

Sa bahaging ito ng aralin, susulat ka ng code para gawing text ang pananalita sa nakuhang audio gamit ang speech service.

## Ipadala ang audio sa speech service

Maaaring ipadala ang audio sa speech service gamit ang REST API. Para magamit ang speech service, kailangan mo munang humiling ng access token, at pagkatapos ay gamitin ang token na iyon para ma-access ang REST API. Nag-e-expire ang mga access token na ito pagkalipas ng 10 minuto, kaya dapat regular na humiling ng mga ito ang code mo upang matiyak na laging napapanahon ang mga ito.

### Gawain - kumuha ng access token

1. Buksan ang `smart-timer` proyekto kung hindi pa ito nakabukas.

1. Idagdag ang mga sumusunod na dependency ng library sa `platformio.ini` file para ma-access ang WiFi at mapangasiwaan ang JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Idagdag ang sumusunod na code sa `config.h` header file:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Palitan ang `<SSID>` at ang `<PASSWORD>` ng mga naaangkop na value para sa iyong WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Tulad ng pagkonekta sa Custom Vision, kakailanganin mong gumamit ng HTTPS connection para kumonekta sa serbisyo ng pag-isyu ng token. Sa dulo ng `config.h`, idagdag ang sumusunod na code:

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

    Ito ang parehong certificate na ginamit mo noong kumonekta ka sa Custom Vision.

1. Magdagdag ng include para sa WiFi header file at config header file sa itaas ng `main.cpp` file:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Magdagdag ng code para kumonekta sa WiFi sa `main.cpp` sa unahan ng `setup` function:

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

1. Tawagin ang function na ito mula sa `setup` function kapag naitatag na ang serial connection:

    ```cpp
    connectWiFi();
    ```

1. Gumawa ng bagong header file sa `src` folder na pinangalanang `speech_to_text.h`. Sa header file na ito, idagdag ang sumusunod na code:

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

    Naglalaman ito ng ilang kinakailangang header file para sa HTTP connection, configuration at sa `mic.h` header file, at nagdedeklara ng class na tinatawag na `SpeechToText`, bago magdeklara ng instance ng class na iyon na magagamit sa susunod.

1. Idagdag ang sumusunod na 2 field sa `private` seksyon ng class na ito:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Ang `_token_client` ay isang WiFi Client na gumagamit ng HTTPS at gagamitin para kumuha ng access token. Pagkatapos ay iimbak ang token na ito sa `_access_token`.

1. Idagdag ang sumusunod na method sa `private` seksyon:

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

    Binubuo ng code na ito ang URL para sa token issuer API gamit ang lokasyon ng speech resource. Pagkatapos, gumagawa ito ng `HTTPClient` para magpadala ng web request, at kino-configure ito upang gamitin ang WiFi client na may certificate ng mga token endpoint. Itinatakda nito ang API key bilang header para sa tawag. Pagkatapos, nagpapadala ito ng POST request para kunin ang certificate, at inuulit ang pagtatangka kapag nagkaroon ng error. Sa huli, ibinabalik ang access token.

1. Sa `public` seksyon, magdagdag ng method para kumuha ng access token. Kakailanganin ito sa mga susunod na aralin para gawing speech ang text.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Sa `public` seksyon, magdagdag ng `init` method na nagse-set up sa token client:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Itinatakda nito ang certificate sa WiFi client, at pagkatapos ay kinukuha ang access token.

1. Sa `main.cpp`, idagdag ang bagong header file na ito sa mga include directive:

    ```cpp
    #include "speech_to_text.h"
    ```

1. I-initialize ang `SpeechToText` class sa dulo ng `setup` function, pagkatapos ng tawag na `mic.init` ngunit bago isulat ang `Ready` sa serial monitor:

    ```cpp
    speechToText.init();
    ```

### Gawain - basahin ang audio mula sa flash memory

1. Sa naunang bahagi ng araling ito, naitala ang audio sa flash memory. Kailangang ipadala ang audio na ito sa Speech Services REST API, kaya dapat itong basahin mula sa flash memory. Hindi ito maaaring i-load sa buffer na nasa memory dahil magiging napakalaki nito. Ang `HTTPClient` class na nagpapadala ng mga REST call ay maaaring mag-stream ng data gamit ang Arduino Stream — isang class na naglo-load ng data nang paunti-unting bahagi at nagpapadala ng mga ito nang paisa-isa bilang bahagi ng request. Sa tuwing tatawagin mo ang `read` sa isang stream, ibinabalik nito ang susunod na bloke ng data. Maaaring gumawa ng Arduino stream na bumabasa mula sa flash memory. Gumawa ng bagong file na tinatawag na `flash_stream.h` sa `src` folder, at idagdag dito ang sumusunod na code:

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

    Idinedeklara nito ang `FlashStream` class, na nagmula sa Arduino `Stream` class. Isa itong abstract class — kailangang magpatupad ng ilang method ang mga derived class bago ma-instantiate ang mga ito, at tinutukoy ang mga method na ito sa class na ito.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Idagdag ang sumusunod na mga field sa `private` seksyon:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Itinatakda nito ang pansamantalang buffer para mag-imbak ng data na binasa mula sa flash memory, kasama ang mga field para itala ang kasalukuyang posisyon sa pagbasa mula sa buffer, ang kasalukuyang address na babasahin sa flash memory, at ang flash memory device.

1. Sa `private` seksyon, idagdag ang sumusunod na method:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Binabasa ng code na ito ang data mula sa flash memory sa kasalukuyang address at iniimbak ito sa buffer. Pagkatapos, dinaragdagan nito ang address upang mabasa ng susunod na tawag ang kasunod na bloke ng memory. Itinatakda ang laki ng buffer batay sa pinakamalaking bloke na `HTTPClient` ipapadala sa REST API sa bawat pagkakataon.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Sa `public` seksyon ng class na ito, magdagdag ng constructor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Inihahanda ng constructor na ito ang lahat ng field para magsimulang magbasa mula sa simula ng bloke ng flash memory, at nilo-load nito ang unang bloke ng data sa buffer.

1. Ipatupad ang `write` method. Data lang ang babasahin ng stream na ito, kaya wala itong kailangang gawin at dapat itong magbalik ng 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Ipatupad ang `peek` method. Ibinabalik nito ang data sa kasalukuyang posisyon nang hindi inaabante ang stream. Ang pagtawag sa `peek` nang maraming beses ay palaging magbabalik ng parehong data hangga't walang binabasang data mula sa stream.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Ipatupad ang `available` function. Ibinabalik nito kung ilang byte ang maaaring basahin mula sa stream, o -1 kung kumpleto na ang stream. Para sa class na ito, hindi lalampas sa laki ng bloke ng HTTPClient ang maximum na magagamit. Kapag ginamit ang stream na ito sa HTTP client, tinatawag nito ang function na ito para malaman kung gaano karaming data ang magagamit, at pagkatapos ay hinihiling ang ganoong dami ng data na ipapadala sa REST API. Ayaw nating lumampas ang bawat bloke sa laki ng bloke ng HTTP client, kaya ibinabalik ang laki ng bloke kung mas marami pa rito ang available. Kung mas kaunti, ibinabalik ang dami ng available. Kapag na-stream na ang lahat ng data, ibinabalik ang -1.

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

1. Ipatupad ang `read` method para ibalik ang susunod na byte mula sa buffer, habang dinaragdagan ang posisyon. Kung lumampas ang posisyon sa laki ng buffer, pupunuin nito ang buffer ng susunod na bloke mula sa flash memory at ire-reset ang posisyon.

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

1. Sa `speech_to_text.h` header file, magdagdag ng include directive para sa bagong header file na ito:

    ```cpp
    #include "flash_stream.h"
    ```

### Gawain - gawing text ang speech

1. Maaaring gawing text ang speech sa pamamagitan ng pagpapadala ng audio sa Speech Service gamit ang REST API. Iba ang certificate ng REST API na ito sa certificate ng token issuer, kaya idagdag ang sumusunod na code sa `config.h` header file para itakda ang certificate na ito:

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

1. Magdagdag ng constant sa file na ito para sa speech URL na walang lokasyon. Pagsasamahin ito sa lokasyon at wika sa susunod upang makuha ang buong URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Sa `speech_to_text.h` header file, sa `private` seksyon ng `SpeechToText` class, magtakda ng field para sa WiFi Client na gumagamit ng speech certificate:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Sa `init` method, itakda ang certificate sa WiFi Client na ito:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Idagdag ang sumusunod na code sa `public` seksyon ng `SpeechToText` class para magtakda ng method na gagawing text ang speech:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Idagdag ang sumusunod na code sa method na ito para gumawa ng HTTP client gamit ang WiFi client na naka-configure sa speech certificate, at gamit ang speech URL na itinakda kasama ang lokasyon at wika:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. May ilang header na kailangang itakda sa connection:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Itinatakda nito ang mga header para sa authorization gamit ang access token at para sa format ng audio gamit ang sample rate, at itinatakda rin na JSON ang inaasahang resulta ng client.

1. Pagkatapos nito, idagdag ang sumusunod na code para gawin ang REST API call:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Lumilikha ito ng `FlashStream` at ginagamit ito para mag-stream ng data papunta sa REST API.

1. Sa ibaba nito, idagdag ang sumusunod na code:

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

    Sinusuri ng code na ito ang response code.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Idagdag ang sumusunod na code sa dulo ng method na ito para isara ang HTTP client at ibalik ang text:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Sa `main.cpp` tawagin ang bagong `convertSpeechToText` method na ito sa `processAudio` function, at pagkatapos ay i-print ang speech sa serial monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Buuin ang code na ito, i-upload ito sa iyong Wio Terminal at subukan ito sa serial monitor. Kapag nakita mo ang `Ready` sa serial monitor, pindutin ang C button (ang nasa kaliwang bahagi, pinakamalapit sa power switch), at magsalita. Kukuha ito ng 4 na segundong audio, at pagkatapos ay gagawing text.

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

> 💁 Makikita mo ang code na ito sa [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) folder.

😀 Matagumpay ang iyong speech-to-text program!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->