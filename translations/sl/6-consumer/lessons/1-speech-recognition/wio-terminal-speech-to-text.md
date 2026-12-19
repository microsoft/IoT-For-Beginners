# Pretvorba govora v besedilo – Wio Terminal

V tem delu lekcije boste napisali kodo za pretvorbo govora v posnetem zvoku v besedilo s storitvijo za govor.

## Pošiljanje zvoka storitvi za govor

Zvok lahko pošljete storitvi za govor z uporabo REST API-ja. Za uporabo storitve za govor morate najprej zahtevati dostopni žeton, nato pa ga uporabiti za dostop do REST API-ja. Ti dostopni žetoni potečejo po 10 minutah, zato jih mora koda redno zahtevati, da so vedno posodobljeni.

### Naloga – pridobite dostopni žeton

1. Odprite `smart-timer` projekt, če še ni odprt.

1. V datoteko `platformio.ini` dodajte naslednje odvisnosti knjižnic za dostop do WiFi in obravnavo JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. V datoteko `config.h` glave dodajte naslednjo kodo:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Zamenjajte `<SSID>` in `<PASSWORD>` z ustreznimi vrednostmi za svoje omrežje WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Tako kot pri povezovanju s storitvijo Custom Vision morate tudi za povezavo s storitvijo za izdajanje žetonov uporabiti povezavo HTTPS. Na konec `config.h`dodajte naslednjo kodo:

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

    To je isto potrdilo, ki ste ga uporabili pri povezovanju s storitvijo Custom Vision.

1. Na vrh datoteke `main.cpp` dodajte vključitev datoteke glave WiFi in konfiguracijske datoteke glave:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. V datoteko `main.cpp` nad funkcijo `setup` dodajte kodo za povezavo z WiFi:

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

1. To funkcijo pokličite iz funkcije `setup` ko je vzpostavljena serijska povezava:

    ```cpp
    connectWiFi();
    ```

1. V mapi `src` ustvarite novo datoteko glave z imenom `speech_to_text.h`. V to datoteko glave dodajte naslednjo kodo:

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

    To vključi nekaj potrebnih datotek glave za povezavo HTTP, konfiguracijo in datoteko glave `mic.h` ter definira razred z imenom `SpeechToText`, nato pa ustvari primerek tega razreda, ki ga lahko uporabite pozneje.

1. V razdelek `private` tega razreda dodajte naslednji 2 polji:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Polje `_token_client` je odjemalec WiFi, ki uporablja HTTPS in bo uporabljen za pridobitev dostopnega žetona. Ta žeton bo nato shranjen v `_access_token`.

1. V razdelek `private` dodajte naslednjo metodo:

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

    Ta koda sestavi URL API-ja za izdajanje žetonov z uporabo lokacije vira za govor. Nato ustvari `HTTPClient` za izvedbo spletne zahteve in ga nastavi tako, da uporablja odjemalca WiFi, konfiguriranega s potrdilom za končne točke žetonov. Ključ API nastavi kot glavo zahteve. Nato izvede zahtevo POST za pridobitev potrdila in jo ponovi, če pride do napake. Na koncu vrne dostopni žeton.

1. V razdelek `public` dodajte metodo za pridobitev dostopnega žetona. To boste potrebovali v poznejših lekcijah za pretvorbo besedila v govor.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. V razdelek `public` dodajte metodo `init` za nastavitev odjemalca za žetone:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Ta nastavi potrdilo za odjemalca WiFi in nato pridobi dostopni žeton.

1. V datoteki `main.cpp`dodajte to novo datoteko glave med direktive za vključitev:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicializirajte razred `SpeechToText` na koncu funkcije `setup` za klicem `mic.init` in pred zapisom `Ready` na serijski monitor:

    ```cpp
    speechToText.init();
    ```

### Naloga – branje zvoka iz bliskovnega pomnilnika

1. V prejšnjem delu te lekcije je bil zvok posnet v bliskovni pomnilnik. Ta zvok bo treba poslati REST API-ju Speech Services, zato ga je treba prebrati iz bliskovnega pomnilnika. Ni ga mogoče naložiti v medpomnilnik v pomnilniku, saj bi bil prevelik. Razred `HTTPClient` za izvajanje klicev REST lahko pretaka podatke z uporabo Arduino Stream – razreda, ki lahko nalaga podatke v majhnih kosih in jih pošilja po enega kot del zahteve. Vsakič, ko pokličete metodo `read` na toku, vrne naslednji blok podatkov. Ustvarite lahko tok Arduino, ki bere iz bliskovnega pomnilnika. Ustvarite novo datoteko z imenom `flash_stream.h` v mapi `src` in vanjo dodajte naslednjo kodo:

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

    To deklarira razred `FlashStream` , ki izhaja iz razreda Arduino `Stream` . To je abstraktni razred – izpeljani razredi morajo pred ustvarjanjem primerka implementirati nekaj metod, ki so definirane v tem razredu.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. V razdelek `private` dodajte naslednja polja:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    To definira začasni medpomnilnik za shranjevanje podatkov, prebranih iz bliskovnega pomnilnika, ter polja za shranjevanje trenutnega položaja pri branju iz medpomnilnika, trenutnega naslova za branje iz bliskovnega pomnilnika in naprave z bliskovnim pomnilnikom.

