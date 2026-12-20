# प्रतिमेचे वर्गीकरण करा - Wio Terminal

या धड्याच्या भागात, कॅमेऱ्याने टिपलेली प्रतिमा वर्गीकृत करण्यासाठी तुम्ही ती Custom Vision सेवेकडे पाठवाल.

## प्रतिमेचे वर्गीकरण करा

Custom Vision सेवेमध्ये REST API आहे, ज्याला Wio Terminal वरून प्रतिमांचे वर्गीकरण करण्यासाठी कॉल करता येते. या REST API ला HTTPS कनेक्शनद्वारे—म्हणजे सुरक्षित HTTP कनेक्शनद्वारे—प्रवेश केला जातो.

HTTPS एंडपॉइंटशी संवाद साधताना, क्लायंट कोडने वापरल्या जाणाऱ्या सर्व्हरकडून सार्वजनिक की प्रमाणपत्र मागवावे आणि पाठवला जाणारा डेटा एन्क्रिप्ट करण्यासाठी त्याचा वापर करावा लागतो. तुमचा वेब ब्राउझर हे आपोआप करतो, परंतु मायक्रोकंट्रोलर तसे करत नाहीत. तुम्हाला हे प्रमाणपत्र स्वतः मागवावे लागेल आणि REST API शी सुरक्षित कनेक्शन तयार करण्यासाठी त्याचा वापर करावा लागेल. ही प्रमाणपत्रे बदलत नाहीत, त्यामुळे एकदा प्रमाणपत्र मिळाल्यावर ते तुमच्या ॲप्लिकेशनमध्ये थेट कोडमध्ये समाविष्ट करता येते.

या प्रमाणपत्रांमध्ये सार्वजनिक की असतात आणि त्यांना सुरक्षित ठेवण्याची गरज नसते. तुम्ही त्यांचा वापर तुमच्या सोर्स कोडमध्ये करू शकता आणि GitHub सारख्या ठिकाणी सार्वजनिकपणे शेअर करू शकता.

### कार्य - SSL क्लायंट सेट अप करा

1. उघडा `fruit-quality-detector` प्रोजेक्ट आधीच उघडा नसेल तर.

1. उघडा `config.h` हेडर फाइल, आणि पुढील मजकूर जोडा:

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

    हे आहे *Microsoft Azure DigiCert Global Root G2 प्रमाणपत्र* - जगभरातील अनेक Azure सेवांद्वारे वापरल्या जाणाऱ्या प्रमाणपत्रांपैकी हे एक आहे.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > आउटपुटमध्ये DigiCert Global Root G2 प्रमाणपत्र दिसेल.

1. उघडा `main.cpp` आणि पुढील include निर्देश जोडा:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include निर्देशांच्या खाली, याचे एक उदाहरण घोषित करा `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    या वर्गामध्ये HTTPS द्वारे वेब एंडपॉइंटशी संवाद साधण्यासाठीचा कोड आहे.

1. मधील `connectWiFi` मेथडमध्ये, DigiCert Global Root G2 प्रमाणपत्र वापरण्यासाठी WiFiClientSecure सेट करा:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### कार्य - प्रतिमेचे वर्गीकरण करा

1. पुढील ओळ अतिरिक्त म्हणून जोडा `lib_deps` यादीमध्ये `platformio.ini` फाइल:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    यामुळे आयात होते [ArduinoJson](https://arduinojson.org), ही Arduino JSON लायब्ररी आहे आणि REST API कडून मिळालेला JSON प्रतिसाद डीकोड करण्यासाठी वापरली जाईल.

1. मध्ये `config.h`, Custom Vision सेवेकडून मिळालेल्या प्रेडिक्शन URL आणि कीसाठी कॉन्स्टंट जोडा:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    याऐवजी `<PREDICTION_URL>` Custom Vision मधील प्रेडिक्शन URL वापरा. याऐवजी `<PREDICTION_KEY>` प्रेडिक्शन की वापरा.

1. मध्ये `main.cpp`, ArduinoJson लायब्ररीसाठी include निर्देश जोडा:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. पुढील फंक्शन जोडा `main.cpp`, याच्या आधी `buttonPressed` फंक्शन.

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

    हा कोड सुरुवातीला एक घोषित करतो `HTTPClient` - REST API शी संवाद साधण्यासाठी मेथड असलेला वर्ग. त्यानंतर तो क्लायंटला प्रेडिक्शन URL शी जोडतो; यासाठी `WiFiClientSecure` Azure सार्वजनिक कीसह सेट अप केलेले उदाहरण वापरले जाते.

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

    येथे महत्त्वाचा भाग म्हणजे `predictions` ॲरे. यात प्रेडिक्शन्स असतात; प्रत्येक टॅगसाठी एक नोंद असते, ज्यामध्ये टॅगचे नाव आणि त्याची संभाव्यता दिलेली असते. परत मिळणाऱ्या संभाव्यता 0 ते 1 मधील फ्लोटिंग-पॉइंट संख्या असतात. 0 म्हणजे टॅगशी जुळण्याची शक्यता 0%, तर 1 म्हणजे 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. मधील `buttonPressed` फंक्शनमध्ये, SD कार्डवर सेव्ह करणारा कोड काढून त्याऐवजी याला कॉल करा `classifyImage`, किंवा प्रतिमा लिहिल्यानंतर ते जोडा, पण **याआधी** बफर हटवला जातो:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD कार्डवर सेव्ह करणारा कोड तुम्ही बदलल्यास, तुमचा कोड स्वच्छ ठेवण्यासाठी हे काढून टाकू शकता `setupSDCard` आणि `saveToSDCard` फंक्शन्स.

1. तुमचा कोड अपलोड करून चालवा. कॅमेरा काही फळांकडे रोखा आणि C बटण दाबा. तुम्हाला आउटपुट सिरियल मॉनिटरमध्ये दिसेल:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    टिपलेली प्रतिमा आणि ही मूल्ये तुम्हाला **Predictions** Custom Vision मधील टॅबमध्ये दिसतील.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/mr/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 हा कोड तुम्हाला येथे मिळेल [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) फोल्डरमध्ये.

😀 तुमचा फळांच्या गुणवत्तेचे वर्गीकरण करणारा प्रोग्राम यशस्वी झाला!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->