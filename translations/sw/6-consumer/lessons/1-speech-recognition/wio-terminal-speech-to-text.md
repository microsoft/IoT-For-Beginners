# Sauti hadi maandishi - Wio Terminal

Katika sehemu hii ya somo, utaandika msimbo wa kubadilisha sauti katika rekodi ya sauti kuwa maandishi kwa kutumia huduma ya utambuzi wa sauti.

## Tuma sauti kwenye huduma ya utambuzi wa sauti

Sauti inaweza kutumwa kwenye huduma ya utambuzi wa sauti kwa kutumia REST API. Ili kutumia huduma hii, kwanza unahitaji kuomba tokeni ya ufikiaji, kisha utumie tokeni hiyo kufikia REST API. Tokeni hizi za ufikiaji huisha muda wake baada ya dakika 10, kwa hivyo msimbo wako unapaswa kuziomba mara kwa mara ili kuhakikisha kuwa zinasasishwa kila wakati.

### Kazi - pata tokeni ya ufikiaji

1. Fungua `smart-timer` mradi ikiwa bado haujaufungua.

1. Ongeza vitegemezi vifuatavyo vya maktaba kwenye `platformio.ini` faili ili kufikia WiFi na kushughulikia JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Ongeza msimbo ufuatao kwenye `config.h` faili ya kichwa:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Badilisha `<SSID>` na `<PASSWORD>` kwa thamani zinazofaa za WiFi yako.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Kama ilivyokuwa wakati wa kuunganisha kwenye Custom Vision, utahitaji kutumia muunganisho wa HTTPS ili kuunganisha kwenye huduma inayotoa tokeni. Mwisho wa `config.h`, ongeza msimbo ufuatao:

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

    Hii ndiyo cheti ileile uliyotumia ulipounganisha kwenye Custom Vision.

1. Ongeza maagizo ya kujumuisha faili ya kichwa cha WiFi na faili ya kichwa cha usanidi mwanzoni mwa `main.cpp` faili:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Ongeza msimbo wa kuunganisha kwenye WiFi katika `main.cpp` juu ya `setup` kazi:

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

1. Iite kazi hii kutoka kwenye `setup` kazi baada ya muunganisho wa mfululizo kuanzishwa:

    ```cpp
    connectWiFi();
    ```

1. Unda faili mpya ya kichwa katika folda ya `src` iitwayo `speech_to_text.h`. Katika faili hii ya kichwa, ongeza msimbo ufuatao:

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

    Hii inajumuisha baadhi ya faili muhimu za kichwa kwa muunganisho wa HTTP, usanidi na faili ya kichwa ya `mic.h` , na kufafanua darasa linaloitwa `SpeechToText`, kisha kutangaza kielelezo cha darasa hilo kitakachotumika baadaye.

1. Ongeza sehemu 2 zifuatazo kwenye `private` sehemu ya darasa hili:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Sehemu ya `_token_client` ni Mteja wa WiFi unaotumia HTTPS na utatumika kupata tokeni ya ufikiaji. Kisha tokeni hii itahifadhiwa katika `_access_token`.

1. Ongeza mbinu ifuatayo kwenye `private` sehemu:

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

    Msimbo huu huunda URL ya API ya mtoa tokeni kwa kutumia eneo la rasilimali ya utambuzi wa sauti. Kisha huunda `HTTPClient` ili kutuma ombi la wavuti, na kuiweka itumie mteja wa WiFi aliyesanidiwa kwa cheti cha vituo vya tokeni. Huweka ufunguo wa API kama kichwa cha ombi. Kisha hutuma ombi la POST ili kupata cheti, na kujaribu tena iwapo kutatokea hitilafu zozote. Mwishowe tokeni ya ufikiaji hurejeshwa.

1. Katika `public` sehemu, ongeza mbinu ya kupata tokeni ya ufikiaji. Hii itahitajika katika masomo yajayo ili kubadilisha maandishi kuwa sauti.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Katika `public` sehemu, ongeza mbinu ya `init` inayoseti mteja wa tokeni:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Hii huweka cheti kwenye mteja wa WiFi, kisha hupata tokeni ya ufikiaji.

