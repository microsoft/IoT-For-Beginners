# Konuşmayı metne dönüştürme - Wio Terminal

Dersin bu bölümünde, yakalanan ses içindeki konuşmayı konuşma hizmetini kullanarak metne dönüştüren kodu yazacaksınız.

## Sesi konuşma hizmetine gönderme

Ses, REST API kullanılarak konuşma hizmetine gönderilebilir. Konuşma hizmetini kullanmak için önce bir erişim belirteci istemeniz, ardından REST API'ye erişmek için bu belirteci kullanmanız gerekir. Bu erişim belirteçlerinin süresi 10 dakika sonra dolar. Bu nedenle kodunuz, belirteçlerin her zaman güncel olmasını sağlamak için düzenli olarak yenilerini istemelidir.

### Görev - erişim belirteci alma

1. Açın `smart-timer` projesini, zaten açık değilse.

1. Aşağıdaki kitaplık bağımlılıklarını ekleyin: `platformio.ini` WiFi'ye erişmek ve JSON'u işlemek için dosya:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Aşağıdaki kodu ekleyin: `config.h` başlık dosyasına:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Değiştirin `<SSID>` ve `<PASSWORD>` WiFi'niz için uygun değerlerle.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Vision'a bağlanırken olduğu gibi, belirteç veren hizmete bağlanmak için HTTPS bağlantısı kullanmanız gerekir. Sonuna `config.h`şunu ekleyin:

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

    Bu, Custom Vision'a bağlanırken kullandığınız sertifikanın aynısıdır.

1. WiFi başlık dosyası ve yapılandırma başlık dosyası için include yönergelerini dosyanın başına ekleyin: `main.cpp` dosyasının:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFi'ye bağlanmak için kodu şuraya ekleyin: `main.cpp` içinde, `setup` işlevinden önce:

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

1. Bu işlevi, seri bağlantı kurulduktan sonra `setup` işlevinden çağırın:

    ```cpp
    connectWiFi();
    ```

1. Şurada yeni bir başlık dosyası oluşturun: `src` klasöründe, adı `speech_to_text.h`olsun. Bu başlık dosyasına aşağıdaki kodu ekleyin:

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

    Bu kod, HTTP bağlantısı ve yapılandırma için gerekli bazı başlık dosyalarını ve `mic.h` başlık dosyasını ekler, ayrıca `SpeechToText`adlı bir sınıf tanımlar ve daha sonra kullanılabilecek bu sınıfın bir örneğini oluşturur.

1. Bu sınıfın `private` bölümüne aşağıdaki 2 alanı ekleyin:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    alanı `_token_client` HTTPS kullanan bir WiFi İstemcisidir ve erişim belirtecini almak için kullanılır. Bu belirteç daha sonra şurada saklanır: `_access_token`.

1. bölümüne aşağıdaki yöntemi ekleyin: `private` bölümüne:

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

    Bu kod, konuşma kaynağının konumunu kullanarak belirteç veren API'nin URL'sini oluşturur. Ardından web isteğini yapmak için bir `HTTPClient` oluşturur ve belirteç uç noktalarının sertifikasıyla yapılandırılmış WiFi istemcisini kullanacak şekilde ayarlar. Çağrı için API anahtarını üstbilgi olarak ayarlar. Ardından sertifikayı almak için POST isteği yapar ve hata alırsa yeniden dener. Son olarak erişim belirtecini döndürür.

1. bölümüne `public` erişim belirtecini almak için bir yöntem ekleyin. Bu yöntem, sonraki derslerde metni konuşmaya dönüştürmek için gerekli olacaktır.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. bölümüne `public` şunu ekleyin: `init` belirteç istemcisini ayarlayan yöntemi:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Bu işlem, sertifikayı WiFi istemcisine ayarlar ve ardından erişim belirtecini alır.

1. İçinde `main.cpp`bu yeni başlık dosyasını include yönergelerine ekleyin:

    ```cpp
    #include "speech_to_text.h"
    ```

1. sınıfını başlatın `SpeechToText` işlevinin sonunda, `setup` çağrısından sonra ama `mic.init` seri monitöre yazılmadan önce: `Ready` seri monitöre yazılmadan önce:

    ```cpp
    speechToText.init();
    ```

### Görev - flaş bellekten ses okuma

1. Bu dersin önceki bir bölümünde ses flaş belleğe kaydedilmişti. Bu sesin Speech Services REST API'sine gönderilmesi gerekeceğinden flaş bellekten okunması gerekir. Çok büyük olacağı için bellekteki bir arabelleğe yüklenemez. REST çağrıları yapan `HTTPClient` sınıfı, Arduino Stream kullanarak veri akışı sağlayabilir. Bu sınıf, verileri küçük parçalar halinde yükleyebilir ve isteğin bir parçası olarak bu parçaları teker teker gönderir. Bir akışta `read` çağrısını her yaptığınızda sonraki veri bloğu döndürülür. Flaş bellekten okuyabilen bir Arduino akışı oluşturulabilir. Adı `flash_stream.h` olan yeni bir dosyayı `src` klasöründe oluşturun ve aşağıdaki kodu bu dosyaya ekleyin:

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

    Bu, `FlashStream` sınıfını tanımlar ve Arduino'nun `Stream` sınıfından türetir. Bu soyut bir sınıftır; türetilen sınıfların örneği oluşturulabilmeden önce birkaç yöntemi uygulaması gerekir. Bu yöntemler bu sınıfta tanımlanır.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. bölümüne aşağıdaki alanları ekleyin: `private` bölümüne:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Bu kod, flaş bellekten okunan verileri depolamak için geçici bir arabellek tanımlar. Ayrıca arabellekten okuma sırasındaki geçerli konumu, flaş bellekten okunacak geçerli adresi ve flaş bellek aygıtını depolayan alanları da tanımlar.

