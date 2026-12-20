# Převod řeči na text – Wio Terminal

V této části lekce napíšete kód, který pomocí služby Speech převede řeč v zaznamenaném zvuku na text.

## Odeslání zvuku do služby Speech

Zvuk lze odeslat do služby Speech pomocí rozhraní REST API. Abyste mohli službu Speech používat, musíte nejprve požádat o přístupový token a potom tento token použít pro přístup k rozhraní REST API. Platnost těchto přístupových tokenů vyprší po 10 minutách, proto by si je váš kód měl pravidelně vyžadovat, aby byly vždy aktuální.

### Úkol – získání přístupového tokenu

1. Otevřete `smart-timer` projekt, pokud už není otevřený.

1. Přidejte následující závislosti knihoven do souboru `platformio.ini` pro přístup k WiFi a zpracování JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Přidejte následující kód do `config.h` hlavičkového souboru:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Nahraďte `<SSID>` a `<PASSWORD>` odpovídajícími hodnotami pro vaši WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Stejně jako při připojování ke službě Custom Vision budete k připojení ke službě vydávající tokeny potřebovat připojení HTTPS. Na konec `config.h`přidejte následující kód:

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

    Jde o stejný certifikát, který jste použili při připojování ke službě Custom Vision.

1. Přidejte direktivy include pro hlavičkový soubor WiFi a konfigurační hlavičkový soubor na začátek souboru `main.cpp` :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Přidejte kód pro připojení k WiFi do souboru `main.cpp` nad funkcí `setup` :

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

1. Zavolejte tuto funkci z funkce `setup` poté, co bylo navázáno sériové připojení:

    ```cpp
    connectWiFi();
    ```

1. Vytvořte v adresáři `src` nový hlavičkový soubor s názvem `speech_to_text.h`. Do tohoto hlavičkového souboru přidejte následující kód:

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

    Tím se zahrnou některé potřebné hlavičkové soubory pro připojení HTTP, konfiguraci a hlavičkový soubor `mic.h` a definuje se třída s názvem `SpeechToText`, před deklarováním instance této třídy, kterou lze použít později.

1. Přidejte do části `private` této třídy následující 2 pole:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Pole `_token_client` je klient WiFi, který používá HTTPS a slouží k získání přístupového tokenu. Tento token se potom uloží do `_access_token`.

1. Přidejte do části `private` následující metodu:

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

    Tento kód sestaví adresu URL rozhraní API pro vydávání tokenů s použitím umístění prostředku Speech. Potom vytvoří objekt `HTTPClient` pro provedení webového požadavku a nastaví jej tak, aby používal klienta WiFi nakonfigurovaného s certifikátem koncových bodů tokenu. Jako hlavičku volání nastaví klíč API. Potom odešle požadavek POST na získání certifikátu a při případných chybách jej zopakuje. Nakonec vrátí přístupový token.

1. Do části `public` přidejte metodu pro získání přístupového tokenu. Ta bude potřeba v dalších lekcích k převodu textu na řeč.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Do části `public` přidejte metodu `init` pro nastavení klienta tokenů:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Tím se nastaví certifikát klienta WiFi a potom se získá přístupový token.

1. Do souboru `main.cpp`přidejte tento nový hlavičkový soubor mezi direktivy include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicializujte třídu `SpeechToText` na konci funkce `setup` , po volání `mic.init` a předtím, než se na sériový monitor vypíše `Ready` :

    ```cpp
    speechToText.init();
    ```

### Úkol – čtení zvuku z paměti flash

1. V dřívější části této lekce byl zvuk zaznamenán do paměti flash. Tento zvuk bude třeba odeslat do rozhraní REST API služby Speech Services, takže je nutné jej načíst z paměti flash. Nelze jej načíst do vyrovnávací paměti v operační paměti, protože by byl příliš velký. Třída `HTTPClient` která provádí volání REST, může streamovat data pomocí Arduino Stream – třídy, která načítá data po malých částech a jednotlivé části odesílá postupně jako součást požadavku. Pokaždé, když zavoláte `read` u streamu, vrátí se další blok dat. Lze vytvořit stream Arduino, který bude číst z paměti flash. Vytvořte nový soubor s názvem `flash_stream.h` v adresáři `src` a přidejte do něj následující kód:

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

    Tím se deklaruje třída `FlashStream` , která dědí od třídy Arduino `Stream` . Jedná se o abstraktní třídu – odvozené třídy musí implementovat několik metod, než lze vytvořit jejich instanci, a tyto metody jsou definovány v této třídě.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Přidejte do části `private` následující pole:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Tím se definuje dočasná vyrovnávací paměť pro data načtená z paměti flash spolu s poli pro uložení aktuální pozice při čtení z vyrovnávací paměti, aktuální adresy pro čtení z paměti flash a zařízení s pamětí flash.