1. Katika `main.cpp`, ongeza faili hii mpya ya kichwa kwenye maagizo ya kujumuisha:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Anzisha darasa la `SpeechToText` mwishoni mwa kazi ya `setup` , baada ya mwito wa `mic.init` lakini kabla ya `Ready` kuandikwa kwenye kifuatiliaji cha mfululizo:

    ```cpp
    speechToText.init();
    ```

### Kazi - soma sauti kutoka kwenye kumbukumbu ya flash

1. Katika sehemu ya awali ya somo hili, sauti ilirekodiwa kwenye kumbukumbu ya flash. Sauti hii itahitaji kutumwa kwenye REST API ya Speech Services, kwa hivyo inahitaji kusomwa kutoka kwenye kumbukumbu ya flash. Haiwezi kupakiwa kwenye bafa ya kumbukumbu ya ndani kwa sababu itakuwa kubwa mno. Darasa la `HTTPClient` linalotuma miito ya REST linaweza kutiririsha data kwa kutumia Arduino Stream - darasa linaloweza kupakia data katika vipande vidogo na kutuma vipande hivyo kimoja baada ya kingine kama sehemu ya ombi. Kila unapoiita `read` kwenye mtiririko, hurejesha kipande kinachofuata cha data. Mtiririko wa Arduino unaweza kuundwa ili kusoma kutoka kwenye kumbukumbu ya flash. Unda faili mpya inayoitwa `flash_stream.h` katika folda ya `src` , na uongeze msimbo ufuatao ndani yake:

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

    Hii hutangaza darasa la `FlashStream` , linalorithi kutoka darasa la Arduino `Stream` . Hili ni darasa dhahania - madarasa yanayorithi kutoka kwake lazima yatekeleze mbinu chache kabla darasa halijaweza kuundwa, na mbinu hizi zimefafanuliwa katika darasa hili.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Ongeza sehemu zifuatazo kwenye `private` sehemu:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Hii hufafanua bafa ya muda ya kuhifadhi data iliyosomwa kutoka kwenye kumbukumbu ya flash, pamoja na sehemu za kuhifadhi nafasi ya sasa wakati wa kusoma kutoka kwenye bafa, anwani ya sasa ya kusomea kutoka kwenye kumbukumbu ya flash, na kifaa cha kumbukumbu ya flash.

1. Katika `private` sehemu, ongeza mbinu ifuatayo:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Msimbo huu husoma data kutoka kwenye kumbukumbu ya flash katika anwani ya sasa na kuihifadhi kwenye bafa. Kisha huongeza anwani, ili mwito unaofuata usome kipande kinachofuata cha kumbukumbu. Ukubwa wa bafa huamuliwa na ukubwa wa kipande kikubwa zaidi ambacho `HTTPClient` itatuma kwenye REST API kwa wakati mmoja.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Katika `public` sehemu ya darasa hili, ongeza kijenzi:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Kijenzi hiki husanidi sehemu zote ili kuanza kusoma kuanzia mwanzo wa kizuizi cha kumbukumbu ya flash, na kupakia kipande cha kwanza cha data kwenye bafa.

1. Tekeleza mbinu ya `write` . Mtiririko huu utasoma data pekee, kwa hivyo mbinu hii haihitaji kufanya chochote na inaweza kurejesha 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Tekeleza mbinu ya `peek` . Hii hurejesha data iliyo katika nafasi ya sasa bila kusogeza mtiririko mbele. Kuita `peek` mara nyingi kutarejesha data ileile kila wakati mradi hakuna data iliyosomwa kutoka kwenye mtiririko.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Tekeleza `available` kazi. Hii hurejesha idadi ya baiti zinazoweza kusomwa kutoka kwenye mtiririko, au -1 ikiwa mtiririko umekamilika. Kwa darasa hili, kiwango cha juu kinachopatikana hakitazidi ukubwa wa kipande cha HTTPClient. Mtiririko huu unapotumiwa katika mteja wa HTTP, kazi hii huitwa ili kubaini kiasi cha data kinachopatikana, kisha kiasi hicho cha data huombwa ili kutumwa kwenye REST API. Hatutaki kila kipande kiwe kikubwa kuliko ukubwa wa kipande cha wateja wa HTTP, kwa hivyo ikiwa kinachopatikana ni zaidi ya hapo, ukubwa wa kipande hicho hurejeshwa. Ikiwa ni kidogo, kiasi kinachopatikana ndicho hurejeshwa. Baada ya data yote kutiririshwa, -1 hurejeshwa.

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

