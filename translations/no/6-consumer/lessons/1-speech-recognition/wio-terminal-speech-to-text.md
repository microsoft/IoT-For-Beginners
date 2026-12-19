# Tale til tekst – Wio Terminal

I denne delen av leksjonen skal du skrive kode som konverterer tale i det innspilte lydopptaket til tekst ved hjelp av taletjenesten.

## Send lyden til taletjenesten

Lyden kan sendes til taletjenesten ved hjelp av REST API-et. For å bruke taletjenesten må du først be om et tilgangstoken, og deretter bruke dette tokenet til å få tilgang til REST API-et. Tilgangstokenene utløper etter 10 minutter, så koden bør be om nye tokener jevnlig for å sikre at de alltid er oppdaterte.

### Oppgave – hent et tilgangstoken

1. Åpne `smart-timer` prosjektet hvis det ikke allerede er åpent.

1. Legg til følgende biblioteksavhengigheter i `platformio.ini` filen for å få tilgang til WiFi og håndtere JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Legg til følgende kode i `config.h` headerfilen:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Erstatt `<SSID>` og `<PASSWORD>` med de riktige verdiene for WiFi-nettverket ditt.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Akkurat som når du kobler til Custom Vision, må du bruke en HTTPS-tilkobling for å koble til tjenesten som utsteder tokenet. På slutten av `config.h`legger du til følgende kode:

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

    Dette er det samme sertifikatet som du brukte da du koblet til Custom Vision.

1. Legg til include-direktiver for WiFi-headerfilen og konfigurasjonsheaderfilen øverst i `main.cpp` filen:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Legg til kode for å koble til WiFi i `main.cpp` over `setup` funksjonen:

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

1. Kall denne funksjonen fra `setup` funksjonen etter at den serielle tilkoblingen er opprettet:

    ```cpp
    connectWiFi();
    ```

1. Opprett en ny headerfil i `src` mappen som heter `speech_to_text.h`. Legg til følgende kode i denne headerfilen:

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

    Dette inkluderer noen nødvendige headerfiler for en HTTP-tilkobling, konfigurasjon og `mic.h` headerfilen, og definerer en klasse som heter `SpeechToText`, før det deklareres en forekomst av klassen som kan brukes senere.

1. Legg til følgende to felt i `private` delen av denne klassen:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    er en WiFi-klient som bruker HTTPS, og som skal brukes til å hente tilgangstokenet. Dette tokenet lagres deretter i `_token_client` Den `_access_token`.

1. Legg til følgende metode i `private` delen:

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

    Denne koden bygger URL-en for API-et som utsteder tokenet, ved hjelp av plasseringen til taleressursen. Deretter oppretter den en `HTTPClient` for å sende en nettforespørsel, og konfigurerer den til å bruke WiFi-klienten som er satt opp med sertifikatet for tokenendepunktene. API-nøkkelen angis som en header for kallet. Deretter sendes en POST-forespørsel for å hente sertifikatet, med nye forsøk hvis det oppstår feil. Til slutt returneres tilgangstokenet.

1. I `public` delen legger du til en metode for å hente tilgangstokenet. Denne blir nødvendig i senere leksjoner for å konvertere tekst til tale.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. I `public` delen legger du til en `init` metode som konfigurerer tokenklienten:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Dette angir sertifikatet på WiFi-klienten og henter deretter tilgangstokenet.

1. I `main.cpp`legger du til denne nye headerfilen blant include-direktivene:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Initialiser `SpeechToText` klassen på slutten av `setup` funksjonen, etter kallet til `mic.init` men før `Ready` skrives til den serielle monitoren:

    ```cpp
    speechToText.init();
    ```

### Oppgave – les lyd fra flash-minnet

1. I en tidligere del av denne leksjonen ble lyden tatt opp til flash-minnet. Denne lyden må sendes til Speech Services REST API, så den må leses fra flash-minnet. Den kan ikke lastes inn i en buffer i minnet, siden den ville vært for stor. Klassen `HTTPClient` som utfører REST-kall, kan strømme data ved hjelp av en Arduino Stream – en klasse som kan laste inn data i små blokker og sende blokkene én om gangen som en del av forespørselen. Hver gang du kaller `read` på en strøm, returnerer den den neste datablokken. Du kan opprette en Arduino-strøm som leser fra flash-minnet. Opprett en ny fil som heter `flash_stream.h` i `src` mappen, og legg til følgende kode i den:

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

    Dette deklarerer `FlashStream` klassen, som arver fra Arduino- `Stream` klassen. Dette er en abstrakt klasse – avledede klasser må implementere noen metoder før klassen kan opprettes, og disse metodene er definert i denne klassen.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Legg til følgende felt i `private` delen:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Dette definerer en midlertidig buffer for å lagre data som leses fra flash-minnet, samt felt som lagrer gjeldende posisjon ved lesing fra bufferen, gjeldende adresse for lesing fra flash-minnet og flash-minneenheten.

