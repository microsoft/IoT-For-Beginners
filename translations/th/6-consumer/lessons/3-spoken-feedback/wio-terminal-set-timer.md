# ตั้งเวลา - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเรียกใช้โค้ดแบบไร้เซิร์ฟเวอร์เพื่อทำความเข้าใจคำพูด และตั้งเวลาบน Wio Terminal ตามผลลัพธ์ที่ได้

## ตั้งเวลา

ข้อความที่ได้จากการเรียกใช้การแปลงเสียงพูดเป็นข้อความจะต้องส่งไปยังโค้ดแบบไร้เซิร์ฟเวอร์ของคุณ เพื่อให้ LUIS ประมวลผลและส่งจำนวนวินาทีสำหรับตั้งเวลากลับมา จากนั้นนำจำนวนวินาทีนี้ไปใช้ตั้งเวลาได้

ไมโครคอนโทรลเลอร์ไม่มีการรองรับหลายเธรดใน Arduino มาให้โดยกำเนิด จึงไม่มีคลาสตัวจับเวลามาตรฐานเหมือนที่อาจพบเมื่อเขียนโค้ดด้วย Python หรือภาษาระดับสูงอื่น ๆ แต่คุณสามารถใช้ไลบรารีตัวจับเวลาที่ทำงานโดยวัดเวลาที่ผ่านไปใน `loop` ฟังก์ชัน และเรียกใช้ฟังก์ชันเมื่อครบเวลา

### งาน - ส่งข้อความไปยังฟังก์ชันแบบไร้เซิร์ฟเวอร์

1. เปิด `smart-timer` โปรเจ็กต์ใน VS Code หากยังไม่ได้เปิด

1. เปิดไฟล์ `config.h` ส่วนหัว แล้วเพิ่ม URL สำหรับแอปฟังก์ชันของคุณ:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    แทนที่ `<URL>` ด้วย URL สำหรับแอปฟังก์ชันของคุณที่ได้รับในขั้นตอนสุดท้ายของบทเรียนก่อนหน้า โดยชี้ไปยังที่อยู่ IP ของเครื่องภายในที่ใช้งานแอปฟังก์ชัน

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `language_understanding.h`ไฟล์นี้จะใช้กำหนดคลาสสำหรับส่งคำพูดที่รู้จำได้ไปยังแอปฟังก์ชันของคุณ เพื่อแปลงเป็นจำนวนวินาทีโดยใช้ LUIS

1. เพิ่มข้อความต่อไปนี้ที่ด้านบนของไฟล์:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    ส่วนนี้จะรวมไฟล์ส่วนหัวที่จำเป็น

1. กำหนดคลาสชื่อ `LanguageUnderstanding`และประกาศอินสแตนซ์ของคลาสนี้:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. หากต้องการเรียกใช้แอปฟังก์ชัน คุณต้องประกาศไคลเอนต์ WiFi เพิ่มข้อความต่อไปนี้ในส่วน `private` ของคลาส:

    ```cpp
    WiFiClient _client;
    ```

1. ในส่วน `public` ให้ประกาศเมธอดชื่อ `GetTimerDuration` เพื่อเรียกใช้แอปฟังก์ชัน:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. ในเมธอด `GetTimerDuration` เพิ่มโค้ดต่อไปนี้เพื่อสร้าง JSON ที่จะส่งไปยังแอปฟังก์ชัน:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    โค้ดนี้จะแปลงข้อความที่ส่งไปยังเมธอด `GetTimerDuration` เป็น JSON ดังต่อไปนี้:

    ```json
    {
        "text" : "<text>"
    }
    ```

    โดยที่ `<text>` คือข้อความที่ส่งไปยังฟังก์ชัน

1. เพิ่มโค้ดต่อไปนี้ด้านล่าง เพื่อเรียกใช้แอปฟังก์ชัน:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    โค้ดนี้จะส่งคำขอ POST ไปยังแอปฟังก์ชัน โดยส่งเนื้อหา JSON และรับรหัสตอบกลับ

1. เพิ่มโค้ดต่อไปนี้ด้านล่าง:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    โค้ดนี้จะตรวจสอบรหัสตอบกลับ หากเป็น 200 (สำเร็จ)ก็จะดึงจำนวนวินาทีของเวลาออกจากเนื้อหาการตอบกลับ มิฉะนั้นจะแสดงข้อผิดพลาดในมอนิเตอร์อนุกรม และกำหนดจำนวนวินาทีเป็น 0

1. เพิ่มโค้ดต่อไปนี้ท้ายเมธอดนี้เพื่อปิดการเชื่อมต่อ HTTP และส่งคืนจำนวนวินาที:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. ในไฟล์ `main.cpp` ให้รวมส่วนหัวใหม่นี้:

    ```cpp
    #include "speech_to_text.h"
    ```

