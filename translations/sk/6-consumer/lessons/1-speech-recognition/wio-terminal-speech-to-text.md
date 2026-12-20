# Prevod reči na text – Wio Terminal

V tejto časti lekcie napíšete kód, ktorý pomocou služby reči prevedie reč zo zaznamenaného zvuku na text.

## Odoslanie zvuku do služby reči

Zvuk možno odoslať do služby reči pomocou rozhrania REST API. Ak chcete používať službu reči, najprv musíte požiadať o prístupový token a potom tento token použiť na prístup k rozhraniu REST API. Platnosť týchto prístupových tokenov vyprší po 10 minútach, preto by ich váš kód mal pravidelne obnovovať, aby boli vždy aktuálne.

### Úloha – získanie prístupového tokenu

1. Otvorte `smart-timer` projekt, ak ešte nie je otvorený.

1. Pridajte nasledujúce závislosti knižníc do súboru `platformio.ini` na prístup k Wi-Fi a spracovanie JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Pridajte nasledujúci kód do `config.h` súboru hlavičky:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Nahraďte `<SSID>` a `<PASSWORD>` príslušnými hodnotami pre vašu Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Rovnako ako pri pripájaní k službe Custom Vision sa na pripojenie k službe vydávajúcej tokeny musí použiť pripojenie HTTPS. Na koniec `config.h`, pridajte nasledujúci kód:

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

    Ide o ten istý certifikát, ktorý ste použili pri pripájaní k službe Custom Vision.

1. Na začiatok súboru `main.cpp` pridajte direktívy include pre súbory hlavičiek Wi-Fi a konfigurácie:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Pridajte kód na pripojenie k Wi-Fi do `main.cpp` nad `setup` funkciu:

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

1. Zavolajte túto funkciu z funkcie `setup` po vytvorení sériového pripojenia:

    ```cpp
    connectWiFi();
    ```

1. Vytvorte nový súbor hlavičky v priečinku `src` s názvom `speech_to_text.h`. Do tohto súboru hlavičky pridajte nasledujúci kód:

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

    Tento kód zahŕňa niektoré potrebné súbory hlavičiek na vytvorenie pripojenia HTTP, konfiguráciu a súbor hlavičky `mic.h` a definuje triedu s názvom `SpeechToText`, potom deklaruje jej inštanciu, ktorú možno použiť neskôr.

1. Do časti `private` tejto triedy pridajte nasledujúce 2 polia:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Pole `_token_client` je klient Wi-Fi, ktorý používa HTTPS a slúži na získanie prístupového tokenu. Tento token sa potom uloží do `_access_token`.

1. Do časti `private` pridajte nasledujúcu metódu:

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

    Tento kód zostaví URL rozhrania API na vydávanie tokenov pomocou umiestnenia zdroja reči. Potom vytvorí objekt `HTTPClient` na vykonanie webovej požiadavky a nakonfiguruje ho tak, aby používal klienta Wi-Fi nastaveného s certifikátom koncových bodov tokenov. K požiadavke pridá kľúč API ako hlavičku. Potom odošle požiadavku POST na získanie certifikátu a pri chybách ju opakuje. Nakoniec vráti prístupový token.

1. Do časti `public` pridajte metódu na získanie prístupového tokenu. Tá bude potrebná v neskorších lekciách na prevod textu na reč.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Do časti `public` pridajte metódu `init` na nastavenie klienta tokenov:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Táto metóda nastaví certifikát klienta Wi-Fi a potom získa prístupový token.

1. V súbore `main.cpp`pridajte tento nový súbor hlavičky medzi direktívy include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicializujte triedu `SpeechToText` na konci funkcie `setup` , po volaní `mic.init` , ale predtým, ako sa `Ready` zapíše na sériový monitor:

    ```cpp
    speechToText.init();
    ```

### Úloha – čítanie zvuku z pamäte flash

1. V predchádzajúcej časti tejto lekcie sa zvuk zaznamenal do pamäte flash. Tento zvuk bude treba odoslať do rozhrania REST API služby Speech Services, preto ho treba načítať z pamäte flash. Nemožno ho načítať do vyrovnávacej pamäte v operačnej pamäti, pretože by bol príliš veľký. Trieda `HTTPClient` , ktorá vykonáva volania REST, dokáže prenášať údaje v prúde Arduino Stream – triede, ktorá načítava údaje po malých blokoch a odosiela ich po jednom v rámci požiadavky. Pri každom zavolaní metódy `read` prúdu vráti nasledujúci blok údajov. Možno vytvoriť prúd Arduino, ktorý bude čítať z pamäte flash. Vytvorte nový súbor s názvom `flash_stream.h` v priečinku `src` a pridajte doň nasledujúci kód:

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

    Týmto sa deklaruje trieda `FlashStream` , odvodená od triedy Arduino `Stream` . Ide o abstraktnú triedu – odvodené triedy musia implementovať niekoľko metód, aby bolo možné vytvoriť ich inštanciu, a tieto metódy sú definované v tejto triede.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Do časti `private` pridajte nasledujúce polia:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Týmto sa definuje dočasná vyrovnávacia pamäť na ukladanie údajov načítaných z pamäte flash spolu s poľami na uloženie aktuálnej pozície pri čítaní z vyrovnávacej pamäte, aktuálnej adresy na čítanie z pamäte flash a zariadenia s pamäťou flash.

