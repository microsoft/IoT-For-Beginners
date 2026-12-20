# Conversion de la parole en texte - Wio Terminal

Dans cette partie de la leçon, vous allez écrire du code pour convertir en texte la parole contenue dans l’audio capturé à l’aide du service vocal.

## Envoyer l’audio au service vocal

L’audio peut être envoyé au service vocal à l’aide de l’API REST. Pour utiliser le service vocal, vous devez d’abord demander un jeton d’accès, puis utiliser ce jeton pour accéder à l’API REST. Ces jetons d’accès expirent au bout de 10 minutes ; votre code doit donc les demander régulièrement pour qu’ils soient toujours à jour.

### Tâche - obtenir un jeton d’accès

1. Ouvrez le `smart-timer` projet s’il n’est pas déjà ouvert.

1. Ajoutez les dépendances de bibliothèque suivantes au `platformio.ini` fichier pour accéder au Wi-Fi et gérer le JSON :

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Ajoutez le code suivant au `config.h` fichier d’en-tête :

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Remplacez `<SSID>` et `<PASSWORD>` par les valeurs correspondant à votre Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Comme pour la connexion à Custom Vision, vous devez utiliser une connexion HTTPS pour vous connecter au service qui émet les jetons. À la fin de `config.h`, ajoutez le code suivant :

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

    Il s’agit du même certificat que celui utilisé pour la connexion à Custom Vision.

1. Ajoutez une directive d’inclusion pour le fichier d’en-tête WiFi et le fichier d’en-tête de configuration au début du `main.cpp` fichier :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Ajoutez le code de connexion au Wi-Fi dans `main.cpp` au-dessus de la `setup` fonction :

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

1. Appelez cette fonction depuis la `setup` fonction, une fois la connexion série établie :

    ```cpp
    connectWiFi();
    ```

1. Créez un nouveau fichier d’en-tête dans le `src` dossier et appelez-le `speech_to_text.h`. Dans ce fichier d’en-tête, ajoutez le code suivant :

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

    Cela inclut quelques fichiers d’en-tête nécessaires pour une connexion HTTP et la configuration, ainsi que le fichier d’en-tête `mic.h` , et définit une classe appelée `SpeechToText`, avant de déclarer une instance de cette classe qui pourra être utilisée ultérieurement.

1. Ajoutez les 2 champs suivants à la `private` section de cette classe :

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Le `_token_client` est un client WiFi qui utilise HTTPS et qui servira à obtenir le jeton d’accès. Ce jeton sera ensuite stocké dans `_access_token`.

1. Ajoutez la méthode suivante à la `private` section :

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

    Ce code construit l’URL de l’API d’émission de jetons à partir de l’emplacement de la ressource vocale. Il crée ensuite un `HTTPClient` pour effectuer la requête Web, en le configurant pour utiliser le client WiFi associé au certificat des points de terminaison des jetons. Il définit la clé API comme en-tête de la requête. Il envoie ensuite une requête POST pour obtenir le certificat, en réessayant en cas d’erreur. Enfin, le jeton d’accès est renvoyé.

1. Dans la `public` section, ajoutez une méthode pour obtenir le jeton d’accès. Elle sera nécessaire dans les prochaines leçons pour convertir du texte en parole.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Dans la `public` section, ajoutez une méthode `init` qui configure le client de jetons :

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Cette méthode définit le certificat sur le client WiFi, puis obtient le jeton d’accès.

1. Dans `main.cpp`, ajoutez ce nouveau fichier d’en-tête aux directives d’inclusion :

    ```cpp
    #include "speech_to_text.h"
    ```

1. Initialisez la classe `SpeechToText` à la fin de la fonction `setup` , après l’appel à `mic.init` mais avant que `Ready` soit écrit sur le moniteur série :

    ```cpp
    speechToText.init();
    ```

### Tâche - lire l’audio depuis la mémoire flash

1. Dans une partie précédente de cette leçon, l’audio a été enregistré dans la mémoire flash. Cet audio doit être envoyé à l’API REST Speech Services ; il faut donc le lire depuis la mémoire flash. Il ne peut pas être chargé dans un tampon en mémoire, car il serait trop volumineux. La classe `HTTPClient` qui effectue les appels REST peut diffuser des données à l’aide d’un flux Arduino, une classe qui peut charger des données par petits blocs et envoyer ces blocs un par un dans le cadre de la requête. Chaque fois que vous appelez `read` sur un flux, le bloc de données suivant est renvoyé. Il est possible de créer un flux Arduino qui lit les données depuis la mémoire flash. Créez un nouveau fichier appelé `flash_stream.h` dans le `src` dossier, puis ajoutez-y le code suivant :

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

    Cela déclare la classe `FlashStream` , qui hérite de la classe Arduino `Stream` . Il s’agit d’une classe abstraite : les classes dérivées doivent implémenter quelques méthodes avant de pouvoir être instanciées, et ces méthodes sont définies dans cette classe.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Ajoutez les champs suivants à la `private` section :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Cela définit un tampon temporaire pour stocker les données lues depuis la mémoire flash, ainsi que des champs pour stocker la position actuelle lors de la lecture du tampon, l’adresse actuelle de lecture dans la mémoire flash et le périphérique de mémoire flash.

