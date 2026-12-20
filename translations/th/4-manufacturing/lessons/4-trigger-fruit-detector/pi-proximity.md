# ตรวจจับความใกล้เคียง - Raspberry Pi

ในบทเรียนส่วนนี้ คุณจะเพิ่มเซนเซอร์ตรวจจับความใกล้เคียงให้กับ Raspberry Pi และอ่านระยะห่างจากเซนเซอร์

## ฮาร์ดแวร์

Raspberry Pi ต้องใช้เซนเซอร์ตรวจจับความใกล้เคียง

เซนเซอร์ที่คุณจะใช้คือ [เซนเซอร์วัดระยะ Time of Flight ของ Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). เซนเซอร์นี้ใช้โมดูลวัดระยะด้วยเลเซอร์เพื่อตรวจจับระยะห่าง เซนเซอร์นี้มีช่วงการวัดตั้งแต่ 10 มม. ถึง 2000 มม. (1 ซม. - 2 ม.)และจะแจ้งค่าในช่วงดังกล่าวได้อย่างแม่นยำ โดยระยะที่มากกว่า 1000 มม. จะแสดงเป็น 8109 มม.

เครื่องวัดระยะด้วยเลเซอร์อยู่ด้านหลังของเซนเซอร์ ซึ่งเป็นด้านตรงข้ามกับช่องเสียบ Grove

นี่คือเซนเซอร์ I<sup>2</sup>C

### เชื่อมต่อเซนเซอร์ Time of Flight

สามารถเชื่อมต่อเซนเซอร์ Time of Flight ของ Grove เข้ากับ Raspberry Pi ได้

#### ภารกิจ - เชื่อมต่อเซนเซอร์ Time of Flight

เชื่อมต่อเซนเซอร์ Time of Flight

![เซนเซอร์ Time of Flight ของ Grove](../../../../../translated_images/th/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนเซนเซอร์ Time of Flight โดยเสียบได้เพียงด้านเดียว

1. ขณะที่ปิดเครื่อง Raspberry Pi ให้เชื่อมต่อปลายอีกด้านของสาย Grove เข้ากับช่องเสียบ I<sup>2</sup>C ช่องใดช่องหนึ่งที่มีเครื่องหมาย **I<sup>2</sup>C** บน Grove Base hat ที่ติดอยู่กับ Pi ช่องเสียบเหล่านี้อยู่แถวล่างสุด ฝั่งตรงข้ามกับขา GPI และอยู่ข้างช่องเสียบสายกล้อง

![เซนเซอร์ Time of Flight ของ Grove ที่เชื่อมต่อกับช่องเสียบ I squared C](../../../../../translated_images/th/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## เขียนโปรแกรมให้เซนเซอร์ Time of Flight

ตอนนี้สามารถเขียนโปรแกรมให้ Raspberry Pi ใช้เซนเซอร์ Time of Flight ที่เชื่อมต่อไว้ได้แล้ว

### ภารกิจ - เขียนโปรแกรมให้เซนเซอร์ Time of Flight

เขียนโปรแกรมให้อุปกรณ์

1. เปิดเครื่อง Pi แล้วรอให้เริ่มทำงาน

1. เปิด `fruit-quality-detector` code ใน VS Code ไม่ว่าจะทำงานบน Pi โดยตรง หรือเชื่อมต่อผ่านส่วนขยาย Remote SSH

1. ติดตั้งแพ็กเกจ Pip rpi-vl53l0x ซึ่งเป็นแพ็กเกจ Python ที่ทำงานร่วมกับเซนเซอร์วัดระยะแบบ Time-of-Flight VL53L0X ติดตั้งโดยใช้คำสั่ง pip นี้

    ```sh
    pip install rpi-vl53l0x
    ```

1. สร้างไฟล์ใหม่ในโปรเจกต์นี้ชื่อ `distance-sensor.py`.

    > 💁 วิธีง่ายๆ ในการจำลองอุปกรณ์ IoT หลายเครื่องคือสร้างไฟล์ Python แยกกันสำหรับแต่ละเครื่อง แล้วเรียกใช้พร้อมกัน

1. เพิ่มโค้ดต่อไปนี้ลงในไฟล์นี้:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    โค้ดนี้นำเข้าไลบรารีบัส Grove I<sup>2</sup>C และไลบรารีเซนเซอร์สำหรับฮาร์ดแวร์เซนเซอร์หลักที่ติดตั้งมาในเซนเซอร์ Time of Flight ของ Grove

1. ด้านล่างนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อเข้าถึงเซนเซอร์:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    โค้ดนี้ประกาศเซนเซอร์วัดระยะโดยใช้บัส Grove I<sup>2</sup>C จากนั้นเริ่มการทำงานของเซนเซอร์

1. สุดท้าย เพิ่มลูปที่ทำงานไม่สิ้นสุดเพื่ออ่านระยะห่าง:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    โค้ดนี้รอจนกว่าจะมีค่าพร้อมให้อ่านจากเซนเซอร์ จากนั้นจึงพิมพ์ค่านั้นไปยังคอนโซล

1. เรียกใช้โค้ดนี้

    > 💁 อย่าลืมว่าไฟล์นี้ชื่อ `distance-sensor.py`! ตรวจสอบให้แน่ใจว่าเรียกใช้ไฟล์นี้ผ่าน Python ไม่ใช่ `app.py`.

1. คุณจะเห็นค่าระยะห่างปรากฏในคอนโซล ลองวางวัตถุไว้ใกล้เซนเซอร์ แล้วคุณจะเห็นค่าระยะห่าง:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    เครื่องวัดระยะอยู่ด้านหลังของเซนเซอร์ ดังนั้นโปรดใช้ด้านที่ถูกต้องเมื่อวัดระยะห่าง

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/th/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) โฟลเดอร์

😀 โปรแกรมเซนเซอร์ตรวจจับความใกล้เคียงของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->