1. Do časti `private` pridajte nasledujúcu metódu:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Tento kód číta údaje z pamäte flash na aktuálnej adrese a ukladá ich do vyrovnávacej pamäte. Potom zvýši adresu, takže nasledujúce volanie načíta ďalší blok pamäte. Veľkosť vyrovnávacej pamäte sa určuje podľa najväčšieho bloku, ktorý `HTTPClient` odošle do rozhrania REST API naraz.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Do časti `public` tejto triedy pridajte konštruktor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Tento konštruktor nastaví všetky polia tak, aby sa začalo čítať od začiatku bloku pamäte flash, a načíta prvý blok údajov do vyrovnávacej pamäte.

1. Implementujte metódu `write` . Tento prúd bude slúžiť iba na čítanie údajov, takže táto metóda nemusí nič robiť a môže vrátiť hodnotu 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementujte metódu `peek` . Táto metóda vráti údaje na aktuálnej pozícii bez posunutia prúdu. Opakované volanie metódy `peek` vždy vráti tie isté údaje, pokiaľ sa z prúdu neprečítajú žiadne údaje.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementujte funkciu `available` . Táto funkcia vráti počet bajtov, ktoré možno z prúdu prečítať, alebo hodnotu -1, ak je prúd dokončený. V tejto triede nebude maximálna dostupná veľkosť väčšia než veľkosť bloku klienta HTTPClient. Keď sa tento prúd použije v klientovi HTTP, zavolá túto funkciu, aby zistil, koľko údajov je dostupných, a potom požiada o také množstvo údajov, ktoré odošle do rozhrania REST API. Nechceme, aby bol ktorýkoľvek blok väčší než veľkosť bloku klienta HTTP, takže ak je dostupných viac údajov, vráti sa veľkosť bloku. Ak ich je menej, vráti sa dostupné množstvo. Po prenesení všetkých údajov sa vráti hodnota -1.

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

1. Implementujte metódu `read` , ktorá vráti nasledujúci bajt z vyrovnávacej pamäte a zvýši pozíciu. Ak pozícia prekročí veľkosť vyrovnávacej pamäte, naplní sa ďalším blokom z pamäte flash a pozícia sa vynuluje.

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

1. Do súboru hlavičky `speech_to_text.h` pridajte direktívu include pre tento nový súbor hlavičky:

    ```cpp
    #include "flash_stream.h"
    ```

### Úloha – prevod reči na text

1. Reč možno previesť na text odoslaním zvuku do služby Speech Service cez rozhranie REST API. Toto rozhranie REST API používa iný certifikát než služba vydávajúca tokeny, preto pridajte do súboru `config.h` hlavičky nasledujúci kód, ktorým definujete tento certifikát:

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

1. Do tohto súboru pridajte konštantu pre URL služby reči bez umiestnenia. Neskôr sa skombinuje s umiestnením a jazykom, aby vznikla úplná URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Do súboru `speech_to_text.h` hlavičky, do časti `private` triedy `SpeechToText` pridajte pole pre klienta Wi-Fi používajúceho certifikát služby reči:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. V metóde `init` nastavte certifikát pre tohto klienta Wi-Fi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Do časti `public` triedy `SpeechToText` pridajte nasledujúci kód, ktorým definujete metódu na prevod reči na text:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Do tejto metódy pridajte nasledujúci kód na vytvorenie klienta HTTP, ktorý používa klienta Wi-Fi nakonfigurovaného s certifikátom služby reči a URL služby reči nastavenú pomocou umiestnenia a jazyka:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. V pripojení treba nastaviť niekoľko hlavičiek:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Týmto sa nastavia hlavičky pre autorizáciu pomocou prístupového tokenu a formát zvuku pomocou vzorkovacej frekvencie a určí sa, že klient očakáva výsledok vo formáte JSON.

1. Potom pridajte nasledujúci kód na vykonanie volania rozhrania REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Týmto sa vytvorí objekt `FlashStream` a použije sa na prenos údajov do rozhrania REST API.

1. Nižšie pridajte nasledujúci kód:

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

    Tento kód skontroluje kód odpovede.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Na koniec tejto metódy pridajte nasledujúci kód, ktorý ukončí klienta HTTP a vráti text:

    ```cpp
    httpClient.end();

    return text;
    ```

1. V súbore `main.cpp` zavolajte túto novú metódu `convertSpeechToText` vo funkcii `processAudio` a potom vypíšte rozpoznanú reč na sériový monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Zostavte tento kód, nahrajte ho do zariadenia Wio Terminal a otestujte ho pomocou sériového monitora. Keď sa na sériovom monitore zobrazí `Ready` stlačte tlačidlo C (to vľavo, najbližšie k vypínaču)a hovorte. Zaznamenajú sa 4 sekundy zvuku a potom sa prevedú na text.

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

> 💁 Tento kód nájdete v priečinku [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Váš program na prevod reči na text úspešne funguje!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->