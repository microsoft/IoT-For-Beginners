# تصویر کی درجہ بندی کریں - Wio Terminal

سبق کے اس حصے میں، آپ کیمرے سے لی گئی تصویر کو درجہ بندی کے لیے Custom Vision سروس کو بھیجیں گے۔

## تصویر کی درجہ بندی کریں

Custom Vision سروس میں ایک REST API ہے جسے آپ Wio Terminal سے تصاویر کی درجہ بندی کے لیے استعمال کر سکتے ہیں۔ اس REST API تک HTTPS کنکشن کے ذریعے رسائی حاصل کی جاتی ہے—یہ ایک محفوظ HTTP کنکشن ہے۔

HTTPS اینڈپوائنٹس کے ساتھ تعامل کرتے وقت، کلائنٹ کوڈ کو رسائی حاصل کیے جانے والے سرور سے عوامی کلید کا سرٹیفکیٹ مانگنا ہوتا ہے، اور بھیجے جانے والے ڈیٹا کو خفیہ کرنے کے لیے اسے استعمال کرنا ہوتا ہے۔ آپ کا ویب براؤزر یہ کام خودکار طور پر کرتا ہے، لیکن مائیکروکنٹرولرز ایسا نہیں کرتے۔ آپ کو یہ سرٹیفکیٹ دستی طور پر حاصل کرنا ہوگا اور REST API سے محفوظ کنکشن بنانے کے لیے اسے استعمال کرنا ہوگا۔ یہ سرٹیفکیٹس تبدیل نہیں ہوتے، اس لیے ایک بار سرٹیفکیٹ حاصل ہوجائے تو اسے آپ کی ایپلیکیشن میں براہِ راست کوڈ کیا جا سکتا ہے۔

ان سرٹیفکیٹس میں عوامی کلیدیں ہوتی ہیں، جنہیں محفوظ رکھنے کی ضرورت نہیں ہوتی۔ آپ انہیں اپنے سورس کوڈ میں استعمال کر سکتے ہیں اور GitHub جیسی جگہوں پر عوامی طور پر شیئر کر سکتے ہیں۔

### کام - SSL کلائنٹ ترتیب دیں

1. کھولیں `fruit-quality-detector` ایپ پروجیکٹ، اگر یہ پہلے سے کھلا نہ ہو۔

1. کھولیں `config.h` ہیڈر فائل، اور درج ذیل شامل کریں:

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

    یہ ہے *Microsoft Azure DigiCert Global Root G2 سرٹیفکیٹ* - یہ دنیا بھر میں Azure کی بہت سی سروسز کے زیرِ استعمال سرٹیفکیٹس میں سے ایک ہے۔

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > آؤٹ پٹ میں DigiCert Global Root G2 سرٹیفکیٹ کی فہرست ہوگی۔

1. کھولیں `main.cpp` اور درج ذیل include ہدایت شامل کریں:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include ہدایات کے نیچے، ایک `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    کی آبجیکٹ کا اعلان کریں۔

1. طریقے میں، WiFiClientSecure کو DigiCert Global Root G2 سرٹیفکیٹ استعمال کرنے کے لیے ترتیب دیں: `connectWiFi` طریقے میں، WiFiClientSecure کو DigiCert Global Root G2 سرٹیفکیٹ استعمال کرنے کے لیے ترتیب دیں:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### کام - تصویر کی درجہ بندی کریں

1. درج ذیل کو `lib_deps` کی فہرست میں ایک اضافی سطر کے طور پر `platformio.ini` فائل میں شامل کریں:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    یہ درآمد کرتا ہے [ArduinoJson](https://arduinojson.org), جو Arduino کی JSON لائبریری ہے، اور اسے REST API سے موصول ہونے والے JSON جواب کو ڈی کوڈ کرنے کے لیے استعمال کیا جائے گا۔

1. میں `config.h`, Custom Vision سروس سے پیش گوئی کا URL اور کلید رکھنے والے مستقل متغیرات شامل کریں:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    کو تبدیل کریں `<PREDICTION_URL>` کو Custom Vision کے پیش گوئی والے URL سے تبدیل کریں۔ تبدیل کریں `<PREDICTION_KEY>` کو پیش گوئی کی کلید سے۔

1. میں `main.cpp`, ArduinoJson لائبریری کے لیے include ہدایت شامل کریں:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. درج ذیل فنکشن شامل کریں `main.cpp`, اس سے پہلے `buttonPressed` فنکشن کے۔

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

    یہ کوڈ سب سے پہلے ایک `HTTPClient` کا اعلان کرتا ہے—یہ ایک ایسی کلاس ہے جس میں REST APIs کے ساتھ تعامل کے طریقے شامل ہیں۔ پھر یہ کلائنٹ کو پیش گوئی والے URL سے جوڑتا ہے، اور اس کے لیے `WiFiClientSecure` انسٹینس استعمال کرتا ہے جسے Azure کی عوامی کلید کے ساتھ ترتیب دیا گیا تھا۔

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

    یہاں اہم حصہ ہے `predictions` ارے۔ اس میں پیش گوئیاں شامل ہیں، جہاں ہر ٹیگ کے لیے ایک اندراج ہوتا ہے جس میں ٹیگ کا نام اور امکان درج ہوتا ہے۔ واپس کیے گئے امکانات 0 سے 1 تک اعشاری اعداد ہوتے ہیں؛ 0 کا مطلب ہے کہ ٹیگ سے مطابقت کا امکان 0% ہے، اور 1 کا مطلب ہے کہ امکان 100% ہے۔

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. میں `buttonPressed` فنکشن، یا تو SD کارڈ پر محفوظ کرنے والے کوڈ کی جگہ ایک کال شامل کریں `classifyImage`, یا تصویر لکھے جانے کے بعد اسے شامل کریں، لیکن **اس سے پہلے کہ** بفر حذف کیا جائے:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 اگر آپ SD کارڈ پر محفوظ کرنے والا کوڈ تبدیل کرتے ہیں، تو آپ اپنا کوڈ صاف کرنے کے لیے `setupSDCard` اور `saveToSDCard` فنکشنز کو ہٹا سکتے ہیں۔

1. اپنا کوڈ اپ لوڈ کرکے چلائیں۔ کیمرے کا رخ کسی پھل کی طرف کریں اور C بٹن دبائیں۔ آپ کو سیریل مانیٹر میں آؤٹ پٹ نظر آئے گا:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    آپ لی گئی تصویر اور یہ قدریں **پیش گوئیاں** ٹیب میں، Custom Vision کے اندر، دیکھ سکیں گے۔

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/ur/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) فولڈر۔

😀 آپ کا پھل کے معیار کی درجہ بندی کرنے والا پروگرام کامیاب رہا۔!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->