1. ที่ท้ายฟังก์ชัน `processAudio` ให้เรียกใช้เมธอด `GetTimerDuration` เพื่อรับระยะเวลาของตัวจับเวลา:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    โค้ดนี้จะแปลงข้อความจากการเรียกใช้คลาส `SpeechToText` เป็นจำนวนวินาทีสำหรับตัวจับเวลา

### งาน - ตั้งเวลา

สามารถใช้จำนวนวินาทีเพื่อตั้งเวลาได้

1. เพิ่มการพึ่งพาไลบรารีต่อไปนี้ลงในไฟล์ `platformio.ini` เพื่อเพิ่มไลบรารีสำหรับตั้งเวลา:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. เพิ่มคำสั่ง include สำหรับไลบรารีนี้ลงในไฟล์ `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. เหนือฟังก์ชัน `processAudio` ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    auto timer = timer_create_default();
    ```

    โค้ดนี้ประกาศตัวจับเวลาชื่อ `timer`.

1. เพิ่มโค้ดต่อไปนี้ด้านล่าง:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    ฟังก์ชัน `say` นี้จะใช้แปลงข้อความเป็นเสียงพูดในภายหลัง แต่ตอนนี้จะแสดงข้อความที่ส่งเข้ามาในมอนิเตอร์อนุกรมเท่านั้น

1. ใต้ฟังก์ชัน `say` ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    นี่คือฟังก์ชันเรียกกลับที่จะถูกเรียกเมื่อตัวจับเวลาหมดเวลา โดยจะได้รับข้อความที่จะพูดเมื่อตัวจับเวลาหมดเวลา ตัวจับเวลาสามารถทำซ้ำได้ ซึ่งควบคุมได้ด้วยค่าที่ส่งกลับจากฟังก์ชันเรียกกลับนี้ โดยจะส่งกลับ `false`เพื่อบอกตัวจับเวลาว่าไม่ต้องทำงานอีก

1. เพิ่มโค้ดต่อไปนี้ท้ายฟังก์ชัน `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    โค้ดนี้จะตรวจสอบจำนวนวินาทีทั้งหมด และหากเป็น 0 ก็จะออกจากการเรียกฟังก์ชันโดยไม่ตั้งตัวจับเวลา จากนั้นจะแปลงจำนวนวินาทีทั้งหมดเป็นนาทีและวินาที

1. เพิ่มข้อความต่อไปนี้ใต้โค้ดนี้ เพื่อสร้างข้อความแจ้งเมื่อตัวจับเวลาเริ่มทำงาน:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. เพิ่มโค้ดลักษณะเดียวกันด้านล่าง เพื่อสร้างข้อความแจ้งเมื่อตัวจับเวลาหมดเวลา:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. หลังจากนั้น ให้พูดข้อความแจ้งว่าตัวจับเวลาเริ่มทำงาน:

    ```cpp
    say(begin_message);
    ```

1. เริ่มตัวจับเวลาที่ท้ายฟังก์ชันนี้:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    โค้ดนี้จะเริ่มตัวจับเวลา ตัวจับเวลาจะกำหนดค่าเป็นมิลลิวินาที ดังนั้นจึงคูณจำนวนวินาทีทั้งหมดด้วย 1,000 เพื่อแปลงเป็นมิลลิวินาที โดยจะส่งฟังก์ชัน `timerExpired` เป็นฟังก์ชันเรียกกลับ และส่ง `end_message` เป็นอาร์กิวเมนต์ให้กับฟังก์ชันเรียกกลับ ฟังก์ชันเรียกกลับนี้รับอาร์กิวเมนต์ได้เพียง `void *` ตัว จึงแปลงสตริงให้เหมาะสม

1. สุดท้าย ตัวจับเวลาต้อง *เดินจังหวะ*, ซึ่งทำในฟังก์ชัน `loop` เพิ่มโค้ดต่อไปนี้ท้ายฟังก์ชัน `loop` :

    ```cpp
    timer.tick();
    ```

1. สร้างโค้ดนี้ อัปโหลดไปยัง Wio Terminal แล้วทดสอบผ่านมอนิเตอร์อนุกรม เมื่อเห็น `Ready` ในมอนิเตอร์อนุกรมแล้ว ให้กดปุ่ม C (ปุ่มที่อยู่ทางซ้ายสุด ใกล้กับสวิตช์เปิดปิด)แล้วพูด ระบบจะบันทึกเสียง 4 วินาที แปลงเป็นข้อความ แล้วส่งไปยังแอปฟังก์ชันของคุณ จากนั้นจะตั้งเวลา ตรวจสอบให้แน่ใจว่าแอปฟังก์ชันของคุณกำลังทำงานอยู่ในเครื่อง

    คุณจะเห็นเมื่อตัวจับเวลาเริ่มทำงานและเมื่อหมดเวลา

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
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 โปรแกรมจับเวลาของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->