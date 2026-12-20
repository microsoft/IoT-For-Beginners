# படத்தை வகைப்படுத்துதல் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், கேமரா எடுத்த படத்தை வகைப்படுத்த Custom Vision சேவைக்கு அனுப்புவீர்கள்.

## படத்தை வகைப்படுத்துதல்

Wio Terminal-இலிருந்து படங்களை வகைப்படுத்த நீங்கள் அழைக்கக்கூடிய REST API-ஐ Custom Vision சேவை வழங்குகிறது. இந்த REST API HTTPS இணைப்பு வழியாக அணுகப்படுகிறது - அதாவது பாதுகாப்பான HTTP இணைப்பு.

HTTPS முனைப்புள்ளிகளுடன் தொடர்புகொள்ளும்போது, அணுகப்படும் சேவையகத்திடமிருந்து பொது விசைச் சான்றிதழைக் கோரவும், அது அனுப்பும் போக்குவரத்தை மறையாக்க அதைப் பயன்படுத்தவும் கிளையன்ட் குறியீடு தேவைப்படுகிறது. உங்கள் இணைய உலாவி இதைத் தானாகச் செய்கிறது, ஆனால் நுண்கட்டுப்படுத்திகள் அவ்வாறு செய்வதில்லை. இந்தச் சான்றிதழை நீங்கள் கைமுறையாகக் கோரி, REST API-க்கான பாதுகாப்பான இணைப்பை உருவாக்க அதைப் பயன்படுத்த வேண்டும். இந்தச் சான்றிதழ்கள் மாறுவதில்லை; எனவே, ஒரு சான்றிதழ் கிடைத்தவுடன், அதை உங்கள் பயன்பாட்டில் நேரடியாகக் குறியிடலாம்.

இந்தச் சான்றிதழ்களில் பொது விசைகள் உள்ளன; அவற்றைப் பாதுகாப்பாக வைத்திருக்க வேண்டியதில்லை. அவற்றை உங்கள் மூலக் குறியீட்டில் பயன்படுத்தி, GitHub போன்ற இடங்களில் பொதுவில் பகிரலாம்.

### பணி - SSL கிளையன்டை அமைத்தல்

1. திறக்கவும் `fruit-quality-detector` app திட்டம் ஏற்கெனவே திறக்கப்படவில்லை என்றால்.

1. திறக்கவும் `config.h` header கோப்பைத் திறந்து, பின்வருவனவற்றைச் சேர்க்கவும்:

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

    இது *Microsoft Azure DigiCert Global Root G2 சான்றிதழ்* - உலகளவில் பல Azure சேவைகள் பயன்படுத்தும் சான்றிதழ்களில் இதுவும் ஒன்று.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > வெளியீட்டில் DigiCert Global Root G2 சான்றிதழ் பட்டியலிடப்படும்.

1. திறக்கவும் `main.cpp` பின்வரும் include கட்டளையைச் சேர்க்கவும்:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include கட்டளைகளுக்குக் கீழே, இதன் ஒரு நிகழ்வை அறிவிக்கவும் `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    இந்த வகுப்பில் HTTPS வழியாக இணைய முனைப்புள்ளிகளுடன் தொடர்புகொள்வதற்கான குறியீடு உள்ளது.

1. இல் `connectWiFi` முறையில், DigiCert Global Root G2 சான்றிதழைப் பயன்படுத்துமாறு WiFiClientSecure-ஐ அமைக்கவும்:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### பணி - படத்தை வகைப்படுத்துதல்

1. பின்வருவதை கூடுதல் வரியாகச் சேர்க்கவும் `lib_deps` பட்டியலில் `platformio.ini` கோப்பில்:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    இது இறக்குமதி செய்கிறது [ArduinoJson](https://arduinojson.org), இது Arduino JSON நூலகமாகும்; REST API-இலிருந்து வரும் JSON பதிலைப் பகுக்கப் பயன்படும்.

1. இல் `config.h`Custom Vision சேவையிலிருந்து கிடைக்கும் கணிப்பு URL மற்றும் விசைக்கான மாறிலிகளைச் சேர்க்கவும்:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    மாற்றவும் `<PREDICTION_URL>` Custom Vision-இலிருந்து கிடைக்கும் கணிப்பு URL-ஐக் கொண்டு. மாற்றவும் `<PREDICTION_KEY>` கணிப்பு விசையைக் கொண்டு.

1. இல் `main.cpp`ArduinoJson நூலகத்திற்கான include கட்டளையைச் சேர்க்கவும்:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. பின்வரும் செயல்பாட்டைச் சேர்க்கவும் `main.cpp`இதற்கு மேலே `buttonPressed` செயல்பாடு.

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

    இந்தக் குறியீடு முதலில் ஒன்றை அறிவிப்பதன் மூலம் தொடங்குகிறது `HTTPClient` - இது REST API-களுடன் தொடர்புகொள்வதற்கான முறைகளைக் கொண்ட ஒரு வகுப்பு. பின்னர், கிளையன்டை கணிப்பு URL-உடன் இணைக்கிறது; இதற்கு `WiFiClientSecure` Azure பொது விசையுடன் அமைக்கப்பட்ட நிகழ்வைப் பயன்படுத்துகிறது.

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

    இங்குள்ள முக்கியமான பகுதி `predictions` வரிசை. இதில் கணிப்புகள் உள்ளன; ஒவ்வொரு குறிச்சொல்லுக்கும் அதன் பெயரும் நிகழ்தகவும் கொண்ட ஒரு பதிவு இருக்கும். திரும்பப் பெறப்படும் நிகழ்தகவுகள் 0-1 வரையிலான மிதவைப் புள்ளி எண்கள். 0 என்பது அந்தக் குறிச்சொல்லுடன் பொருந்துவதற்கான வாய்ப்பு 0% என்பதையும், 1 என்பது 100% என்பதையும் குறிக்கிறது.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. செயல்பாட்டில் `buttonPressed` SD கார்டில் சேமிக்கும் குறியீட்டை இதை அழைக்கும் வகையில் மாற்றவும் `classifyImage`, அல்லது படத்தை எழுதிய பிறகு அதைச் சேர்க்கவும்; ஆனால் **இதற்கு முன்** இடையகத்தை நீக்கவும்:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD கார்டில் சேமிக்கும் குறியீட்டை மாற்றினால், உங்கள் குறியீட்டிலிருந்து `setupSDCard` மற்றும் `saveToSDCard` செயல்பாடுகளை நீக்கி அதைச் சுருக்கலாம்.

1. உங்கள் குறியீட்டைப் பதிவேற்றி இயக்கவும். கேமராவைப் பழங்கள் சிலவற்றை நோக்கிச் சுட்டி, C பொத்தானை அழுத்தவும். தொடர் கண்காணிப்பியில் வெளியீட்டைக் காண்பீர்கள்:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    எடுக்கப்பட்ட படத்தையும், இந்த மதிப்புகளையும் Custom Vision-இல் உள்ள **கணிப்புகள்** தாவலில் காண முடியும்.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ta/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> இந்தக் குறியீட்டை [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் பழத்தின் தரத்தை வகைப்படுத்தும் நிரல் வெற்றிகரமாகச் செயல்பட்டது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->