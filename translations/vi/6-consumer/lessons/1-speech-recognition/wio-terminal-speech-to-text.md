# Chuyển giọng nói thành văn bản - Wio Terminal

Trong phần bài học này, bạn sẽ viết mã để chuyển lời nói trong âm thanh đã ghi thành văn bản bằng dịch vụ nhận dạng giọng nói.

## Gửi âm thanh đến dịch vụ nhận dạng giọng nói

Có thể gửi âm thanh đến dịch vụ nhận dạng giọng nói bằng REST API. Để sử dụng dịch vụ này, trước tiên bạn cần yêu cầu mã thông báo truy cập, sau đó dùng mã thông báo đó để truy cập REST API. Các mã thông báo truy cập này hết hạn sau 10 phút, vì vậy mã của bạn nên yêu cầu mã mới định kỳ để đảm bảo chúng luôn được cập nhật.

### Tác vụ - lấy mã thông báo truy cập

1. Mở `smart-timer` dự án nếu dự án chưa được mở.

1. Thêm các phần phụ thuộc thư viện sau vào `platformio.ini` tệp để truy cập WiFi và xử lý JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. Thêm đoạn mã sau vào `config.h` tệp tiêu đề:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    Thay thế `<SSID>` và `<PASSWORD>` bằng các giá trị WiFi thích hợp.

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. Tương tự như khi kết nối với Custom Vision, bạn cần sử dụng kết nối HTTPS để kết nối với dịch vụ cấp mã thông báo. Ở cuối `config.h`, hãy thêm đoạn mã sau:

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

    Đây là cùng chứng chỉ mà bạn đã dùng khi kết nối với Custom Vision.

1. Thêm lệnh include cho tệp tiêu đề WiFi và tệp tiêu đề cấu hình vào đầu `main.cpp` tệp:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. Thêm mã để kết nối WiFi trong `main.cpp` phía trên hàm `setup` :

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

1. Gọi hàm này từ hàm `setup` sau khi kết nối nối tiếp được thiết lập:

    ```cpp
    connectWiFi();
    ```

1. Tạo một tệp tiêu đề mới trong thư mục `src` có tên là `speech_to_text.h`. Trong tệp tiêu đề này, thêm đoạn mã sau:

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

    Đoạn mã này bao gồm một số tệp tiêu đề cần thiết cho kết nối HTTP, cấu hình và tệp tiêu đề `mic.h` , đồng thời định nghĩa một lớp có tên là `SpeechToText`, trước khi khai báo một thể hiện của lớp đó để sử dụng sau này.

1. Thêm 2 trường sau vào phần `private` của lớp này:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    Đối tượng `_token_client` là một WiFi Client sử dụng HTTPS và sẽ được dùng để lấy mã thông báo truy cập. Sau đó mã thông báo này sẽ được lưu trong `_access_token`.

1. Thêm phương thức sau vào phần `private` :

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

    Đoạn mã này tạo URL cho API cấp mã thông báo bằng cách sử dụng vị trí của tài nguyên nhận dạng giọng nói. Sau đó, đoạn mã tạo một `HTTPClient` để thực hiện yêu cầu web, cấu hình để sử dụng WiFi client đã thiết lập với chứng chỉ của các điểm cuối cấp mã thông báo. Khóa API được đặt làm tiêu đề cho lệnh gọi. Sau đó, đoạn mã gửi yêu cầu POST để lấy mã thông báo, thử lại nếu gặp lỗi. Cuối cùng, mã thông báo truy cập được trả về.

1. Trong phần `public` , thêm một phương thức để lấy mã thông báo truy cập. Phương thức này sẽ cần dùng trong các bài học sau để chuyển văn bản thành giọng nói.

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. Trong phần `public` , thêm một phương thức `init` để thiết lập token client:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    Đoạn mã này thiết lập chứng chỉ trên WiFi client, sau đó lấy mã thông báo truy cập.

1. Trong `main.cpp`, thêm tệp tiêu đề mới này vào các chỉ thị include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Khởi tạo lớp `SpeechToText` ở cuối hàm `setup` , sau lệnh gọi `mic.init` nhưng trước khi `Ready` được ghi ra màn hình giám sát nối tiếp:

    ```cpp
    speechToText.init();
    ```

### Tác vụ - đọc âm thanh từ bộ nhớ flash

