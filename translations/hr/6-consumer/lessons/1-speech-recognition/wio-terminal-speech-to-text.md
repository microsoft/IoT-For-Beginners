# Govor u tekst – Wio Terminal

U ovom dijelu lekcije napisat ćete kod za pretvaranje govora u snimljenom zvuku u tekst pomoću usluge za govor.

## Slanje zvuka usluzi za govor

Zvuk se može poslati usluzi za govor pomoću REST API-ja. Da biste koristili uslugu za govor, najprije morate zatražiti pristupni token, a zatim ga upotrijebiti za pristup REST API-ju. Ti pristupni tokeni istječu nakon 10 minuta, pa bi ih vaš kod trebao redovito zatraživati kako bi uvijek bili ažurni.

### Zadatak – dohvat pristupnog tokena

1. Otvorite `smart-timer` projekt ako već nije otvoren.

1. Dodajte sljedeće ovisnosti biblioteke u `platformio.ini` datoteku za pristup Wi-Fi-ju i obradu JSON-a:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Dodajte sljedeći kod u `config.h` datoteku zaglavlja:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Zamijenite `<SSID>` i `<PASSWORD>` odgovarajućim vrijednostima za Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Baš kao i pri povezivanju s Custom Visionom, za povezivanje s uslugom za izdavanje tokena morat ćete upotrijebiti HTTPS vezu. Na kraj `config.h`, dodajte sljedeći kod:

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

    To je isti certifikat koji ste upotrijebili pri povezivanju s Custom Visionom.

1. Dodajte uključivanje datoteka zaglavlja za Wi-Fi i konfiguraciju na početak `main.cpp` datoteke:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Dodajte kod za povezivanje s Wi-Fi-jem u `main.cpp` iznad `setup` funkcije:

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

1. Pozovite ovu funkciju iz `setup` funkcije nakon uspostave serijske veze:

    ```cpp
    connectWiFi();
    ```

1. Stvorite novu datoteku zaglavlja u mapi `src` pod nazivom `speech_to_text.h`. U tu datoteku zaglavlja dodajte sljedeći kod:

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

    Ovim se uključuje nekoliko potrebnih datoteka zaglavlja za HTTP vezu, konfiguraciju i datoteku zaglavlja `mic.h` te se definira klasa naziva `SpeechToText`prije deklariranja njezine instance koja se može upotrijebiti kasnije.

1. Dodajte sljedeća 2 polja u odjeljak `private` ove klase:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    je `_token_client` Wi-Fi klijent koji koristi HTTPS i koji će se upotrebljavati za dohvaćanje pristupnog tokena. Taj će se token zatim pohraniti u `_access_token`.

1. Dodajte sljedeću metodu u odjeljak `private` :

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

    Ovaj kod sastavlja URL API-ja za izdavanje tokena koristeći lokaciju govornog resursa. Zatim stvara objekt `HTTPClient` za slanje web-zahtjeva i konfigurira ga za upotrebu Wi-Fi klijenta podešenog s certifikatom krajnje točke tokena. API ključ postavlja kao zaglavlje zahtjeva. Zatim šalje POST zahtjev za dohvat certifikata i ponavlja pokušaj ako dođe do pogrešaka. Naposljetku vraća pristupni token.

1. U odjeljak `public` dodajte metodu za dohvat pristupnog tokena. Ona će biti potrebna u kasnijim lekcijama za pretvaranje teksta u govor.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. U odjeljak `public` dodajte metodu `init` koja postavlja klijenta tokena:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Ovim se postavlja certifikat na Wi-Fi klijentu, a zatim dohvaća pristupni token.

1. U datoteci `main.cpp`dodajte ovu novu datoteku zaglavlja u direktive za uključivanje:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicijalizirajte klasu `SpeechToText` na kraju funkcije `setup` , nakon poziva `mic.init` , ali prije nego što se `Ready` ispiše na serijskom monitoru:

    ```cpp
    speechToText.init();
    ```

### Zadatak – čitanje zvuka iz flash memorije