1. V razdelek `private` dodajte naslednjo metodo:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Ta koda prebere podatke iz bliskovnega pomnilnika na trenutnem naslovu in jih shrani v medpomnilnik. Nato poveča naslov, da naslednji klic prebere naslednji blok pomnilnika. Velikost medpomnilnika je določena glede na največji kos, ki ga bo `HTTPClient` naenkrat poslal REST API-ju.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. V razdelek `public` tega razreda dodajte konstruktor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Ta konstruktor nastavi vsa polja tako, da se branje začne na začetku bloka bliskovnega pomnilnika, in naloži prvi kos podatkov v medpomnilnik.

1. Implementirajte metodo `write` . Ta tok bo samo bral podatke, zato metoda ne naredi ničesar in vrne 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementirajte metodo `peek` . Ta vrne podatke na trenutnem položaju, ne da bi premaknila tok naprej. Večkratni klic metode `peek` bo vedno vrnil iste podatke, dokler iz toka ne preberemo nobenih podatkov.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementirajte funkcijo `available` . Ta vrne število bajtov, ki jih je mogoče prebrati iz toka, ali -1, če je tok končan. Za ta razred največja količina razpoložljivih podatkov ne bo presegla velikosti kosa razreda HTTPClient. Ko se ta tok uporabi v odjemalcu HTTP, ta pokliče funkcijo, da preveri, koliko podatkov je na voljo, nato pa zahteva toliko podatkov za pošiljanje REST API-ju. Ne želimo, da je posamezen kos večji od velikosti kosa odjemalca HTTP, zato se, če je na voljo več podatkov, vrne velikost kosa. Če jih je na voljo manj, se vrne razpoložljiva količina. Ko so pretočeni vsi podatki, se vrne -1.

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

1. Implementirajte metodo `read` , da vrne naslednji bajt iz medpomnilnika in poveča položaj. Če položaj preseže velikost medpomnilnika, se vanj naloži naslednji blok iz bliskovnega pomnilnika, položaj pa se ponastavi.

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

1. V datoteko glave `speech_to_text.h` dodajte direktivo za vključitev te nove datoteke glave:

    ```cpp
    #include "flash_stream.h"
    ```

### Naloga – pretvorite govor v besedilo

1. Govor je mogoče pretvoriti v besedilo tako, da zvok pošljete storitvi Speech Service prek REST API-ja. Ta REST API uporablja drugačno potrdilo kot izdajatelj žetonov, zato v datoteko `config.h` glave dodajte naslednjo kodo za definiranje tega potrdila:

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

1. V to datoteko dodajte konstanto za URL storitve za govor brez lokacije. Pozneje bo združena z lokacijo in jezikom, da dobite celoten URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. V datoteki glave `speech_to_text.h` v razdelku `private` razreda `SpeechToText` definirajte polje za odjemalca WiFi, ki uporablja potrdilo storitve za govor:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. V metodi `init` nastavite potrdilo za tega odjemalca WiFi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. V razdelek `public` razreda `SpeechToText` dodajte naslednjo kodo za definicijo metode za pretvorbo govora v besedilo:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. V to metodo dodajte naslednjo kodo za ustvarjanje odjemalca HTTP z odjemalcem WiFi, konfiguriranim s potrdilom storitve za govor, in z URL-jem storitve za govor, nastavljenim z lokacijo in jezikom:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Za povezavo je treba nastaviti nekaj glav:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    To nastavi glave za preverjanje pristnosti z uporabo dostopnega žetona in za zvočni format z uporabo frekvence vzorčenja, določi pa tudi, da odjemalec pričakuje rezultat v obliki JSON.

1. Nato dodajte naslednjo kodo za izvedbo klica REST API-ja:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    To ustvari objekt `FlashStream` in ga uporabi za pretakanje podatkov v REST API.

1. Pod to kodo dodajte naslednjo kodo:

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

    Ta koda preveri odzivno kodo.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Na konec te metode dodajte naslednjo kodo za zaprtje odjemalca HTTP in vrnitev besedila:

    ```cpp
    httpClient.end();

    return text;
    ```

1. V funkciji `main.cpp` pokličite to novo metodo `convertSpeechToText` v funkciji `processAudio` in nato izpišite prepoznani govor na serijski monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Zgradite to kodo, jo naložite v Wio Terminal in jo preizkusite prek serijskega monitorja. Ko v serijskem monitorju zagledate `Ready` pritisnite gumb C (to je gumb na levi strani, najbližje stikalu za vklop), in govorite. Zajeti bodo 4 sekunde zvoka, nato pa bo zvok pretvorjen v besedilo.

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

> 💁 To kodo najdete v mapi [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Vaš program za pretvorbo govora v besedilo deluje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->