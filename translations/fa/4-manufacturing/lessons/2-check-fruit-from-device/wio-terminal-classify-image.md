# طبقه‌بندی یک تصویر - Wio Terminal

در این بخش از درس، تصویری را که دوربین ثبت کرده است برای طبقه‌بندی به سرویس Custom Vision می‌فرستید.

## طبقه‌بندی یک تصویر

سرویس Custom Vision دارای یک REST API است که می‌توانید از Wio Terminal برای طبقه‌بندی تصاویر فراخوانی کنید. دسترسی به این REST API از طریق اتصال HTTPS انجام می‌شود؛ یعنی یک اتصال HTTP امن.

هنگام تعامل با نقاط پایانی HTTPS، کد کلاینت باید گواهی کلید عمومی را از سروری که به آن دسترسی پیدا می‌کند درخواست کند و از آن برای رمزگذاری داده‌هایی که می‌فرستد استفاده کند. مرورگر وب شما این کار را به‌طور خودکار انجام می‌دهد، اما میکروکنترلرها چنین کاری نمی‌کنند. باید این گواهی را به‌صورت دستی درخواست کنید و برای ایجاد اتصالی امن به REST API از آن استفاده کنید. این گواهی‌ها تغییر نمی‌کنند؛ بنابراین پس از دریافت گواهی، می‌توانید آن را به‌صورت ثابت در برنامه‌تان قرار دهید.

این گواهی‌ها حاوی کلیدهای عمومی هستند و نیازی نیست محرمانه نگه داشته شوند. می‌توانید از آن‌ها در کد منبع خود استفاده کنید و در مکان‌های عمومی مانند GitHub به اشتراک بگذارید.

### وظیفه - راه‌اندازی یک کلاینت SSL

1. باز کنید `fruit-quality-detector` پروژه app را، اگر از قبل باز نیست.

1. باز کنید `config.h` فایل header را و موارد زیر را به آن اضافه کنید:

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

    این *گواهی Microsoft Azure DigiCert Global Root G2* است؛ این یکی از گواهی‌هایی است که بسیاری از سرویس‌های Azure در سراسر جهان از آن استفاده می‌کنند.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > خروجی، گواهی DigiCert Global Root G2 را فهرست می‌کند.

1. باز کنید `main.cpp` و دستور include زیر را اضافه کنید:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. در زیر دستورهای include، یک نمونه از `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    را تعریف کنید. این کلاس شامل کدی برای برقراری ارتباط با نقاط پایانی وب از طریق HTTPS است.

1. در متد `connectWiFi` ، تنظیم کنید که WiFiClientSecure از گواهی DigiCert Global Root G2 استفاده کند:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### وظیفه - طبقه‌بندی یک تصویر

1. موارد زیر را به‌عنوان یک خط اضافی به `lib_deps` فهرست در فایل `platformio.ini` اضافه کنید:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    این، [ArduinoJson](https://arduinojson.org)را وارد می‌کند؛ یک کتابخانه JSON برای Arduino که برای رمزگشایی پاسخ JSON از REST API استفاده خواهد شد.

1. در `config.h`، ثابت‌هایی برای URL پیش‌بینی و کلید سرویس Custom Vision اضافه کنید:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    جایگزین کنید `<PREDICTION_URL>` را با URL پیش‌بینی از Custom Vision. جایگزین کنید `<PREDICTION_KEY>` را با کلید پیش‌بینی.

1. در `main.cpp`، دستور include مربوط به کتابخانه ArduinoJson را اضافه کنید:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. تابع زیر را به `main.cpp`اضافه کنید، بالای تابع `buttonPressed` .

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

    این کد با تعریف یک `HTTPClient` آغاز می‌شود؛ کلاسی که متدهایی برای تعامل با REST APIها دارد. سپس کلاینت را با استفاده از نمونه `WiFiClientSecure` که با کلید عمومی Azure پیکربندی شده بود، به URL پیش‌بینی متصل می‌کند.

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

    بخش مهم اینجا، آرایه `predictions` است. این آرایه شامل پیش‌بینی‌هاست و برای هر برچسب یک مدخل دارد که نام برچسب و احتمال را در خود جای می‌دهد. احتمال‌های بازگشتی اعداد ممیزشناور در بازهٔ ۰ تا ۱ هستند؛ ۰ یعنی احتمال تطبیق با برچسب ۰٪ و ۱ یعنی این احتمال ۱۰۰٪ است.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. در تابع `buttonPressed` ، یا کدی را که در کارت SD ذخیره می‌کند با فراخوانی `classifyImage`جایگزین کنید، یا آن را پس از نوشتن تصویر اضافه کنید، اما **پیش از** حذف شدن بافر:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 اگر کدی را که در کارت SD ذخیره می‌کند جایگزین کنید، می‌توانید با حذف تابع‌های `setupSDCard` و `saveToSDCard` ، کدتان را پاک‌سازی کنید.

1. کدتان را بارگذاری و اجرا کنید. دوربین را به‌سمت چند میوه بگیرید و دکمهٔ C را فشار دهید. خروجی را در مانیتور سریال خواهید دید:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    می‌توانید تصویر ثبت‌شده و این مقادیر را در زبانهٔ **پیش‌بینی‌ها** در Custom Vision ببینید.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/fa/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 این کد را می‌توانید در پوشهٔ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) پیدا کنید.

😀 برنامهٔ طبقه‌بندی کیفیت میوهٔ شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->