1. bölümüne `private` aşağıdaki yöntemi ekleyin:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Bu kod, flaş bellekten geçerli adresteki verileri okur ve bir arabellekte saklar. Ardından adresi artırır; böylece sonraki çağrı bir sonraki bellek bloğunu okur. Arabellek boyutu, `HTTPClient` REST API'sine tek seferde göndereceği en büyük parçaya göre belirlenir.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Bu sınıfın `public` bölümüne bir oluşturucu ekleyin:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Bu oluşturucu, tüm alanları flaş bellek bloğunun başlangıcından okumaya başlayacak şekilde ayarlar ve ilk veri parçasını arabelleğe yükler.

1. yöntemini uygulayın. Bu akış yalnızca veri okuyacağından yöntem hiçbir şey yapmayabilir ve 0 döndürebilir: `write` yöntemini uygulayın:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Bu yöntem, akışı ilerletmeden geçerli konumdaki verileri döndürür. Akıştan hiç veri okunmadığı sürece `peek` birden çok kez çağrıldığında her zaman aynı veriler döndürülür. `peek` işlevini uygulayın. Bu işlev, akıştan okunabilecek bayt sayısını veya akış tamamlandıysa -1 değerini döndürür. Bu sınıfta kullanılabilir en yüksek değer, HTTPClient'ın parça boyutunu aşmaz. Bu akış HTTP istemcisinde kullanıldığında, kullanılabilir veri miktarını öğrenmek için bu işlevi çağırır ve ardından REST API'sine göndermek üzere bu kadar veri ister. Her parçanın HTTP istemcisinin parça boyutunu aşmasını istemiyoruz; bu nedenle kullanılabilir veri miktarı bu boyuttan fazlaysa parça boyutu döndürülür. Daha azsa kullanılabilir miktar döndürülür. Tüm veriler akıştan geçirildikten sonra -1 döndürülür.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. yöntemini uygulayın: `available` arabellekteki sonraki baytı döndürmek ve konumu artırmak için bu yöntemi kullanın. Konum arabellek boyutunu aşarsa arabelleği flaş bellekten alınan sonraki blokla doldurur ve konumu sıfırlar.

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

1. Dosyadaki `read` başlık dosyasına bu yeni başlık dosyası için bir include yönergesi ekleyin:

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

1. Görev - konuşmayı metne dönüştürme `speech_to_text.h` Konuşma, REST API aracılığıyla Speech Service'e ses gönderilerek metne dönüştürülebilir. Bu REST API, belirteç veren hizmetten farklı bir sertifika kullanır. Bu nedenle aşağıdaki kodu

    ```cpp
    #include "flash_stream.h"
    ```

### başlık dosyasına ekleyerek bu sertifikayı tanımlayın:

1. Dosyaya, konum olmadan konuşma URL'si için bir sabit ekleyin. Tam URL'yi oluşturmak için bu sabit daha sonra konum ve dille birleştirilecektir. `config.h` Dosyadaki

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

1. başlık dosyasının

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. bölümünde, `speech_to_text.h` sınıfı için konuşma sertifikasını kullanan bir WiFi İstemcisi alanı tanımlayın: `private` Dosyadaki `SpeechToText` yönteminde, sertifikayı bu WiFi İstemcisine ayarlayın:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Dosyanın `init` bölümüne,

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. sınıfının `public` bölümüne konuşmayı metne dönüştürecek bir yöntem tanımlamak için aşağıdaki kodu ekleyin: `SpeechToText` Konuşma sertifikasıyla yapılandırılmış WiFi istemcisini kullanarak ve konum ile dil eklenmiş konuşma URL'sini kullanarak bir HTTP istemcisi oluşturmak için bu yönteme aşağıdaki kodu ekleyin:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Bağlantıda bazı üstbilgilerin ayarlanması gerekir:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Bu kod, erişim belirtecini kullanarak yetkilendirme üstbilgilerini ve örnekleme hızını kullanarak ses biçimini ayarlar. Ayrıca istemcinin sonucu JSON olarak beklediğini belirtir.

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Bundan sonra, REST API çağrısını yapmak için aşağıdaki kodu ekleyin:

1. Bu kod bir

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    oluşturur `FlashStream` ve REST API'sine veri akışı sağlamak için bunu kullanır.

1. Bunun altına aşağıdaki kodu ekleyin:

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

    Bu kod yanıt kodunu denetler.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. HTTP istemcisini kapatmak ve metni döndürmek için bu yöntemin sonuna aşağıdaki kodu ekleyin:

    ```cpp
    httpClient.end();

    return text;
    ```

1. İçinde `main.cpp` bu yeni `convertSpeechToText` yöntemini `processAudio` işlevinde çağırın ve ardından konuşma metnini seri monitöre yazdırın:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Bu kodu derleyin, Wio Terminal cihazınıza yükleyin ve seri monitör üzerinden deneyin. Seri monitörde `Ready` gördüğünüzde, C düğmesine basın (güç anahtarına en yakın olan, sol taraftaki düğmeye)ve konuşun. 4 saniyelik ses kaydedilir ve ardından metne dönüştürülür.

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

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) klasöründe.

😀 Konuşmayı metne dönüştürme programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->