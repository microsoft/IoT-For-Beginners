# ਇੱਕ ਚਿੱਤਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਕੈਮਰੇ ਨਾਲ ਕੈਪਚਰ ਕੀਤਾ ਚਿੱਤਰ Custom Vision ਸੇਵਾ ਨੂੰ ਭੇਜੋਗੇ, ਤਾਂ ਜੋ ਇਸਦਾ ਵਰਗੀਕਰਨ ਕੀਤਾ ਜਾ ਸਕੇ।

## ਇੱਕ ਚਿੱਤਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰੋ

Custom Vision ਸੇਵਾ ਵਿੱਚ ਇੱਕ REST API ਹੈ, ਜਿਸਨੂੰ ਤੁਸੀਂ Wio Terminal ਤੋਂ ਚਿੱਤਰਾਂ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਲਈ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ REST API ਤੱਕ HTTPS ਕਨੈਕਸ਼ਨ ਰਾਹੀਂ ਪਹੁੰਚਿਆ ਜਾਂਦਾ ਹੈ—ਇੱਕ ਸੁਰੱਖਿਅਤ HTTP ਕਨੈਕਸ਼ਨ।

HTTPS ਐਂਡਪੌਇੰਟਾਂ ਨਾਲ ਸੰਚਾਰ ਕਰਦੇ ਸਮੇਂ, ਕਲਾਇੰਟ ਕੋਡ ਨੂੰ ਐਕਸੈਸ ਕੀਤੇ ਜਾ ਰਹੇ ਸਰਵਰ ਤੋਂ ਪਬਲਿਕ ਕੀ ਸਰਟੀਫਿਕੇਟ ਮੰਗਣਾ ਅਤੇ ਭੇਜੇ ਜਾਣ ਵਾਲੇ ਟ੍ਰੈਫਿਕ ਨੂੰ ਐਨਕ੍ਰਿਪਟ ਕਰਨ ਲਈ ਇਸਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪੈਂਦੀ ਹੈ। ਤੁਹਾਡਾ ਵੈੱਬ ਬ੍ਰਾਊਜ਼ਰ ਇਹ ਆਪਣੇ-ਆਪ ਕਰਦਾ ਹੈ, ਪਰ ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਅਜਿਹਾ ਨਹੀਂ ਕਰਦੇ। ਤੁਹਾਨੂੰ ਇਹ ਸਰਟੀਫਿਕੇਟ ਹੱਥੀਂ ਮੰਗਣਾ ਪਵੇਗਾ ਅਤੇ REST API ਨਾਲ ਸੁਰੱਖਿਅਤ ਕਨੈਕਸ਼ਨ ਬਣਾਉਣ ਲਈ ਇਸਦੀ ਵਰਤੋਂ ਕਰਨੀ ਪਵੇਗੀ। ਇਹ ਸਰਟੀਫਿਕੇਟ ਨਹੀਂ ਬਦਲਦੇ, ਇਸ ਲਈ ਇੱਕ ਵਾਰ ਸਰਟੀਫਿਕੇਟ ਮਿਲ ਜਾਣ 'ਤੇ ਇਸਨੂੰ ਤੁਹਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਵਿੱਚ ਹਾਰਡ-ਕੋਡ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।

ਇਨ੍ਹਾਂ ਸਰਟੀਫਿਕੇਟਾਂ ਵਿੱਚ ਪਬਲਿਕ ਕੀਜ਼ ਹੁੰਦੀਆਂ ਹਨ ਅਤੇ ਇਨ੍ਹਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਰੱਖਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ। ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਸਰੋਤ ਕੋਡ ਵਿੱਚ ਵਰਤ ਸਕਦੇ ਹੋ ਅਤੇ GitHub ਵਰਗੀਆਂ ਥਾਵਾਂ 'ਤੇ ਜਨਤਕ ਤੌਰ 'ਤੇ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹੋ।

### ਕੰਮ - SSL ਕਲਾਇੰਟ ਸੈੱਟ ਅੱਪ ਕਰੋ

