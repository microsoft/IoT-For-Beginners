# เผยแพร่อุณหภูมิ - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเผยแพร่ค่าอุณหภูมิที่ Raspberry Pi หรืออุปกรณ์ IoT เสมือนตรวจจับได้ผ่าน MQTT เพื่อให้สามารถนำไปใช้คำนวณ GDD ในภายหลัง

## เผยแพร่อุณหภูมิ

เมื่ออ่านค่าอุณหภูมิแล้ว ก็สามารถเผยแพร่ผ่าน MQTT ไปยังโค้ด 'เซิร์ฟเวอร์' ซึ่งจะอ่านค่าและจัดเก็บไว้เพื่อใช้ในการคำนวณ GDD

### งาน - เผยแพร่อุณหภูมิ

เขียนโปรแกรมให้อุปกรณ์เผยแพร่ข้อมูลอุณหภูมิ

1. เปิด `temperature-sensor` โปรเจกต์แอป หากยังไม่ได้เปิด

1. ทำตามขั้นตอนที่ทำในบทเรียนที่ 4 เพื่อเชื่อมต่อกับ MQTT และส่งข้อมูล telemetry โดยคุณจะใช้ Mosquitto broker สาธารณะตัวเดิม

    ขั้นตอนมีดังนี้:

    - เพิ่มแพ็กเกจ pip ของ MQTT
    - เพิ่มโค้ดสำหรับเชื่อมต่อกับ MQTT broker
    - เพิ่มโค้ดสำหรับเผยแพร่ข้อมูล telemetry

    > ⚠️ ดู [คำแนะนำในการเชื่อมต่อกับ MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) และ [คำแนะนำในการส่งข้อมูล telemetry](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) จากบทเรียนที่ 4 หากจำเป็น

1. ตรวจสอบให้แน่ใจว่า `client_name` ระบุชื่อโปรเจกต์นี้ไว้:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. สำหรับข้อมูล telemetry แทนที่จะส่งค่าแสง ให้ส่งค่าอุณหภูมิที่อ่านได้จากเซ็นเซอร์ DHT ในพร็อพเพอร์ตีของเอกสาร JSON ที่ชื่อ `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. ไม่จำเป็นต้องอ่านค่าอุณหภูมิบ่อยนัก เพราะค่าแทบไม่เปลี่ยนในช่วงเวลาสั้น ๆ ดังนั้นให้ตั้งค่า `time.sleep` เป็น 10 นาที:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` ฟังก์ชันจะรับเวลาเป็นวินาที ดังนั้นเพื่อให้อ่านค่าได้ง่ายขึ้น จึงส่งค่าเป็นผลลัพธ์จากการคำนวณ โดย 1 นาทีมี 60 วินาที ดังนั้น 10 x (60 วินาทีต่อนาที) จึงได้เวลาหน่วง 10 นาที

1. เรียกใช้โค้ดด้วยวิธีเดียวกับที่ใช้เรียกใช้โค้ดจากส่วนก่อนหน้าของงาน หากคุณใช้อุปกรณ์ IoT เสมือน ตรวจสอบให้แน่ใจว่าแอป CounterFit กำลังทำงานอยู่ และได้สร้างเซ็นเซอร์ความชื้นและอุณหภูมิไว้บนพินที่ถูกต้องแล้ว

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) หรือโฟลเดอร์ [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) ได้

😀 คุณเผยแพร่อุณหภูมิเป็นข้อมูล telemetry จากอุปกรณ์ของคุณได้สำเร็จ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->