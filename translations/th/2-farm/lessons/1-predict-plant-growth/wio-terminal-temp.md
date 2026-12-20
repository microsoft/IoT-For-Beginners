# วัดอุณหภูมิ - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเพิ่มเซนเซอร์วัดอุณหภูมิให้กับ Wio Terminal แล้วอ่านค่าจากเซนเซอร์

## ฮาร์ดแวร์

Wio Terminal ต้องใช้เซนเซอร์วัดอุณหภูมิ

เซนเซอร์ที่คุณจะใช้คือ [เซนเซอร์วัดความชื้นและอุณหภูมิ DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), ซึ่งรวมเซนเซอร์ 2 ตัวไว้ในแพ็กเกจเดียว เซนเซอร์ประเภทนี้ค่อนข้างเป็นที่นิยม โดยมีเซนเซอร์หลายรุ่นวางจำหน่ายทั่วไปที่รวมการวัดอุณหภูมิ ความชื้น และบางครั้งก็วัดความดันบรรยากาศด้วย ส่วนประกอบเซนเซอร์วัดอุณหภูมิเป็นเทอร์มิสเตอร์ที่มีสัมประสิทธิ์อุณหภูมิติดลบ (NTC) หรือเทอร์มิสเตอร์ที่มีความต้านทานลดลงเมื่ออุณหภูมิเพิ่มขึ้น

นี่คือเซนเซอร์ดิจิทัล จึงมี ADC ในตัวเพื่อสร้างสัญญาณดิจิทัลที่บรรจุข้อมูลอุณหภูมิและความชื้น ซึ่งไมโครคอนโทรลเลอร์สามารถอ่านได้

### เชื่อมต่อเซนเซอร์วัดอุณหภูมิ

สามารถเชื่อมต่อเซนเซอร์วัดอุณหภูมิ Grove เข้ากับพอร์ตดิจิทัลของ Wio Terminal ได้

#### งาน - เชื่อมต่อเซนเซอร์วัดอุณหภูมิ

เชื่อมต่อเซนเซอร์วัดอุณหภูมิ

![เซนเซอร์วัดอุณหภูมิ Grove](../../../../../translated_images/th/grove-dht11.07f8eafceee17004.webp)

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนเซนเซอร์วัดความชื้นและอุณหภูมิ โดยเสียบได้เพียงทิศทางเดียว

1. ขณะที่ Wio Terminal ไม่ได้เชื่อมต่อกับคอมพิวเตอร์หรือแหล่งจ่ายไฟอื่น ให้เสียบปลายอีกด้านของสาย Grove เข้ากับช่องเสียบ Grove ด้านขวาของ Wio Terminal เมื่อมองจากหน้าจอ ช่องนี้อยู่ไกลจากปุ่มเปิด/ปิดมากที่สุด

![เซนเซอร์วัดอุณหภูมิ Grove ที่เชื่อมต่อกับช่องเสียบด้านขวา](../../../../../translated_images/th/wio-temperature-sensor.2934928f38c7f79a.webp)

## เขียนโปรแกรมให้เซนเซอร์วัดอุณหภูมิ

ตอนนี้สามารถเขียนโปรแกรมให้ Wio Terminal ใช้งานเซนเซอร์วัดอุณหภูมิที่เชื่อมต่ออยู่ได้แล้ว

### งาน เขียนโปรแกรมให้เซนเซอร์วัดอุณหภูมิ

เขียนโปรแกรมให้อุปกรณ์

