# ถอดรหัสข้อมูล GPS - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะถอดรหัสข้อความ NMEA ที่อ่านจากเซ็นเซอร์ GPS โดย Wio Terminal และดึงค่าละติจูดกับลองจิจูดออกมา

## ถอดรหัสข้อมูล GPS

เมื่ออ่านข้อมูล NMEA ดิบจากพอร์ตอนุกรมแล้ว ก็สามารถถอดรหัสได้โดยใช้ไลบรารี NMEA แบบโอเพนซอร์ส

### งาน - ถอดรหัสข้อมูล GPS

เขียนโปรแกรมให้อุปกรณ์ถอดรหัสข้อมูล GPS

1. เปิด `gps-sensor` โปรเจกต์แอป หากยังไม่ได้เปิด

1. เพิ่มการอ้างอิงไลบรารีสำหรับ [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ไลบรารีลงในไฟล์ `platformio.ini` ของโปรเจกต์ ไลบรารีนี้มีโค้ดสำหรับถอดรหัสข้อมูล NMEA

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. ใน `main.cpp`ให้เพิ่มคำสั่ง include สำหรับไลบรารี TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. ใต้การประกาศของ `Serial3`ให้ประกาศออบเจ็กต์ TinyGPSPlus เพื่อประมวลผลประโยค NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. เปลี่ยนเนื้อหาของ `printGPSData` ฟังก์ชันเป็นดังต่อไปนี้:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    โค้ดนี้จะอ่านอักขระถัดไปจากพอร์ตอนุกรม UART ลงในตัวถอดรหัส `gps` NMEA หลังอ่านอักขระแต่ละตัว โค้ดจะตรวจสอบว่าตัวถอดรหัสอ่านประโยคที่ถูกต้องได้แล้วหรือยัง จากนั้นจะตรวจสอบว่าอ่านตำแหน่งที่ถูกต้องได้แล้วหรือไม่ หากตำแหน่งถูกต้อง โค้ดจะส่งตำแหน่งนั้นไปยังมอนิเตอร์อนุกรม พร้อมกับจำนวนดาวเทียมที่ใช้คำนวณตำแหน่งนี้

1. สร้างและอัปโหลดโค้ดไปยัง Wio Terminal

1. เมื่ออัปโหลดแล้ว คุณสามารถตรวจดูข้อมูลตำแหน่ง GPS ได้โดยใช้มอนิเตอร์อนุกรม

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) โฟลเดอร์

😀 โปรแกรมเซ็นเซอร์ GPS ของคุณถอดรหัสข้อมูลได้สำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->