1. Trong phần trước của bài học này, âm thanh đã được ghi vào bộ nhớ flash. Âm thanh này cần được gửi đến REST API của Speech Services, vì vậy cần đọc âm thanh từ bộ nhớ flash. Không thể tải âm thanh vào bộ đệm trong bộ nhớ vì dữ liệu quá lớn. Lớp `HTTPClient` thực hiện các lệnh gọi REST có thể truyền dữ liệu bằng Arduino Stream - một lớp có thể tải dữ liệu thành các khối nhỏ và gửi từng khối một trong yêu cầu. Mỗi khi bạn gọi `read` trên một luồng, nó sẽ trả về khối dữ liệu tiếp theo. Có thể tạo một Arduino stream để đọc dữ liệu từ bộ nhớ flash. Tạo một tệp mới có tên là `flash_stream.h` trong thư mục `src` , rồi thêm đoạn mã sau vào tệp đó:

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

    Đoạn mã này khai báo lớp `FlashStream` , kế thừa từ lớp Arduino `Stream` . Đây là một lớp trừu tượng - các lớp dẫn xuất phải triển khai một số phương thức trước khi có thể khởi tạo lớp, và những phương thức này được định nghĩa trong lớp này.

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. Thêm các trường sau vào phần `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    Đoạn mã này định nghĩa một bộ đệm tạm thời để lưu dữ liệu đọc từ bộ nhớ flash, cùng với các trường lưu vị trí hiện tại khi đọc từ bộ đệm, địa chỉ hiện tại cần đọc trong bộ nhớ flash và thiết bị bộ nhớ flash.

1. Trong phần `private` , thêm phương thức sau:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    Đoạn mã này đọc dữ liệu từ bộ nhớ flash tại địa chỉ hiện tại và lưu dữ liệu vào bộ đệm. Sau đó, đoạn mã tăng địa chỉ để lần gọi tiếp theo đọc khối bộ nhớ tiếp theo. Kích thước bộ đệm được xác định dựa trên kích thước khối lớn nhất mà `HTTPClient` sẽ gửi đến REST API mỗi lần.

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. Trong phần `public` của lớp này, thêm hàm khởi tạo:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    Hàm khởi tạo này thiết lập tất cả các trường để bắt đầu đọc từ đầu khối bộ nhớ flash, rồi tải khối dữ liệu đầu tiên vào bộ đệm.

1. Triển khai phương thức `write` . Luồng này chỉ đọc dữ liệu, vì vậy phương thức này không cần làm gì và có thể trả về 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. Triển khai phương thức `peek` . Phương thức này trả về dữ liệu tại vị trí hiện tại mà không di chuyển luồng. Gọi `peek` nhiều lần sẽ luôn trả về cùng dữ liệu, miễn là không có dữ liệu nào được đọc từ luồng.

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. Triển khai hàm `available` . Hàm này trả về số byte có thể đọc từ luồng hoặc -1 nếu luồng đã hoàn tất. Với lớp này, số byte có thể đọc tối đa không vượt quá kích thước khối của HTTPClient. Khi luồng này được dùng trong HTTP client, hàm này sẽ được gọi để kiểm tra lượng dữ liệu hiện có, sau đó yêu cầu lượng dữ liệu đó để gửi đến REST API. Ta không muốn mỗi khối lớn hơn kích thước khối của HTTP client, vì vậy nếu lượng dữ liệu hiện có lớn hơn mức đó thì kích thước khối sẽ được trả về. Nếu ít hơn thì lượng dữ liệu hiện có sẽ được trả về. Khi toàn bộ dữ liệu đã được truyền qua luồng, -1 sẽ được trả về.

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

1. Triển khai phương thức `read` để trả về byte tiếp theo từ bộ đệm và tăng vị trí lên. Nếu vị trí vượt quá kích thước bộ đệm, phương thức sẽ nạp khối tiếp theo từ bộ nhớ flash vào bộ đệm và đặt lại vị trí.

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

1. Trong tệp tiêu đề `speech_to_text.h` , thêm chỉ thị include cho tệp tiêu đề mới này:

    ```cpp
    #include "flash_stream.h"
    ```

### Tác vụ - chuyển giọng nói thành văn bản

1. Có thể chuyển lời nói thành văn bản bằng cách gửi âm thanh đến Speech Service thông qua REST API. REST API này sử dụng chứng chỉ khác với dịch vụ cấp mã thông báo, vì vậy hãy thêm đoạn mã sau vào tệp `config.h` tiêu đề để định nghĩa chứng chỉ này:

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

1. Thêm một hằng số vào tệp này cho URL của Speech Service không bao gồm vị trí. Sau đó, URL này sẽ được kết hợp với vị trí và ngôn ngữ để tạo URL đầy đủ.

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. Trong tệp `speech_to_text.h` tiêu đề, ở phần `private` của lớp `SpeechToText` , định nghĩa một trường cho WiFi Client sử dụng chứng chỉ của Speech Service:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. Trong phương thức `init` , thiết lập chứng chỉ trên WiFi Client này:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. Thêm đoạn mã sau vào phần `public` của lớp `SpeechToText` để định nghĩa phương thức chuyển giọng nói thành văn bản:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. Thêm đoạn mã sau vào phương thức này để tạo HTTP client sử dụng WiFi client đã cấu hình với chứng chỉ của Speech Service, đồng thời dùng URL của Speech Service đã được thiết lập với vị trí và ngôn ngữ:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. Cần thiết lập một số tiêu đề trên kết nối:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    Đoạn mã này thiết lập các tiêu đề để xác thực bằng mã thông báo truy cập, chỉ định định dạng âm thanh bằng tốc độ lấy mẫu và cho biết client mong nhận kết quả ở dạng JSON.

1. Sau đó, thêm đoạn mã sau để thực hiện lệnh gọi REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    Đoạn mã này tạo một `FlashStream` và dùng nó để truyền dữ liệu đến REST API.

1. Bên dưới đoạn này, thêm đoạn mã sau:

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

    Đoạn mã này kiểm tra mã phản hồi.

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. Thêm đoạn mã sau vào cuối phương thức này để đóng HTTP client và trả về văn bản:

    ```cpp
    httpClient.end();

    return text;
    ```

1. Trong `main.cpp` gọi phương thức mới `convertSpeechToText` này trong hàm `processAudio` , sau đó ghi lời nói ra màn hình giám sát nối tiếp:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. Biên dịch mã này, tải lên Wio Terminal và kiểm tra bằng màn hình giám sát nối tiếp. Khi thấy `Ready` trên màn hình giám sát nối tiếp, hãy nhấn nút C (nút ở bên trái, gần công tắc nguồn nhất), rồi nói. Âm thanh sẽ được ghi lại trong 4 giây, sau đó được chuyển thành văn bản.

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

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 Chương trình chuyển giọng nói thành văn bản của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->