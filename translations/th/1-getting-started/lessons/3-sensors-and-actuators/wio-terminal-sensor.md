# เพิ่มเซ็นเซอร์ - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะใช้เซ็นเซอร์วัดแสงบน Wio Terminal

## ฮาร์ดแวร์

เซ็นเซอร์สำหรับบทเรียนนี้คือ **เซ็นเซอร์วัดแสง** ที่ใช้ [โฟโตไดโอด](https://wikipedia.org/wiki/Photodiode) เพื่อแปลงแสงเป็นสัญญาณไฟฟ้า เซ็นเซอร์แอนะล็อกนี้ส่งค่าจำนวนเต็มตั้งแต่ 0 ถึง 1,023 เพื่อระบุปริมาณแสงโดยเปรียบเทียบ ซึ่งไม่ได้อ้างอิงหน่วยวัดมาตรฐานใด ๆ เช่น [ลักซ์](https://wikipedia.org/wiki/Lux).

เซ็นเซอร์วัดแสงติดตั้งอยู่ภายใน Wio Terminal และมองเห็นได้ผ่านช่องพลาสติกใสที่ด้านหลัง

![เซ็นเซอร์วัดแสงที่ด้านหลังของ Wio Terminal](../../../../../translated_images/th/wio-light-sensor.b1f529f3c95f5165.webp)

## เขียนโปรแกรมสำหรับเซ็นเซอร์วัดแสง

ตอนนี้สามารถเขียนโปรแกรมให้อุปกรณ์ใช้เซ็นเซอร์วัดแสงในตัวได้แล้ว

### งาน

เขียนโปรแกรมให้อุปกรณ์

1. เปิดโปรเจ็กต์ nightlight ใน VS Code ที่คุณสร้างไว้ในส่วนก่อนหน้าของงานนี้

1. เพิ่มบรรทัดต่อไปนี้ที่ด้านล่างของ `setup` ฟังก์ชัน:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    บรรทัดนี้กำหนดค่าขาที่ใช้สื่อสารกับฮาร์ดแวร์ของเซ็นเซอร์

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. ลบเนื้อหาของ `loop` ฟังก์ชัน

1. เพิ่มโค้ดต่อไปนี้ลงใน `loop` ฟังก์ชันที่ว่างอยู่

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    โค้ดนี้อ่านค่าแอนะล็อกจาก `WIO_LIGHT` ขา ซึ่งจะอ่านค่าตั้งแต่ 0 ถึง 1,023 จากเซ็นเซอร์วัดแสงในตัว จากนั้นค่านี้จะถูกส่งไปยังพอร์ตอนุกรม เพื่อให้คุณอ่านค่าได้ใน Serial Monitor ขณะที่โค้ดนี้กำลังทำงาน `Serial.print` จะเขียนข้อความโดยไม่มีอักขระขึ้นบรรทัดใหม่ต่อท้าย ดังนั้นแต่ละบรรทัดจะเริ่มต้นด้วย `Light value:` และลงท้ายด้วยค่าความสว่างจริง

1. เพิ่มการหน่วงเวลาเล็กน้อยหนึ่งวินาที (1,000ms) ที่ท้าย `loop` เนื่องจากไม่จำเป็นต้องตรวจสอบระดับแสงอย่างต่อเนื่อง การหน่วงเวลาจะช่วยลดการใช้พลังงานของอุปกรณ์

    ```cpp
    delay(1000);
    ```

1. เชื่อมต่อ Wio Terminal กับคอมพิวเตอร์อีกครั้ง แล้วอัปโหลดโค้ดใหม่เหมือนที่ทำไปก่อนหน้านี้

1. เชื่อมต่อ Serial Monitor ค่าความสว่างจะแสดงในเทอร์มินัล ลองบังและเปิดเซ็นเซอร์วัดแสงที่ด้านหลังของ Wio Terminal แล้วค่าจะเปลี่ยนไป

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) โฟลเดอร์

😀 เพิ่มเซ็นเซอร์ลงในโปรแกรมไฟกลางคืนของคุณสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->