1. Do části `private` přidejte následující metodu:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Tento kód čte z paměti flash na aktuální adrese a ukládá data do vyrovnávací paměti. Potom adresu zvýší, takže při dalším volání načte další blok paměti. Velikost vyrovnávací paměti se odvíjí od největší části, kterou `HTTPClient` odešle do rozhraní REST API najednou.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Do části `public` této třídy přidejte konstruktor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Tento konstruktor nastaví všechna pole tak, aby se začalo číst od začátku bloku paměti flash, a načte první část dat do vyrovnávací paměti.

1. Implementujte metodu `write` . Tento stream bude pouze číst data, takže tato metoda nemusí nic dělat a může vrátit hodnotu 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementujte metodu `peek` . Vrací data na aktuální pozici, aniž by posunula stream. Opakovaná volání metody `peek` vždy vrátí stejná data, pokud se ze streamu žádná data nepřečtou.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementujte funkci `available` . Vrací počet bajtů, které lze ze streamu přečíst, nebo hodnotu -1, pokud je stream dokončen. U této třídy nebude maximální dostupné množství větší než velikost části klienta HTTPClient. Když se tento stream použije v klientovi HTTP, zavolá tuto funkci, aby zjistil, kolik dat je k dispozici, a potom vyžádá takové množství dat k odeslání do rozhraní REST API. Nechceme, aby některá část překročila velikost části klienta HTTP, takže pokud je k dispozici více dat, vrátí se velikost části. Pokud je k dispozici méně, vrátí se dostupné množství. Po odeslání všech dat ve streamu se vrátí hodnota -1.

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

1. Implementujte metodu `read` , která vrátí další bajt z vyrovnávací paměti a zvýší pozici. Pokud pozice překročí velikost vyrovnávací paměti, naplní se vyrovnávací paměť dalším blokem z paměti flash a pozice se vynuluje.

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

1. Do hlavičkového souboru `speech_to_text.h` přidejte direktivu include pro tento nový hlavičkový soubor:

    ```cpp
    #include "flash_stream.h"
    ```

### Úkol – převod řeči na text

1. Řeč lze převést na text odesláním zvuku do služby Speech prostřednictvím rozhraní REST API. Toto rozhraní REST API používá jiný certifikát než služba vydávající tokeny, proto přidejte následující kód do `config.h` hlavičkového souboru, kterým se definuje tento certifikát:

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

1. Do tohoto souboru přidejte konstantu pro adresu URL služby Speech bez umístění. Ta se později zkombinuje s umístěním a jazykem, aby vznikla úplná adresa URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. V hlavičkovém souboru `speech_to_text.h` v části `private` třídy `SpeechToText` definujte pole pro klienta WiFi používajícího certifikát služby Speech:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. V metodě `init` nastavte certifikát tohoto klienta WiFi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Do části `public` třídy `SpeechToText` přidejte následující kód, kterým definujete metodu pro převod řeči na text:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Do této metody přidejte následující kód pro vytvoření klienta HTTP, který používá klienta WiFi nakonfigurovaného s certifikátem služby Speech a adresu URL služby Speech doplněnou o umístění a jazyk:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. V připojení je třeba nastavit některé hlavičky:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Tím se nastaví hlavičky pro autorizaci pomocí přístupového tokenu a formát zvuku pomocí vzorkovací frekvence a také se určí, že klient očekává výsledek ve formátu JSON.

1. Potom přidejte následující kód pro volání rozhraní REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Tím se vytvoří objekt `FlashStream` a použije se ke streamování dat do rozhraní REST API.

1. Pod něj přidejte následující kód:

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

    Tento kód kontroluje kód odpovědi.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Na konec této metody přidejte následující kód, který uzavře klienta HTTP a vrátí text:

    ```cpp
    httpClient.end();

    return text;
    ```

1. V souboru `main.cpp` zavolejte tuto novou metodu `convertSpeechToText` ve funkci `processAudio` a potom vypište řeč na sériový monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Sestavte tento kód, nahrajte jej do zařízení Wio Terminal a vyzkoušejte ho prostřednictvím sériového monitoru. Jakmile na sériovém monitoru uvidíte `Ready` stiskněte tlačítko C (to vlevo, nejblíže vypínači)a promluvte. Nahrají se 4 sekundy zvuku a ten se potom převede na text.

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

> 💁 Tento kód najdete ve složce [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Váš program pro převod řeči na text úspěšně funguje.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->