1. I `private` delen legger du til følgende metode:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Denne koden leser fra flash-minnet på den gjeldende adressen og lagrer dataene i en buffer. Deretter øker den adressen, slik at neste kall leser den neste minneblokken. Bufferen dimensjoneres ut fra den største datablokken som `HTTPClient` vil sende til REST API-et om gangen.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. I `public` delen av denne klassen legger du til en konstruktør:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Denne konstruktøren konfigurerer alle feltene slik at lesingen starter fra begynnelsen av flash-minneblokken, og laster den første datablokken inn i bufferen.

1. Implementer `write` metoden. Denne strømmen skal bare lese data, så metoden kan ikke gjøre noe og returnere 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementer `peek` metoden. Denne returnerer dataene på gjeldende posisjon uten å flytte strømmen videre. Hvis du kaller `peek` flere ganger, returneres alltid de samme dataene så lenge ingen data leses fra strømmen.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementer `available` funksjonen. Denne returnerer hvor mange byte som kan leses fra strømmen, eller -1 hvis strømmen er ferdig. For denne klassen vil det maksimalt være tilgjengelig like mye som størrelsen på HTTPClient-blokken. Når denne strømmen brukes i HTTP-klienten, kaller den denne funksjonen for å se hvor mye data som er tilgjengelig, og ber deretter om den mengden data som skal sendes til REST API-et. Vi vil ikke at hver blokk skal være større enn blokkstørrelsen til HTTP-klienten, så hvis mer data enn dette er tilgjengelig, returneres blokkstørrelsen. Hvis det er mindre tilgjengelig, returneres mengden som er tilgjengelig. Når alle dataene er strømmet, returneres -1.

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

1. Implementer `read` metoden for å returnere den neste byten fra bufferen og øke posisjonen. Hvis posisjonen overskrider størrelsen på bufferen, fyller metoden bufferen med den neste blokken fra flash-minnet og tilbakestiller posisjonen.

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

1. I `speech_to_text.h` headerfilen legger du til et include-direktiv for denne nye headerfilen:

    ```cpp
    #include "flash_stream.h"
    ```

### Oppgave – konverter tale til tekst

1. Talen kan konverteres til tekst ved å sende lyden til Speech Service via et REST API. Dette REST API-et har et annet sertifikat enn tjenesten som utsteder tokenet, så legg til følgende kode i `config.h` headerfilen for å definere dette sertifikatet:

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

1. Legg til en konstant i denne filen for tale-URL-en uten plasseringen. Denne kombineres senere med plasseringen og språket for å få den fullstendige URL-en.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. I `speech_to_text.h` headerfilen, i `private` delen av `SpeechToText` klassen, definerer du et felt for en WiFi-klient som bruker talesertifikatet:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. I `init` metoden angir du sertifikatet på denne WiFi-klienten:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Legg til følgende kode i `public` delen av `SpeechToText` klassen for å definere en metode som konverterer tale til tekst:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Legg til følgende kode i denne metoden for å opprette en HTTP-klient som bruker WiFi-klienten konfigurert med talesertifikatet, og tale-URL-en med angitt plassering og språk:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Noen headere må angis for tilkoblingen:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Dette angir headere for autorisering med tilgangstokenet og lydformatet med samplingsfrekvensen, og angir at klienten forventer resultatet som JSON.

1. Legg deretter til følgende kode for å utføre REST API-kallet:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Dette oppretter en `FlashStream` og bruker den til å strømme data til REST API-et.

1. Legg til følgende kode nedenfor:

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

    Denne koden kontrollerer svarkoden.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Legg til følgende kode på slutten av denne metoden for å lukke HTTP-klienten og returnere teksten:

    ```cpp
    httpClient.end();

    return text;
    ```

1. I `main.cpp` kallet denne nye `convertSpeechToText` metoden i `processAudio` funksjonen, og skriv deretter ut talen i den serielle monitoren:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Bygg denne koden, last den opp til Wio Terminal, og test den via den serielle monitoren. Når du ser `Ready` i den serielle monitoren, trykker du på C-knappen (den til venstre, nærmest strømbryteren), og snakker. Fire sekunder med lyd tas opp og konverteres deretter til tekst.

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

> 💁 Du finner denne koden i mappen [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Tale-til-tekst-programmet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->