# Перетворення мовлення на текст — Wio Terminal

У цій частині уроку ви напишете код для перетворення мовлення із записаного аудіо на текст за допомогою служби розпізнавання мовлення.

## Надсилання аудіо до служби розпізнавання мовлення

Аудіо можна надіслати до служби розпізнавання мовлення за допомогою REST API. Щоб скористатися цією службою, спочатку потрібно запросити маркер доступу, а потім використовувати його для доступу до REST API. Термін дії маркерів доступу спливає через 10 хвилин, тому код має регулярно запитувати їх, щоб вони завжди були актуальними.

### Завдання — отримання маркера доступу

1. Відкрийте `smart-timer` проєкт, якщо він ще не відкритий.

1. Додайте такі залежності бібліотек до файлу `platformio.ini` для доступу до Wi-Fi та роботи з JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Додайте такий код до `config.h` файлу заголовка:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Замініть `<SSID>` і `<PASSWORD>` відповідними значеннями для вашої мережі Wi-Fi.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Як і під час підключення до Custom Vision, для підключення до служби видачі маркерів потрібно використовувати HTTPS-з’єднання. Наприкінці `config.h`додайте такий код:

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

    Це той самий сертифікат, який ви використовували під час підключення до Custom Vision.

1. Додайте директиви включення для файлу заголовка Wi-Fi та файлу заголовка конфігурації на початок файлу `main.cpp` :

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Додайте код для підключення до Wi-Fi у `main.cpp` над функцією `setup` :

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

1. Викличте цю функцію з функції `setup` після встановлення послідовного з’єднання:

    ```cpp
    connectWiFi();
    ```

1. Створіть новий файл заголовка в папці `src` під назвою `speech_to_text.h`. У цей файл заголовка додайте такий код:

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

    Тут підключаються необхідні файли заголовків для HTTP-з’єднання, конфігурації та `mic.h` файлу заголовка, а також визначається клас під назвою `SpeechToText`, після чого оголошується екземпляр цього класу, який можна буде використовувати пізніше.

1. Додайте до розділу `private` цього класу такі 2 поля:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Поле `_token_client` — це клієнт Wi-Fi, який використовує HTTPS і буде застосовуватися для отримання маркера доступу. Потім цей маркер зберігатиметься в `_access_token`.

1. Додайте до розділу `private` такий метод:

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

    Цей код формує URL-адресу API видачі маркерів, використовуючи розташування ресурсу служби розпізнавання мовлення. Потім він створює `HTTPClient` для виконання вебзапиту, налаштовуючи його на використання клієнта Wi-Fi, сконфігурованого із сертифікатом кінцевих точок видачі маркерів. Ключ API додається до запиту як заголовок. Потім виконується POST-запит для отримання сертифіката, який повторюється в разі помилок. Нарешті повертається маркер доступу.

1. До розділу `public` додайте метод отримання маркера доступу. Він знадобиться в наступних уроках для перетворення тексту на мовлення.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. До розділу `public` додайте метод `init` для налаштування клієнта маркерів:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Тут сертифікат встановлюється для клієнта Wi-Fi, після чого отримується маркер доступу.

1. У файлі `main.cpp`додайте цей новий файл заголовка до директив включення:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Ініціалізуйте клас `SpeechToText` наприкінці функції `setup` , після виклику `mic.init` але перед тим, як `Ready` буде виведено на послідовний монітор:

    ```cpp
    speechToText.init();
    ```

### Завдання — зчитування аудіо з флешпам’яті

1. У попередній частині цього уроку аудіо було записано у флешпам’ять. Це аудіо потрібно буде надіслати до REST API Speech Services, тому його слід зчитати з флешпам’яті. Його не можна завантажити в буфер оперативної пам’яті, оскільки файл буде надто великим. Клас `HTTPClient` для виконання REST-запитів може передавати дані потоком за допомогою Arduino Stream — класу, який завантажує дані невеликими фрагментами та надсилає їх по одному в межах запиту. Щоразу, коли ви викликаєте `read` для потоку, він повертає наступний блок даних. Можна створити потік Arduino, який зчитуватиме дані з флешпам’яті. Створіть новий файл під назвою `flash_stream.h` у папці `src` і додайте до нього такий код:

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

    Тут оголошується клас `FlashStream` , похідний від класу Arduino `Stream` . Це абстрактний клас: перш ніж створений на його основі клас можна буде ініціалізувати, похідні класи мають реалізувати кілька методів, які визначаються в цьому класі.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Додайте до розділу `private` такі поля:

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Тут визначаються тимчасовий буфер для зберігання зчитаних із флешпам’яті даних, а також поля для зберігання поточної позиції під час зчитування з буфера, поточної адреси для зчитування з флешпам’яті та пристрою флешпам’яті.

