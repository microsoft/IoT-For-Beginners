# ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ - Wio Terminal

ಪಾಠದ ಈ ಭಾಗದಲ್ಲಿ, ಕ್ಯಾಮೆರಾದಿಂದ ಸೆರೆಹಿಡಿದ ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಲು ನೀವು ಅದನ್ನು Custom Vision ಸೇವೆಗೆ ಕಳುಹಿಸುತ್ತೀರಿ.

## ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ

ಚಿತ್ರಗಳನ್ನು ವರ್ಗೀಕರಿಸಲು Wio Terminal ನಿಂದ ಕರೆ ಮಾಡಬಹುದಾದ REST API ಅನ್ನು Custom Vision ಸೇವೆ ಒದಗಿಸುತ್ತದೆ. ಈ REST API ಅನ್ನು HTTPS ಸಂಪರ್ಕದ ಮೂಲಕ ಪ್ರವೇಶಿಸಲಾಗುತ್ತದೆ - ಇದು ಸುರಕ್ಷಿತ HTTP ಸಂಪರ್ಕವಾಗಿದೆ.

HTTPS ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳೊಂದಿಗೆ ಸಂವಹನ ಮಾಡುವಾಗ, ಕ್ಲೈಂಟ್ ಕೋಡ್ ಪ್ರವೇಶಿಸುತ್ತಿರುವ ಸರ್ವರ್‌ನ ಸಾರ್ವಜನಿಕ ಕೀ ಪ್ರಮಾಣಪತ್ರವನ್ನು ವಿನಂತಿಸಿ, ಕಳುಹಿಸುವ ಡೇಟಾವನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲು ಅದನ್ನು ಬಳಸಬೇಕು. ನಿಮ್ಮ ವೆಬ್ ಬ್ರೌಸರ್ ಇದನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮಾಡುತ್ತದೆ, ಆದರೆ ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು ಹಾಗೆ ಮಾಡುವುದಿಲ್ಲ. ನೀವು ಈ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಕೈಯಾರೆ ವಿನಂತಿಸಿ, REST API ಗೆ ಸುರಕ್ಷಿತ ಸಂಪರ್ಕವನ್ನು ರಚಿಸಲು ಅದನ್ನು ಬಳಸಬೇಕಾಗುತ್ತದೆ. ಈ ಪ್ರಮಾಣಪತ್ರಗಳು ಬದಲಾಗುವುದಿಲ್ಲ, ಆದ್ದರಿಂದ ಒಮ್ಮೆ ಪ್ರಮಾಣಪತ್ರ ಪಡೆದ ನಂತರ ಅದನ್ನು ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಹಾರ್ಡ್‌ಕೋಡ್ ಮಾಡಬಹುದು.

ಈ ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಕೀಗಳಿರುತ್ತವೆ ಮತ್ತು ಅವುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಡಬೇಕಾಗಿಲ್ಲ. ಅವುಗಳನ್ನು ನಿಮ್ಮ ಮೂಲ ಕೋಡ್‌ನಲ್ಲಿ ಬಳಸಬಹುದು ಮತ್ತು GitHub ನಂತಹ ಸ್ಥಳಗಳಲ್ಲಿ ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಬಹುದು.

### ಕಾರ್ಯ - SSL ಕ್ಲೈಂಟ್ ಅನ್ನು ಹೊಂದಿಸಿ

1. ಈ `fruit-quality-detector` ಪ್ರಾಜೆಕ್ಟ್ ಈಗಾಗಲೇ ತೆರೆಯದಿದ್ದರೆ ತೆರೆಯಿರಿ.

1. ಈ `config.h` ಹೆಡರ್ ಫೈಲ್ ತೆರೆಯಿರಿ ಮತ್ತು ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ:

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

    ಇದು *Microsoft Azure DigiCert Global Root G2 ಪ್ರಮಾಣಪತ್ರ* - ಜಾಗತಿಕವಾಗಿ ಅನೇಕ Azure ಸೇವೆಗಳು ಬಳಸುವ ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿ ಇದೂ ಒಂದು.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > ಔಟ್‌ಪುಟ್‌ನಲ್ಲಿ DigiCert Global Root G2 ಪ್ರಮಾಣಪತ್ರವನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗುತ್ತದೆ.