1. U ranijem dijelu ove lekcije zvuk je snimljen u flash memoriju. Taj će se zvuk morati poslati REST API-ju Speech Services, pa ga je potrebno pročitati iz flash memorije. Ne može se učitati u međuspremnik u memoriji jer bi bio prevelik. Klasa `HTTPClient` koja šalje REST pozive može prenositi podatke pomoću Arduino Streama – klase koja može učitavati podatke u malim dijelovima i slati ih jedan po jedan kao dio zahtjeva. Svaki put kad pozovete `read` nad tokom, vraća se sljedeći blok podataka. Može se stvoriti Arduino tok koji čita iz flash memorije. Stvorite novu datoteku naziva `flash_stream.h` u mapi `src` i dodajte joj sljedeći kod:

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

    Ovim se deklarira klasa `FlashStream` , izvedena iz Arduino klase `Stream` . Riječ je o apstraktnoj klasi – izvedene klase moraju implementirati nekoliko metoda prije no što se klasa može instancirati, a te su metode definirane u ovoj klasi.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Dodajte sljedeća polja u odjeljak `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Ovim se definira privremeni međuspremnik za pohranu podataka pročitanih iz flash memorije, uz polja za pohranu trenutačnog položaja tijekom čitanja iz međuspremnika, trenutačne adrese za čitanje iz flash memorije i uređaja flash memorije.

1. U odjeljak `private` dodajte sljedeću metodu:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Ovaj kod čita iz flash memorije na trenutačnoj adresi i pohranjuje podatke u međuspremnik. Zatim povećava adresu, tako da sljedeći poziv čita sljedeći blok memorije. Veličina međuspremnika određena je najvećim dijelom podataka koji će `HTTPClient` u jednom trenutku poslati REST API-ju.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. U odjeljak `public` ove klase dodajte konstruktor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Ovaj konstruktor postavlja sva polja tako da čitanje započne od početka bloka flash memorije te učitava prvi dio podataka u međuspremnik.

1. Implementirajte metodu `write` . Ovaj tok čitat će samo podatke, pa ova metoda ne treba ništa raditi i može vratiti 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementirajte metodu `peek` . Ona vraća podatak na trenutačnom položaju, a da pritom ne pomiče tok. Pozivanje metode `peek` više puta uvijek će vratiti isti podatak sve dok se iz toka ne pročita nijedan podatak.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementirajte funkciju `available` . Ona vraća broj bajtova koji se mogu pročitati iz toka ili -1 ako je tok dovršen. Za ovu klasu najveća količina dostupnih podataka neće premašiti veličinu dijela podataka koju koristi HTTPClient. Kad se ovaj tok upotrebljava u HTTP klijentu, on poziva ovu funkciju da provjeri koliko je podataka dostupno, a zatim zatraži tu količinu podataka za slanje REST API-ju. Ne želimo da pojedini dijelovi podataka budu veći od veličine dijela koju koristi HTTP klijent, pa se, ako je dostupno više podataka, vraća veličina dijela. Ako ih je dostupno manje, vraća se količina koja je dostupna. Kad se svi podaci prenesu, vraća se -1.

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

1. Implementirajte metodu `read` za vraćanje sljedećeg bajta iz međuspremnika uz povećanje položaja. Ako položaj premaši veličinu međuspremnika, u njega se učitava sljedeći blok iz flash memorije i položaj se vraća na početak.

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

1. U datoteku zaglavlja `speech_to_text.h` dodajte direktivu za uključivanje ove nove datoteke zaglavlja:

    ```cpp
    #include "flash_stream.h"
    ```

### Zadatak – pretvaranje govora u tekst

1. Govor se može pretvoriti u tekst slanjem zvuka usluzi Speech Service putem REST API-ja. Taj REST API upotrebljava drukčiji certifikat od usluge za izdavanje tokena, pa u datoteku `config.h` zaglavlja dodajte sljedeći kod za definiranje tog certifikata:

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

1. U ovu datoteku dodajte konstantu za URL govorne usluge bez lokacije. Kasnije će se kombinirati s lokacijom i jezikom da bi se dobio cijeli URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. U datoteci zaglavlja `speech_to_text.h` u odjeljku `private` klase `SpeechToText` definirajte polje za Wi-Fi klijent koji upotrebljava govorni certifikat:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. U metodi `init` postavite certifikat na ovaj Wi-Fi klijent:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Dodajte sljedeći kod u odjeljak `public` klase `SpeechToText` da biste definirali metodu za pretvaranje govora u tekst:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Dodajte sljedeći kod ovoj metodi za stvaranje HTTP klijenta pomoću Wi-Fi klijenta konfiguriranog s govornim certifikatom i URL-a govorne usluge postavljenog s lokacijom i jezikom:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Potrebno je postaviti neka zaglavlja veze:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Ovim se postavljaju zaglavlja za autorizaciju pomoću pristupnog tokena i format zvuka pomoću frekvencije uzorkovanja te se navodi da klijent očekuje rezultat u obliku JSON-a.

1. Nakon toga dodajte sljedeći kod za upućivanje REST API poziva:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Time se stvara objekt `FlashStream` i upotrebljava za prijenos podataka REST API-ju.

1. Ispod toga dodajte sljedeći kod:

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

    Ovaj kod provjerava kôd odgovora.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Dodajte sljedeći kod na kraj ove metode da biste zatvorili HTTP klijent i vratili tekst:

    ```cpp
    httpClient.end();

    return text;
    ```

1. U datoteci `main.cpp` pozovite ovu novu metodu `convertSpeechToText` u funkciji `processAudio` a zatim ispišite prepoznati govor na serijski monitor:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Izgradite ovaj kod, prenesite ga na Wio Terminal i isprobajte ga putem serijskog monitora. Kad na serijskom monitoru vidite `Ready` , pritisnite gumb C (onaj s lijeve strane, najbliži prekidaču za uključivanje)i govorite. Snimit će se 4 sekunde zvuka, a zatim će se pretvoriti u tekst.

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

> 💁 Ovaj kod možete pronaći u mapi [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Uspješno ste izradili program za pretvaranje govora u tekst!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->