# סיווג תמונה - Wio Terminal

בחלק זה של השיעור, תשלחו את התמונה שצולמה במצלמה לשירות Custom Vision כדי לסווג אותה.

## סיווג תמונה

לשירות Custom Vision יש REST API שאפשר לקרוא לו מ־Wio Terminal כדי לסווג תמונות. הגישה ל־REST API הזה נעשית דרך חיבור HTTPS — חיבור HTTP מאובטח.

בעת תקשורת עם נקודות קצה של HTTPS, קוד הלקוח צריך לבקש מהשרת שאליו הוא ניגש את אישור המפתח הציבורי, ולהשתמש בו כדי להצפין את התעבורה שהוא שולח. דפדפן האינטרנט שלכם עושה זאת באופן אוטומטי, אך מיקרו־בקרים אינם עושים זאת. תצטרכו לבקש את האישור הזה באופן ידני ולהשתמש בו כדי ליצור חיבור מאובטח ל־REST API. האישורים האלה אינם משתנים, ולכן לאחר שיש לכם אישור, אפשר לקבע אותו בקוד היישום.

האישורים האלה מכילים מפתחות ציבוריים, ואין צורך לשמור על סודיותם. אפשר לכלול אותם בקוד המקור ולשתף אותם באופן ציבורי במקומות כמו GitHub.

### משימה — הגדרת לקוח SSL

1. פתח את `fruit-quality-detector` פרויקט app אם הוא עדיין לא פתוח.

1. פתח את `config.h` קובץ הכותרת והוסף את הדברים הבאים:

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

    זוהי תעודת *Microsoft Azure DigiCert Global Root G2* — אחת מהתעודות שבהן משתמשים שירותי Azure רבים ברחבי העולם.

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > הפלט יציג את תעודת DigiCert Global Root G2.

1. פתח את `main.cpp` והוסף את הוראת include הבאה:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. מתחת להוראות ה־include, הצהר על מופע של `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    המחלקה הזאת מכילה קוד לתקשורת עם נקודות קצה באינטרנט באמצעות HTTPS.

1. במתודה `connectWiFi` , הגדר את WiFiClientSecure כך שישתמש בתעודת DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### משימה — סיווג תמונה

1. הוסף את השורה הבאה כשורה נוספת לרשימת `lib_deps` בקובץ `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    פעולה זו מייבאת את [ArduinoJson](https://arduinojson.org), ספריית JSON של Arduino, והיא תשמש לפענוח תגובת ה־JSON מ־REST API.

1. בקובץ `config.h`, הוסף קבועים עבור כתובת ה־URL לחיזוי והמפתח משירות Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    החלף את `<PREDICTION_URL>` בכתובת ה־URL לחיזוי של Custom Vision. החלף את `<PREDICTION_KEY>` במפתח החיזוי.

1. בקובץ `main.cpp`, הוסף הוראת include עבור ספריית ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. הוסף את הפונקציה הבאה ל־ `main.cpp`, מעל הפונקציה `buttonPressed` .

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

    הקוד הזה מתחיל בהכרזה על `HTTPClient` — מחלקה שמכילה מתודות לתקשורת עם REST API. לאחר מכן הוא מחבר את הלקוח לכתובת ה־URL לחיזוי באמצעות מופע `WiFiClientSecure` שהוגדר באמצעות המפתח הציבורי של Azure.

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

    החלק החשוב כאן הוא המערך `predictions` . הוא מכיל את התחזיות, עם ערך אחד לכל תגית הכולל את שם התגית ואת ההסתברות. ההסתברויות שמוחזרות הן מספרים עשרוניים בטווח 0–1: 0 מציין סיכוי של 0% להתאמה לתגית, ו־1 מציין סיכוי של 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. בפונקציה `buttonPressed` , החלף את הקוד ששומר בכרטיס SD בקריאה ל־ `classifyImage`, או הוסף אותה לאחר כתיבת התמונה, אך **לפני** מחיקת המאגר:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 אם תחליף את הקוד ששומר בכרטיס SD, תוכל לנקות את הקוד ולהסיר את הפונקציות `setupSDCard` ו־ `saveToSDCard` .

1. העלה את הקוד והרץ אותו. כוון את המצלמה אל פרי ולחץ על כפתור C. הפלט יוצג בצג הטורי:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    תוכל לראות את התמונה שצולמה ואת הערכים האלה בכרטיסייה **Predictions** ב־Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/he/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> אפשר למצוא את הקוד הזה בתיקייה [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 תוכנית סיווג איכות הפירות שלך הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->