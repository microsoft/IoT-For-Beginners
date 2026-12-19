# একটি ছবি শ্রেণিবদ্ধ করুন - Wio Terminal

এই পাঠের এই অংশে, আপনি ক্যামেরায় তোলা ছবিটি শ্রেণিবদ্ধ করার জন্য Custom Vision পরিষেবায় পাঠাবেন।

## একটি ছবি শ্রেণিবদ্ধ করুন

Custom Vision পরিষেবায় একটি REST API রয়েছে, যেটি Wio Terminal থেকে ছবি শ্রেণিবদ্ধ করার জন্য কল করা যায়। এই REST API-তে HTTPS সংযোগের মাধ্যমে প্রবেশ করা হয়—এটি একটি সুরক্ষিত HTTP সংযোগ।

HTTPS এন্ডপয়েন্টের সঙ্গে যোগাযোগের সময়, ক্লায়েন্ট কোডকে ব্যবহৃত সার্ভার থেকে পাবলিক কী সার্টিফিকেট চাইতে হয় এবং পাঠানো ট্র্যাফিক এনক্রিপ্ট করতে সেটি ব্যবহার করতে হয়। আপনার ওয়েব ব্রাউজার স্বয়ংক্রিয়ভাবে এটি করে, কিন্তু মাইক্রোকন্ট্রোলার তা করে না। আপনাকে এই সার্টিফিকেটটি ম্যানুয়ালি সংগ্রহ করে REST API-তে একটি সুরক্ষিত সংযোগ তৈরি করতে ব্যবহার করতে হবে। এই সার্টিফিকেটগুলো পরিবর্তিত হয় না, তাই একবার সার্টিফিকেট পেলে সেটি আপনার অ্যাপ্লিকেশনে হার্ডকোড করে রাখা যেতে পারে।

এই সার্টিফিকেটগুলোতে পাবলিক কী থাকে, যা গোপন রাখার প্রয়োজন নেই। আপনি এগুলো সোর্স কোডে ব্যবহার করতে পারেন এবং GitHub-এর মতো জায়গায় সর্বসাধারণের সঙ্গে শেয়ার করতে পারেন।

### কাজ - একটি SSL ক্লায়েন্ট সেট আপ করুন

1. খুলুন `fruit-quality-detector` app প্রকল্পটি, যদি এটি আগে থেকেই খোলা না থাকে।

1. খুলুন `config.h` হেডার ফাইলটি, এবং নিচেরটি যোগ করুন:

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

    এটি হলো *Microsoft Azure DigiCert Global Root G2 সার্টিফিকেট* —এটি বিশ্বজুড়ে Azure-এর বহু পরিষেবায় ব্যবহৃত সার্টিফিকেটগুলোর একটি।

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > আউটপুটে DigiCert Global Root G2 সার্টিফিকেটটি তালিকাভুক্ত হবে।

1. খুলুন `main.cpp` এবং নিচের include নির্দেশনাটি যোগ করুন:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. include নির্দেশনাগুলোর নিচে, এর একটি ইনস্ট্যান্স ঘোষণা করুন `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    এই ক্লাসে HTTPS-এর মাধ্যমে ওয়েব এন্ডপয়েন্টের সঙ্গে যোগাযোগ করার কোড রয়েছে।

1. এর `connectWiFi` মেথডে, DigiCert Global Root G2 সার্টিফিকেটটি ব্যবহার করার জন্য WiFiClientSecure সেট করুন:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### কাজ - একটি ছবি শ্রেণিবদ্ধ করুন

1. এর তালিকায় অতিরিক্ত একটি লাইন হিসেবে নিচেরটি যোগ করুন `lib_deps` এর `platformio.ini` ফাইলে:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    এটি ইমপোর্ট করে [ArduinoJson](https://arduinojson.org)—Arduino-র একটি JSON লাইব্রেরি, যা REST API থেকে পাওয়া JSON প্রতিক্রিয়া ডিকোড করতে ব্যবহার করা হবে।

1. এতে `config.h`Custom Vision পরিষেবা থেকে পাওয়া পূর্বাভাস URL এবং Key-এর জন্য ধ্রুবক যোগ করুন:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    প্রতিস্থাপন করুন `<PREDICTION_URL>` Custom Vision থেকে পাওয়া পূর্বাভাস URL দিয়ে। প্রতিস্থাপন করুন `<PREDICTION_KEY>` পূর্বাভাস কী দিয়ে।

1. এতে `main.cpp`ArduinoJson লাইব্রেরির জন্য একটি include নির্দেশনা যোগ করুন:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. নিচের ফাংশনটি যোগ করুন `main.cpp`এর ওপরে `buttonPressed` ফাংশন।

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

    এই কোডটি শুরুতেই একটি ঘোষণা করে `HTTPClient` —এটি এমন একটি ক্লাস, যাতে REST API-গুলোর সঙ্গে কাজ করার মেথড রয়েছে। এরপর এটি ক্লায়েন্টকে পূর্বাভাস URL-এ সংযুক্ত করে, ব্যবহার করে `WiFiClientSecure` যে ইনস্ট্যান্সটি Azure-এর পাবলিক কী দিয়ে সেট আপ করা হয়েছিল।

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

    এখানে গুরুত্বপূর্ণ অংশটি হলো `predictions` অ্যারে। এতে পূর্বাভাসগুলো রয়েছে; প্রতিটি ট্যাগের জন্য একটি করে এন্ট্রিতে ট্যাগের নাম ও সম্ভাব্যতা থাকে। ফেরত আসা সম্ভাব্যতাগুলো 0-1 পরিসরের ফ্লোটিং-পয়েন্ট সংখ্যা; 0 মানে ট্যাগটির সঙ্গে মেলার সম্ভাবনা 0%, আর 1 মানে 100%।

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. এর `buttonPressed` ফাংশনে, হয় SD কার্ডে সংরক্ষণ করা কোডটি প্রতিস্থাপন করে একটি কল যোগ করুন `classifyImage`অথবা ছবিটি লেখার পরে এটি যোগ করুন, তবে **আগে** বাফারটি মুছে ফেলা হয়:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 SD কার্ডে সংরক্ষণ করার কোডটি প্রতিস্থাপন করলে, আপনি আপনার কোড থেকে এগুলো সরিয়ে সেটি পরিষ্কার করতে পারেন: `setupSDCard` এবং `saveToSDCard` ফাংশনগুলো।

1. আপনার কোড আপলোড করে চালান। ক্যামেরাটি কোনো ফলের দিকে তাক করুন এবং C বোতাম চাপুন। সিরিয়াল মনিটরে আউটপুট দেখতে পাবেন:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    Custom Vision-এর **পূর্বাভাস** ট্যাবে তোলা ছবিটি এবং এই মানগুলো দেখতে পাবেন।

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/bn/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 এই কোডটি খুঁজে পাবেন [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) ফোল্ডারে।

😀 আপনার ফলের গুণমান শ্রেণিবদ্ধ করার প্রোগ্রামটি সফল হয়েছে!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->