# Speech-to-Text – Wio Terminal

In diesem Teil der Lektion schreiben Sie Code, um Sprache in der aufgenommenen Audiodatei mithilfe des Speech Service in Text umzuwandeln.

## Audio an den Speech Service senden

Das Audio kann mithilfe der REST-API an den Speech Service gesendet werden. Um den Speech Service zu verwenden, müssen Sie zuerst ein Zugriffstoken anfordern und dieses Token dann für den Zugriff auf die REST-API verwenden. Diese Zugriffstoken laufen nach 10 Minuten ab. Daher sollte Ihr Code regelmäßig neue Token anfordern, damit sie immer aktuell sind.

### Aufgabe – Zugriffstoken abrufen

1. Öffnen Sie das `smart-timer` Projekt, falls es nicht bereits geöffnet ist.

1. Fügen Sie die folgenden Bibliotheksabhängigkeiten zur `platformio.ini` Datei hinzu, um auf WiFi zuzugreifen und JSON zu verarbeiten:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Fügen Sie den folgenden Code zur `config.h` Headerdatei hinzu:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Ersetzen Sie `<SSID>` und `<PASSWORD>` durch die passenden Werte für Ihr WiFi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Wie beim Verbinden mit Custom Vision müssen Sie eine HTTPS-Verbindung verwenden, um eine Verbindung zum Token-Aussteller herzustellen. Fügen Sie am Ende von `config.h`, den folgenden Code hinzu:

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

    Dies ist dasselbe Zertifikat, das Sie beim Verbinden mit Custom Vision verwendet haben.

1. Fügen Sie am Anfang der `main.cpp` Datei einen Include für die WiFi-Headerdatei und die Konfigurationsheaderdatei hinzu:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Fügen Sie in `main.cpp` oberhalb der `setup` Funktion Code zum Verbinden mit WiFi hinzu:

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

1. Rufen Sie diese Funktion aus der `setup` Funktion auf, nachdem die serielle Verbindung hergestellt wurde:

    ```cpp
    connectWiFi();
    ```

1. Erstellen Sie eine neue Headerdatei im `src` Ordner mit dem Namen `speech_to_text.h`. Fügen Sie dieser Headerdatei den folgenden Code hinzu:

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

    Damit werden einige erforderliche Headerdateien für eine HTTP-Verbindung, die Konfiguration und die `mic.h` Headerdatei eingebunden und eine Klasse namens `SpeechToText`definiert. Anschließend wird eine Instanz dieser Klasse deklariert, die später verwendet werden kann.

1. Fügen Sie die folgenden zwei Felder zum `private` Abschnitt dieser Klasse hinzu:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Der `_token_client` ist ein WiFi-Client, der HTTPS verwendet und zum Abrufen des Zugriffstokens dient. Dieses Token wird dann in `_access_token`.

1. Fügen Sie dem `private` Abschnitt die folgende Methode hinzu:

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

    Dieser Code erstellt mithilfe des Speicherorts der Speech-Ressource die URL für die Token-Aussteller-API. Anschließend wird ein `HTTPClient` erstellt, um die Webanforderung auszuführen. Dabei wird der WiFi-Client verwendet, der mit dem Zertifikat für die Token-Endpunkte konfiguriert ist. Der API-Schlüssel wird als Header für den Aufruf festgelegt. Anschließend wird eine POST-Anfrage zum Abrufen des Zertifikats gesendet; bei Fehlern wird die Anfrage wiederholt. Schließlich wird das Zugriffstoken zurückgegeben.

1. Fügen Sie dem `public` Abschnitt eine Methode zum Abrufen des Zugriffstokens hinzu. Diese wird in späteren Lektionen benötigt, um Text in Sprache umzuwandeln.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Fügen Sie dem `public` Abschnitt eine `init` Methode hinzu, die den Token-Client einrichtet:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Damit wird das Zertifikat für den WiFi-Client festgelegt und anschließend das Zugriffstoken abgerufen.

1. Fügen Sie in `main.cpp`diese neue Headerdatei zu den Include-Direktiven hinzu:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Initialisieren Sie die `SpeechToText` Klasse am Ende der `setup` Funktion, nach dem `mic.init` Aufruf, aber bevor `Ready` an den seriellen Monitor ausgegeben wird:

    ```cpp
    speechToText.init();
    ```

### Aufgabe – Audio aus dem Flash-Speicher lesen

1. In einem früheren Teil dieser Lektion wurde Audio im Flash-Speicher aufgezeichnet. Dieses Audio muss an die REST-API der Speech Services gesendet und daher aus dem Flash-Speicher gelesen werden. Es kann nicht in einen Arbeitsspeicherpuffer geladen werden, da es dafür zu groß wäre. Die `HTTPClient` Klasse, die REST-Aufrufe ausführt, kann Daten mithilfe eines Arduino Stream streamen – einer Klasse, die Daten in kleinen Blöcken laden und die Blöcke nacheinander als Teil der Anfrage senden kann. Jedes Mal, wenn Sie `read` für einen Stream aufrufen, gibt dieser den nächsten Datenblock zurück. Es kann ein Arduino Stream erstellt werden, der aus dem Flash-Speicher liest. Erstellen Sie eine neue Datei namens `flash_stream.h` im `src` Ordner und fügen Sie den folgenden Code hinzu:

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

    Damit wird die `FlashStream` Klasse deklariert, die von der Arduino- `Stream` Klasse abgeleitet ist. Dies ist eine abstrakte Klasse – abgeleitete Klassen müssen einige Methoden implementieren, bevor die Klasse instanziiert werden kann. Diese Methoden werden in dieser Klasse definiert.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Fügen Sie dem `private` Abschnitt die folgenden Felder hinzu:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Damit wird ein temporärer Puffer zum Speichern der aus dem Flash-Speicher gelesenen Daten definiert. Außerdem werden Felder für die aktuelle Leseposition im Puffer, die aktuelle Adresse zum Lesen aus dem Flash-Speicher und das Flash-Speichergerät definiert.