1. ਖੋਲ੍ਹੋ `fruit-quality-detector` ਐਪ ਪ੍ਰੋਜੈਕਟ, ਜੇ ਇਹ ਪਹਿਲਾਂ ਹੀ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` ਹੈਡਰ ਫ਼ਾਈਲ ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਹੈ *Microsoft Azure DigiCert Global Root G2 ਸਰਟੀਫਿਕੇਟ* - ਇਹ ਦੁਨੀਆ ਭਰ ਵਿੱਚ Azure ਦੀਆਂ ਕਈ ਸੇਵਾਵਾਂ ਵੱਲੋਂ ਵਰਤੇ ਜਾਂਦੇ ਸਰਟੀਫਿਕੇਟਾਂ ਵਿੱਚੋਂ ਇੱਕ ਹੈ।

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > ਆਉਟਪੁੱਟ ਵਿੱਚ DigiCert Global Root G2 ਸਰਟੀਫਿਕੇਟ ਦੀ ਸੂਚੀ ਹੋਵੇਗੀ।

1. ਖੋਲ੍ਹੋ `main.cpp` ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ include ਨਿਰਦੇਸ਼ ਜੋੜੋ:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include ਨਿਰਦੇਸ਼ਾਂ ਤੋਂ ਹੇਠਾਂ, ਦੀ ਇੱਕ ਇੰਸਟੈਂਸ ਘੋਸ਼ਿਤ ਕਰੋ `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    ਇਸ ਕਲਾਸ ਵਿੱਚ HTTPS ਰਾਹੀਂ ਵੈੱਬ ਐਂਡਪੌਇੰਟਾਂ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਵਾਲਾ ਕੋਡ ਹੈ।

1. ਵਿਧੀ ਵਿੱਚ, WiFiClientSecure ਨੂੰ DigiCert Global Root G2 ਸਰਟੀਫਿਕੇਟ ਵਰਤਣ ਲਈ ਸੈੱਟ ਕਰੋ: `connectWiFi` ਫ਼ਾਈਲ ਵਿੱਚ:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### ਕੰਮ - ਇੱਕ ਚਿੱਤਰ ਦਾ ਵਰਗੀਕਰਨ ਕਰੋ

