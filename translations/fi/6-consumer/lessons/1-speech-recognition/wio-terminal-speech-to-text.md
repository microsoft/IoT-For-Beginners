# Puhe tekstiksi – Wio Terminal

Tässä oppitunnin osassa kirjoitat koodia, jolla tallennetun äänen puhe muunnetaan tekstiksi puhepalvelun avulla.

## Lähetä ääni puhepalveluun

Ääni voidaan lähettää puhepalveluun REST-rajapinnan avulla. Puhepalvelun käyttöä varten sinun on ensin pyydettävä käyttöoikeustunnus ja käytettävä sitä sitten REST-rajapinnan käyttämiseen. Nämä käyttöoikeustunnukset vanhenevat 10 minuutin kuluttua, joten koodisi tulisi pyytää ne säännöllisesti, jotta ne pysyvät aina ajan tasalla.

### Tehtävä – hanki käyttöoikeustunnus

1. Avaa `smart-timer` projekti, jos se ei ole jo avoinna.

1. Lisää seuraavat kirjastoriippuvuudet `platformio.ini` tiedostoon, jotta voit käyttää WiFiä ja käsitellä JSON-tietoja:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Lisää seuraava koodi `config.h` otsikkotiedostoon:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Korvaa `<SSID>` ja `<PASSWORD>` WiFi-yhteytesi vastaavilla arvoilla.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Kuten yhdistettäessä Custom Visioniin, sinun on käytettävä HTTPS-yhteyttä muodostaaksesi yhteyden tunnuksen myöntävään palveluun. Lisää koodin loppuun `config.h`seuraava koodi:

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

    Tämä on sama varmenne, jota käytit muodostaessasi yhteyden Custom Visioniin.

1. Lisää WiFi-otsikkotiedoston ja määritysotsikkotiedoston sisällytykset tiedoston `main.cpp` alkuun:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Lisää WiFi-yhteyden muodostava koodi `main.cpp` -osioon `setup` funktion yläpuolelle:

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

1. Kutsu tätä funktiota `setup` funktiossa sen jälkeen, kun sarjayhteys on muodostettu:

    ```cpp
    connectWiFi();
    ```

1. Luo uusi otsikkotiedosto `src` kansioon nimellä `speech_to_text.h`. Lisää seuraava koodi tähän otsikkotiedostoon:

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

    Tämä sisältää joitakin HTTP-yhteyden ja määritysten edellyttämiä otsikkotiedostoja sekä `mic.h` otsikkotiedoston ja määrittelee luokan nimeltä `SpeechToText`, minkä jälkeen kyseisestä luokasta luodaan myöhemmin käytettävä instanssi.

1. Lisää seuraavat kaksi kenttää luokan `private` osioon:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    on `_token_client` HTTPS:ää käyttävä WiFi-asiakasohjelma, jota käytetään käyttöoikeustunnuksen hakemiseen. Tunnus tallennetaan tämän jälkeen muuttujaan `_access_token`.

1. Lisää seuraava metodi `private` osioon:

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

    Tämä koodi muodostaa tunnuksen myöntävän API:n URL-osoitteen puheresurssin sijainnin perusteella. Sen jälkeen se luo `HTTPClient` verkkoilmoituksen tekemistä varten ja määrittää sen käyttämään WiFi-asiakasohjelmaa, joka on määritetty tunnuksen päätepisteen varmenteella. Se asettaa API-avaimen kutsun otsakkeeksi. Sen jälkeen se lähettää POST-pyynnön varmenteen hakemiseksi ja yrittää uudelleen, jos virheitä ilmenee. Lopuksi se palauttaa käyttöoikeustunnuksen.

1. Lisää `public` osioon metodi käyttöoikeustunnuksen hakemista varten. Tätä tarvitaan myöhemmissä oppitunneissa tekstin muuntamiseen puheeksi.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Lisää `public` osioon `init` metodi, joka määrittää tunnusasiakasohjelman:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Tämä asettaa varmenteen WiFi-asiakasohjelmaan ja hakee sitten käyttöoikeustunnuksen.

1. Lisää tiedostossa `main.cpp`tämä uusi otsikkotiedosto sisällytysdirektiiveihin:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Alusta luokan `SpeechToText` instanssi `setup` funktion lopussa, `mic.init` kutsun jälkeen mutta ennen kuin `Ready` kirjoitetaan sarjamonitoriin:

    ```cpp
    speechToText.init();
    ```

### Tehtävä – lue ääni flash-muistista

1. Tämän oppitunnin aiemmassa osassa ääni tallennettiin flash-muistiin. Ääni on lähetettävä Speech Services -palvelun REST-rajapintaan, joten se on luettava flash-muistista. Sitä ei voi ladata muistiin puskuriin, koska se olisi liian suuri. REST-kutsuja tekevä `HTTPClient` luokka voi siirtää tietoja Arduino Streamin avulla. Se on luokka, joka voi ladata tietoja pieninä paloina ja lähettää palat yksi kerrallaan osana pyyntöä. Aina kun kutsut virran `read` metodia, se palauttaa seuraavan tietolohkon. Voit luoda Arduino-virran, joka lukee tietoja flash-muistista. Luo uusi tiedosto nimeltä `flash_stream.h` kansioon `src` ja lisää siihen seuraava koodi:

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

    Tämä määrittelee `FlashStream` luokan, joka periytyy Arduino `Stream` luokasta. Kyseessä on abstrakti luokka: siitä johdettujen luokkien on toteutettava muutamia metodeja, ennen kuin luokasta voidaan luoda instanssi. Nämä metodit määritellään tässä luokassa.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Lisää seuraavat kentät `private` osioon:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Tämä määrittelee väliaikaisen puskurin flash-muistista luettujen tietojen tallentamista varten sekä kentät, joihin tallennetaan puskurista luettaessa käytettävä nykyinen sijainti, flash-muistista luettava nykyinen osoite ja flash-muistilaite.