1. Tekeleza mbinu ya `read` ili kurejesha baiti inayofuata kutoka kwenye bafa, huku nafasi ikiongezwa. Ikiwa nafasi itazidi ukubwa wa bafa, hujaza bafa kwa kipande kinachofuata kutoka kwenye kumbukumbu ya flash na kuweka upya nafasi.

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

1. Katika `speech_to_text.h` faili ya kichwa, ongeza agizo la kujumuisha faili hii mpya ya kichwa:

    ```cpp
    #include "flash_stream.h"
    ```

### Kazi - badilisha sauti kuwa maandishi

1. Sauti inaweza kubadilishwa kuwa maandishi kwa kutuma sauti kwenye Speech Service kupitia REST API. REST API hii ina cheti tofauti na cha mtoa tokeni, kwa hivyo ongeza msimbo ufuatao kwenye `config.h` faili ya kichwa ili kufafanua cheti hiki:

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

1. Ongeza thamani isiyobadilika kwenye faili hii kwa URL ya hotuba bila eneo. Hii itaunganishwa baadaye na eneo na lugha ili kupata URL kamili.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Katika `speech_to_text.h` faili ya kichwa, kwenye `private` sehemu ya darasa la `SpeechToText` , fafanua sehemu ya Mteja wa WiFi inayotumia cheti cha hotuba:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Katika `init` mbinu, weka cheti kwenye Mteja huyu wa WiFi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Ongeza msimbo ufuatao kwenye `public` sehemu ya darasa la `SpeechToText` ili kufafanua mbinu ya kubadilisha sauti kuwa maandishi:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Ongeza msimbo ufuatao kwenye mbinu hii ili kuunda mteja wa HTTP kwa kutumia mteja wa WiFi aliyesanidiwa kwa cheti cha hotuba, na kutumia URL ya hotuba iliyowekwa kwa eneo na lugha:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Baadhi ya vichwa vinahitaji kuwekwa kwenye muunganisho:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Hii huweka vichwa vya uidhinishaji kwa kutumia tokeni ya ufikiaji, umbizo la sauti kwa kutumia kiwango cha sampuli, na huweka kuwa mteja anatarajia matokeo katika umbizo la JSON.

1. Baada ya hapo, ongeza msimbo ufuatao ili kutuma ombi la REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Hii huunda `FlashStream` na kuitumia kutiririsha data kwenye REST API.

1. Chini ya hapa, ongeza msimbo ufuatao:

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

    Msimbo huu hukagua msimbo wa jibu.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Ongeza msimbo ufuatao mwishoni mwa mbinu hii ili kufunga mteja wa HTTP na kurejesha maandishi:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Katika `main.cpp` ita mbinu hii mpya ya `convertSpeechToText` katika kazi ya `processAudio` , kisha andika matokeo ya utambuzi wa sauti kwenye kifuatiliaji cha mfululizo:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Jenga msimbo huu, upakie kwenye Wio Terminal yako na ujaribu kupitia kifuatiliaji cha mfululizo. Ukiona `Ready` kwenye kifuatiliaji cha mfululizo, bonyeza kitufe cha C (kile kilicho upande wa kushoto, karibu zaidi na swichi ya kuwasha), kisha zungumza. Sauti ya sekunde 4 itarekodiwa, kisha itabadilishwa kuwa maandishi.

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

> 💁 Unaweza kupata msimbo huu katika folda ya [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Programu yako ya kubadilisha sauti kuwa maandishi imefaulu!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->