1. ತೆರೆಯಿರಿ `main.cpp` ಮತ್ತು ಕೆಳಗಿನ include ನಿರ್ದೇಶನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include ನಿರ್ದೇಶನಗಳ ಕೆಳಗೆ, ಇದರ ಒಂದು ಇನ್‌ಸ್ಟನ್ಸ್ ಅನ್ನು ಘೋಷಿಸಿ `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    ಈ ವರ್ಗದಲ್ಲಿ HTTPS ಮೂಲಕ ವೆಬ್ ಎಂಡ್‌ಪಾಯಿಂಟ್‌ಗಳೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುವ ಕೋಡ್ ಇದೆ.

1. ಇದರ `connectWiFi` ವಿಧಾನದಲ್ಲಿ, DigiCert Global Root G2 ಪ್ರಮಾಣಪತ್ರವನ್ನು ಬಳಸುವಂತೆ WiFiClientSecure ಅನ್ನು ಹೊಂದಿಸಿ:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### ಕಾರ್ಯ - ಚಿತ್ರವನ್ನು ವರ್ಗೀಕರಿಸಿ

1. ಇದರ ಪಟ್ಟಿಗೆ ಹೆಚ್ಚುವರಿ ಸಾಲಾಗಿ ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ `lib_deps` ಇದರಲ್ಲಿರುವ `platformio.ini` ಫೈಲ್‌ಗೆ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ಇದು ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ [ArduinoJson](https://arduinojson.org), ಇದು Arduino JSON ಲೈಬ್ರರಿಯಾಗಿದ್ದು, REST API ನಿಂದ ಬಂದ JSON ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಡಿಕೋಡ್ ಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ.

1. ಇಲ್ಲಿ `config.h`Custom Vision ಸೇವೆಯಿಂದ ಭವಿಷ್ಯವಾಣಿ URL ಮತ್ತು ಕೀಗಾಗಿ ಸ್ಥಿರಾಂಕಗಳನ್ನು ಸೇರಿಸಿ:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<PREDICTION_URL>` Custom Vision ನಿಂದ ಪಡೆದ ಭವಿಷ್ಯವಾಣಿ URL ನೊಂದಿಗೆ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<PREDICTION_KEY>` ಭವಿಷ್ಯವಾಣಿ ಕೀಯೊಂದಿಗೆ.

1. ಇಲ್ಲಿ `main.cpp`ArduinoJson ಲೈಬ್ರರಿಗಾಗಿ include ನಿರ್ದೇಶನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. ಕೆಳಗಿನ ಕಾರ್ಯವನ್ನು ಇದಕ್ಕೆ ಸೇರಿಸಿ `main.cpp`, ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `buttonPressed` ಕಾರ್ಯ.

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

    ಈ ಕೋಡ್ ಮೊದಲು ಒಂದು `HTTPClient` ಅನ್ನು ಘೋಷಿಸುತ್ತದೆ - ಇದು REST API ಗಳೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ವಿಧಾನಗಳನ್ನು ಹೊಂದಿರುವ ವರ್ಗವಾಗಿದೆ. ನಂತರ Azure ಸಾರ್ವಜನಿಕ ಕೀಲಿಯೊಂದಿಗೆ ಹೊಂದಿಸಲಾದ `WiFiClientSecure` ಇನ್‌ಸ್ಟನ್ಸ್ ಬಳಸಿ ಕ್ಲೈಂಟ್ ಅನ್ನು ಭವಿಷ್ಯವಾಣಿ URL ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ.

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

    ಇಲ್ಲಿನ ಮುಖ್ಯ ಭಾಗವೆಂದರೆ `predictions` ಅರೇ. ಇದರಲ್ಲಿ ಭವಿಷ್ಯವಾಣಿಗಳಿದ್ದು, ಪ್ರತಿ ಟ್ಯಾಗ್‌ಗೆ ಅದರ ಹೆಸರು ಮತ್ತು ಸಂಭವನೀಯತೆಯನ್ನು ಹೊಂದಿರುವ ಒಂದು ಎಂಟ್ರಿ ಇರುತ್ತದೆ. ಹಿಂತಿರುಗಿಸಲಾದ ಸಂಭವನೀಯತೆಗಳು 0-1 ನಡುವಿನ ಫ್ಲೋಟಿಂಗ್-ಪಾಯಿಂಟ್ ಸಂಖ್ಯೆಗಳಾಗಿವೆ; 0 ಎಂದರೆ ಟ್ಯಾಗ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಸಾಧ್ಯತೆ 0%, ಮತ್ತು 1 ಎಂದರೆ 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ಇದರಲ್ಲಿನ `buttonPressed` ಕಾರ್ಯದಲ್ಲಿ, SD ಕಾರ್ಡ್‌ಗೆ ಉಳಿಸುವ ಕೋಡ್ ಅನ್ನು ಇದಕ್ಕೆ ಕರೆ ಮಾಡುವಂತೆ ಬದಲಾಯಿಸಿ `classifyImage`, ಅಥವಾ ಚಿತ್ರವನ್ನು ಬರೆದ ನಂತರ ಇದನ್ನು ಸೇರಿಸಿ, ಆದರೆ **ಇದಕ್ಕೂ ಮೊದಲು** ಬಫರ್ ಅಳಿಸಲಾಗುತ್ತದೆ:

    ```cpp
    classifyImage(buffer, length);
    ```

    > SD ಕಾರ್ಡ್‌ಗೆ ಉಳಿಸುವ ಕೋಡ್ ಅನ್ನು ಬದಲಾಯಿಸಿದರೆ, ನಿಮ್ಮ ಕೋಡ್‌ನಿಂದ ಇವುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಸರಳಗೊಳಿಸಬಹುದು `setupSDCard` ಮತ್ತು `saveToSDCard` ಕಾರ್ಯಗಳು.

1. ನಿಮ್ಮ ಕೋಡ್ ಅನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ರನ್ ಮಾಡಿ. ಕ್ಯಾಮೆರಾವನ್ನು ಕೆಲವು ಹಣ್ಣುಗಳತ್ತ ತೋರಿಸಿ C ಬಟನ್ ಒತ್ತಿರಿ. ಸರಣಿ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಔಟ್‌ಪುಟ್ ಕಾಣಿಸುತ್ತದೆ:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    ಸೆರೆಹಿಡಿದ ಚಿತ್ರವನ್ನು ಮತ್ತು ಈ ಮೌಲ್ಯಗಳನ್ನು Custom Vision ನ **Predictions** ಟ್ಯಾಬ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/kn/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> ಈ ಕೋಡ್ ಅನ್ನು ನೀವು [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ ವರ್ಗೀಕರಣ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->