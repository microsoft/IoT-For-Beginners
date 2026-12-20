# Vorbire în text - Wio Terminal

În această parte a lecției, veți scrie cod pentru a converti în text vorbirea din înregistrarea audio, folosind serviciul de recunoaștere vocală.

## Trimiteți fișierul audio către serviciul de recunoaștere vocală

Fișierul audio poate fi trimis către serviciul de recunoaștere vocală folosind API-ul REST. Pentru a utiliza serviciul, trebuie mai întâi să solicitați un token de acces, apoi să folosiți acel token pentru a accesa API-ul REST. Tokenurile de acces expiră după 10 minute, așa că, pentru a vă asigura că sunt mereu actualizate, codul trebuie să le solicite periodic.

### Sarcină - obținerea unui token de acces

1. Deschideți fișierul `smart-timer` al proiectului, dacă nu este deja deschis.

1. Adăugați următoarele dependențe de bibliotecă în fișierul `platformio.ini` pentru a accesa Wi-Fi și a gestiona JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Adăugați următorul cod în fișierul `config.h` header:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Înlocuiți `<SSID>` și `<PASSWORD>` cu valorile corespunzătoare pentru rețeaua Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. La fel ca în cazul conectării la Custom Vision, va trebui să folosiți o conexiune HTTPS pentru a vă conecta la serviciul care emite tokenuri. La sfârșitul lui `config.h`, adăugați următorul cod:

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

    Acesta este același certificat pe care l-ați folosit când v-ați conectat la Custom Vision.

1. Adăugați directivele include pentru fișierul header Wi-Fi și fișierul header de configurare la începutul fișierului `main.cpp` :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Adăugați codul pentru conectarea la Wi-Fi în `main.cpp` , deasupra funcției `setup` :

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

1. Apelați această funcție din funcția `setup` după stabilirea conexiunii seriale:

    ```cpp
    connectWiFi();
    ```

1. Creați un fișier header nou în dosarul `src` numit `speech_to_text.h`. Adăugați următorul cod în acest fișier header:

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

    Acesta include câteva fișiere header necesare pentru o conexiune HTTP, configurare și fișierul header `mic.h` , definește o clasă numită `SpeechToText`și declară o instanță a acelei clase, care poate fi folosită ulterior.

1. Adăugați următoarele 2 câmpuri în secțiunea `private` a acestei clase:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Obiectul `_token_client` este un client Wi-Fi care folosește HTTPS și va fi utilizat pentru a obține tokenul de acces. Tokenul va fi apoi stocat în `_access_token`.

1. Adăugați următoarea metodă în secțiunea `private` :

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

    Acest cod construiește URL-ul pentru API-ul emitentului de tokenuri, folosind locația resursei de recunoaștere vocală. Apoi creează un `HTTPClient` pentru a efectua solicitarea web și îl configurează să utilizeze clientul Wi-Fi configurat cu certificatul punctelor finale ale tokenului. Setează cheia API ca antet pentru apel. Apoi efectuează o solicitare POST pentru a obține certificatul și reîncearcă dacă apar erori. În final, returnează tokenul de acces.

1. În secțiunea `public` , adăugați o metodă pentru obținerea tokenului de acces. Aceasta va fi necesară în lecțiile următoare pentru a converti textul în vorbire.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. În secțiunea `public` , adăugați o metodă `init` care configurează clientul pentru tokenuri:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Aceasta setează certificatul pe clientul Wi-Fi, apoi obține tokenul de acces.

1. În fișierul `main.cpp`, adăugați acest fișier header nou la directivele include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inițializați clasa `SpeechToText` la sfârșitul funcției `setup` , după apelul `mic.init` , dar înainte ca `Ready` să fie scris în monitorul serial:

    ```cpp
    speechToText.init();
    ```

### Sarcină - citirea datelor audio din memoria flash

