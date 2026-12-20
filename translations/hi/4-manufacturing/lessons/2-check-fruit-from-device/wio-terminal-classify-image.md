# किसी छवि का वर्गीकरण करें - Wio Terminal

इस पाठ के भाग में, आप कैमरे से ली गई छवि को वर्गीकृत करने के लिए Custom Vision सेवा को भेजेंगे।

## किसी छवि का वर्गीकरण करें

Custom Vision सेवा में एक REST API है, जिसे आप Wio Terminal से छवियों का वर्गीकरण करने के लिए कॉल कर सकते हैं। इस REST API को HTTPS कनेक्शन के ज़रिए एक्सेस किया जाता है - यह एक सुरक्षित HTTP कनेक्शन है।

HTTPS एंडपॉइंट के साथ काम करते समय, क्लाइंट कोड को एक्सेस किए जा रहे सर्वर से सार्वजनिक कुंजी प्रमाणपत्र माँगना होता है और भेजे जाने वाले ट्रैफ़िक को एन्क्रिप्ट करने के लिए उसका उपयोग करना होता है। आपका वेब ब्राउज़र यह काम अपने-आप करता है, लेकिन माइक्रोकंट्रोलर ऐसा नहीं करते। आपको यह प्रमाणपत्र मैन्युअल रूप से माँगना होगा और REST API से सुरक्षित कनेक्शन बनाने के लिए इसका उपयोग करना होगा। ये प्रमाणपत्र बदलते नहीं हैं, इसलिए एक बार प्रमाणपत्र प्राप्त हो जाने पर, इसे आपके एप्लिकेशन में हार्ड-कोड किया जा सकता है।

इन प्रमाणपत्रों में सार्वजनिक कुंजियाँ होती हैं, जिन्हें सुरक्षित रखने की आवश्यकता नहीं होती। आप इन्हें अपने स्रोत कोड में उपयोग कर सकते हैं और GitHub जैसी जगहों पर सार्वजनिक रूप से साझा कर सकते हैं।

### कार्य - SSL क्लाइंट सेट अप करें

1. खोलें `fruit-quality-detector` प्रोजेक्ट, यदि वह पहले से खुला नहीं है।

1. खोलें `config.h` हेडर फ़ाइल और निम्नलिखित जोड़ें:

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

    यह है *Microsoft Azure DigiCert Global Root G2 प्रमाणपत्र* - यह दुनिया भर में Azure की कई सेवाओं द्वारा उपयोग किए जाने वाले प्रमाणपत्रों में से एक है।

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > आउटपुट में DigiCert Global Root G2 प्रमाणपत्र सूचीबद्ध होगा।

1. खोलें `main.cpp` और निम्नलिखित include निर्देश जोड़ें:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include निर्देशों के नीचे, इसका एक इंस्टेंस घोषित करें `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    इस क्लास में HTTPS के ज़रिए वेब एंडपॉइंट के साथ संचार करने का कोड शामिल है।

1. विधि में `connectWiFi` WiFiClientSecure को DigiCert Global Root G2 प्रमाणपत्र का उपयोग करने के लिए सेट करें:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### कार्य - किसी छवि का वर्गीकरण करें

1. निम्नलिखित को अतिरिक्त पंक्ति के रूप में जोड़ें `lib_deps` सूची में `platformio.ini` फ़ाइल:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यह आयात करता है [ArduinoJson](https://arduinojson.org), एक Arduino JSON लाइब्रेरी, जिसका उपयोग REST API से मिले JSON प्रतिसाद को डिकोड करने के लिए किया जाएगा।

1. में `config.h`Custom Vision सेवा से प्रेडिक्शन URL और कुंजी के लिए कॉन्स्टेंट जोड़ें:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    को इसके स्थान पर रखें `<PREDICTION_URL>` Custom Vision से मिले प्रेडिक्शन URL से बदलें। को इसके स्थान पर रखें `<PREDICTION_KEY>` प्रेडिक्शन कुंजी से।

1. में `main.cpp`ArduinoJson लाइब्रेरी के लिए include निर्देश जोड़ें:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. निम्नलिखित फ़ंक्शन इसमें जोड़ें `main.cpp`, इसके ऊपर `buttonPressed` फ़ंक्शन।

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

    यह कोड सबसे पहले एक घोषित करता है `HTTPClient` - यह एक क्लास है जिसमें REST API के साथ काम करने के तरीके शामिल हैं। इसके बाद यह क्लाइंट को प्रेडिक्शन URL से जोड़ता है, जिसका उपयोग करके `WiFiClientSecure` इंस्टेंस सेट किया गया था, जिसमें Azure की सार्वजनिक कुंजी है।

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

    यहाँ महत्वपूर्ण हिस्सा है `predictions` ऐरे। इसमें प्रेडिक्शन होते हैं; हर टैग के लिए एक प्रविष्टि होती है, जिसमें टैग का नाम और उसकी संभावना शामिल होती है। लौटाई गई संभावनाएँ 0-1 तक की फ़्लोटिंग-पॉइंट संख्याएँ होती हैं, जहाँ 0 का अर्थ है कि टैग से मेल खाने की संभावना 0% है और 1 का अर्थ है कि संभावना 100% है।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. में `buttonPressed` फ़ंक्शन में, या तो SD कार्ड में सेव करने वाले कोड को इसके कॉल से बदलें `classifyImage`, या छवि लिखे जाने के बाद इसे जोड़ें, लेकिन **इससे पहले कि** बफ़र हटाया जाए:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 यदि आप SD कार्ड में सेव करने वाले कोड को बदलते हैं, तो आप `setupSDCard` और `saveToSDCard` फ़ंक्शनों को हटाकर अपना कोड साफ़-सुथरा कर सकते हैं।

1. अपना कोड अपलोड करें और चलाएँ। कैमरे को किसी फल की ओर करें और C बटन दबाएँ। आपको सीरियल मॉनिटर में आउटपुट दिखाई देगा:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    आप ली गई छवि और ये मान Custom Vision के **Predictions** टैब में देख पाएँगे।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/hi/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 यह कोड आपको यहाँ मिलेगा [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) फ़ोल्डर।

😀 आपके फल की गुणवत्ता का वर्गीकरण करने वाला प्रोग्राम सफल रहा!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->