1. Lisää `private` osioon seuraava metodi:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Tämä koodi lukee tietoja flash-muistista nykyisestä osoitteesta ja tallentaa tiedot puskuriin. Sen jälkeen osoitetta kasvatetaan, jotta seuraava kutsu lukee seuraavan muistilohkon. Puskurin koko määräytyy suurimman tietopalan mukaan, jonka `HTTPClient` lähettää REST-rajapintaan kerralla.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Lisää tämän luokan `public` osioon konstruktori:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Tämä konstruktori määrittää kaikki kentät niin, että lukeminen alkaa flash-muistilohkon alusta, ja lataa ensimmäisen tietopalan puskuriin.

1. Toteuta `write` metodi. Tämä virta lukee vain tietoja, joten metodi ei tee mitään ja palauttaa arvon 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Toteuta `peek` metodi. Se palauttaa nykyisessä sijainnissa olevan tiedon siirtämättä virran sijaintia. Metodin `peek` toistuva kutsuminen palauttaa aina samat tiedot, kunhan virrasta ei lueta mitään.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Toteuta `available` funktio. Se palauttaa, kuinka monta tavua virrasta voidaan lukea, tai arvon -1, jos virta on valmis. Tässä luokassa enimmäismäärä ei voi olla suurempi kuin HTTPClientin tietopalakoko. Kun virtaa käytetään HTTP-asiakasohjelmassa, se kutsuu tätä funktiota tarkistaakseen, kuinka paljon tietoa on saatavilla, ja pyytää sitten kyseisen määrän lähetettäväksi REST-rajapintaan. Emme halua, että yksittäinen tietopala ylittää HTTP-asiakasohjelman tietopalakoon, joten jos tietoa on tätä enemmän, palautetaan tietopalan koko. Jos tietoa on vähemmän, palautetaan saatavilla oleva määrä. Kun kaikki tiedot on siirretty, palautetaan -1.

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

1. Toteuta `read` metodi, joka palauttaa puskurin seuraavan tavun ja kasvattaa sijaintia. Jos sijainti ylittää puskurin koon, metodi täyttää puskurin seuraavalla flash-muistista luettavalla lohkolla ja nollaa sijainnin.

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

1. Lisää `speech_to_text.h` otsikkotiedostoon tämän uuden otsikkotiedoston sisällytysdirektiivi:

    ```cpp
    #include "flash_stream.h"
    ```

### Tehtävä – muunna puhe tekstiksi

1. Puhe voidaan muuntaa tekstiksi lähettämällä ääni puhepalveluun REST-rajapinnan kautta. Tällä REST-rajapinnalla on eri varmenne kuin tunnuksen myöntävällä palvelulla, joten lisää seuraava koodi `config.h` otsikkotiedostoon tämän varmenteen määrittelemiseksi:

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

1. Lisää tähän tiedostoon vakio, joka sisältää puhepalvelun URL-osoitteen ilman sijaintia. Sijainti ja kieli lisätään myöhemmin, jotta saadaan muodostettua koko URL-osoite.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Määrittele tiedoston `speech_to_text.h` otsikkotiedoston `private` osiossa `SpeechToText` luokkaan WiFi-asiakasohjelman kenttä, joka käyttää puhepalvelun varmennetta:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Aseta metodissa `init` varmenne tälle WiFi-asiakasohjelmalle:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Lisää seuraava koodi luokan `public` osioon `SpeechToText` puheen tekstiksi muuntavan metodin määrittelemiseksi:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Lisää tähän metodiin seuraava koodi, jolla luodaan HTTP-asiakasohjelma. Se käyttää puhepalvelun varmenteella määritettyä WiFi-asiakasohjelmaa sekä puhepalvelun URL-osoitetta, johon on asetettu sijainti ja kieli:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Yhteydelle on asetettava joitakin otsakkeita:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Tämä asettaa otsakkeet käyttöoikeustunnusta käyttävää todennusta ja näytteenottotaajuutta käyttävää äänimuotoa varten sekä määrittää, että asiakasohjelma odottaa tulosta JSON-muodossa.

1. Lisää tämän jälkeen seuraava koodi REST-rajapintakutsun tekemiseksi:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Tämä luo olion `FlashStream` ja käyttää sitä tietojen siirtämiseen REST-rajapintaan.

1. Lisää tämän alle seuraava koodi:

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

    Tämä koodi tarkistaa vastauskoodin.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Lisää tämän metodin loppuun seuraava koodi HTTP-asiakasohjelman sulkemista ja tekstin palauttamista varten:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Kutsu tiedostossa `main.cpp` tätä uutta `convertSpeechToText` metodia funktion `processAudio` sisällä ja tulosta sitten puhe sarjamonitoriin:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Rakenna tämä koodi, lataa se Wio Terminal -laitteeseesi ja testaa se sarjamonitorin avulla. Kun näet `Ready` sarjamonitorissa, paina C-painiketta (vasemmanpuoleista painiketta, joka on lähimpänä virtakytkintä)ja puhu. Ääntä tallennetaan 4 sekunnin ajan, minkä jälkeen se muunnetaan tekstiksi.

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

> 💁 Löydät tämän koodin kansiosta [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Puheen muuntaminen tekstiksi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->