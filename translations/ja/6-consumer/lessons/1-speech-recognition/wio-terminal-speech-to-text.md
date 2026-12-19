# 音声からテキストへ - Wio Terminal

このレッスンでは、音声サービスを使って、録音した音声をテキストに変換するコードを書きます。

## 音声を音声サービスに送信する

音声はREST APIを使って音声サービスに送信できます。音声サービスを使用するには、まずアクセストークンをリクエストし、そのトークンを使ってREST APIにアクセスする必要があります。アクセストークンの有効期限は10分なので、常に最新の状態を保てるよう、コードから定期的にリクエストしてください。

### タスク - アクセストークンを取得する

1. まだ開いていない場合は、次の `smart-timer` プロジェクトを開きます。

1. WiFiへのアクセスとJSONの処理に必要な次のライブラリ依存関係を、 `platformio.ini` ファイルに追加します。

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. 次のコードを `config.h` ヘッダーファイルに追加します。

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    お使いのWiFiに応じた値で、 `<SSID>` と `<PASSWORD>` を置き換えます。

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Custom Visionへの接続と同様に、トークン発行サービスへの接続にはHTTPS接続を使用する必要があります。 `config.h`の末尾に、次のコードを追加します。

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

    これは、Custom Visionへの接続時に使用したものと同じ証明書です。

1. WiFiヘッダーファイルと設定ヘッダーファイルのインクルードを、 `main.cpp` ファイルの先頭に追加します。

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. WiFiに接続するコードを `main.cpp` の `setup` 関数の前に追加します。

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

1. シリアル接続が確立した後、 `setup` 関数からこの関数を呼び出します。

    ```cpp
    connectWiFi();
    ```

1. 次のフォルダーに新しいヘッダーファイルを作成します。 `src` という名前にします。 `speech_to_text.h`このヘッダーファイルに、次のコードを追加します。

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

    このコードでは、HTTP接続、設定、および `mic.h` ヘッダーファイルに必要なヘッダーファイルをインクルードし、 `SpeechToText`というクラスを定義した後、後で使用できるようそのクラスのインスタンスを宣言します。

1. このクラスの `private` セクションに次の2つのフィールドを追加します。

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    は、HTTPSを使用するWiFi Clientで、アクセストークンの取得に使用します。このトークンはその後、 `_token_client` に保存されます。 `_access_token`.

1. 次のメソッドを `private` セクションに追加します。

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

    このコードは、音声リソースのロケーションを使って、トークン発行APIのURLを組み立てます。続いて、Webリクエストを行うための `HTTPClient` を作成し、トークンエンドポイントの証明書を設定したWiFiクライアントを使用するよう設定します。呼び出しのヘッダーにAPIキーを設定し、証明書を取得するためのPOSTリクエストを行います。エラーが発生した場合は再試行します。最後にアクセストークンを返します。

1. の `public` セクションに、アクセストークンを取得するメソッドを追加します。後のレッスンでテキストを音声に変換する際に必要になります。

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. の `public` セクションに、トークンクライアントを設定する `init` メソッドを追加します。

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    このコードはWiFiクライアントに証明書を設定し、その後アクセストークンを取得します。

1. では、 `main.cpp`にこの新しいヘッダーファイルをインクルードするディレクティブとして追加します。

    ```cpp
    #include "speech_to_text.h"
    ```

1. の `SpeechToText` クラスを、 `setup` 関数の最後で初期化します。 `mic.init` の呼び出しの後、 `Ready` がシリアルモニターに書き込まれる前に追加します。

    ```cpp
    speechToText.init();
    ```

### タスク - フラッシュメモリから音声を読み取る

1. このレッスンの前半では、音声をフラッシュメモリに録音しました。この音声はSpeech Services REST APIに送信する必要があるため、フラッシュメモリから読み取る必要があります。サイズが大きすぎるため、メモリ内バッファーに読み込むことはできません。REST呼び出しを行う `HTTPClient` クラスでは、Arduino Streamを使ってデータをストリーミングできます。Arduino Streamは、データを小さなチャンクに分けて読み込み、リクエストの一部として一度に1つずつ送信できるクラスです。ストリームで `read` を呼び出すたびに、次のデータブロックが返されます。フラッシュメモリから読み取るArduino Streamを作成できます。新しいファイル `flash_stream.h` を `src` フォルダーに作成し、次のコードを追加します。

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

    このコードは `FlashStream` クラスを宣言し、Arduinoの `Stream` クラスを継承します。これは抽象クラスです。派生クラスをインスタンス化するには、いくつかのメソッドを実装する必要があり、それらのメソッドはこのクラスで定義します。

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. 次のフィールドを `private` セクションに追加します。

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    これは、フラッシュメモリから読み取ったデータを保存する一時バッファーと、バッファーから読み取る際の現在位置、フラッシュメモリから読み取る現在のアドレス、およびフラッシュメモリデバイスを格納するフィールドを定義します。

