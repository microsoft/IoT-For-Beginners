# 語音轉文字 - Wio Terminal

在本課程的這個部分中，你將撰寫程式碼，使用語音服務將擷取的音訊中的語音轉換成文字。

## 將音訊傳送至語音服務

可以透過 REST API 將音訊傳送至語音服務。若要使用語音服務，請先要求存取權杖，再使用該權杖存取 REST API。這些存取權杖會在 10 分鐘後到期，因此你的程式碼應定期要求新的權杖，以確保權杖隨時保持最新狀態。

### 工作 - 取得存取權杖

1. 開啟 `smart-timer` 專案（如果尚未開啟）。

1. 將下列程式庫相依性新增至 `platformio.ini` 檔案，以存取 WiFi 並處理 JSON：

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. 將下列程式碼新增至 `config.h` 標頭檔：

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    請將 `<SSID>` 和 `<PASSWORD>` 替換為你的 WiFi 相關值。

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. 與 Custom Vision 連線時一樣，你需要使用 HTTPS 連線至權杖簽發服務。在 `config.h`的末尾加入以下程式碼：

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

    這是你連線至 Custom Vision 時使用的相同憑證。

1. 在 `main.cpp` 檔案頂端加入 WiFi 標頭檔和 config 標頭檔的 include：

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. 在 `main.cpp` 中、 `setup` 函式之前加入連線至 WiFi 的程式碼：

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

1. 在序列連線建立後，從 `setup` 函式呼叫此函式：

    ```cpp
    connectWiFi();
    ```

1. 在 `src` 資料夾中建立新的標頭檔，命名為 `speech_to_text.h`。在此標頭檔中加入以下程式碼：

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

    這會包含 HTTP 連線、設定以及 `mic.h` 標頭檔所需的一些標頭檔，並定義名為 `SpeechToText`的類別，接著宣告該類別的執行個體，以便稍後使用。

1. 將下列 2 個欄位新增至此類別的 `private` 區段：

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    此 `_token_client` 是使用 HTTPS 的 WiFi Client，將用來取得存取權杖。接著會將此權杖儲存在 `_access_token`.

1. 將下列方法新增至 `private` 區段：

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

    此程式碼會使用語音資源的位置，建構權杖簽發者 API 的 URL。接著會建立 `HTTPClient` 來發出網頁要求，並將其設定為使用已設定權杖端點憑證的 WiFi 用戶端。它會將 API 金鑰設為要求標頭，接著發出 POST 要求以取得憑證；如果發生錯誤，則會重試。最後會傳回存取權杖。

1. 在 `public` 區段中新增取得存取權杖的方法。後續課程會需要使用此方法將文字轉換為語音。

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. 在 `public` 區段中新增一個 `init` 方法，用來設定權杖用戶端：

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    這會在 WiFi 用戶端上設定憑證，然後取得存取權杖。

1. 在 `main.cpp`中，將這個新的標頭檔新增至 include 指示詞：

    ```cpp
    #include "speech_to_text.h"
    ```

1. 在 `SpeechToText` 函式的結尾、 `setup` 呼叫之後且在將 `mic.init` 寫入序列監視器之前，初始化 `Ready` 類別：

    ```cpp
    speechToText.init();
    ```

### 工作 - 從快閃記憶體讀取音訊

1. 在本課程前面的部分中，音訊已錄製到快閃記憶體。這段音訊必須傳送至 Speech Services REST API，因此需要從快閃記憶體讀取。由於資料量太大，無法載入記憶體緩衝區。負責發出 REST 呼叫的 `HTTPClient` 類別可以使用 Arduino Stream 傳輸資料。Arduino Stream 是一種能以小區塊載入資料的類別，並會在要求中一次傳送一個區塊。每次呼叫串流上的 `read` 時，它都會傳回下一個資料區塊。你可以建立 Arduino 串流，從快閃記憶體讀取資料。請在 `flash_stream.h` 資料夾中建立名為 `src` 的新檔案，並在其中加入以下程式碼：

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

    這會宣告 `FlashStream` 類別，並繼承自 Arduino 的 `Stream` 類別。這是抽象類別，衍生類別必須實作幾個方法後才能建立類別執行個體；這些方法已在此類別中定義。

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. 將下列欄位新增至 `private` 區段：

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    這會定義一個暫存緩衝區來儲存從快閃記憶體讀取的資料，並定義數個欄位，用來儲存讀取緩衝區時的目前位置、要從快閃記憶體讀取的目前位址，以及快閃記憶體裝置。

