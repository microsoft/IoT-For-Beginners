# ถอดรหัสข้อมูล GPS - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในบทเรียนส่วนนี้ คุณจะถอดรหัสข้อความ NMEA ที่ Raspberry Pi หรืออุปกรณ์ IoT เสมือนอ่านจากเซ็นเซอร์ GPS และดึงค่าละติจูดและลองจิจูดออกมา

## ถอดรหัสข้อมูล GPS

เมื่ออ่านข้อมูล NMEA ดิบจากพอร์ตอนุกรมแล้ว ก็สามารถถอดรหัสข้อมูลดังกล่าวได้โดยใช้ไลบรารี NMEA แบบโอเพนซอร์ส

### งาน - ถอดรหัสข้อมูล GPS

เขียนโปรแกรมให้อุปกรณ์ถอดรหัสข้อมูล GPS

1. เปิด `gps-sensor` โปรเจ็กต์แอป หากยังไม่ได้เปิด

1. ติดตั้ง `pynmea2` แพ็กเกจ Pip แพ็กเกจนี้มีโค้ดสำหรับถอดรหัสข้อความ NMEA

    ```sh
    pip3 install pynmea2
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในส่วน imports ของไฟล์ `app.py` เพื่อนำเข้า `pynmea2` โมดูล:

    ```python
    import pynmea2
    ```

1. แทนที่เนื้อหาใน `print_gps_data` ฟังก์ชันด้วยโค้ดต่อไปนี้:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    โค้ดนี้จะใช้ไลบรารี `pynmea2` เพื่อแยกวิเคราะห์บรรทัดที่อ่านจากพอร์ตอนุกรม UART

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. เรียกใช้โค้ด หากคุณใช้อุปกรณ์ IoT เสมือน โปรดตรวจสอบว่าแอป CounterFit กำลังทำงานอยู่ และมีการส่งข้อมูล GPS แล้ว

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) หรือในโฟลเดอร์ [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) โฟลเดอร์

😀 โปรแกรมเซ็นเซอร์ GPS ของคุณถอดรหัสข้อมูลได้สำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->