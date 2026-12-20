# Beszéd szöveggé alakítása – Wio Terminal

A lecke ezen részében olyan kódot fogsz írni, amely a rögzített hangban elhangzó beszédet szöveggé alakítja a beszédszolgáltatás segítségével.

## Hang küldése a beszédszolgáltatásnak

A hang a REST API használatával küldhető el a beszédszolgáltatásnak. A beszédszolgáltatás használatához először hozzáférési tokent kell kérned, majd ezzel a tokennel érheted el a REST API-t. Ezek a hozzáférési tokenek 10 perc után lejárnak, ezért a kódodnak rendszeresen le kell kérnie őket, hogy mindig naprakészek legyenek.

### Feladat – hozzáférési token lekérése

1. Nyisd meg a `smart-timer` projektet, ha még nincs megnyitva.

1. Add hozzá a következő könyvtárfüggőségeket a `platformio.ini` fájlhoz a Wi-Fi eléréséhez és a JSON kezeléséhez:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Add hozzá a következő kódot a `config.h` fejlécfájlhoz:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Cseréld le a `<SSID>` és a `<PASSWORD>` értékét a Wi-Fi-hálózatodnak megfelelő értékekre.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. A Custom Vision szolgáltatáshoz való csatlakozáshoz hasonlóan itt is HTTPS-kapcsolatot kell használnod a tokent kibocsátó szolgáltatáshoz való csatlakozáshoz. A(z) végére `config.h`illeszd be a következő kódot:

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

    Ez ugyanaz a tanúsítvány, amelyet a Custom Vision szolgáltatáshoz való csatlakozáskor használtál.

1. Add hozzá a Wi-Fi fejlécfájlra és a konfigurációs fejlécfájlra vonatkozó include direktívákat a(z) `main.cpp` fájl elejéhez:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Add hozzá a Wi-Fi-kapcsolatot létrehozó kódot a(z) `main.cpp` részbe, `setup` függvény fölé:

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

1. Hívd meg ezt a függvényt a(z) `setup` függvényből, miután létrejött a soros kapcsolat:

    ```cpp
    connectWiFi();
    ```

1. Hozz létre egy új fejlécfájlt a(z) `src` mappában, ennek neve legyen `speech_to_text.h`. Add hozzá a következő kódot ehhez a fejlécfájlhoz:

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

    Ez tartalmaz néhány szükséges fejlécfájlt a HTTP-kapcsolathoz és a konfigurációhoz, valamint a(z) `mic.h` fejlécfájlt, továbbá definiál egy `SpeechToText`nevű osztályt, majd deklarál egy példányt ebből az osztályból, amely később használható.

1. Add hozzá a következő 2 mezőt az osztály `private` részéhez:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    A(z) `_token_client` egy HTTPS-t használó Wi-Fi-kliens, amely a hozzáférési token lekérésére szolgál. Ezt a tokent ezután a(z) `_access_token`.

1. részéhez add hozzá a következő metódust: `private` részéhez:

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

    Ez a kód a beszédszolgáltatás erőforrásának helyét használva állítja össze a tokenkibocsátó API URL-címét. Ezután létrehoz egy `HTTPClient` objektumot a webes kérés végrehajtásához, és úgy állítja be, hogy a tokenvégpontok tanúsítványával konfigurált Wi-Fi-klienst használja. A hívás fejlécében beállítja az API-kulcsot. Ezután POST-kérést küld a tanúsítvány lekéréséhez, és hiba esetén újrapróbálkozik. Végül visszaadja a hozzáférési tokent.

1. A(z) `public` részéhez adj hozzá egy metódust a hozzáférési token lekéréséhez. Erre a későbbi leckékben lesz szükség a szöveg beszéddé alakításához.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. A(z) `public` részéhez adj hozzá egy `init` metódust, amely beállítja a tokenklienst:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Ez beállítja a tanúsítványt a Wi-Fi-kliensen, majd lekéri a hozzáférési tokent.

1. A(z) `main.cpp`fájlban add hozzá ezt az új fejlécfájlt az include direktívákhoz:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Inicializáld a(z) `SpeechToText` osztályt a(z) `setup` függvény végén, a(z) `mic.init` hívás után, de még azelőtt, hogy a(z) `Ready` kiíródna a soros monitorra:

    ```cpp
    speechToText.init();
    ```

### Feladat – hang beolvasása a flash memóriából

1. A lecke egy korábbi részében a hangot a flash memóriába rögzítetted. Ezt a hangot el kell küldeni a Speech Services REST API-nak, ezért be kell olvasni a flash memóriából. Nem lehet egy memóriabeli pufferbe betölteni, mert túl nagy lenne. A REST-hívásokat végrehajtó `HTTPClient` osztály képes adatokat továbbítani egy Arduino Stream használatával – ez egy olyan osztály, amely kis darabokban tölti be az adatokat, és a kérés részeként egyenként küldi el őket. Minden alkalommal, amikor meghívod a(z) `read` metódust egy streamen, az visszaadja a következő adatblokkot. Létrehozható olyan Arduino stream, amely be tudja olvasni az adatokat a flash memóriából. Hozz létre egy új, `flash_stream.h` nevű fájlt a(z) `src` mappában, és add hozzá a következő kódot:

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

    Ez deklarálja a(z) `FlashStream` osztályt, amely az Arduino `Stream` osztályból származik. Ez egy absztrakt osztály – a leszármazott osztályoknak néhány metódust meg kell valósítaniuk ahhoz, hogy példányosíthatók legyenek, ezeket a metódusokat pedig ez az osztály definiálja.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Add hozzá a következő mezőket a(z) `private` részhez:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Ez meghatároz egy ideiglenes puffert a flash memóriából beolvasott adatok tárolására, valamint mezőket a pufferből való beolvasás aktuális pozíciójának, a flash memóriából beolvasandó aktuális címnek és a flash memóriaeszköznek a tárolására.