1. สร้างโปรเจกต์ Wio Terminal ใหม่โดยใช้ PlatformIO ตั้งชื่อโปรเจกต์นี้ว่า `temperature-sensor`เพิ่มโค้ดใน `setup` ฟังก์ชันเพื่อตั้งค่าพอร์ตอนุกรม

    > ⚠️ หากจำเป็น คุณสามารถดู [คำแนะนำในการสร้างโปรเจกต์ PlatformIO ในโปรเจกต์ 1 บทเรียน 1 ได้](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. เพิ่มการพึ่งพาไลบรารี Seeed Grove Humidity and Temperature ให้กับไฟล์ของโปรเจกต์ `platformio.ini` ไฟล์:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ หากจำเป็น คุณสามารถดู [คำแนะนำในการเพิ่มไลบรารีให้กับโปรเจกต์ PlatformIO ในโปรเจกต์ 1 บทเรียน 4 ได้](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. เพิ่ม `#include` คำสั่งต่อไปนี้ไว้ด้านบนของไฟล์ ใต้ `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    ส่วนนี้นำเข้าไฟล์ที่จำเป็นสำหรับการสื่อสารกับเซนเซอร์ ส่วน `DHT.h` ไฟล์ส่วนหัวมีโค้ดของตัวเซนเซอร์ และการเพิ่ม `SPI.h` ไฟล์ส่วนหัวจะช่วยให้โค้ดที่จำเป็นสำหรับสื่อสารกับเซนเซอร์ถูกลิงก์เข้ามาเมื่อคอมไพล์แอป

1. ก่อนหน้า`setup` ฟังก์ชัน ให้ประกาศเซนเซอร์ DHT ดังนี้:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    ส่วนนี้ประกาศอินสแตนซ์ของคลาส `DHT` ที่จัดการเซนเซอร์ **D**igital **H**umidity และ **T**emperature โดยเชื่อมต่อกับพอร์ต `D0`, ซึ่งเป็นช่องเสียบ Grove ด้านขวาของ Wio Terminal พารามิเตอร์ตัวที่สองระบุให้โค้ดทราบว่าเซนเซอร์ที่ใช้งานคือเซนเซอร์ *DHT11* ไลบรารีที่คุณใช้รองรับเซนเซอร์รุ่นอื่น ๆ ในตระกูลนี้ด้วย

1. ใน `setup` ฟังก์ชัน ให้เพิ่มโค้ดเพื่อตั้งค่าการเชื่อมต่ออนุกรม:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. ที่ส่วนท้ายของ `setup` ฟังก์ชัน หลัง `delay`ตัวสุดท้าย ให้เรียกใช้คำสั่งเพื่อเริ่มต้นเซนเซอร์ DHT:

    ```cpp
    dht.begin();
    ```

1. ใน `loop` ฟังก์ชัน ให้เพิ่มโค้ดเพื่อเรียกใช้เซนเซอร์และพิมพ์อุณหภูมิไปยังพอร์ตอนุกรม:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    โค้ดนี้ประกาศอาร์เรย์ว่างที่มีสมาชิกเป็น float 2 ค่า แล้วส่งอาร์เรย์นี้ไปยังการเรียกใช้ `readTempAndHumidity` บนอินสแตนซ์ `DHT` การเรียกใช้นี้จะเติมค่า 2 ค่าลงในอาร์เรย์ โดยค่าความชื้นจะอยู่ที่สมาชิกตำแหน่ง 0 ของอาร์เรย์ (โปรดจำไว้ว่าอาร์เรย์ใน C++ เริ่มนับจาก 0 ดังนั้นสมาชิกตำแหน่ง 0 จึงเป็นสมาชิก 'ตัวแรก' ในอาร์เรย์)ส่วนค่าอุณหภูมิจะอยู่ที่สมาชิกตำแหน่ง 1

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. สร้างและอัปโหลดโค้ดไปยัง Wio Terminal

    > ⚠️ หากจำเป็น คุณสามารถดู [คำแนะนำในการสร้างโปรเจกต์ PlatformIO ในโปรเจกต์ 1 บทเรียน 1 ได้](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. เมื่ออัปโหลดเสร็จแล้ว คุณสามารถตรวจดูอุณหภูมิได้โดยใช้ Serial Monitor:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) โฟลเดอร์

😀 โปรแกรมเซนเซอร์วัดอุณหภูมิของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->