# แปลงเสียงพูดเป็นข้อความ - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลงเสียงพูดในเสียงที่บันทึกไว้ให้เป็นข้อความโดยใช้บริการเสียงพูด

## ส่งเสียงไปยังบริการเสียงพูด

สามารถส่งเสียงไปยังบริการเสียงพูดได้โดยใช้ REST API หากต้องการใช้บริการเสียงพูด ก่อนอื่นคุณต้องขอโทเค็นการเข้าถึง จากนั้นใช้โทเค็นนั้นเพื่อเข้าถึง REST API โทเค็นการเข้าถึงเหล่านี้จะหมดอายุหลังจากผ่านไป 10 นาที ดังนั้นโค้ดของคุณควรขอโทเค็นเป็นประจำเพื่อให้แน่ใจว่าเป็นข้อมูลล่าสุดอยู่เสมอ

### งาน - รับโทเค็นการเข้าถึง

1. เปิด `smart-timer` โปรเจกต์ หากยังไม่ได้เปิดอยู่

1. เพิ่มการพึ่งพาไลบรารีต่อไปนี้ลงใน `platformio.ini` ไฟล์ เพื่อเข้าถึง WiFi และจัดการ JSON:

    ```ini
    seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
    seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
    seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    bblanchon/ArduinoJson @ 6.17.3
    ```

1. เพิ่มโค้ดต่อไปนี้ลงใน `config.h` ไฟล์ส่วนหัว:

    ```cpp
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    
    const char *SPEECH_API_KEY = "<API_KEY>";
    const char *SPEECH_LOCATION = "<LOCATION>";
    const char *LANGUAGE = "<LANGUAGE>";

    const char *TOKEN_URL = "https://%s.api.cognitive.microsoft.com/sts/v1.0/issuetoken";
    ```

    แทนที่ `<SSID>` และ `<PASSWORD>` ด้วยค่าที่เกี่ยวข้องกับ WiFi ของคุณ

    Replace `<API_KEY>` with the API key for your speech service resource. Replace `<LOCATION>` with the location you used when you created the speech service resource.

    Replace `<LANGUAGE>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    The `TOKEN_URL` constant is the URL of the token issuer without the location. This will be combined with the location later to get the full URL.

1. เช่นเดียวกับการเชื่อมต่อกับ Custom Vision คุณจะต้องใช้การเชื่อมต่อ HTTPS เพื่อเชื่อมต่อกับบริการออกโทเค็น ต่อท้าย `config.h`ด้วยโค้ดต่อไปนี้:

    ```cpp
    const char *TOKEN_CERTIFICATE =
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

    นี่คือใบรับรองเดียวกับที่คุณใช้เมื่อเชื่อมต่อกับ Custom Vision

1. เพิ่มคำสั่ง include สำหรับไฟล์ส่วนหัว WiFi และไฟล์ส่วนหัว config ไว้ที่ด้านบนของ `main.cpp` ไฟล์:

    ```cpp
    #include <rpcWiFi.h>

    #include "config.h"
    ```

1. เพิ่มโค้ดสำหรับเชื่อมต่อกับ WiFi ใน `main.cpp` เหนือ `setup` ฟังก์ชัน:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

1. เรียกใช้ฟังก์ชันนี้จาก `setup` ฟังก์ชันหลังจากเชื่อมต่อกับพอร์ตอนุกรมแล้ว:

    ```cpp
    connectWiFi();
    ```