1. A(z) `private` részhez add hozzá a következő metódust:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Ez a kód a flash memóriából, az aktuális címen olvas be adatokat, és egy pufferben tárolja őket. Ezután növeli a címet, így a következő hívás a memória következő blokkját olvassa be. A puffer mérete a(z) `HTTPClient` által egy alkalommal a REST API-nak küldhető legnagyobb adatblokk méretén alapul.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Az osztály `public` részéhez adj hozzá egy konstruktort:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Ez a konstruktor úgy állítja be az összes mezőt, hogy a flash memóriablokk elejétől induljon az olvasás, majd betölti az első adatblokkot a pufferbe.

1. Valósítsd meg a(z) `write` metódust. Ez a stream csak adatot olvas, ezért ez a metódus nem végez semmit, és 0-t ad vissza:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Valósítsd meg a(z) `peek` metódust. Ez visszaadja az adatot az aktuális pozíción, anélkül hogy előreléptetné a streamet. A(z) `peek` többszöri meghívása mindig ugyanazt az adatot adja vissza, amíg nem olvasol adatot a streamből.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Valósítsd meg a(z) `available` függvényt. Ez visszaadja, hány bájt olvasható a streamből, vagy -1-et, ha a stream véget ért. Ennél az osztálynál a rendelkezésre álló adatok mennyisége legfeljebb a HTTPClient darabmérete lehet. Amikor ezt a streamet a HTTP-kliens használja, meghívja ezt a függvényt, hogy megtudja, mennyi adat áll rendelkezésre, majd ennyi adatot kér a REST API-nak való elküldéshez. Nem szeretnénk, hogy bármelyik adatblokk nagyobb legyen a HTTP-kliens darabméreténél, ezért ha ennél több adat áll rendelkezésre, a darabméretet adja vissza. Ha kevesebb, akkor a rendelkezésre álló mennyiséget. Miután az összes adat továbbítódott, -1-et ad vissza.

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

1. Valósítsd meg a(z) `read` metódust, amely visszaadja a puffer következő bájtját, és növeli a pozíciót. Ha a pozíció túllépi a puffer méretét, feltölti a puffert a flash memória következő blokkjával, és alaphelyzetbe állítja a pozíciót.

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

1. A(z) `speech_to_text.h` fejlécfájlban adj hozzá egy include direktívát ehhez az új fejlécfájlhoz:

    ```cpp
    #include "flash_stream.h"
    ```

### Feladat – beszéd szöveggé alakítása

1. A beszéd úgy alakítható szöveggé, hogy hangot küldesz a Speech Service-nek egy REST API-n keresztül. Ennek a REST API-nak más a tanúsítványa, mint a tokenkibocsátó szolgáltatásé, ezért add hozzá a következő kódot a(z) `config.h` fejlécfájlhoz ennek a tanúsítványnak a definiálásához:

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

1. Adj hozzá egy konstans értéket ehhez a fájlhoz, amely a beszéd URL-címét tartalmazza a hely megadása nélkül. Ezt később a hellyel és a nyelvvel kombinálva állítható össze a teljes URL-cím.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. A(z) `speech_to_text.h` fejlécfájlban, a(z) `private` részében, a(z) `SpeechToText` osztályban definiálj egy mezőt a beszédtanúsítványt használó Wi-Fi-kliens számára:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. A(z) `init` metódusban állítsd be a tanúsítványt ezen a Wi-Fi-kliensen:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Add hozzá a következő kódot a(z) `public` részéhez, a(z) `SpeechToText` osztályban egy, a beszéd szöveggé alakítására szolgáló metódus definiálásához:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Add hozzá a következő kódot ehhez a metódushoz egy olyan HTTP-kliens létrehozásához, amely a beszédtanúsítvánnyal konfigurált Wi-Fi-klienst használja, valamint a hellyel és a nyelvvel kiegészített beszéd-URL-címet:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. A kapcsolathoz néhány fejlécet is be kell állítani:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Ez beállítja a hitelesítéshez szükséges fejléceket a hozzáférési token használatával, a hangformátumot a mintavételi frekvencia alapján, továbbá azt is, hogy a kliens JSON-ként várja az eredményt.

1. Ezután add hozzá a következő kódot a REST API-hívás végrehajtásához:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Ez létrehoz egy `FlashStream` objektumot, és ezzel továbbítja az adatokat a REST API-nak.

1. Ez alá add hozzá a következő kódot:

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

    Ez a kód ellenőrzi a válaszkódot.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Add hozzá a következő kódot a metódus végéhez a HTTP-kliens bezárásához és a szöveg visszaadásához:

    ```cpp
    httpClient.end();

    return text;
    ```

1. A(z) `main.cpp` hívásban hívd meg ezt az új `convertSpeechToText` metódust a(z) `processAudio` függvényben, majd írd ki a beszédet a soros monitorra:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Fordítsd le a kódot, töltsd fel a Wio Terminalra, és teszteld a soros monitoron keresztül. Amint meglátod a(z) `Ready` szöveget a soros monitoron, nyomd meg a C gombot, (azt, amelyik a bal oldalon, a főkapcsolóhoz legközelebb található,)és beszélj. A készülék 4 másodpercnyi hangot rögzít, majd szöveggé alakítja.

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

> 💁 Ezt a kódot itt találod: [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) mappa.

😀 Sikeresen elkészítetted a beszédet szöveggé alakító programot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->