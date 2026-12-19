# 이미지 분류 - Wio Terminal

이번 수업에서는 카메라로 캡처한 이미지를 Custom Vision 서비스로 전송하여 분류합니다.

## 이미지 분류

Custom Vision 서비스에는 Wio Terminal에서 이미지를 분류하는 데 사용할 수 있는 REST API가 있습니다. 이 REST API는 보안 HTTP 연결인 HTTPS 연결을 통해 액세스합니다.

HTTPS 엔드포인트와 통신할 때 클라이언트 코드는 액세스하는 서버에서 공개 키 인증서를 요청하고, 해당 인증서를 사용해 전송하는 트래픽을 암호화해야 합니다. 웹 브라우저는 이 작업을 자동으로 수행하지만 마이크로컨트롤러는 그렇지 않습니다. 이 인증서를 직접 요청한 다음 REST API에 보안 연결을 만드는 데 사용해야 합니다. 이러한 인증서는 변경되지 않으므로, 인증서를 한 번 받으면 애플리케이션에 하드 코딩해 둘 수 있습니다.

이러한 인증서에는 공개 키가 포함되어 있으며, 안전하게 보관할 필요가 없습니다. 소스 코드에서 사용하거나 GitHub와 같은 공개 장소에서 공유해도 됩니다.

### 작업 - SSL 클라이언트 설정

1. 아직 열려 있지 않다면 `fruit-quality-detector` 앱 프로젝트를 엽니다.

1. 엽니다: `config.h` 헤더 파일에 다음 내용을 추가합니다:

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

    이것은 *Microsoft Azure DigiCert Global Root G2 인증서* 이며, 전 세계 여러 Azure 서비스에서 사용하는 인증서 중 하나입니다.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > 출력에는 DigiCert Global Root G2 인증서가 표시됩니다.

1. 엽니다: `main.cpp` 그런 다음 다음 include 지시문을 추가합니다:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include 지시문 아래에 `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    의 인스턴스를 선언합니다. 이 클래스에는 HTTPS를 통해 웹 엔드포인트와 통신하는 코드가 들어 있습니다.

1. 메서드에서 `connectWiFi` WiFiClientSecure가 DigiCert Global Root G2 인증서를 사용하도록 설정합니다:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### 작업 - 이미지 분류

1. 다음 내용을 `lib_deps` 목록에 추가 줄로 `platformio.ini` 파일에 추가합니다:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    이 코드는 [ArduinoJson](https://arduinojson.org)을 가져옵니다. Arduino용 JSON 라이브러리이며, REST API의 JSON 응답을 디코딩하는 데 사용됩니다.

1. 에서 `config.h`Custom Vision 서비스의 예측 URL과 키에 대한 상수를 추가합니다:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    를 `<PREDICTION_URL>` Custom Vision의 예측 URL로 바꿉니다. `<PREDICTION_KEY>` 를 예측 키로 바꿉니다.

1. 에서 `main.cpp`ArduinoJson 라이브러리의 include 지시문을 추가합니다:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 다음 함수를 `main.cpp`의 `buttonPressed` 함수 위에 추가합니다.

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

    이 코드는 먼저 `HTTPClient` 는 REST API와 상호 작용하는 메서드를 포함하는 클래스입니다. 그런 다음 클라이언트를 예측 URL에 연결합니다. 이때 `WiFiClientSecure` Azure 공개 키로 설정한 인스턴스를 사용합니다.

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

    여기서 중요한 부분은 `predictions` 배열입니다. 여기에는 예측 결과가 들어 있으며, 각 태그에 대해 태그 이름과 확률이 포함된 항목이 하나씩 있습니다. 반환되는 확률은 0~1 사이의 부동 소수점 숫자입니다. 0은 해당 태그와 일치할 가능성이 0%임을, 1은 100%임을 의미합니다.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. 의 `buttonPressed` 함수에서 SD 카드에 저장하는 코드를 `classifyImage`호출로 바꾸거나, 이미지를 기록한 후에 추가하되 <strong>버퍼가</strong> 삭제되기 전에 추가합니다:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD 카드에 저장하는 코드를 바꾸면 `setupSDCard` 및 `saveToSDCard` 함수를 제거해 코드를 정리할 수 있습니다.

1. 코드를 업로드하고 실행합니다. 카메라를 과일에 향하고 C 버튼을 누릅니다. 시리얼 모니터에 출력이 표시됩니다:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    촬영한 이미지와 다음 값을 Custom Vision의 **Predictions** 탭에서 확인할 수 있습니다.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ko/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 이 코드는 [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) 폴더에서 찾을 수 있습니다.

😀 과일 품질 분류 프로그램이 성공적으로 작동했습니다!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**면책 조항**:
이 문서는 AI 번역 서비스 [Co-op Translator](https://github.com/Azure/co-op-translator)를 사용하여 번역되었습니다. 정확성을 기하기 위해 노력하고 있으나, 자동 번역은 오류나 부정확한 부분이 있을 수 있음을 유의하시기 바랍니다. 원본 문서의 원어본이 권위 있는 자료로 간주되어야 합니다. 중요한 정보의 경우, 전문가의 인간 번역을 권장합니다. 이 번역 사용으로 인해 발생하는 오해나 잘못된 해석에 대해 당사는 책임을 지지 않습니다.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->