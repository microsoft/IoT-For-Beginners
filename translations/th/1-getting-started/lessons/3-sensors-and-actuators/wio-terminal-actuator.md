# สร้างไฟกลางคืน - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะเพิ่ม LED ให้กับ Wio Terminal และใช้ LED สร้างไฟกลางคืน

## ฮาร์ดแวร์

ตอนนี้ไฟกลางคืนต้องมีแอกชูเอเตอร์

แอกชูเอเตอร์คือ **LED**, หรือ [ไดโอดเปล่งแสง](https://wikipedia.org/wiki/Light-emitting_diode) ที่เปล่งแสงเมื่อมีกระแสไฟฟ้าไหลผ่าน นี่คือแอกชูเอเตอร์ดิจิทัลที่มี 2 สถานะ คือเปิดและปิด การส่งค่า 1 จะเปิด LED และการส่งค่า 0 จะปิด LED นี่คือแอกชูเอเตอร์ Grove ภายนอก ซึ่งต้องเชื่อมต่อกับ Wio Terminal

ตรรกะของไฟกลางคืนในรูปแบบรหัสเทียมคือ:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### เชื่อมต่อ LED

LED Grove เป็นโมดูลที่มี LED ให้เลือกหลายสี คุณจึงเลือกสีได้

#### งาน - เชื่อมต่อ LED

เชื่อมต่อ LED

![LED Grove](../../../../../translated_images/th/grove-led.6c853be93f473cf2.webp)

1. เลือก LED ที่ชอบ แล้วสอดขาของ LED เข้าไปในรูสองรูบนโมดูล LED

    LED เป็นไดโอดเปล่งแสง และไดโอดเป็นอุปกรณ์อิเล็กทรอนิกส์ที่ยอมให้กระแสไฟฟ้าไหลได้เพียงทิศทางเดียว หมายความว่าต้องเชื่อมต่อ LED ให้ถูกด้าน มิฉะนั้นจะไม่ทำงาน

    ขาข้างหนึ่งของ LED คือขาบวก ส่วนอีกข้างคือขาลบ LED ไม่ได้กลมสมบูรณ์ และจะแบนเล็กน้อยด้านหนึ่ง ด้านที่แบนเล็กน้อยคือขาลบ เมื่อต่อ LED เข้ากับโมดูล ตรวจสอบให้แน่ใจว่าขาที่อยู่ด้านโค้งมนเชื่อมต่อกับช่องเสียบที่มีเครื่องหมาย **+** ซึ่งอยู่ด้านนอกของโมดูล และด้านที่แบนกว่าเชื่อมต่อกับช่องเสียบที่อยู่ใกล้กึ่งกลางของโมดูลมากกว่า

1. โมดูล LED มีปุ่มหมุนสำหรับควบคุมความสว่าง เริ่มต้นโดยปรับความสว่างให้สูงสุดด้วยการใช้ไขควงแฉกขนาดเล็กหมุนทวนเข็มนาฬิกาจนสุด

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนโมดูล LED โดยเสียบได้เพียงด้านเดียว

1. ขณะที่ Wio Terminal ไม่ได้เชื่อมต่อกับคอมพิวเตอร์หรือแหล่งจ่ายไฟอื่น ให้ต่อปลายอีกด้านของสาย Grove เข้ากับช่องเสียบ Grove ด้านขวาของ Wio Terminal เมื่อมองจากด้านหน้าจอ ช่องนี้อยู่ไกลจากปุ่มเปิด/ปิดมากที่สุด

    > 💁 ช่องเสียบ Grove ด้านขวาใช้กับเซ็นเซอร์และแอกชูเอเตอร์แบบแอนะล็อกหรือดิจิทัลได้ ส่วนช่องเสียบด้านซ้ายใช้กับ<sup>2</sup>C และเซ็นเซอร์กับแอกชูเอเตอร์ดิจิทัลเท่านั้น โดยจะกล่าวถึง I<sup>2</sup>C ในบทเรียนภายหลัง

![LED Grove ที่เชื่อมต่อกับช่องเสียบด้านขวา](../../../../../translated_images/th/wio-led.265a1897e72d7f21.webp)

## เขียนโปรแกรมไฟกลางคืน

ตอนนี้สามารถเขียนโปรแกรมไฟกลางคืนโดยใช้เซ็นเซอร์วัดแสงในตัวและ LED Grove ได้แล้ว

### งาน - เขียนโปรแกรมไฟกลางคืน

เขียนโปรแกรมไฟกลางคืน

1. เปิดโปรเจ็กต์ไฟกลางคืนใน VS Code ที่คุณสร้างไว้ในส่วนก่อนหน้าของงานนี้

1. เพิ่มบรรทัดต่อไปนี้ที่ท้าย `setup` ฟังก์ชัน:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    บรรทัดนี้กำหนดค่าพินที่ใช้สื่อสารกับ LED ผ่านพอร์ต Grove

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. เพิ่มโค้ดต่อไปนี้ก่อน `delay` ในฟังก์ชัน loop ทันที:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    โค้ดนี้ตรวจสอบค่า `light` หากค่านี้น้อยกว่า 300 โค้ดจะส่งค่า `HIGH` ไปยังพิน `D0` ดิจิทัล ค่า `HIGH` นี้คือค่า 1 ซึ่งจะเปิด LED หากระดับแสงมากกว่าหรือเท่ากับ 300 จะส่งค่า `LOW` 0 ไปยังพินเพื่อปิด LED

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. เชื่อมต่อ Wio Terminal กับคอมพิวเตอร์อีกครั้ง แล้วอัปโหลดโค้ดใหม่เหมือนที่ทำก่อนหน้านี้

1. เชื่อมต่อ Serial Monitor ค่าความสว่างจะแสดงผลในเทอร์มินัล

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

1. ใช้มือบังและเปิดเซ็นเซอร์วัดแสง สังเกตว่า LED จะสว่างขึ้นเมื่อระดับแสงไม่เกิน 300 และดับลงเมื่อระดับแสงมากกว่า 300

![LED ที่เชื่อมต่อกับ WIO ซึ่งเปิดและปิดตามการเปลี่ยนแปลงของระดับแสง](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 โปรแกรมไฟกลางคืนของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->