# Spraak naar tekst - Wio Terminal

In dit deel van de les schrijf je code om spraak in de opgenomen audio met behulp van de spraakservice om te zetten naar tekst.

## De audio naar de spraakservice verzenden

De audio kan met de REST API naar de spraakservice worden verzonden. Om de spraakservice te gebruiken, moet je eerst een toegangstoken aanvragen en dat token vervolgens gebruiken om toegang te krijgen tot de REST API. Deze toegangstokens verlopen na 10 minuten. Je code moet ze daarom regelmatig aanvragen, zodat ze altijd up-to-date zijn.

### Taak - een toegangstoken ophalen

1. Open het `smart-timer` project als dat nog niet is geopend.

1. Voeg de volgende bibliotheekafhankelijkheden toe aan het `platformio.ini` bestand om toegang te krijgen tot WiFi en JSON te verwerken:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Voeg de volgende code toe aan het `config.h` headerbestand:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Vervang `<SSID>` en `<PASSWORD>` door de juiste waarden voor je WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Net als bij het verbinden met Custom Vision moet je een HTTPS-verbinding gebruiken om verbinding te maken met de tokenuitgeverservice. Voeg aan het einde van `config.h`, de volgende code toe:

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

    Dit is hetzelfde certificaat dat je hebt gebruikt bij het verbinden met Custom Vision.

1. Voeg bovenaan het `main.cpp` bestand een include toe voor het WiFi-headerbestand en het configuratie-headerbestand:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Voeg code toe om verbinding te maken met WiFi in `main.cpp` boven de `setup` functie:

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

1. Roep deze functie aan vanuit de `setup` functie nadat de seriële verbinding tot stand is gebracht:

    ```cpp
    connectWiFi();
    ```

1. Maak een nieuw headerbestand aan in de `src` map met de naam `speech_to_text.h`. Voeg de volgende code toe aan dit headerbestand:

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

    Hiermee worden enkele benodigde headerbestanden voor een HTTP-verbinding, configuratie en het `mic.h` headerbestand opgenomen, en wordt een klasse met de naam `SpeechToText`gedefinieerd, waarna een instantie van die klasse wordt gedeclareerd die later kan worden gebruikt.

1. Voeg de volgende twee velden toe aan de `private` sectie van deze klasse:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    De `_token_client` is een WiFi-client die HTTPS gebruikt en wordt ingezet om het toegangstoken op te halen. Dit token wordt vervolgens opgeslagen in `_access_token`.

1. Voeg de volgende methode toe aan de `private` sectie:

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

    Deze code bouwt de URL voor de tokenuitgever-API op aan de hand van de locatie van de spraakresource. Vervolgens wordt een `HTTPClient` gemaakt om het webverzoek uit te voeren, ingesteld op gebruik van de WiFi-client die is geconfigureerd met het certificaat voor de token-eindpunten. De API-sleutel wordt als header voor de aanroep ingesteld. Vervolgens wordt een POST-verzoek gedaan om het certificaat op te halen; bij fouten wordt het verzoek opnieuw geprobeerd. Tot slot wordt het toegangstoken geretourneerd.

1. Voeg aan de `public` sectie een methode toe om het toegangstoken op te halen. Deze is in latere lessen nodig om tekst naar spraak om te zetten.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Voeg aan de `public` sectie een `init` methode toe die de tokenclient instelt:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Hiermee wordt het certificaat op de WiFi-client ingesteld en vervolgens het toegangstoken opgehaald.

1. Voeg in `main.cpp`deze nieuwe headerfile toe aan de include-directieven:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Initialiseer de `SpeechToText` klasse aan het einde van de `setup` functie, na de `mic.init` aanroep maar voordat `Ready` naar de seriële monitor wordt geschreven:

    ```cpp
    speechToText.init();
    ```

### Taak - audio uit het flashgeheugen lezen

1. In een eerder deel van deze les is de audio opgenomen in het flashgeheugen. Deze audio moet naar de Speech Services REST API worden verzonden en moet daarom uit het flashgeheugen worden gelezen. De audio kan niet in een buffer in het geheugen worden geladen, omdat die daarvoor te groot zou zijn. De `HTTPClient` klasse, die REST-aanroepen uitvoert, kan gegevens streamen met een Arduino Stream: een klasse die gegevens in kleine blokken kan laden en die blokken één voor één als onderdeel van het verzoek verzendt. Telkens wanneer je `read` op een stream aanroept, wordt het volgende gegevensblok geretourneerd. Je kunt een Arduino-stream maken die uit het flashgeheugen leest. Maak een nieuw bestand met de naam `flash_stream.h` in de `src` map en voeg de volgende code eraan toe:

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

    Hiermee wordt de `FlashStream` klasse gedeclareerd, die is afgeleid van de Arduino- `Stream` klasse. Dit is een abstracte klasse: afgeleide klassen moeten enkele methoden implementeren voordat de klasse kan worden geïnstantieerd. Deze methoden zijn in deze klasse gedefinieerd.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Voeg de volgende velden toe aan de `private` sectie:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Hiermee wordt een tijdelijke buffer gedefinieerd om gegevens uit het flashgeheugen op te slaan, samen met velden voor de huidige positie bij het lezen uit de buffer, het huidige adres waaruit het flashgeheugen wordt gelezen en het flashgeheugenapparaat.