1. Dans la `private` section, ajoutez la méthode suivante :

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Ce code lit les données dans la mémoire flash à l’adresse actuelle et les stocke dans un tampon. Il incrémente ensuite l’adresse afin que l’appel suivant lise le bloc de mémoire suivant. La taille du tampon est déterminée par la taille maximale des blocs que le `HTTPClient` enverra à l’API REST en une seule fois.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Dans la `public` section de cette classe, ajoutez un constructeur :

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Ce constructeur configure tous les champs pour commencer la lecture au début du bloc de mémoire flash, puis charge le premier bloc de données dans le tampon.

1. Implémentez la méthode `write` . Ce flux ne lira que des données ; cette méthode peut donc ne rien faire et renvoyer 0 :

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Implémentez la méthode `peek` . Elle renvoie les données à la position actuelle sans faire avancer le flux. Plusieurs appels à `peek` renverront toujours les mêmes données, tant qu’aucune donnée n’est lue depuis le flux.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Implémentez la fonction `available` . Elle renvoie le nombre d’octets lisibles dans le flux, ou -1 si le flux est terminé. Pour cette classe, le nombre maximal d’octets disponibles ne dépassera pas la taille des blocs de HTTPClient. Lorsque ce flux est utilisé dans le client HTTP, celui-ci appelle cette fonction pour connaître la quantité de données disponible, puis demande cette quantité pour l’envoyer à l’API REST. Nous ne voulons pas que chaque bloc dépasse la taille des blocs du client HTTP ; si une quantité supérieure est disponible, la taille des blocs est renvoyée. Sinon, la quantité disponible est renvoyée. Une fois toutes les données diffusées, -1 est renvoyé.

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

1. Implémentez la méthode `read` pour renvoyer l’octet suivant du tampon et incrémenter la position. Si la position dépasse la taille du tampon, celui-ci est rempli avec le bloc suivant de la mémoire flash et la position est réinitialisée.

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

1. Dans le fichier d’en-tête `speech_to_text.h` , ajoutez une directive d’inclusion pour ce nouveau fichier d’en-tête :

    ```cpp
    #include "flash_stream.h"
    ```

### Tâche - convertir la parole en texte

1. La parole peut être convertie en texte en envoyant l’audio au service vocal via une API REST. Cette API REST utilise un certificat différent de celui du service d’émission de jetons ; ajoutez donc le code suivant au fichier d’en-tête `config.h` pour définir ce certificat :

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

1. Ajoutez à ce fichier une constante correspondant à l’URL vocale sans l’emplacement. Elle sera combinée ultérieurement à l’emplacement et à la langue pour obtenir l’URL complète.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Dans le fichier d’en-tête `speech_to_text.h` , dans la `private` section de la classe `SpeechToText` , définissez un champ pour un client WiFi utilisant le certificat vocal :

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Dans la `init` méthode, définissez le certificat sur ce client WiFi :

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Ajoutez le code suivant à la `public` section de la classe `SpeechToText` pour définir une méthode qui convertit la parole en texte :

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Ajoutez le code suivant à cette méthode pour créer un client HTTP utilisant le client WiFi configuré avec le certificat vocal et l’URL vocale définie avec l’emplacement et la langue :

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Certains en-têtes doivent être définis pour la connexion :

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Cela définit les en-têtes d’autorisation à l’aide du jeton d’accès, le format audio à l’aide de la fréquence d’échantillonnage et indique que le client attend un résultat au format JSON.

1. Ajoutez ensuite le code suivant pour effectuer l’appel à l’API REST :

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Cela crée un `FlashStream` et l’utilise pour diffuser les données vers l’API REST.

1. Ajoutez le code suivant en dessous :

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

    Ce code vérifie le code de réponse.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Ajoutez le code suivant à la fin de cette méthode pour fermer le client HTTP et renvoyer le texte :

    ```cpp
    httpClient.end();

    return text;
    ```

1. Dans `main.cpp` , appelez cette nouvelle méthode `convertSpeechToText` dans la fonction `processAudio` , puis affichez la parole sur le moniteur série :

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Compilez ce code, téléversez-le sur votre Wio Terminal et testez-le à l’aide du moniteur série. Lorsque vous voyez `Ready` sur le moniteur série, appuyez sur le bouton C (celui de gauche, le plus proche de l’interrupteur d’alimentation), puis parlez. 4 secondes d’audio seront capturées, puis converties en texte.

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

> 💁 Vous trouverez ce code dans le dossier [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Votre programme de conversion de la parole en texte a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->