1. У розділі `private` додайте такий метод:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Цей код зчитує дані з флешпам’яті за поточною адресою та зберігає їх у буфері. Потім він збільшує адресу, щоб під час наступного виклику зчитувався наступний блок пам’яті. Розмір буфера визначається на основі найбільшого фрагмента, який `HTTPClient` надсилатиме до REST API за один раз.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. У розділі `public` цього класу додайте конструктор:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Цей конструктор налаштовує всі поля так, щоб почати зчитування з початку блоку флешпам’яті, а також завантажує перший фрагмент даних у буфер.

1. Реалізуйте метод `write` . Цей потік лише зчитуватиме дані, тому тут нічого робити не потрібно — просто поверніть 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Реалізуйте метод `peek` . Він повертає дані в поточній позиції, не просуваючи потік далі. Виклик `peek` кілька разів поспіль завжди повертатиме ті самі дані, якщо з потоку не зчитуються дані.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Реалізуйте функцію `available` . Вона повертає кількість байтів, доступних для зчитування з потоку, або -1, якщо потік завершено. Для цього класу максимальна доступна кількість не перевищуватиме розмір фрагмента HTTPClient. Коли цей потік використовується в HTTP-клієнті, він викликає цю функцію, щоб дізнатися, скільки даних доступно, а потім запитує саме цю кількість даних для надсилання до REST API. Ми не хочемо, щоб розмір фрагмента перевищував розмір фрагмента HTTP-клієнта, тому, якщо доступно більше даних, повертається розмір фрагмента. Якщо доступно менше — повертається ця кількість. Коли всі дані буде передано потоком, повертається -1.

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

1. Реалізуйте метод `read` , щоб повернути наступний байт із буфера та збільшити позицію. Якщо позиція перевищує розмір буфера, він заповнюється наступним блоком із флешпам’яті, а позиція скидається.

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

1. У файлі `speech_to_text.h` додайте директиву включення для цього нового файлу заголовка:

    ```cpp
    #include "flash_stream.h"
    ```

### Завдання — перетворення мовлення на текст

1. Мовлення можна перетворити на текст, надіславши аудіо до Speech Service через REST API. Для цього REST API використовується сертифікат, відмінний від сертифіката служби видачі маркерів, тому додайте такий код до файлу `config.h` заголовка, щоб визначити цей сертифікат:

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

1. Додайте до цього файлу константу для URL-адреси служби розпізнавання мовлення без розташування. Пізніше її буде об’єднано з розташуванням і мовою, щоб отримати повну URL-адресу.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. У файлі `speech_to_text.h` заголовка, у розділі `private` класу `SpeechToText` визначте поле для клієнта Wi-Fi, що використовує сертифікат розпізнавання мовлення:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. У методі `init` встановіть сертифікат для цього клієнта Wi-Fi:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Додайте такий код до розділу `public` класу `SpeechToText` щоб визначити метод перетворення мовлення на текст:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Додайте до цього методу такий код, щоб створити HTTP-клієнт, який використовує клієнт Wi-Fi, налаштований із сертифікатом розпізнавання мовлення, а також URL-адресу служби розпізнавання мовлення з указаними розташуванням і мовою:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Для з’єднання потрібно встановити кілька заголовків:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Тут встановлюються заголовки для авторизації за допомогою маркера доступу, формату аудіо з використанням частоти дискретизації, а також зазначається, що клієнт очікує отримати результат у форматі JSON.

1. Після цього додайте такий код для виконання виклику REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Тут створюється `FlashStream` і використовується для передавання даних потоком до REST API.

1. Нижче додайте такий код:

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

    Цей код перевіряє код відповіді.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Додайте такий код наприкінці цього методу, щоб закрити HTTP-клієнт і повернути текст:

    ```cpp
    httpClient.end();

    return text;
    ```

1. У файлі `main.cpp` викличте цей новий метод `convertSpeechToText` у функції `processAudio` а потім виведіть розпізнане мовлення на послідовний монітор:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Зберіть цей код, завантажте його на Wio Terminal і перевірте роботу через послідовний монітор. Коли побачите `Ready` на послідовному моніторі, натисніть кнопку C (ту, що ліворуч, найближче до перемикача живлення), і говоріть. Буде записано 4 секунди аудіо, а потім його буде перетворено на текст.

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

> 💁 Цей код можна знайти в папці [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Програма перетворення мовлення на текст успішно працює!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->