1. สร้างไฟล์ส่วนหัวใหม่ในโฟลเดอร์ `src` ชื่อ `speech_to_text.h`ในไฟล์ส่วนหัวนี้ ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "mic.h"
    
    class SpeechToText
    {
    public:

    private:

    };

    SpeechToText speechToText;
    ```

    ส่วนนี้จะรวมไฟล์ส่วนหัวที่จำเป็นสำหรับการเชื่อมต่อ HTTP, การกำหนดค่า และไฟล์ส่วนหัว `mic.h` และกำหนดคลาสชื่อ `SpeechToText`ก่อนประกาศอินสแตนซ์ของคลาสนั้นที่สามารถนำไปใช้ภายหลังได้

1. เพิ่มฟิลด์ 2 รายการต่อไปนี้ในส่วน `private` ของคลาสนี้:

    ```cpp
    WiFiClientSecure _token_client;
    String _access_token;
    ```

    ส่วน `_token_client` คือ WiFi Client ที่ใช้ HTTPS และจะใช้เพื่อรับโทเค็นการเข้าถึง จากนั้นโทเค็นนี้จะถูกจัดเก็บไว้ใน `_access_token`.

1. เพิ่มเมธอดต่อไปนี้ในส่วน `private` :

    ```cpp
    String getAccessToken()
    {
        char url[128];
        sprintf(url, TOKEN_URL, SPEECH_LOCATION);
    
        HTTPClient httpClient;
        httpClient.begin(_token_client, url);
    
        httpClient.addHeader("Ocp-Apim-Subscription-Key", SPEECH_API_KEY);
        int httpResultCode = httpClient.POST("{}");
    
        if (httpResultCode != 200)
        {
            Serial.println("Error getting access token, trying again...");
            delay(10000);
            return getAccessToken();
        }
    
        Serial.println("Got access token.");
        String result = httpClient.getString();
    
        httpClient.end();
    
        return result;
    }
    ```

    โค้ดนี้สร้าง URL สำหรับ API ของผู้ออกโทเค็นโดยใช้ตำแหน่งที่ตั้งของทรัพยากรเสียงพูด จากนั้นจะสร้าง `HTTPClient` เพื่อส่งคำขอเว็บ โดยตั้งค่าให้ใช้ WiFi client ที่กำหนดค่าใบรับรองของปลายทางโทเค็นไว้ โค้ดจะกำหนด API key เป็นส่วนหัวของคำขอ จากนั้นส่งคำขอ POST เพื่อรับใบรับรอง โดยลองใหม่หากเกิดข้อผิดพลาด สุดท้ายจะส่งคืนโทเค็นการเข้าถึง

1. ในส่วน `public` ให้เพิ่มเมธอดสำหรับรับโทเค็นการเข้าถึง ซึ่งจำเป็นต้องใช้ในบทเรียนถัดไปเพื่อแปลงข้อความเป็นเสียงพูด

    ```cpp
    String AccessToken()
    {
        return _access_token;
    }
    ```

1. ในส่วน `public` ให้เพิ่มเมธอด `init` ที่ตั้งค่า token client:

    ```cpp
    void init()
    {
        _token_client.setCACert(TOKEN_CERTIFICATE);
        _access_token = getAccessToken();
    }
    ```

    การทำงานนี้จะกำหนดใบรับรองให้กับ WiFi client จากนั้นรับโทเค็นการเข้าถึง

1. ใน `main.cpp`ให้เพิ่มไฟล์ส่วนหัวใหม่นี้ลงในคำสั่ง include:

    ```cpp
    #include "speech_to_text.h"
    ```

1. เริ่มต้นคลาส `SpeechToText` ที่ส่วนท้ายของฟังก์ชัน `setup` หลังจากเรียก `mic.init` แล้ว แต่ก่อนที่ `Ready` จะถูกเขียนไปยังมอนิเตอร์อนุกรม:

    ```cpp
    speechToText.init();
    ```

### งาน - อ่านเสียงจากหน่วยความจำแฟลช

1. ในส่วนก่อนหน้าของบทเรียนนี้ เสียงถูกบันทึกลงในหน่วยความจำแฟลช จำเป็นต้องส่งเสียงนี้ไปยัง REST API ของ Speech Services จึงต้องอ่านข้อมูลจากหน่วยความจำแฟลช ไม่สามารถโหลดข้อมูลทั้งหมดลงในบัฟเฟอร์ในหน่วยความจำได้ เพราะมีขนาดใหญ่เกินไป คลาส `HTTPClient` ที่ใช้ส่งคำขอ REST สามารถสตรีมข้อมูลโดยใช้ Arduino Stream ซึ่งเป็นคลาสที่โหลดข้อมูลเป็นชิ้นเล็ก ๆ และส่งทีละชิ้นเป็นส่วนหนึ่งของคำขอ ทุกครั้งที่เรียก `read` บนสตรีม เมธอดจะส่งคืนบล็อกข้อมูลถัดไป สามารถสร้าง Arduino stream ที่อ่านข้อมูลจากหน่วยความจำแฟลชได้ สร้างไฟล์ใหม่ชื่อ `flash_stream.h` ในโฟลเดอร์ `src` และเพิ่มโค้ดต่อไปนี้ลงในไฟล์:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <HTTPClient.h>
    #include <sfud.h>

    #include "config.h"
    
    class FlashStream : public Stream
    {
    public:
        virtual size_t write(uint8_t val)
        {    
        }
    
        virtual int available()
        {
        }
    
        virtual int read()
        {
        }
    
        virtual int peek()
        {
        }
    private:
    
    };
    ```

    ส่วนนี้ประกาศคลาส `FlashStream` ซึ่งสืบทอดมาจากคลาส Arduino `Stream` คลาสนี้เป็นคลาสนามธรรม คลาสที่สืบทอดมาจะต้องติดตั้งเมธอดบางรายการก่อนจึงจะสร้างอินสแตนซ์ของคลาสได้ และเมธอดเหล่านี้ถูกกำหนดไว้ในคลาสนี้

    ✅ Read more on Arduino Streams in the [Arduino Stream documentation](https://www.arduino.cc/reference/en/language/functions/communication/stream/)

1. เพิ่มฟิลด์ต่อไปนี้ในส่วน `private` :

    ```cpp
    size_t _pos;
    size_t _flash_address;
    const sfud_flash *_flash;

    byte _buffer[HTTP_TCP_BUFFER_SIZE];
    ```

    ส่วนนี้กำหนดบัฟเฟอร์ชั่วคราวสำหรับจัดเก็บข้อมูลที่อ่านจากหน่วยความจำแฟลช พร้อมฟิลด์สำหรับจัดเก็บตำแหน่งปัจจุบันขณะอ่านจากบัฟเฟอร์ ที่อยู่ปัจจุบันที่จะอ่านจากหน่วยความจำแฟลช และอุปกรณ์หน่วยความจำแฟลช

1. ในส่วน `private` ให้เพิ่มเมธอดต่อไปนี้:

    ```cpp
    void populateBuffer()
    {
        sfud_read(_flash, _flash_address, HTTP_TCP_BUFFER_SIZE, _buffer);
        _flash_address += HTTP_TCP_BUFFER_SIZE;
        _pos = 0;
    }
    ```

    โค้ดนี้อ่านข้อมูลจากหน่วยความจำแฟลช ณ ที่อยู่ปัจจุบันและจัดเก็บข้อมูลลงในบัฟเฟอร์ จากนั้นจะเพิ่มค่าที่อยู่ เพื่อให้การเรียกครั้งถัดไปอ่านบล็อกหน่วยความจำถัดไป ขนาดของบัฟเฟอร์กำหนดตามขนาดชิ้นข้อมูลที่ใหญ่ที่สุดซึ่ง `HTTPClient` จะส่งไปยัง REST API ในแต่ละครั้ง

    > 💁 Erasing flash memory has to be done using the grain size, reading on the other hand does not.

1. ในส่วน `public` ของคลาสนี้ ให้เพิ่มคอนสตรักเตอร์:

    ```cpp
    FlashStream()
    {
        _pos = 0;
        _flash_address = 0;
        _flash = sfud_get_device_table() + 0;
        
        populateBuffer();
    }
    ```

    คอนสตรักเตอร์นี้ตั้งค่าฟิลด์ทั้งหมดเพื่อเริ่มอ่านจากจุดเริ่มต้นของบล็อกหน่วยความจำแฟลช และโหลดข้อมูลชิ้นแรกลงในบัฟเฟอร์

1. ติดตั้งเมธอด `write` สตรีมนี้จะอ่านข้อมูลเท่านั้น ดังนั้นเมธอดนี้ไม่ต้องทำอะไรและส่งคืนค่า 0:

    ```cpp
    virtual size_t write(uint8_t val)
    {
        return 0;
    }
    ```

1. ติดตั้งเมธอด `peek` เมธอดนี้ส่งคืนข้อมูล ณ ตำแหน่งปัจจุบันโดยไม่เลื่อนตำแหน่งของสตรีม การเรียก `peek` หลายครั้งจะส่งคืนข้อมูลเดิมเสมอ ตราบใดที่ยังไม่มีการอ่านข้อมูลจากสตรีม

    ```cpp
    virtual int peek()
    {
        return _buffer[_pos];
    }
    ```

1. ติดตั้งฟังก์ชัน `available` ฟังก์ชันนี้ส่งคืนจำนวนไบต์ที่อ่านได้จากสตรีม หรือส่งคืน -1 หากอ่านสตรีมครบแล้ว สำหรับคลาสนี้ จำนวนข้อมูลสูงสุดที่พร้อมอ่านจะไม่เกินขนาดชิ้นข้อมูลของ HTTPClient เมื่อใช้สตรีมนี้ใน HTTP client ระบบจะเรียกฟังก์ชันนี้เพื่อตรวจสอบว่ามีข้อมูลพร้อมอ่านเท่าใด จากนั้นจึงขอข้อมูลจำนวนนั้นเพื่อส่งไปยัง REST API เราไม่ต้องการให้แต่ละชิ้นมีขนาดเกินขนาดชิ้นข้อมูลของ HTTP client ดังนั้นหากมีข้อมูลพร้อมอ่านมากกว่าขนาดดังกล่าว จะส่งคืนขนาดชิ้นข้อมูลนั้น หากมีน้อยกว่า ก็จะส่งคืนจำนวนข้อมูลที่พร้อมอ่าน เมื่อสตรีมข้อมูลครบทั้งหมดแล้ว จะส่งคืนค่า -1

    ```cpp
    virtual int available()
    {
        int remaining = BUFFER_SIZE - ((_flash_address - HTTP_TCP_BUFFER_SIZE) + _pos);
        int bytes_available = min(HTTP_TCP_BUFFER_SIZE, remaining);

        if (bytes_available == 0)
        {
            bytes_available = -1;
        }

        return bytes_available;
    }
    ```

1. ติดตั้งเมธอด `read` เพื่อส่งคืนไบต์ถัดไปจากบัฟเฟอร์ พร้อมเพิ่มตำแหน่ง หากตำแหน่งเกินขนาดของบัฟเฟอร์ เมธอดจะเติมบัฟเฟอร์ด้วยบล็อกถัดไปจากหน่วยความจำแฟลชและรีเซ็ตตำแหน่ง

    ```cpp
    virtual int read()
    {
        int retVal = _buffer[_pos++];

        if (_pos == HTTP_TCP_BUFFER_SIZE)
        {
            populateBuffer();
        }

        return retVal;
    }
    ```

1. ในไฟล์ส่วนหัว `speech_to_text.h` ให้เพิ่มคำสั่ง include สำหรับไฟล์ส่วนหัวใหม่นี้:

    ```cpp
    #include "flash_stream.h"
    ```

### งาน - แปลงเสียงพูดเป็นข้อความ

1. สามารถแปลงเสียงพูดเป็นข้อความได้โดยส่งเสียงไปยัง Speech Service ผ่าน REST API REST API นี้ใช้ใบรับรองต่างจากผู้ออกโทเค็น ให้เพิ่มโค้ดต่อไปนี้ลงในไฟล์ส่วนหัว `config.h` เพื่อกำหนดใบรับรองนี้:

    ```cpp
    const char *SPEECH_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "MIIF8zCCBNugAwIBAgIQCq+mxcpjxFFB6jvh98dTFzANBgkqhkiG9w0BAQwFADBh\r\n"
        "MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3\r\n"
        "d3cuZGlnaWNlcnQuY29tMSAwHgYDVQQDExdEaWdpQ2VydCBHbG9iYWwgUm9vdCBH\r\n"
        "MjAeFw0yMDA3MjkxMjMwMDBaFw0yNDA2MjcyMzU5NTlaMFkxCzAJBgNVBAYTAlVT\r\n"
        "MR4wHAYDVQQKExVNaWNyb3NvZnQgQ29ycG9yYXRpb24xKjAoBgNVBAMTIU1pY3Jv\r\n"
        "c29mdCBBenVyZSBUTFMgSXNzdWluZyBDQSAwMTCCAiIwDQYJKoZIhvcNAQEBBQAD\r\n"
        "ggIPADCCAgoCggIBAMedcDrkXufP7pxVm1FHLDNA9IjwHaMoaY8arqqZ4Gff4xyr\r\n"
        "RygnavXL7g12MPAx8Q6Dd9hfBzrfWxkF0Br2wIvlvkzW01naNVSkHp+OS3hL3W6n\r\n"
        "l/jYvZnVeJXjtsKYcXIf/6WtspcF5awlQ9LZJcjwaH7KoZuK+THpXCMtzD8XNVdm\r\n"
        "GW/JI0C/7U/E7evXn9XDio8SYkGSM63aLO5BtLCv092+1d4GGBSQYolRq+7Pd1kR\r\n"
        "EkWBPm0ywZ2Vb8GIS5DLrjelEkBnKCyy3B0yQud9dpVsiUeE7F5sY8Me96WVxQcb\r\n"
        "OyYdEY/j/9UpDlOG+vA+YgOvBhkKEjiqygVpP8EZoMMijephzg43b5Qi9r5UrvYo\r\n"
        "o19oR/8pf4HJNDPF0/FJwFVMW8PmCBLGstin3NE1+NeWTkGt0TzpHjgKyfaDP2tO\r\n"
        "4bCk1G7pP2kDFT7SYfc8xbgCkFQ2UCEXsaH/f5YmpLn4YPiNFCeeIida7xnfTvc4\r\n"
        "7IxyVccHHq1FzGygOqemrxEETKh8hvDR6eBdrBwmCHVgZrnAqnn93JtGyPLi6+cj\r\n"
        "WGVGtMZHwzVvX1HvSFG771sskcEjJxiQNQDQRWHEh3NxvNb7kFlAXnVdRkkvhjpR\r\n"
        "GchFhTAzqmwltdWhWDEyCMKC2x/mSZvZtlZGY+g37Y72qHzidwtyW7rBetZJAgMB\r\n"
        "AAGjggGtMIIBqTAdBgNVHQ4EFgQUDyBd16FXlduSzyvQx8J3BM5ygHYwHwYDVR0j\r\n"
        "BBgwFoAUTiJUIBiV5uNu5g/6+rkS7QYXjzkwDgYDVR0PAQH/BAQDAgGGMB0GA1Ud\r\n"
        "JQQWMBQGCCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMHYG\r\n"
        "CCsGAQUFBwEBBGowaDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNlcnQu\r\n"
        "Y29tMEAGCCsGAQUFBzAChjRodHRwOi8vY2FjZXJ0cy5kaWdpY2VydC5jb20vRGln\r\n"
        "aUNlcnRHbG9iYWxSb290RzIuY3J0MHsGA1UdHwR0MHIwN6A1oDOGMWh0dHA6Ly9j\r\n"
        "cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5jcmwwN6A1oDOG\r\n"
        "MWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydEdsb2JhbFJvb3RHMi5j\r\n"
        "cmwwHQYDVR0gBBYwFDAIBgZngQwBAgEwCAYGZ4EMAQICMBAGCSsGAQQBgjcVAQQD\r\n"
        "AgEAMA0GCSqGSIb3DQEBDAUAA4IBAQAlFvNh7QgXVLAZSsNR2XRmIn9iS8OHFCBA\r\n"
        "WxKJoi8YYQafpMTkMqeuzoL3HWb1pYEipsDkhiMnrpfeYZEA7Lz7yqEEtfgHcEBs\r\n"
        "K9KcStQGGZRfmWU07hPXHnFz+5gTXqzCE2PBMlRgVUYJiA25mJPXfB00gDvGhtYa\r\n"
        "+mENwM9Bq1B9YYLyLjRtUz8cyGsdyTIG/bBM/Q9jcV8JGqMU/UjAdh1pFyTnnHEl\r\n"
        "Y59Npi7F87ZqYYJEHJM2LGD+le8VsHjgeWX2CJQko7klXvcizuZvUEDTjHaQcs2J\r\n"
        "+kPgfyMIOY1DMJ21NxOJ2xPRC/wAh/hzSBRVtoAnyuxtkZ4VjIOh\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. เพิ่มค่าคงที่สำหรับ URL ของบริการเสียงพูดที่ไม่มีตำแหน่งที่ตั้งลงในไฟล์นี้ ภายหลังจะนำค่านี้ไปรวมกับตำแหน่งที่ตั้งและภาษาเพื่อสร้าง URL แบบเต็ม

    ```cpp
    const char *SPEECH_URL = "https://%s.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=%s";
    ```

1. ในไฟล์ส่วนหัว `speech_to_text.h` ในส่วน `private` ของคลาส `SpeechToText` ให้กำหนดฟิลด์สำหรับ WiFi Client ที่ใช้ใบรับรองของบริการเสียงพูด:

    ```cpp
    WiFiClientSecure _speech_client;
    ```

1. ในเมธอด `init` ให้กำหนดใบรับรองให้กับ WiFi Client นี้:

    ```cpp
    _speech_client.setCACert(SPEECH_CERTIFICATE);
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในส่วน `public` ของคลาส `SpeechToText` เพื่อกำหนดเมธอดสำหรับแปลงเสียงพูดเป็นข้อความ:

    ```cpp
    String convertSpeechToText()
    {
        
    }
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในเมธอดนี้ เพื่อสร้าง HTTP client โดยใช้ WiFi client ที่กำหนดค่าใบรับรองของบริการเสียงพูดไว้ และใช้ URL ของบริการเสียงพูดที่กำหนดตำแหน่งที่ตั้งและภาษาแล้ว:

    ```cpp
    char url[128];
    sprintf(url, SPEECH_URL, SPEECH_LOCATION, LANGUAGE);

    HTTPClient httpClient;
    httpClient.begin(_speech_client, url);
    ```

1. ต้องกำหนดส่วนหัวบางรายการในการเชื่อมต่อ:

    ```cpp
    httpClient.addHeader("Authorization", String("Bearer ") + _access_token);
    httpClient.addHeader("Content-Type", String("audio/wav; codecs=audio/pcm; samplerate=") + String(RATE));
    httpClient.addHeader("Accept", "application/json;text/xml");
    ```

    โค้ดนี้กำหนดส่วนหัวสำหรับการอนุญาตโดยใช้โทเค็นการเข้าถึง กำหนดรูปแบบเสียงโดยใช้ sample rate และระบุว่าไคลเอ็นต์ต้องการรับผลลัพธ์เป็น JSON

1. หลังจากนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อส่งคำขอ REST API:

    ```cpp
    Serial.println("Sending speech...");

    FlashStream stream;
    int httpResponseCode = httpClient.sendRequest("POST", &stream, BUFFER_SIZE);

    Serial.println("Speech sent!");
    ```

    โค้ดนี้สร้าง `FlashStream` และใช้สิ่งนี้เพื่อสตรีมข้อมูลไปยัง REST API

1. ด้านล่างนี้ ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    String text = "";

    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        text = obj["DisplayText"].as<String>();
    }
    else if (httpResponseCode == 401)
    {
        Serial.println("Access token expired, trying again with a new token");
        _access_token = getAccessToken();
        return convertSpeechToText();
    }
    else
    {
        Serial.print("Failed to convert text to speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    โค้ดนี้ตรวจสอบรหัสการตอบกลับ

    If it is 200, the code for success, then the result is retrieved, decoded from JSON, and the `DisplayText` property is set into the `text` variable. This is the property that the text version of the speech is returned in.

    If the response code is 401, then the access token has expired (these tokens only last 10 minutes). A new access token is requested, and the call is made again.

    Otherwise, an error is sent to the serial monitor, and the `text` is left blank.

1. เพิ่มโค้ดต่อไปนี้ต่อท้ายเมธอดนี้ เพื่อปิด HTTP client และส่งคืนข้อความ:

    ```cpp
    httpClient.end();

    return text;
    ```

1. ใน `main.cpp` ให้เรียกใช้เมธอด `convertSpeechToText` ใหม่นี้ในฟังก์ชัน `processAudio` จากนั้นแสดงผลเสียงพูดบนมอนิเตอร์อนุกรม:

    ```cpp
    String text = speechToText.convertSpeechToText();
    Serial.println(text);
    ```

1. สร้างโค้ดนี้ อัปโหลดไปยัง Wio Terminal แล้วทดสอบผ่านมอนิเตอร์อนุกรม เมื่อเห็น `Ready` ในมอนิเตอร์อนุกรมแล้ว ให้กดปุ่ม C (ซึ่งเป็นปุ่มทางซ้าย ใกล้กับสวิตช์เปิด/ปิดมากที่สุด)แล้วพูด ระบบจะบันทึกเสียงเป็นเวลา 4 วินาที จากนั้นแปลงเป็นข้อความ

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-speech-to-text/wio-terminal](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/wio-terminal) .

😀 โปรแกรมแปลงเสียงพูดเป็นข้อความของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->