# จัดประเภทภาพ - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะส่งภาพที่กล้องถ่ายไปยังบริการ Custom Vision เพื่อจัดประเภทภาพ

## จัดประเภทภาพ

บริการ Custom Vision มี REST API ที่คุณเรียกใช้จาก Wio Terminal เพื่อจัดประเภทภาพได้ REST API นี้เข้าถึงผ่านการเชื่อมต่อ HTTPS ซึ่งเป็นการเชื่อมต่อ HTTP ที่ปลอดภัย

เมื่อสื่อสารกับปลายทาง HTTPS โค้ดฝั่งไคลเอนต์จำเป็นต้องขอใบรับรองคีย์สาธารณะจากเซิร์ฟเวอร์ที่กำลังเข้าถึง แล้วใช้ใบรับรองนั้นเข้ารหัสข้อมูลที่ส่ง เว็บเบราว์เซอร์ของคุณทำสิ่งนี้โดยอัตโนมัติ แต่ไมโครคอนโทรลเลอร์ทำไม่ได้ คุณจะต้องขอใบรับรองนี้ด้วยตนเองและใช้ใบรับรองเพื่อสร้างการเชื่อมต่อที่ปลอดภัยกับ REST API ใบรับรองเหล่านี้ไม่มีการเปลี่ยนแปลง ดังนั้นเมื่อมีใบรับรองแล้ว คุณสามารถฝังใบรับรองไว้ในแอปพลิเคชันได้

ใบรับรองเหล่านี้มีคีย์สาธารณะและไม่จำเป็นต้องเก็บเป็นความลับ คุณสามารถใส่ใบรับรองเหล่านี้ในซอร์สโค้ดและเผยแพร่ต่อสาธารณะในที่ต่าง ๆ เช่น GitHub ได้

### งาน - ตั้งค่าไคลเอนต์ SSL

1. เปิดโปรเจกต์ `fruit-quality-detector` app หากยังไม่ได้เปิด

1. เปิดไฟล์ `config.h` แล้วเพิ่มข้อความต่อไปนี้:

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

    นี่คือ *ใบรับรอง Microsoft Azure DigiCert Global Root G2* ซึ่งเป็นใบรับรองหนึ่งที่บริการ Azure หลายแห่งทั่วโลกใช้

    > 💁 To see that this is the certificate to use, run the following command on macOS or Linux. If you are using Windows, you can run this command using the [Windows Subsystem for Linux (WSL)](https://docs.microsoft.com/windows/wsl/?WT.mc_id=academic-17441-jabenn):
    >
    > ```sh
    > openssl s_client -showcerts -verify 5 -connect api.cognitive.microsoft.com:443
    > ```
    >
    > ผลลัพธ์จะแสดงรายการใบรับรอง DigiCert Global Root G2

1. เปิด `main.cpp` แล้วเพิ่มคำสั่ง include ต่อไปนี้:

    ```cpp
    #include <WiFiClientSecure.h>
    ```

1. ใต้คำสั่ง include ให้ประกาศอินสแตนซ์ของ `WifiClientSecure`:

    ```cpp
    WiFiClientSecure client;
    ```

    คลาสนี้มีโค้ดสำหรับสื่อสารกับปลายทางเว็บผ่าน HTTPS

1. ในเมธอด `connectWiFi` ให้ตั้งค่า WiFiClientSecure ให้ใช้ใบรับรอง DigiCert Global Root G2:

    ```cpp
    client.setCACert(CERTIFICATE);
    ```

### งาน - จัดประเภทภาพ

1. เพิ่มบรรทัดต่อไปนี้เป็นรายการเพิ่มเติมใน `lib_deps` รายการในไฟล์ `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    ส่วนนี้นำเข้า [ArduinoJson](https://arduinojson.org)ซึ่งเป็นไลบรารี JSON สำหรับ Arduino และจะใช้ถอดรหัสการตอบกลับ JSON จาก REST API

1. ใน `config.h`ให้เพิ่มค่าคงที่สำหรับ URL การคาดการณ์และคีย์จากบริการ Custom Vision:

    ```cpp
    const char *PREDICTION_URL = "<PREDICTION_URL>";
    const char *PREDICTION_KEY = "<PREDICTION_KEY>";
    ```

    แทนที่ `<PREDICTION_URL>` ด้วย URL การคาดการณ์จาก Custom Vision และแทนที่ `<PREDICTION_KEY>` ด้วยคีย์การคาดการณ์

1. ใน `main.cpp`ให้เพิ่มคำสั่ง include สำหรับไลบรารี ArduinoJson:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. เพิ่มฟังก์ชันต่อไปนี้ลงใน `main.cpp`เหนือฟังก์ชัน `buttonPressed` .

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

    โค้ดนี้เริ่มต้นด้วยการประกาศ `HTTPClient` ซึ่งเป็นคลาสที่มีเมธอดสำหรับโต้ตอบกับ REST API จากนั้นโค้ดจะเชื่อมต่อไคลเอนต์กับ URL การคาดการณ์โดยใช้ `WiFiClientSecure` อินสแตนซ์ที่ตั้งค่าไว้พร้อมคีย์สาธารณะของ Azure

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

    ส่วนสำคัญในที่นี้คืออาร์เรย์ `predictions` ซึ่งมีผลการคาดการณ์ โดยมีรายการหนึ่งรายการสำหรับแต่ละแท็กที่ระบุชื่อแท็กและความน่าจะเป็น ค่าความน่าจะเป็นที่ส่งกลับมาเป็นตัวเลขทศนิยมตั้งแต่ 0 ถึง 1 โดย 0 หมายถึงโอกาส 0% ที่จะตรงกับแท็ก และ 1 หมายถึงโอกาส 100%

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

    This JSON is decoded, and the probabilities for each tag are sent to the serial monitor.

1. ในฟังก์ชัน `buttonPressed` ให้แทนที่โค้ดที่บันทึกลงในการ์ด SD ด้วยการเรียกใช้ `classifyImage`หรือเพิ่มโค้ดนี้หลังจากเขียนภาพแล้ว แต่ต้องทำ **ก่อน** ลบบัฟเฟอร์:

    ```cpp
    classifyImage(buffer, length);
    ```

    > 💁 หากคุณแทนที่โค้ดที่บันทึกลงในการ์ด SD คุณสามารถทำความสะอาดโค้ดโดยลบฟังก์ชัน `setupSDCard` และ `saveToSDCard` ออกได้

1. อัปโหลดและเรียกใช้โค้ดของคุณ หันกล้องไปที่ผลไม้แล้วกดปุ่ม C คุณจะเห็นผลลัพธ์ในจอภาพอนุกรม:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

    คุณจะเห็นภาพที่ถ่ายไว้และค่าเหล่านี้ในแท็บ **Predictions** ของ Custom Vision

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/th/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/wio-terminal) .

😀 โปรแกรมจัดประเภทคุณภาพผลไม้ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->