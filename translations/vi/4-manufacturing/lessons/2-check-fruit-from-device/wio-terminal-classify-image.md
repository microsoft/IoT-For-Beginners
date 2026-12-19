# Phân loại hình ảnh - Wio Terminal

Trong phần này của bài học, bạn sẽ gửi hình ảnh được camera chụp đến dịch vụ Custom Vision để phân loại hình ảnh.

## Phân loại hình ảnh

Dịch vụ Custom Vision có REST API mà bạn có thể gọi từ Wio Terminal để phân loại hình ảnh. REST API này được truy cập qua kết nối HTTPS — một kết nối HTTP bảo mật.

Khi tương tác với các điểm cuối HTTPS, mã phía máy khách cần yêu cầu chứng chỉ khóa công khai từ máy chủ đang được truy cập, rồi dùng chứng chỉ đó để mã hóa dữ liệu truyền đi. Trình duyệt web tự động thực hiện việc này, nhưng vi điều khiển thì không. Bạn sẽ cần yêu cầu chứng chỉ này theo cách thủ công và dùng nó để tạo kết nối bảo mật đến REST API. Các chứng chỉ này không thay đổi, vì vậy sau khi có chứng chỉ, bạn có thể ghi cố định chứng chỉ đó vào ứng dụng của mình.

Các chứng chỉ này chứa khóa công khai và không cần được bảo mật. Bạn có thể dùng chúng trong mã nguồn và chia sẻ công khai ở những nơi như GitHub.

### Nhiệm vụ - thiết lập máy khách SSL

1. Mở `fruit-quality-detector` dự án ứng dụng nếu chưa được mở.

1. Mở `config.h` tệp tiêu đề và thêm nội dung sau:

    ```cpp
    const char *CERTIFICATE =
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

    Đây là chứng chỉ *Microsoft Azure DigiCert Global Root G2* — một trong những chứng chỉ được nhiều dịch vụ Azure trên toàn cầu sử dụng.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > Kết quả sẽ liệt kê chứng chỉ DigiCert Global Root G2.

1. Mở `main.cpp` và thêm chỉ thị include sau:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. Bên dưới các chỉ thị include, khai báo một thể hiện của `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    Lớp này chứa mã để giao tiếp với các điểm cuối web qua HTTPS.

1. Trong phương thức `connectWiFi` hãy đặt WiFiClientSecure để sử dụng chứng chỉ DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### Nhiệm vụ - phân loại hình ảnh

1. Thêm dòng sau vào `lib_deps` danh sách trong tệp `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Lệnh này nhập [ArduinoJson](https://arduinojson.org), một thư viện JSON cho Arduino, được dùng để giải mã phản hồi JSON từ REST API.

1. Trong `config.h`, thêm các hằng số cho URL dự đoán và khóa từ dịch vụ Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    Thay `<PREDICTION_URL>` bằng URL dự đoán từ Custom Vision. Thay `<PREDICTION_KEY>` bằng khóa dự đoán.

1. Trong `main.cpp`, thêm chỉ thị include cho thư viện ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Thêm hàm sau vào `main.cpp`, phía trên hàm `buttonPressed` .

    ```cpp
    void classifyImage(byte *buffer, uint32_t length)
    {
        HTTPClient httpClient;
        httpClient.begin(client, PREDICTION_URL);
        httpClient.addHeader("Content-Type", "application/octet-stream");
        httpClient.addHeader("Prediction-Key", PREDICTION_KEY);
    
        int httpResponseCode = httpClient.POST(buffer, length);
    
        if (httpResponseCode == 200)
        {
            String result = httpClient.getString();
    
            DynamicJsonDocument doc(1024);
            deserializeJson(doc, result.c_str());
    
            JsonObject obj = doc.as<JsonObject>();
            JsonArray predictions = obj["predictions"].as<JsonArray>();
    
            for(JsonVariant prediction : predictions) 
            {
                String tag = prediction["tagName"].as<String>();
                float probability = prediction["probability"].as<float>();
    
                char buff[32];
                sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
                Serial.println(buff);
            }
        }
    
        httpClient.end();
    }
    ```

    Đoạn mã này bắt đầu bằng việc khai báo một `HTTPClient` — một lớp chứa các phương thức để tương tác với REST API. Sau đó, mã kết nối máy khách đến URL dự đoán bằng thể hiện `WiFiClientSecure` đã được thiết lập với khóa công khai Azure.

    Once connected, it sends headers - information about the upcoming request that will be made against the REST API. The `Content-Type` header indicates the API call will send raw binary data, the `Prediction-Key` header passes the Custom Vision prediction key.

    Next a POST request is made to the HTTP client, uploading a byte array. This will contain the JPEG image captured from the camera when this function is called.

    > 💁 POST request are meant for sending data, and getting a response. There are other request types such as GET requests that retrieve data. GET requests are used by your web browser to load web pages.

    The POST request returns a response status code. These are well-defined values, with 200 meaning **OK** - the POST request was successful.

    > 💁 You can see all the response status codes in the [List of HTTP status codes page on Wikipedia](https://wikipedia.org/wiki/List_of_HTTP_status_codes)

    If a 200 is returned, the result is read from the HTTP client. This is a text response from the REST API with the results of the prediction as a JSON document. The JSON is in the following format:

    ```jSON
    {
        "id":"45d614d3-7d6f-47e9-8fa2-04f237366a16",
        "project":"135607e5-efac-4855-8afb-c93af3380531",
        "iteration":"04f1c1fa-11ec-4e59-bb23-4c7aca353665",
        "created":"2021-06-10T17:58:58.959Z",
        "predictions":[
            {
                "probability":0.5582016,
                "tagId":"05a432ea-9718-4098-b14f-5f0688149d64",
                "tagName":"ripe"
            },
            {
                "probability":0.44179836,
                "tagId":"bb091037-16e5-418e-a9ea-31c6a2920f17",
                "tagName":"unripe"
            }
        ]
    }
    ```

    Phần quan trọng ở đây là mảng `predictions` . Mảng này chứa các dự đoán, với một mục cho mỗi thẻ gồm tên thẻ và xác suất. Các xác suất trả về là số dấu phẩy động từ 0 đến 1; 0 nghĩa là có 0% khả năng hình ảnh khớp với thẻ, còn 1 nghĩa là có 100% khả năng.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. Trong hàm `buttonPressed` , hãy thay đoạn mã lưu vào thẻ SD bằng lời gọi đến `classifyImage`, hoặc thêm lời gọi đó sau khi hình ảnh được ghi, nhưng **trước khi** bộ đệm bị xóa:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 Nếu thay đoạn mã lưu vào thẻ SD, bạn có thể dọn dẹp mã bằng cách xóa các hàm `setupSDCard` và `saveToSDCard` .

1. Tải mã lên và chạy chương trình. Hướng camera vào một loại trái cây rồi nhấn nút C. Bạn sẽ thấy kết quả trong màn hình nối tiếp:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Bạn sẽ có thể xem hình ảnh đã chụp và các giá trị này trong thẻ **Dự đoán** của Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/vi/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 Chương trình phân loại chất lượng trái cây của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->