# तस्बिर वर्गीकरण गर्नुहोस् - Wio Terminal

यस पाठको यस भागमा, तपाईं क्यामेराले खिचेको तस्बिरलाई वर्गीकरण गर्न Custom Vision सेवामा पठाउनुहुनेछ।

## तस्बिर वर्गीकरण गर्नुहोस्

Custom Vision सेवामा REST API छ, जसलाई Wio Terminal बाट तस्बिर वर्गीकरण गर्न प्रयोग गर्न सकिन्छ। यो REST API HTTPS जडानमार्फत पहुँच गरिन्छ — यो सुरक्षित HTTP जडान हो।

HTTPS एन्डपोइन्टहरूसँग काम गर्दा, क्लाइन्ट कोडले पहुँच गरिरहेको सर्भरबाट सार्वजनिक कुञ्जी प्रमाणपत्र माग्नुपर्छ र पठाउने ट्राफिक इन्क्रिप्ट गर्न त्यसलाई प्रयोग गर्नुपर्छ। तपाईंको वेब ब्राउजरले यो काम आफैँ गर्छ, तर माइक्रोकन्ट्रोलरहरूले गर्दैनन्। तपाईंले यो प्रमाणपत्र म्यानुअल रूपमा मागेर REST API मा सुरक्षित जडान बनाउन प्रयोग गर्नुपर्नेछ। यी प्रमाणपत्रहरू परिवर्तन हुँदैनन्, त्यसैले एकपटक प्रमाणपत्र पाएपछि, यसलाई आफ्नो अनुप्रयोगमा हार्डकोड गर्न सकिन्छ।

यी प्रमाणपत्रहरूमा सार्वजनिक कुञ्जीहरू हुन्छन् र तिनलाई सुरक्षित राख्न आवश्यक पर्दैन। तपाईंले तिनलाई आफ्नो स्रोत कोडमा प्रयोग गर्न र GitHub जस्ता ठाउँहरूमा सार्वजनिक रूपमा साझा गर्न सक्नुहुन्छ।

### कार्य - SSL क्लाइन्ट सेटअप गर्नुहोस्

1. खोल्नुहोस् `fruit-quality-detector` यदि पहिले नै खुला छैन भने app प्रोजेक्ट।

1. खोल्नुहोस् `config.h` हेडर फाइल र निम्न सामग्री थप्नुहोस्:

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

    यो *Microsoft Azure DigiCert Global Root G2 प्रमाणपत्र* हो — यो विश्वभरका धेरै Azure सेवाहरूले प्रयोग गर्ने प्रमाणपत्रहरूमध्ये एउटा हो।

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > आउटपुटमा DigiCert Global Root G2 प्रमाणपत्र देखिनेछ।

1. खोल्नुहोस् `main.cpp` र निम्न include निर्देशन थप्नुहोस्:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include निर्देशनहरूमुनि, यसको एउटा instance घोषणा गर्नुहोस् `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    यो क्लासमा HTTPS मार्फत वेब एन्डपोइन्टहरूसँग सञ्चार गर्ने कोड हुन्छ।

1. यसको `connectWiFi` विधिमा, WiFiClientSecure लाई DigiCert Global Root G2 प्रमाणपत्र प्रयोग गर्ने गरी सेट गर्नुहोस्:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### कार्य - तस्बिर वर्गीकरण गर्नुहोस्

1. निम्नलाई `lib_deps` सूचीमा अतिरिक्त पङ्क्तिका रूपमा `platformio.ini` फाइलमा थप्नुहोस्:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यसले आयात गर्छ [ArduinoJson](https://arduinojson.org), Arduino JSON लाइब्रेरी, जसलाई REST API बाट आएको JSON प्रतिक्रियालाई डिकोड गर्न प्रयोग गरिनेछ।

1. यसमा `config.h`Custom Vision सेवाबाट प्राप्त पूर्वानुमान URL र Key का लागि स्थिराङ्कहरू थप्नुहोस्:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    लाई बदल्नुहोस् `<PREDICTION_URL>` Custom Vision को पूर्वानुमान URL ले। लाई बदल्नुहोस् `<PREDICTION_KEY>` पूर्वानुमान कुञ्जीले।

1. यसमा `main.cpp`ArduinoJson लाइब्रेरीका लागि include निर्देशन थप्नुहोस्:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. निम्न फङ्सन थप्नुहोस् `main.cpp`मा, `buttonPressed` फङ्सनभन्दा माथि।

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

    यो कोडले सुरुमा एउटा `HTTPClient` घोषणा गर्छ — यो REST API सँग अन्तरक्रिया गर्ने विधिहरू भएको क्लास हो। त्यसपछि यसले क्लाइन्टलाई पूर्वानुमान URL मा जडान गर्छ, र `WiFiClientSecure` Azure सार्वजनिक कुञ्जीसहित सेटअप गरिएको instance प्रयोग गर्छ।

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

    यहाँको महत्त्वपूर्ण भाग `predictions` एरे हो। यसमा पूर्वानुमानहरू हुन्छन्; प्रत्येक ट्यागका लागि एउटा प्रविष्टिमा ट्यागको नाम र सम्भाव्यता हुन्छ। फर्काइएका सम्भाव्यताहरू 0-1 बीचका फ्लोटिङ-पोइन्ट सङ्ख्या हुन्। 0 भनेको ट्यागसँग मेल खाने सम्भावना 0% र 1 भनेको 100% हो।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. यसको `buttonPressed` फङ्सनमा, SD कार्डमा बचत गर्ने कोडलाई यसको कलले बदल्नुहोस् `classifyImage`वा तस्बिर लेखिसकेपछि थप्नुहोस्, तर **भन्दा पहिले** बफर मेटाइन्छ:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 यदि तपाईंले SD कार्डमा बचत गर्ने कोड बदल्नुभयो भने, तपाईंले `setupSDCard` र `saveToSDCard` फङ्सनहरू हटाएर आफ्नो कोड सफा गर्न सक्नुहुन्छ।

1. आफ्नो कोड अपलोड गरेर चलाउनुहोस्। क्यामेरालाई केही फलतर्फ तेर्स्याउनुहोस् र C बटन थिच्नुहोस्। सिरियल मनिटरमा आउटपुट देख्नुहुनेछ:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    खिचिएको तस्बिर र यी मानहरू **पूर्वानुमानहरू** ट्याबमा Custom Vision भित्र देख्न सक्नुहुनेछ।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ne/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 तपाईंले यो कोड [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको फलको गुणस्तर वर्गीकरण गर्ने कार्यक्रम सफल भयो!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->