1. Fügen Sie im `private` Abschnitt die folgende Methode hinzu:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Dieser Code liest an der aktuellen Adresse aus dem Flash-Speicher und speichert die Daten in einem Puffer. Anschließend wird die Adresse erhöht, sodass beim nächsten Aufruf der nächste Speicherblock gelesen wird. Die Puffergröße richtet sich nach dem größten Datenblock, den der `HTTPClient` auf einmal an die REST-API sendet.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Fügen Sie im `public` Abschnitt dieser Klasse einen Konstruktor hinzu:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Dieser Konstruktor richtet alle Felder so ein, dass das Lesen am Anfang des Flash-Speicherblocks beginnt, und lädt den ersten Datenblock in den Puffer.

1. Implementieren Sie die `write` Methode. Dieser Stream liest nur Daten; diese Methode kann daher nichts tun und 0 zurückgeben:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implementieren Sie die `peek` Methode. Sie gibt die Daten an der aktuellen Position zurück, ohne den Stream weiterzuschalten. Wenn `peek` mehrmals aufgerufen wird, werden immer dieselben Daten zurückgegeben, solange keine Daten aus dem Stream gelesen werden.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implementieren Sie die `available` Funktion. Sie gibt zurück, wie viele Bytes aus dem Stream gelesen werden können, oder -1, wenn der Stream vollständig ist. Für diese Klasse ist die maximal verfügbare Menge höchstens so groß wie die Blockgröße von HTTPClient. Wenn dieser Stream im HTTP-Client verwendet wird, ruft dieser die Funktion auf, um zu ermitteln, wie viele Daten verfügbar sind, und fordert dann diese Datenmenge zum Senden an die REST-API an. Jeder Block soll nicht größer als die Blockgröße des HTTP-Clients sein. Ist mehr als diese Menge verfügbar, wird die Blockgröße zurückgegeben. Ist weniger verfügbar, wird die verfügbare Menge zurückgegeben. Sobald alle Daten gestreamt wurden, wird -1 zurückgegeben.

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

1. Implementieren Sie die `read` Methode, um das nächste Byte aus dem Puffer zurückzugeben und die Position zu erhöhen. Wenn die Position die Puffergröße überschreitet, wird der Puffer mit dem nächsten Block aus dem Flash-Speicher gefüllt und die Position zurückgesetzt.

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

1. Fügen Sie in der `speech_to_text.h` Headerdatei eine Include-Direktive für diese neue Headerdatei hinzu:

    ```cpp
    #include "flash_stream.h"
    ```

### Aufgabe – Sprache in Text umwandeln

1. Die Sprache kann in Text umgewandelt werden, indem das Audio über eine REST-API an den Speech Service gesendet wird. Für diese REST-API wird ein anderes Zertifikat als für den Token-Aussteller verwendet. Fügen Sie daher den folgenden Code zur `config.h` Headerdatei hinzu, um dieses Zertifikat zu definieren:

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

1. Fügen Sie dieser Datei eine Konstante für die Speech-URL ohne den Speicherort hinzu. Diese wird später mit dem Speicherort und der Sprache kombiniert, um die vollständige URL zu erhalten.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Definieren Sie in der `speech_to_text.h` Headerdatei im `private` Abschnitt der `SpeechToText` Klasse ein Feld für einen WiFi-Client, der das Speech-Zertifikat verwendet:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Legen Sie in der `init` Methode das Zertifikat für diesen WiFi-Client fest:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Fügen Sie den folgenden Code zum `public` Abschnitt der `SpeechToText` Klasse hinzu, um eine Methode zur Umwandlung von Sprache in Text zu definieren:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Fügen Sie dieser Methode den folgenden Code hinzu, um einen HTTP-Client zu erstellen, der den mit dem Speech-Zertifikat konfigurierten WiFi-Client und die Speech-URL mit festgelegtem Speicherort und Sprache verwendet:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Für die Verbindung müssen einige Header festgelegt werden:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Damit werden Header für die Autorisierung mithilfe des Zugriffstokens und das Audioformat mithilfe der Abtastrate festgelegt. Außerdem wird angegeben, dass der Client das Ergebnis als JSON erwartet.

1. Fügen Sie anschließend den folgenden Code hinzu, um den REST-API-Aufruf auszuführen:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Damit wird ein `FlashStream` erstellt und zum Streamen von Daten an die REST-API verwendet.

1. Fügen Sie darunter den folgenden Code hinzu:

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

    Dieser Code überprüft den Antwortcode.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Fügen Sie am Ende dieser Methode den folgenden Code hinzu, um den HTTP-Client zu schließen und den Text zurückzugeben:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Rufen Sie in `main.cpp` diese neue `convertSpeechToText` Methode in der `processAudio` Funktion auf und geben Sie anschließend die erkannte Sprache im seriellen Monitor aus:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Erstellen Sie diesen Code, laden Sie ihn auf Ihr Wio Terminal hoch und testen Sie ihn im seriellen Monitor. Sobald `Ready` im seriellen Monitor angezeigt wird, drücken Sie die C-Taste (die Taste auf der linken Seite, am nächsten beim Netzschalter)und sprechen Sie. Es werden 4 Sekunden Audio aufgenommen und anschließend in Text umgewandelt.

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

> 💁 Diesen Code finden Sie im Ordner [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Ihr Speech-to-Text-Programm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->