1. 在 `private` 區段中加入下列方法：

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    此程式碼會從目前位址讀取快閃記憶體中的資料，並將資料儲存在緩衝區中。接著會遞增位址，讓下次呼叫時讀取下一個記憶體區塊。緩衝區的大小是根據 `HTTPClient` 一次傳送至 REST API 的最大資料區塊大小設定。

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. 在此類別的 `public` 區段中加入建構函式：

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    此建構函式會設定所有欄位，讓讀取從快閃記憶體區塊的開頭開始，並將第一個資料區塊載入緩衝區。

1. 實作 `write` 方法。此串流只會讀取資料，因此此方法不需執行任何操作，並傳回 0：

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. 實作 `peek` 方法。此方法會傳回目前位置的資料，但不會移動串流。只要沒有從串流讀取資料，重複呼叫 `peek` 都會傳回相同的資料。

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. 實作 `available` 函式。此函式會傳回串流中可讀取的位元組數；若串流已結束則傳回 -1。對於此類別，可用資料量最多不會超過 HTTPClient 的區塊大小。在 HTTP 用戶端中使用此串流時，HTTP 用戶端會呼叫此函式以查看有多少資料可用，然後要求相同數量的資料並傳送至 REST API。我們不希望每個區塊都大於 HTTP 用戶端的區塊大小，因此若可用資料超過該大小，就會傳回區塊大小；若較少，則傳回可用資料量。所有資料都已透過串流傳送後，便會傳回 -1。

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

1. 實作 `read` 方法，以傳回緩衝區中的下一個位元組，並遞增位置。若位置超出緩衝區大小，則會將快閃記憶體的下一個區塊載入緩衝區，並重設位置。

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

1. 在 `speech_to_text.h` 標頭檔中，加入此新標頭檔的 include 指示詞：

    ```cpp
    #include "flash_stream.h"
    ```

### 工作 - 將語音轉換成文字

1. 只要透過 REST API 將音訊傳送至語音服務，即可將語音轉換成文字。此 REST API 使用的憑證與權杖簽發者不同，因此請將下列程式碼新增至 `config.h` 標頭檔以定義此憑證：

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

1. 在此檔案中加入語音 URL 常數，不含位置。稍後會將位置和語言加上去，以取得完整 URL。

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. 在 `speech_to_text.h` 標頭檔中，於 `private` 區段的 `SpeechToText` 類別中定義一個欄位，使用以語音憑證設定的 WiFi Client：

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. 在 `init` 方法中，於此 WiFi Client 上設定憑證：

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. 將下列程式碼新增至 `public` 類別的 `SpeechToText` 區段，以定義將語音轉換成文字的方法：

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. 將下列程式碼新增至此方法，以建立 HTTP 用戶端。此用戶端使用設定了語音憑證的 WiFi 用戶端，並使用已設定位置和語言的語音 URL：

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. 需要在連線上設定一些標頭：

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    這會設定用於授權的存取權杖標頭、以取樣率指定音訊格式的標頭，並設定用戶端預期以 JSON 格式接收結果。

1. 接著，加入以下程式碼以發出 REST API 呼叫：

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    這會建立一個 `FlashStream` 並使用它將資料串流傳送至 REST API。

1. 在下方加入以下程式碼：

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

    此程式碼會檢查回應碼。

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. 將下列程式碼新增至此方法的結尾，以關閉 HTTP 用戶端並傳回文字：

    ```cpp
    httpClient.end();

    return text;
    ```

1. 在 `main.cpp` 呼叫此新的 `convertSpeechToText` 方法，並在 `processAudio` 函式中將語音記錄到序列監視器：

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. 建置此程式碼，將它上傳至 Wio Terminal，並透過序列監視器進行測試。在序列監視器中看到 `Ready` 後，按下 C 按鈕 (也就是左側、最靠近電源開關的按鈕)，然後說話。系統會擷取 4 秒的音訊，再將其轉換成文字。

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

> 💁 你可以在 [程式碼的/資料夾中找到此程式碼。](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) 中找到。

😀 你的語音轉文字程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->