# ตรวจจับความใกล้ - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะเพิ่มเซนเซอร์ตรวจจับความใกล้ให้กับ Wio Terminal และอ่านค่าระยะทางจากเซนเซอร์

## ฮาร์ดแวร์

Wio Terminal ต้องใช้เซนเซอร์ตรวจจับความใกล้

เซนเซอร์ที่คุณจะใช้คือ [เซนเซอร์วัดระยะทาง Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). เซนเซอร์นี้ใช้โมดูลวัดระยะด้วยเลเซอร์เพื่อตรวจจับระยะทาง โดยมีช่วงการวัดตั้งแต่ 10 มม. ถึง 2000 มม. (1 ซม. - 2 ม.)และรายงานค่าในช่วงดังกล่าวได้อย่างแม่นยำ โดยระยะทางที่มากกว่า 1000 มม. จะรายงานเป็น 8109 มม.

ตัววัดระยะด้วยเลเซอร์อยู่ด้านหลังเซนเซอร์ ซึ่งเป็นด้านตรงข้ามกับช่องเสียบ Grove

นี่คือเซนเซอร์ I<sup>2</sup>C เซนเซอร์

### เชื่อมต่อเซนเซอร์วัดระยะ Time of Flight

สามารถเชื่อมต่อเซนเซอร์ Grove Time of Flight เข้ากับ Wio Terminal ได้

#### งาน - เชื่อมต่อเซนเซอร์วัดระยะ Time of Flight

เชื่อมต่อเซนเซอร์วัดระยะ Time of Flight

![เซนเซอร์ Grove Time of Flight](../../../../../translated_images/th/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนเซนเซอร์วัดระยะ Time of Flight โดยเสียบได้เพียงทิศทางเดียว

1. ขณะที่ Wio Terminal ไม่ได้เชื่อมต่อกับคอมพิวเตอร์หรือแหล่งจ่ายไฟอื่น ให้เชื่อมต่อปลายอีกด้านของสาย Grove เข้ากับช่องเสียบ Grove ด้านซ้ายของ Wio Terminal เมื่อมองที่หน้าจอ ช่องนี้อยู่ใกล้กับปุ่มเปิด/ปิดมากที่สุด ช่องนี้เป็นช่องเสียบแบบรวมทั้งดิจิทัลและ I<sup>2</sup>C

![เซนเซอร์ Grove Time of Flight ที่เชื่อมต่อกับช่องเสียบด้านซ้าย](../../../../../translated_images/th/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. ตอนนี้คุณสามารถเชื่อมต่อ Wio Terminal เข้ากับคอมพิวเตอร์ได้แล้ว

## เขียนโปรแกรมให้เซนเซอร์วัดระยะ Time of Flight

ตอนนี้สามารถเขียนโปรแกรมให้ Wio Terminal ใช้งานเซนเซอร์วัดระยะ Time of Flight ที่เชื่อมต่ออยู่ได้แล้ว

### งาน - เขียนโปรแกรมให้เซนเซอร์วัดระยะ Time of Flight

1. สร้างโปรเจกต์ Wio Terminal ใหม่โดยใช้ PlatformIO ตั้งชื่อโปรเจกต์นี้ว่า `distance-sensor`. เพิ่มโค้ดในฟังก์ชัน `setup` เพื่อกำหนดค่าพอร์ตอนุกรม

1. เพิ่มการพึ่งพาไลบรารี Seeed Grove time of flight distance sensor ลงในไฟล์ `platformio.ini` ของโปรเจกต์:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ใน `main.cpp`ให้เพิ่มโค้ดต่อไปนี้ไว้ใต้คำสั่ง include ที่มีอยู่ เพื่อประกาศอินสแตนซ์ของคลาส `Seeed_vl53l0x` สำหรับใช้งานกับเซนเซอร์วัดระยะ Time of Flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. เพิ่มโค้ดต่อไปนี้ไว้ท้ายฟังก์ชัน `setup` เพื่อเริ่มต้นใช้งานเซนเซอร์:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. ในฟังก์ชัน `loop` ให้อ่านค่าจากเซนเซอร์:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    โค้ดนี้เริ่มต้นโครงสร้างข้อมูลสำหรับอ่านข้อมูล จากนั้นส่งโครงสร้างดังกล่าวไปยังเมธอด `PerformSingleRangingMeasurement` ซึ่งจะเติมค่าการวัดระยะทางลงไป

1. จากนั้น ให้เขียนค่าการวัดระยะทางออกมา แล้วหน่วงเวลา 1 วินาที:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. สร้าง อัปโหลด และเรียกใช้โค้ดนี้ คุณจะเห็นค่าการวัดระยะทางได้จากมอนิเตอร์อนุกรม วางวัตถุไว้ใกล้เซนเซอร์ แล้วคุณจะเห็นค่าการวัดระยะทาง:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    ตัววัดระยะอยู่ด้านหลังเซนเซอร์ ดังนั้นตรวจสอบให้แน่ใจว่าใช้ด้านที่ถูกต้องในการวัดระยะทาง

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/th/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 โปรแกรมเซนเซอร์ตรวจจับความใกล้ของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->