1. の `private` セクションに、次のメソッドを追加します。

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    このコードは、現在のアドレスからフラッシュメモリを読み取り、データをバッファーに保存します。次の呼び出しで次のメモリブロックを読み取るよう、アドレスをインクリメントします。バッファーのサイズは、 `HTTPClient` が一度にREST APIに送信する最大チャンクサイズに基づいています。

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. このクラスの `public` セクションに、コンストラクターを追加します。

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    このコンストラクターは、フラッシュメモリブロックの先頭から読み取りを開始するようすべてのフィールドを設定し、最初のデータチャンクをバッファーに読み込みます。

1. メソッドを実装します。このストリームはデータの読み取り専用なので、何もせずに0を返します。 `write` ：

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. メソッドを実装します。このメソッドは、ストリームの位置を進めずに現在位置のデータを返します。 `peek` を複数回呼び出しても、ストリームからデータを読み取らない限り、常に同じデータが返されます。 `peek` を

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. 関数を実装します。この関数は、ストリームから読み取り可能なバイト数を返します。ストリームが完了している場合は-1を返します。このクラスで取得できる最大値は、HTTPClientのチャンクサイズ以下です。このストリームをHTTPクライアントで使用すると、この関数を呼び出して利用可能なデータ量を確認し、その量のデータをリクエストしてREST APIに送信します。各チャンクがHTTPクライアントのチャンクサイズを超えないようにします。利用可能なデータがそれより多ければチャンクサイズを返し、少なければ利用可能なデータ量を返します。すべてのデータがストリーミングされると、-1を返します。 `available` の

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

1. メソッドを実装します。バッファーから次のバイトを返し、位置をインクリメントします。位置がバッファーのサイズを超えた場合は、フラッシュメモリから次のブロックをバッファーに読み込み、位置をリセットします。 `read` を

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

1. ヘッダーファイルに追加し、この新しいヘッダーファイルをインクルードするディレクティブを記述します。 `speech_to_text.h` タスク - 音声をテキストに変換する

    ```cpp
    #include "flash_stream.h"
    ```

### 音声は、REST API経由でSpeech Serviceに送信することでテキストに変換できます。このREST APIの証明書はトークン発行サービスのものとは異なるため、証明書を定義する次のコードを

1. ヘッダーファイルに追加します。 `config.h` このファイルに、ロケーションを含まない音声URLの定数を追加します。これにロケーションと言語を組み合わせて、完全なURLを後で作成します。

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

1. の

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ヘッダーファイルで、 `speech_to_text.h` の `private` セクションにある `SpeechToText` クラスに、音声証明書を使用するWiFi Clientのフィールドを定義します。

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. の `init` メソッドで、このWiFi Clientに証明書を設定します。

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. 次のコードを `public` の `SpeechToText` クラスのセクションに追加し、音声をテキストに変換するメソッドを定義します。

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. このメソッドに次のコードを追加します。音声証明書を設定したWiFiクライアントを使用するHTTPクライアントを作成し、ロケーションと言語を設定した音声URLを使用します。

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. 接続にはいくつかのヘッダーを設定する必要があります。

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    これは、アクセストークンを使った認証、サンプルレートを使った音声形式のヘッダーを設定し、クライアントがJSON形式で結果を受け取ることを指定します。

1. 続いて、次のコードを追加してREST APIを呼び出します。

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    これにより、 `FlashStream` を作成し、これを使ってデータをREST APIにストリーミングします。

1. その下に、次のコードを追加します。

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

    このコードはレスポンスコードを確認します。

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. このメソッドの最後に次のコードを追加して、HTTPクライアントを閉じ、テキストを返します。

    ```cpp
    httpClient.end();

    return text;
    ```

1. では、 `main.cpp` この新しい `convertSpeechToText` メソッドを `processAudio` 関数で呼び出し、音声をシリアルモニターに出力します。

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. このコードをビルドしてWio Terminalにアップロードし、シリアルモニターでテストします。シリアルモニターに `Ready` と表示されたら、Cボタン（ (電源スイッチに最も近い左側のボタン)）を押して話してください。4秒間録音した後、テキストに変換されます。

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

> 💁 このコードは、 [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) フォルダーにあります。

😀 音声からテキストへの変換プログラムが正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->