1. ਹੇਠਾਂ ਦਿੱਤੀ ਲਾਈਨ ਨੂੰ ਵਾਧੂ ਲਾਈਨ ਵਜੋਂ ਜੋੜੋ `lib_deps` ਸੂਚੀ ਵਿੱਚ `platformio.ini` ਫ਼ਾਈਲ:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ਇਹ ਇੰਪੋਰਟ ਕਰਦਾ ਹੈ [ArduinoJson](https://arduinojson.org), ਇੱਕ Arduino JSON ਲਾਇਬ੍ਰੇਰੀ, ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ REST API ਤੋਂ ਮਿਲੇ JSON ਜਵਾਬ ਨੂੰ ਡੀਕੋਡ ਕਰਨ ਲਈ ਕੀਤੀ ਜਾਵੇਗੀ।

1. ਵਿੱਚ `config.h`, Custom Vision ਸੇਵਾ ਤੋਂ ਮਿਲਣ ਵਾਲੇ ਪੂਰਵ-ਅਨੁਮਾਨ URL ਅਤੇ Key ਲਈ ਸਥਿਰਾਂਕ ਜੋੜੋ:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    ਨੂੰ ਬਦਲੋ `<PREDICTION_URL>` ਨੂੰ Custom Vision ਦੇ ਪੂਰਵ-ਅਨੁਮਾਨ URL ਨਾਲ ਬਦਲੋ। ਬਦਲੋ `<PREDICTION_KEY>` ਨੂੰ ਪੂਰਵ-ਅਨੁਮਾਨ ਕੁੰਜੀ ਨਾਲ।

1. ਵਿੱਚ `main.cpp`, ArduinoJson ਲਾਇਬ੍ਰੇਰੀ ਲਈ include ਨਿਰਦੇਸ਼ ਜੋੜੋ:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. ਹੇਠਾਂ ਦਿੱਤਾ ਫੰਕਸ਼ਨ ਜੋੜੋ `main.cpp`, ਤੋਂ ਪਹਿਲਾਂ `buttonPressed` ਫੰਕਸ਼ਨ।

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

    ਇਹ ਕੋਡ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਇੱਕ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ `HTTPClient` - ਇੱਕ ਕਲਾਸ ਜਿਸ ਵਿੱਚ REST APIs ਨਾਲ ਕੰਮ ਕਰਨ ਦੇ ਢੰਗ ਹਨ। ਫਿਰ ਇਹ ਕਲਾਇੰਟ ਨੂੰ ਪੂਰਵ-ਅਨੁਮਾਨ URL ਨਾਲ ਜੋੜਦਾ ਹੈ, ਅਤੇ ਇਸ ਲਈ ਵਰਤਦਾ ਹੈ `WiFiClientSecure` ਇੰਸਟੈਂਸ, ਜਿਸਨੂੰ Azure ਪਬਲਿਕ ਕੀ ਨਾਲ ਸੈੱਟ ਅੱਪ ਕੀਤਾ ਗਿਆ ਸੀ।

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

    ਇੱਥੇ ਮਹੱਤਵਪੂਰਨ ਹਿੱਸਾ ਹੈ `predictions` ਐਰੇ। ਇਸ ਵਿੱਚ ਪੂਰਵ-ਅਨੁਮਾਨ ਹੁੰਦੇ ਹਨ, ਹਰ ਟੈਗ ਲਈ ਇੱਕ ਐਂਟਰੀ ਹੁੰਦੀ ਹੈ ਜਿਸ ਵਿੱਚ ਟੈਗ ਦਾ ਨਾਮ ਅਤੇ ਸੰਭਾਵਨਾ ਦਿੱਤੀ ਹੁੰਦੀ ਹੈ। ਵਾਪਸ ਕੀਤੀਆਂ ਸੰਭਾਵਨਾਵਾਂ 0-1 ਦੇ ਫਲੋਟਿੰਗ-ਪੌਇੰਟ ਨੰਬਰ ਹੁੰਦੇ ਹਨ; 0 ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਟੈਗ ਨਾਲ ਮੇਲ ਹੋਣ ਦੀ ਸੰਭਾਵਨਾ 0% ਹੈ ਅਤੇ 1 ਦਾ ਮਤਲਬ ਹੈ 100%।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ਵਿੱਚ `buttonPressed` ਫੰਕਸ਼ਨ, ਜਾਂ ਤਾਂ SD ਕਾਰਡ 'ਤੇ ਸੇਵ ਕਰਨ ਵਾਲੇ ਕੋਡ ਨੂੰ ਦੀ ਕਾਲ ਨਾਲ ਬਦਲੋ `classifyImage`, ਜਾਂ ਚਿੱਤਰ ਲਿਖੇ ਜਾਣ ਤੋਂ ਬਾਅਦ ਇਸਨੂੰ ਜੋੜੋ, ਪਰ **ਪਹਿਲਾਂ** ਬਫ਼ਰ ਮਿਟਾਇਆ ਜਾਵੇ:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 ਜੇ ਤੁਸੀਂ SD ਕਾਰਡ 'ਤੇ ਸੇਵ ਕਰਨ ਵਾਲੇ ਕੋਡ ਨੂੰ ਬਦਲ ਦਿੰਦੇ ਹੋ, ਤਾਂ ਤੁਸੀਂ ਹਟਾ ਕੇ ਆਪਣਾ ਕੋਡ ਸਾਫ਼-ਸੁਥਰਾ ਕਰ ਸਕਦੇ ਹੋ `setupSDCard` ਅਤੇ `saveToSDCard` ਫੰਕਸ਼ਨਾਂ ਨੂੰ।

1. ਆਪਣਾ ਕੋਡ ਅੱਪਲੋਡ ਕਰਕੇ ਚਲਾਓ। ਕੈਮਰਾ ਕੁਝ ਫਲਾਂ ਵੱਲ ਕਰੋ ਅਤੇ C ਬਟਨ ਦਬਾਓ। ਤੁਹਾਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਆਉਟਪੁੱਟ ਦਿਖਾਈ ਦੇਵੇਗੀ:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    ਤੁਸੀਂ ਲਿਆ ਗਿਆ ਚਿੱਤਰ ਅਤੇ ਇਹ ਮੁੱਲ **ਪੂਰਵ-ਅਨੁਮਾਨ** Custom Vision ਦੀ ਟੈਬ ਵਿੱਚ ਦੇਖ ਸਕੋਗੇ।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/pa/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਹਾਡਾ ਫਲਾਂ ਦੀ ਗੁਣਵੱਤਾ ਦਾ ਵਰਗੀਕਰਨ ਕਰਨ ਵਾਲਾ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->