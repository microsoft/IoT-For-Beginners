# Kalbos pavertimas tekstu – Wio Terminal

Šioje pamokos dalyje parašysite kodą, kuris naudojant kalbos paslaugą pavers įrašytame garso įraše girdimą kalbą tekstu.

## Siųskite garso įrašą į kalbos paslaugą

Garso įrašą galima siųsti į kalbos paslaugą naudojant REST API. Norėdami naudotis kalbos paslauga, pirmiausia turite gauti prieigos žetoną, o tada naudoti jį REST API pasiekti. Šie prieigos žetonai nustoja galioti po 10 minučių, todėl jūsų kodas turėtų periodiškai jų prašyti, kad jie visada būtų galiojantys.

### Užduotis – gauti prieigos žetoną

1. Atidarykite `smart-timer` projektą, jei jis dar neatidarytas.

1. Pridėkite šias bibliotekų priklausomybes prie `platformio.ini` failo, kad galėtumėte pasiekti WiFi ir apdoroti JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Pridėkite šį kodą prie `config.h` antraštės failo:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Pakeiskite `<SSID>` ir `<PASSWORD>` atitinkamomis jūsų WiFi reikšmėmis.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Kaip ir jungiantis prie Custom Vision, norint prisijungti prie žetonus išduodančios tarnybos reikia naudoti HTTPS ryšį. Prie `config.h`pabaigos pridėkite šį kodą:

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

    Tai tas pats sertifikatas, kurį naudojote jungdamiesi prie Custom Vision.

1. Failo `main.cpp` viršuje pridėkite WiFi antraštės failo ir konfigūracijos antraštės failo įtraukimo direktyvas:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Pridėkite WiFi ryšio kodą į `main.cpp` virš `setup` funkcijos:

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

1. Iškvieskite šią funkciją iš `setup` funkcijos, kai bus užmegztas nuoseklusis ryšys:

    ```cpp
    connectWiFi();
    ```

1. Sukurkite naują antraštės failą aplanke `src` pavadinimu `speech_to_text.h`. Šiame antraštės faile pridėkite šį kodą:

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

    Čia įtraukiami keli reikalingi antraštės failai HTTP ryšiui, konfigūracijai ir `mic.h` antraštės failui, taip pat apibrėžiama klasė, pavadinta `SpeechToText`, o tada deklaruojamas tos klasės egzempliorius, kurį vėliau bus galima naudoti.

1. Pridėkite šiuos 2 laukus prie šios klasės `private` skyriaus:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Laukas `_token_client` yra WiFi klientas, naudojantis HTTPS; jis bus naudojamas prieigos žetonui gauti. Tada šis žetonas bus išsaugotas kintamajame `_access_token`.

1. Pridėkite šį metodą prie `private` skyriaus:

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

    Šis kodas sukuria žetonų išdavimo API URL, naudodamas kalbos ištekliaus vietą. Tada sukuriamas `HTTPClient` žiniatinklio užklausai atlikti ir sukonfigūruojamas naudoti WiFi klientą, kuriam nustatytas žetonų galinių taškų sertifikatas. API raktas nustatomas kaip užklausos antraštė. Tada siunčiama POST užklausa sertifikatui gauti; jei įvyksta klaidų, užklausa bandoma pakartoti. Galiausiai grąžinamas prieigos žetonas.

1. Prie `public` skyriaus pridėkite prieigos žetono gavimo metodą. Jo prireiks vėlesnėse pamokose, kai tekstą versite kalba.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Prie `public` skyriaus pridėkite `init` metodą, kuris nustato žetonų klientą:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Šis kodas nustato sertifikatą WiFi klientui, tada gauna prieigos žetoną.

1. Faile `main.cpp`pridėkite šį naują antraštės failą prie įtraukimo direktyvų:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicijuokite klasės `SpeechToText` egzempliorių funkcijos `setup` pabaigoje, po `mic.init` iškvietimo, bet prieš tai, kai `Ready` įrašoma į nuosekliojo ryšio monitorių:

    ```cpp
    speechToText.init();
    ```

### Užduotis – skaityti garso įrašą iš „flash“ atminties

1. Ankstesnėje šios pamokos dalyje garsas buvo įrašytas į „flash“ atmintį. Šį garsą reikės nusiųsti į Speech Services REST API, todėl jį reikia nuskaityti iš „flash“ atminties. Jo negalima įkelti į atminties buferį, nes jis būtų per didelis. REST užklausas siunčianti klasė `HTTPClient` gali perduoti duomenis srautu naudodama Arduino Stream – klasę, kuri gali įkelti duomenis mažomis dalimis ir siųsti jas po vieną kaip užklausos dalį. Kiekvieną kartą iškvietus srauto `read` gaunamas kitas duomenų blokas. Galima sukurti Arduino srautą, kuris skaitytų iš „flash“ atminties. Sukurkite naują failą pavadinimu `flash_stream.h` aplanke `src` ir pridėkite į jį šį kodą:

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

    Čia deklaruojama klasė `FlashStream` , paveldima iš Arduino `Stream` klasės. Tai abstrakčioji klasė – išvestinės klasės turi įgyvendinti kelis metodus, kad būtų galima sukurti klasės egzempliorių; šie metodai apibrėžiami šioje klasėje.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Pridėkite šiuos laukus prie `private` skyriaus:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Čia apibrėžiamas laikinas buferis, kuriame saugomi duomenys, nuskaityti iš „flash“ atminties, taip pat laukai, skirti dabartinei nuskaitymo iš buferio pozicijai, dabartiniam adresui, iš kurio skaitoma „flash“ atmintis, ir „flash“ atminties įrenginiui saugoti.

