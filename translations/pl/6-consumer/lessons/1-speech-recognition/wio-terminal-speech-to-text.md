# Mowa na tekst — Wio Terminal

W tej części lekcji napiszesz kod, który za pomocą usługi rozpoznawania mowy przekształci mowę z nagranego dźwięku na tekst.

## Wysyłanie dźwięku do usługi rozpoznawania mowy

Dźwięk można wysłać do usługi rozpoznawania mowy za pomocą interfejsu REST API. Aby skorzystać z tej usługi, najpierw trzeba uzyskać token dostępu, a następnie użyć go do uzyskania dostępu do REST API. Tokeny dostępu wygasają po 10 minutach, dlatego kod powinien regularnie pobierać nowe, aby były zawsze aktualne.

### Zadanie — uzyskanie tokenu dostępu

1. Otwórz `smart-timer` projekt, jeśli nie jest już otwarty.

1. Dodaj następujące zależności bibliotek do pliku `platformio.ini` aby uzyskać dostęp do Wi-Fi i obsługiwać JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Dodaj następujący kod do pliku `config.h` nagłówkowego:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Zastąp `<SSID>` oraz `<PASSWORD>` odpowiednimi wartościami dla swojej sieci Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Podobnie jak w przypadku łączenia się z Custom Vision, do połączenia z usługą wydającą tokeny trzeba użyć połączenia HTTPS. Na końcu `config.h`, dodaj następujący kod:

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

    To ten sam certyfikat, którego użyto podczas łączenia się z Custom Vision.

1. Dodaj dyrektywy include dla pliku nagłówkowego Wi-Fi i pliku nagłówkowego konfiguracji na początku pliku `main.cpp` :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Dodaj kod łączący się z Wi-Fi w pliku `main.cpp` powyżej funkcji `setup` :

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

1. Wywołaj tę funkcję z funkcji `setup` po nawiązaniu połączenia szeregowego:

    ```cpp
    connectWiFi();
    ```

1. Utwórz nowy plik nagłówkowy w folderze `src` o nazwie `speech_to_text.h`. Dodaj do tego pliku nagłówkowego następujący kod:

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

    Zawiera on niezbędne pliki nagłówkowe do połączenia HTTP, konfiguracji i plik `mic.h` nagłówkowy, a także definiuje klasę o nazwie `SpeechToText`, po czym deklaruje jej instancję, której można użyć później.

1. Dodaj następujące 2 pola do sekcji `private` tej klasy:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Pole `_token_client` to klient Wi-Fi korzystający z HTTPS, który będzie używany do pobierania tokenu dostępu. Token zostanie następnie zapisany w `_access_token`.

1. Dodaj następującą metodę do sekcji `private` :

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

    Ten kod tworzy adres URL interfejsu API usługi wydającej token, używając lokalizacji zasobu usługi rozpoznawania mowy. Następnie tworzy obiekt `HTTPClient` do wykonania żądania internetowego i konfiguruje go tak, aby korzystał z klienta Wi-Fi skonfigurowanego z certyfikatem punktu końcowego tokenu. Ustawia klucz API jako nagłówek żądania. Następnie wysyła żądanie POST, aby pobrać certyfikat, ponawiając próbę w razie błędów. Na koniec zwraca token dostępu.

1. Do sekcji `public` dodaj metodę pobierającą token dostępu. Będzie ona potrzebna w kolejnych lekcjach do przekształcania tekstu na mowę.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Do sekcji `public` dodaj metodę `init` konfigurującą klienta tokenu:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Ta metoda ustawia certyfikat klienta Wi-Fi, a następnie pobiera token dostępu.

1. W pliku `main.cpp`dodaj ten nowy plik nagłówkowy do dyrektyw include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Zainicjuj klasę `SpeechToText` na końcu funkcji `setup` , po wywołaniu `mic.init` , ale przed zapisaniem `Ready` w monitorze portu szeregowego:

    ```cpp
    speechToText.init();
    ```

### Zadanie — odczyt dźwięku z pamięci flash