1. Într-o parte anterioară a acestei lecții, fișierul audio a fost înregistrat în memoria flash. Acest fișier audio trebuie trimis către API-ul REST Speech Services, așa că trebuie citit din memoria flash. Nu poate fi încărcat într-un buffer din memoria RAM, deoarece ar fi prea mare. Clasa `HTTPClient` care efectuează apeluri REST poate transmite date folosind un flux Arduino Stream - o clasă care poate încărca date în fragmente mici și le poate trimite unul câte unul ca parte a solicitării. De fiecare dată când apelați `read` pentru un flux, acesta returnează următorul bloc de date. Se poate crea un flux Arduino care citește din memoria flash. Creați un fișier nou numit `flash_stream.h` în dosarul `src` și adăugați în el următorul cod:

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

    Acesta declară clasa `FlashStream` , care moștenește clasa Arduino `Stream` . Aceasta este o clasă abstractă - clasele derivate trebuie să implementeze câteva metode înainte ca o instanță a clasei să poată fi creată, iar aceste metode sunt definite în această clasă.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Adăugați următoarele câmpuri în secțiunea `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Acesta definește un buffer temporar în care se stochează datele citite din memoria flash, precum și câmpuri pentru poziția curentă la citirea din buffer, adresa curentă de citit din memoria flash și dispozitivul de memorie flash.

1. În secțiunea `private` , adăugați următoarea metodă:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Acest cod citește din memoria flash de la adresa curentă și stochează datele într-un buffer. Apoi incrementează adresa, astfel încât următorul apel să citească următorul bloc de memorie. Dimensiunea bufferului se bazează pe cel mai mare fragment pe care `HTTPClient` îl va trimite către API-ul REST la un moment dat.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. În secțiunea `public` a acestei clase, adăugați un constructor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Acest constructor configurează toate câmpurile pentru a începe citirea de la începutul blocului de memorie flash și încarcă primul fragment de date în buffer.

1. Implementați metoda `write` . Acest flux va citi doar date, așa că metoda nu trebuie să facă nimic și poate returna 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementați metoda `peek` . Aceasta returnează datele de la poziția curentă fără a avansa în flux. Apelarea `peek` de mai multe ori va returna întotdeauna aceleași date, atât timp cât nu se citesc date din flux.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementați funcția `available` . Aceasta returnează numărul de octeți care pot fi citiți din flux sau -1 dacă fluxul s-a încheiat. Pentru această clasă, numărul maxim disponibil nu va depăși dimensiunea fragmentului HTTPClient. Când acest flux este folosit în clientul HTTP, acesta apelează funcția pentru a vedea câte date sunt disponibile, apoi solicită acea cantitate de date pentru a o trimite către API-ul REST. Nu dorim ca niciun fragment să depășească dimensiunea fragmentului clientului HTTP, așa că, dacă sunt disponibile mai multe date, se returnează dimensiunea fragmentului. Dacă sunt disponibile mai puține, se returnează cantitatea disponibilă. După ce toate datele au fost transmise în flux, se returnează -1.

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

1. Implementați metoda `read` pentru a returna următorul octet din buffer și a incrementa poziția. Dacă poziția depășește dimensiunea bufferului, metoda îl completează cu următorul bloc din memoria flash și resetează poziția.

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

1. În fișierul `speech_to_text.h` header, adăugați o directivă include pentru acest fișier header nou:

    ```cpp
    #include "flash_stream.h"
    ```

### Sarcină - convertirea vorbirii în text

1. Vorbirea poate fi convertită în text prin trimiterea fișierului audio către Speech Service printr-un API REST. Acest API REST folosește un certificat diferit de cel al emitentului de tokenuri, așa că adăugați următorul cod în fișierul `config.h` header pentru a defini acest certificat:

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

1. Adăugați în acest fișier o constantă pentru URL-ul serviciului de recunoaștere vocală, fără locație. Mai târziu, aceasta va fi combinată cu locația și limba pentru a obține URL-ul complet.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. În fișierul `speech_to_text.h` header, în secțiunea `private` a clasei `SpeechToText` , definiți un câmp pentru un client Wi-Fi care folosește certificatul serviciului de recunoaștere vocală:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. În metoda `init` , setați certificatul pe acest client Wi-Fi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Adăugați următorul cod în secțiunea `public` a clasei `SpeechToText` pentru a defini o metodă care convertește vorbirea în text:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Adăugați următorul cod în această metodă pentru a crea un client HTTP folosind clientul Wi-Fi configurat cu certificatul serviciului de recunoaștere vocală și URL-ul acestuia, completat cu locația și limba:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Trebuie setate câteva antete pentru conexiune:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Acesta setează antetele pentru autorizare folosind tokenul de acces, formatul audio folosind rata de eșantionare și indică faptul că clientul așteaptă rezultatul în format JSON.

1. După aceasta, adăugați următorul cod pentru a efectua apelul API REST:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Acesta creează un obiect `FlashStream` și îl folosește pentru a transmite date către API-ul REST.

1. Mai jos, adăugați următorul cod:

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

    Acest cod verifică codul de răspuns.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Adăugați următorul cod la sfârșitul acestei metode pentru a închide clientul HTTP și a returna textul:

    ```cpp
    httpClient.end();

    return text;
    ```

1. În funcția `main.cpp` , apelați această metodă nouă `convertSpeechToText` în funcția `processAudio` și apoi afișați vorbirea în monitorul serial:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Compilați acest cod, încărcați-l pe Wio Terminal și testați-l folosind monitorul serial. După ce vedeți `Ready` în monitorul serial, apăsați butonul C (cel din stânga, cel mai apropiat de întrerupătorul de alimentare)și vorbiți. Se vor înregistra 4 secunde de sunet, apoi acesta va fi convertit în text.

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

> 💁 Puteți găsi acest cod în dosarul [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Programul de conversie a vorbirii în text a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->