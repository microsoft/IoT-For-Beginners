# Tale til tekst – Wio Terminal

I denne del af lektionen skriver du kode til at konvertere tale i den optagede lyd til tekst ved hjælp af taletjenesten.

## Send lyden til taletjenesten

Lyden kan sendes til taletjenesten ved hjælp af REST API'et. For at bruge taletjenesten skal du først anmode om et adgangstoken og derefter bruge tokenet til at få adgang til REST API'et. Disse adgangstokens udløber efter 10 minutter, så din kode bør anmode om nye med jævne mellemrum for at sikre, at de altid er opdaterede.

### Opgave – hent et adgangstoken

1. Åbn `smart-timer` projektet, hvis det ikke allerede er åbent.

1. Føj følgende biblioteksafhængigheder til `platformio.ini` filen for at få adgang til WiFi og håndtere JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Føj følgende kode til `config.h` headerfilen:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Erstat `<SSID>` og `<PASSWORD>` med de relevante værdier for dit WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Ligesom ved tilslutning til Custom Vision skal du bruge en HTTPS-forbindelse til at oprette forbindelse til tjenesten, der udsteder tokens. Tilføj følgende kode til slutningen af `config.h`:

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

    Dette er det samme certifikat, som du brugte ved tilslutning til Custom Vision.

1. Tilføj en include for WiFi-headerfilen og config-headerfilen øverst i `main.cpp` filen:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Tilføj kode til at oprette forbindelse til WiFi i `main.cpp` oven over `setup` funktionen:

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

1. Kald denne funktion fra `setup` funktionen, efter at seriel forbindelsen er etableret:

    ```cpp
    connectWiFi();
    ```

1. Opret en ny headerfil i `src` mappen med navnet `speech_to_text.h`. Tilføj følgende kode i denne headerfil:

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

    Dette inkluderer nogle nødvendige headerfiler til en HTTP-forbindelse, konfiguration og `mic.h` headerfilen samt definerer en klasse med navnet `SpeechToText`, inden der erklæres en instans af klassen, som kan bruges senere.

1. Føj følgende to felter til `private` sektionen i denne klasse:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    er en WiFi Client, der bruger HTTPS og skal bruges til at hente adgangstokenet. Dette token gemmes derefter i `_token_client` feltet `_access_token`.

1. Føj følgende metode til `private` sektionen:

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

    Denne kode opbygger URL'en til API'et for tokenudstederen ved hjælp af taleressourcens placering. Derefter opretter den en `HTTPClient` til at udføre webanmodningen og konfigurerer den til at bruge WiFi-klienten med certifikatet til tokenendepunkterne. Den angiver API-nøglen som en header til kaldet. Derefter sender den en POST-anmodning for at hente certifikatet og prøver igen, hvis der opstår fejl. Til sidst returneres adgangstokenet.

1. Tilføj en metode til at hente adgangstokenet i `public` sektionen. Denne metode bliver nødvendig i senere lektioner, hvor tekst skal konverteres til tale.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. I `public` sektionen skal du tilføje en `init` metode, der konfigurerer tokenklienten:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Dette angiver certifikatet på WiFi-klienten og henter derefter adgangstokenet.

1. I `main.cpp`skal du tilføje denne nye headerfil til include-direktiverne:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Initialisér `SpeechToText` klassen til sidst i `setup` funktionen, efter `mic.init` kaldet, men før `Ready` skrives til den serielle monitor:

    ```cpp
    speechToText.init();
    ```

### Opgave – læs lyd fra flashhukommelsen

1. Tidligere i denne lektion blev lyden optaget i flashhukommelsen. Denne lyd skal sendes til Speech Services REST API'et, så den skal læses fra flashhukommelsen. Den kan ikke indlæses i en buffer i hukommelsen, da den ville være for stor. Den `HTTPClient` klasse, der udfører REST-kald, kan streame data ved hjælp af en Arduino Stream – en klasse, der kan indlæse data i små bidder og sende dem én ad gangen som en del af anmodningen. Hver gang du kalder `read` på en stream, returneres den næste databid. Der kan oprettes en Arduino-stream, som kan læse fra flashhukommelsen. Opret en ny fil med navnet `flash_stream.h` i `src` mappen, og tilføj følgende kode til den:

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

    Dette erklærer `FlashStream` klassen, som nedarver fra Arduino `Stream` klassen. Dette er en abstrakt klasse – afledte klasser skal implementere nogle få metoder, før klassen kan instantieres, og disse metoder er defineret i denne klasse.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Føj følgende felter til `private` sektionen:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Dette definerer en midlertidig buffer til lagring af data, der er læst fra flashhukommelsen, samt felter til lagring af den aktuelle position ved læsning fra bufferen, den aktuelle adresse, der skal læses fra flashhukommelsen, og flashhukommelsesenheden.