1. We wcześniejszej części tej lekcji dźwięk został zapisany w pamięci flash. Trzeba go wysłać do interfejsu REST API Speech Services, dlatego należy odczytać go z pamięci flash. Nie można załadować go do bufora w pamięci, ponieważ byłby zbyt duży. Klasa `HTTPClient` wykonująca wywołania REST może przesyłać dane strumieniowo za pomocą strumienia Arduino — klasy, która może ładować dane w małych fragmentach i wysyłać je pojedynczo w ramach żądania. Każde wywołanie metody `read` na strumieniu zwraca kolejny blok danych. Można utworzyć strumień Arduino, który odczytuje dane z pamięci flash. Utwórz nowy plik o nazwie `flash_stream.h` w folderze `src` i dodaj do niego następujący kod:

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

    Ten kod deklaruje klasę `FlashStream` , pochodną klasy Arduino `Stream` . Jest to klasa abstrakcyjna — zanim będzie można utworzyć jej instancję, klasy pochodne muszą zaimplementować kilka metod, które zdefiniowano w tej klasie.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Dodaj następujące pola do sekcji `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Definiuje to tymczasowy bufor do przechowywania danych odczytanych z pamięci flash, a także pola przechowujące bieżącą pozycję odczytu w buforze, bieżący adres odczytu w pamięci flash oraz urządzenie pamięci flash.

1. W sekcji `private` dodaj następującą metodę:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Ten kod odczytuje dane z pamięci flash pod bieżącym adresem i zapisuje je w buforze. Następnie zwiększa adres, aby kolejne wywołanie odczytało następny blok pamięci. Rozmiar bufora zależy od największego fragmentu, jaki `HTTPClient` wyśle jednorazowo do interfejsu REST API.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. W sekcji `public` tej klasy dodaj konstruktor:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Ten konstruktor inicjuje wszystkie pola tak, aby odczyt rozpoczynał się od początku bloku pamięci flash, i ładuje pierwszy fragment danych do bufora.

1. Zaimplementuj metodę `write` . Ten strumień będzie służył wyłącznie do odczytu danych, więc ta metoda może nic nie robić i zwracać 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Zaimplementuj metodę `peek` . Zwraca ona dane z bieżącej pozycji, nie przesuwając strumienia. Wielokrotne wywołanie metody `peek` zawsze zwróci te same dane, o ile ze strumienia nie zostaną odczytane żadne dane.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Zaimplementuj funkcję `available` . Zwraca ona liczbę bajtów, które można odczytać ze strumienia, lub -1, jeśli strumień został wyczerpany. W przypadku tej klasy maksymalna dostępna ilość danych nie przekroczy rozmiaru fragmentu HTTPClient. Gdy ten strumień jest używany w kliencie HTTP, klient wywołuje tę funkcję, aby sprawdzić, ile danych jest dostępnych, a następnie żąda takiej ilości danych do wysłania do interfejsu REST API. Nie chcemy, aby rozmiar któregokolwiek fragmentu przekraczał rozmiar fragmentu klienta HTTP, więc jeśli dostępnych jest więcej danych, zwracany jest rozmiar fragmentu. Jeśli dostępnych jest ich mniej, zwracana jest dostępna ilość. Po przesłaniu wszystkich danych zwracana jest wartość -1.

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

1. Zaimplementuj metodę `read` , aby zwracała kolejny bajt z bufora i zwiększała pozycję. Jeśli pozycja przekracza rozmiar bufora, metoda wypełnia bufor następnym blokiem z pamięci flash i zeruje pozycję.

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

1. W pliku `speech_to_text.h` nagłówkowym dodaj dyrektywę include dla tego nowego pliku nagłówkowego:

    ```cpp
    #include "flash_stream.h"
    ```

### Zadanie — przekształcanie mowy na tekst

1. Mowę można przekształcić na tekst, wysyłając dźwięk do usługi Speech za pośrednictwem interfejsu REST API. To REST API używa innego certyfikatu niż usługa wydająca tokeny, dlatego dodaj następujący kod do pliku `config.h` nagłówkowego, aby zdefiniować ten certyfikat:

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

1. Dodaj do tego pliku stałą zawierającą adres URL usługi rozpoznawania mowy bez lokalizacji. Później zostanie on połączony z lokalizacją i językiem, aby utworzyć pełny adres URL.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. W pliku `speech_to_text.h` nagłówkowym, w sekcji `private` klasy `SpeechToText` zdefiniuj pole dla klienta Wi-Fi korzystającego z certyfikatu usługi rozpoznawania mowy:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. W metodzie `init` ustaw certyfikat tego klienta Wi-Fi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Dodaj następujący kod do sekcji `public` klasy `SpeechToText` , aby zdefiniować metodę przekształcającą mowę na tekst:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Dodaj następujący kod do tej metody, aby utworzyć klienta HTTP korzystającego z klienta Wi-Fi skonfigurowanego z certyfikatem usługi rozpoznawania mowy oraz z adresem URL tej usługi uzupełnionym o lokalizację i język:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. W połączeniu trzeba ustawić niektóre nagłówki:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Ten kod ustawia nagłówki dotyczące autoryzacji za pomocą tokenu dostępu i formatu dźwięku określonego przez częstotliwość próbkowania, a także informuje, że klient oczekuje wyniku w formacie JSON.

1. Następnie dodaj poniższy kod, aby wykonać wywołanie REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Ten kod tworzy obiekt `FlashStream` i używa go do strumieniowego przesyłania danych do interfejsu REST API.

1. Poniżej dodaj następujący kod:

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

    Ten kod sprawdza kod odpowiedzi.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Dodaj następujący kod na końcu tej metody, aby zamknąć klienta HTTP i zwrócić tekst:

    ```cpp
    httpClient.end();

    return text;
    ```

1. W pliku `main.cpp` wywołaj tę nową metodę `convertSpeechToText` w funkcji `processAudio` , a następnie wyświetl rozpoznaną mowę w monitorze portu szeregowego:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Skompiluj ten kod, wgraj go do urządzenia Wio Terminal i przetestuj go za pomocą monitora portu szeregowego. Gdy zobaczysz `Ready` w monitorze portu szeregowego, naciśnij przycisk C (ten po lewej stronie, najbliżej przełącznika zasilania)i zacznij mówić. Zostaną nagrane 4 sekundy dźwięku, a następnie dźwięk zostanie przekształcony na tekst.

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

> 💁 Ten kod znajdziesz w folderze [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Program przekształcający mowę na tekst działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->