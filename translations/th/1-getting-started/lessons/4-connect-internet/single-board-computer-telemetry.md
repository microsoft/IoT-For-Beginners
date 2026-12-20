# ควบคุมไฟกลางคืนผ่านอินเทอร์เน็ต - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะส่งข้อมูลเทเลเมทรีที่มีระดับแสงจาก Raspberry Pi หรืออุปกรณ์ IoT เสมือนไปยังโบรกเกอร์ MQTT

## เผยแพร่ข้อมูลเทเลเมทรี

ขั้นตอนถัดไปคือสร้างเอกสาร JSON ที่มีข้อมูลเทเลเมทรี แล้วส่งไปยังโบรกเกอร์ MQTT

### งาน

เผยแพร่ข้อมูลเทเลเมทรีไปยังโบรกเกอร์ MQTT

1. เปิดโปรเจกต์ไฟกลางคืนใน VS Code

1. หากคุณใช้อุปกรณ์ IoT เสมือน ให้ตรวจสอบว่าเทอร์มินัลกำลังเรียกใช้สภาพแวดล้อมเสมือนอยู่ หากคุณใช้ Raspberry Pi คุณจะไม่ได้ใช้สภาพแวดล้อมเสมือน

1. เพิ่มคำสั่ง import ต่อไปนี้ไว้ด้านบนของ `app.py` ไฟล์:

    ```python
    import json
    ```

    ไลบรารี `json` ใช้เข้ารหัสข้อมูลเทเลเมทรีเป็นเอกสาร JSON

1. เพิ่มข้อความต่อไปนี้หลัง `client_name` การประกาศ:

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    หัวข้อ `client_telemetry_topic` คือหัวข้อ MQTT ที่อุปกรณ์จะใช้เผยแพร่ระดับแสง

1. แทนที่เนื้อหาของ `while True:` ลูปที่ท้ายไฟล์ด้วยข้อความต่อไปนี้:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    โค้ดนี้จะบรรจุระดับแสงลงในเอกสาร JSON แล้วเผยแพร่ไปยังโบรกเกอร์ MQTT จากนั้นจะหยุดพักเพื่อลดความถี่ในการส่งข้อความ

1. เรียกใช้โค้ดในลักษณะเดียวกับที่คุณเรียกใช้โค้ดจากส่วนก่อนหน้าของงาน หากคุณใช้อุปกรณ์ IoT เสมือน โปรดตรวจสอบว่าแอป CounterFit กำลังทำงานอยู่ และได้สร้างเซนเซอร์วัดแสงกับ LED ไว้บนพินที่ถูกต้องแล้ว

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) หรือในโฟลเดอร์ [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) โฟลเดอร์

😀 คุณส่งข้อมูลเทเลเมทรีจากอุปกรณ์ของคุณสำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->