1. Skiltyje `private` pridėkite šį metodą:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Šis kodas nuskaito duomenis iš „flash“ atminties dabartiniu adresu ir išsaugo juos buferyje. Tada adresas padidinamas, kad kitą kartą iškvietus būtų nuskaitytas kitas atminties blokas. Buferio dydis nustatomas pagal didžiausią duomenų dalį, kurią `HTTPClient` vienu metu siųs į REST API.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Šios klasės skiltyje `public` pridėkite konstruktorių:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Šis konstruktorius paruošia visus laukus taip, kad būtų pradedama skaityti nuo „flash“ atminties bloko pradžios, ir įkelia į buferį pirmąjį duomenų bloką.

1. Įgyvendinkite `write` metodą. Šis srautas tik skaitys duomenis, todėl šis metodas gali nieko nedaryti ir grąžinti 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Įgyvendinkite `peek` metodą. Jis grąžina duomenis dabartinėje pozicijoje, nepakeisdamas srauto pozicijos. Kelis kartus iškvietus `peek` visada bus grąžinami tie patys duomenys, jei iš srauto nebus nuskaitoma jokių duomenų.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Įgyvendinkite `available` funkciją. Ji grąžina, kiek baitų galima nuskaityti iš srauto, arba -1, jei srautas baigtas. Šios klasės atveju didžiausias galimų nuskaityti baitų skaičius neviršys HTTPClient duomenų dalies dydžio. Kai šis srautas naudojamas HTTP kliente, klientas iškviečia šią funkciją, kad sužinotų, kiek duomenų galima nuskaityti, ir tada paprašo tiek duomenų, kad galėtų juos siųsti į REST API. Nenorime, kad duomenų dalis būtų didesnė už HTTP kliento dalies dydį, todėl, jei duomenų yra daugiau, grąžinamas dalies dydis. Jei jų mažiau, grąžinamas turimų duomenų kiekis. Perdavus visus duomenis srautu, grąžinama -1.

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

1. Įgyvendinkite `read` metodą, kad būtų grąžintas kitas buferio baitas ir padidinta pozicija. Jei pozicija viršija buferio dydį, buferis užpildomas kitu „flash“ atminties bloku, o pozicija nustatoma iš naujo.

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

1. Faile `speech_to_text.h` pridėkite šio naujo antraštės failo įtraukimo direktyvą:

    ```cpp
    #include "flash_stream.h"
    ```

### Užduotis – paversti kalbą tekstu

1. Kalbą galima paversti tekstu siunčiant garso įrašą į Speech Service per REST API. Šios REST API sertifikatas skiriasi nuo žetonų išdavėjo sertifikato, todėl pridėkite šį kodą prie `config.h` antraštės failo, kad apibrėžtumėte šį sertifikatą:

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

1. Pridėkite šiame faile konstantą, kurioje būtų kalbos URL be vietos. Vėliau jis bus sujungtas su vieta ir kalba, kad būtų gautas visas URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Faile `speech_to_text.h` antraštės failo `private` skiltyje, esančioje klasės `SpeechToText` viduje, apibrėžkite WiFi klientui skirtą lauką, kuriame naudojamas kalbos sertifikatas:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Metode `init` nustatykite sertifikatą šiam WiFi klientui:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Pridėkite šį kodą prie klasės `public` skyriaus `SpeechToText` metodui, kuris pavers kalbą tekstu, apibrėžti:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Į šį metodą pridėkite šį kodą: jis sukurs HTTP klientą, naudodamas WiFi klientą, kuriam nustatytas kalbos sertifikatas, ir kalbos URL, papildytą vieta bei kalba:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Ryšiui reikia nustatyti kelias antraštes:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Čia nustatomos autorizavimo antraštės naudojant prieigos žetoną, garso formato antraštė naudojant diskretizavimo dažnį, taip pat nurodoma, kad klientas tikisi JSON formato rezultato.

1. Po to pridėkite šį kodą REST API iškvietimui atlikti:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Taip sukuriamas `FlashStream` ir jis naudojamas duomenims srautu siųsti į REST API.

1. Po šiuo kodu pridėkite šį kodą:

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

    Šis kodas patikrina atsakymo kodą.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Pridėkite šį kodą metodo pabaigoje, kad uždarytumėte HTTP klientą ir grąžintumėte tekstą:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Faile `main.cpp` iškvieskite šį naują `convertSpeechToText` metodą funkcijoje `processAudio` ir įrašykite atpažintą kalbą į nuosekliojo ryšio monitorių:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Sukurkite šį kodą, įkelkite jį į Wio Terminal ir išbandykite naudodami nuosekliojo ryšio monitorių. Kai nuosekliojo ryšio monitoriuje pamatysite `Ready` paspauskite mygtuką C (kairėje esantį, arčiausiai maitinimo jungiklio)ir kalbėkite. Bus įrašytos 4 sekundės garso, o tada jos bus paverstos tekstu.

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

> 💁 Šį kodą rasite aplanke [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Jūsų kalbos vertimo į tekstą programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->