1. Voeg in de `private` sectie de volgende methode toe:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Deze code leest op het huidige adres uit het flashgeheugen en slaat de gegevens op in een buffer. Vervolgens wordt het adres verhoogd, zodat de volgende aanroep het volgende geheugenblok leest. De buffergrootte is gebaseerd op het grootste blok dat de `HTTPClient` in één keer naar de REST API verzendt.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Voeg in de `public` sectie van deze klasse een constructor toe:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Deze constructor stelt alle velden in om te beginnen met lezen vanaf het begin van het flashgeheugenblok en laadt het eerste gegevensblok in de buffer.

1. Implementeer de `write` methode. Deze stream leest alleen gegevens, dus deze methode kan niets doen en 0 retourneren:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementeer de `peek` methode. Deze retourneert de gegevens op de huidige positie zonder de stream verder te verplaatsen. Als je `peek` meerdere keren aanroept, worden steeds dezelfde gegevens geretourneerd zolang er geen gegevens uit de stream worden gelezen.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementeer de `available` functie. Deze retourneert het aantal bytes dat uit de stream kan worden gelezen, of -1 als de stream is voltooid. Voor deze klasse is het maximum niet groter dan de blokgrootte van HTTPClient. Wanneer deze stream in de HTTP-client wordt gebruikt, roept die deze functie aan om te zien hoeveel gegevens beschikbaar zijn en vraagt vervolgens die hoeveelheid gegevens op om naar de REST API te verzenden. We willen niet dat een blok groter is dan de blokgrootte van de HTTP-client. Daarom wordt de blokgrootte geretourneerd als er meer gegevens beschikbaar zijn dan dat. Als er minder beschikbaar is, wordt de beschikbare hoeveelheid geretourneerd. Zodra alle gegevens zijn gestreamd, wordt -1 geretourneerd.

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

1. Implementeer de `read` methode om de volgende byte uit de buffer te retourneren en de positie te verhogen. Als de positie de buffergrootte overschrijdt, vult de methode de buffer met het volgende blok uit het flashgeheugen en wordt de positie opnieuw ingesteld.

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

1. Voeg in het `speech_to_text.h` headerbestand een include-directief toe voor dit nieuwe headerbestand:

    ```cpp
    #include "flash_stream.h"
    ```

### Taak - spraak naar tekst omzetten

1. Spraak kan naar tekst worden omgezet door de audio via een REST API naar de Speech Service te verzenden. Deze REST API gebruikt een ander certificaat dan de tokenuitgever. Voeg daarom de volgende code toe aan het `config.h` headerbestand om dit certificaat te definiëren:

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

1. Voeg aan dit bestand een constante toe voor de spraak-URL zonder de locatie. Deze wordt later gecombineerd met de locatie en taal om de volledige URL te verkrijgen.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Voeg in het `speech_to_text.h` headerbestand in de `private` sectie van de `SpeechToText` klasse een veld toe voor een WiFi-client die het spraakcertificaat gebruikt:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Stel in de `init` methode het certificaat in op deze WiFi-client:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Voeg de volgende code toe aan de `public` sectie van de `SpeechToText` klasse om een methode te definiëren die spraak naar tekst omzet:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Voeg de volgende code toe aan deze methode om een HTTP-client te maken die de WiFi-client gebruikt die is geconfigureerd met het spraakcertificaat, en de spraak-URL gebruikt die is ingesteld met de locatie en taal:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Er moeten enkele headers worden ingesteld voor de verbinding:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Hiermee worden headers ingesteld voor de autorisatie met het toegangstoken en voor de audio-indeling met de samplefrequentie. Ook wordt ingesteld dat de client het resultaat als JSON verwacht.

1. Voeg hierna de volgende code toe om de REST API-aanroep uit te voeren:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Hiermee wordt een `FlashStream` gemaakt en gebruikt om gegevens naar de REST API te streamen.

1. Voeg hieronder de volgende code toe:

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

    Deze code controleert de antwoordcode.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Voeg de volgende code toe aan het einde van deze methode om de HTTP-client te sluiten en de tekst te retourneren:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Roep in `main.cpp` deze nieuwe `convertSpeechToText` methode aan in de `processAudio` functie en schrijf vervolgens de herkende spraak naar de seriële monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Bouw deze code, upload hem naar je Wio Terminal en test hem via de seriële monitor. Zodra je `Ready` in de seriële monitor ziet, druk je op de C-knop (de knop aan de linkerkant, het dichtst bij de aan/uit-schakelaar)en spreek je. Er wordt 4 seconden audio opgenomen en die wordt vervolgens naar tekst omgezet.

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

> 💁 Je vindt deze code in de map [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Je programma voor spraak naar tekst werkt!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->