1. I `private` sektionen skal du tilføje følgende metode:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Denne kode læser fra flashhukommelsen ved den aktuelle adresse og gemmer dataene i en buffer. Derefter øges adressen, så det næste kald læser den næste hukommelsesblok. Bufferens størrelse bestemmes ud fra den største databid, som `HTTPClient` sender til REST API'et ad gangen.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. I `public` sektionen i denne klasse skal du tilføje en konstruktør:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Denne konstruktør konfigurerer alle felterne, så læsningen begynder ved starten af flashhukommelsesblokken, og indlæser den første databid i bufferen.

1. Implementér `write` metoden. Denne stream læser kun data, så metoden kan ikke gøre noget og returnere 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementér `peek` metoden. Den returnerer dataene ved den aktuelle position uden at flytte streamen frem. Gentagne kald af `peek` returnerer altid de samme data, så længe der ikke læses data fra streamen.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementér `available` funktionen. Den returnerer, hvor mange byte der kan læses fra streamen, eller -1, hvis streamen er færdig. For denne klasse vil det maksimale antal aldrig overstige HTTPClients chunkstørrelse. Når denne stream bruges i HTTP-klienten, kalder den denne funktion for at se, hvor mange data der er tilgængelige, og anmoder derefter om den mængde data, der skal sendes til REST API'et. Vi ønsker ikke, at en databid skal være større end HTTP-klientens chunkstørrelse, så hvis der er mere data tilgængeligt, returneres chunkstørrelsen. Hvis der er mindre, returneres den tilgængelige mængde. Når alle data er streamet, returneres -1.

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

1. Implementér `read` metoden, så den returnerer den næste byte fra bufferen og øger positionen. Hvis positionen overstiger bufferens størrelse, fylder metoden bufferen med den næste blok fra flashhukommelsen og nulstiller positionen.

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

1. Tilføj i `speech_to_text.h` headerfilen et include-direktiv for denne nye headerfil:

    ```cpp
    #include "flash_stream.h"
    ```

### Opgave – konvertér tale til tekst

1. Talen kan konverteres til tekst ved at sende lyden til Speech Service via et REST API. Dette REST API bruger et andet certifikat end tokenudstederen, så tilføj følgende kode til `config.h` headerfilen for at definere dette certifikat:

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

1. Tilføj en konstant i denne fil for tale-URL'en uden placeringen. Den kombineres senere med placeringen og sproget for at få den fulde URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. I `speech_to_text.h` headerfilen skal du i `private` sektionen i `SpeechToText` klassen definere et felt til en WiFi Client, der bruger talecertifikatet:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. I `init` metoden skal du angive certifikatet på denne WiFi Client:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Tilføj følgende kode til `public` sektionen i `SpeechToText` klassen for at definere en metode, der konverterer tale til tekst:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Tilføj følgende kode til denne metode for at oprette en HTTP-klient, der bruger WiFi-klienten med talecertifikatet og tale-URL'en med den angivne placering og det angivne sprog:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Der skal angives nogle headers for forbindelsen:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Dette angiver headers til autorisation ved hjælp af adgangstokenet og lydformatet ved hjælp af samplingsfrekvensen samt angiver, at klienten forventer resultatet som JSON.

1. Tilføj derefter følgende kode for at udføre REST API-kaldet:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Dette opretter en `FlashStream` og bruger den til at streame data til REST API'et.

1. Tilføj følgende kode nedenunder:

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

    Denne kode kontrollerer svarkoden.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Tilføj følgende kode til sidst i denne metode for at lukke HTTP-klienten og returnere teksten:

    ```cpp
    httpClient.end();

    return text;
    ```

1. I `main.cpp` skal du kalde denne nye `convertSpeechToText` metode i `processAudio` funktionen og derefter skrive den genkendte tale til den serielle monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Byg denne kode, upload den til din Wio Terminal, og afprøv den via den serielle monitor. Når du ser `Ready` i den serielle monitor, skal du trykke på knappen C (den til venstre, nærmest afbryderen)og tale. Der optages 4 sekunders lyd, som derefter konverteres til tekst.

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

> 💁 Du kan finde denne kode i mappen [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Dit program til konvertering af tale til tekst fungerer!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->