# เผยแพร่อุณหภูมิ - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะเผยแพร่ค่าอุณหภูมิที่ Wio Terminal ตรวจวัดได้ผ่าน MQTT เพื่อให้สามารถนำไปใช้คำนวณ GDD ในภายหลัง

## เผยแพร่อุณหภูมิ

เมื่ออ่านค่าอุณหภูมิแล้ว ก็สามารถเผยแพร่ผ่าน MQTT ไปยังโค้ด “เซิร์ฟเวอร์” ที่จะอ่านค่าและจัดเก็บไว้เพื่อใช้คำนวณ GDD ได้ ไมโครคอนโทรลเลอร์ไม่ได้อ่านเวลาจากอินเทอร์เน็ตและติดตามเวลาด้วยนาฬิกาเรียลไทม์ได้ทันทีตั้งแต่แกะกล่อง อุปกรณ์ต้องได้รับการเขียนโปรแกรมให้ทำเช่นนี้ โดยต้องมีฮาร์ดแวร์ที่จำเป็น

เพื่อให้บทเรียนนี้ง่ายขึ้น จะไม่ส่งเวลาไปพร้อมกับข้อมูลเซ็นเซอร์ แต่โค้ดเซิร์ฟเวอร์สามารถเพิ่มเวลาในภายหลังเมื่อได้รับข้อความ

### ภารกิจ

เขียนโปรแกรมให้อุปกรณ์เผยแพร่ข้อมูลอุณหภูมิ

1. เปิด `temperature-sensor` โปรเจกต์ Wio Terminal

1. ทำตามขั้นตอนในบทเรียนที่ 4 เพื่อเชื่อมต่อกับ MQTT และส่งข้อมูล telemetry อีกครั้ง โดยคุณจะใช้โบรกเกอร์ Mosquitto สาธารณะตัวเดิม

    ขั้นตอนมีดังนี้:

    - เพิ่มไลบรารี Seeed WiFi และ MQTT ลงในไฟล์ `.ini` ไฟล์
    - เพิ่มไฟล์ config และโค้ดสำหรับเชื่อมต่อ WiFi
    - เพิ่มโค้ดสำหรับเชื่อมต่อกับโบรกเกอร์ MQTT
    - เพิ่มโค้ดสำหรับเผยแพร่ข้อมูล telemetry

    > ⚠️ หากต้องการ โปรดดู [คำแนะนำในการเชื่อมต่อกับ MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) และ [คำแนะนำในการส่งข้อมูล telemetry](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) จากบทเรียนที่ 4

1. ตรวจสอบให้แน่ใจว่า `CLIENT_NAME` ในไฟล์ `config.h` ส่วนหัวสะท้อนถึงโปรเจกต์นี้:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. สำหรับข้อมูล telemetry ให้ส่งค่าอุณหภูมิที่อ่านได้จากเซ็นเซอร์ DHT แทนการส่งค่าแสง โดยใส่ค่าไว้ในพร็อพเพอร์ตีของเอกสาร JSON ที่ชื่อว่า `temperature` โดยเปลี่ยน `loop` ฟังก์ชันใน `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. ไม่จำเป็นต้องอ่านค่าอุณหภูมิบ่อยนัก เพราะค่าอุณหภูมิจะไม่เปลี่ยนมากในช่วงเวลาสั้น ๆ ดังนั้นให้ตั้งค่า `delay` ใน `loop` ฟังก์ชันเป็น 10 นาที:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` ฟังก์ชันรับเวลาเป็นหน่วยมิลลิวินาที ดังนั้นเพื่อให้อ่านค่าได้ง่ายขึ้น จึงส่งค่าเป็นผลลัพธ์จากการคำนวณ 1,000ms ในหนึ่งวินาที และ 60s ในหนึ่งนาที ดังนั้น 10 x (60s ในหนึ่งนาที) x (1000ms ในหนึ่งวินาที) จะได้เวลาหน่วง 10 นาที

1. อัปโหลดโค้ดนี้ไปยัง Wio Terminal แล้วใช้ Serial Monitor เพื่อดูอุณหภูมิที่ส่งไปยังโบรกเกอร์ MQTT

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) โฟลเดอร์

😀 คุณเผยแพร่อุณหภูมิจากอุปกรณ์เป็นข้อมูล telemetry ได้สำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->