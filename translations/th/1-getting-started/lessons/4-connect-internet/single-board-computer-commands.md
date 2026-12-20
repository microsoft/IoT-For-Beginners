# ควบคุมไฟกลางคืนผ่านอินเทอร์เน็ต - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะสมัครรับคำสั่งที่ส่งจาก MQTT broker ไปยัง Raspberry Pi หรืออุปกรณ์ IoT เสมือนของคุณ

## สมัครรับคำสั่ง

ขั้นตอนถัดไปคือสมัครรับคำสั่งที่ส่งจาก MQTT broker และตอบสนองต่อคำสั่งเหล่านั้น

### งาน

สมัครรับคำสั่ง

1. เปิดโปรเจกต์ไฟกลางคืนใน VS Code

1. หากคุณใช้อุปกรณ์ IoT เสมือน ให้ตรวจสอบว่าเทอร์มินัลกำลังเรียกใช้สภาพแวดล้อมเสมือนอยู่ หากคุณใช้ Raspberry Pi คุณจะไม่ได้ใช้สภาพแวดล้อมเสมือน

1. เพิ่มโค้ดต่อไปนี้หลังคำจำกัดความของ `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    ค่า `server_command_topic` คือหัวข้อ MQTT ที่อุปกรณ์จะสมัครรับเพื่อรับคำสั่ง LED

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือ main loop หลังบรรทัด `mqtt_client.loop_start()` นี้:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    โค้ดนี้กำหนดฟังก์ชันชื่อ `handle_command`ซึ่งอ่านข้อความเป็นเอกสาร JSON และค้นหาค่าของพร็อพเพอร์ตี `led_on` หากตั้งค่าเป็น `True` LED จะเปิด มิฉะนั้นจะปิด

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. เรียกใช้โค้ดแบบเดียวกับที่คุณเรียกใช้โค้ดจากส่วนก่อนหน้าของงาน หากคุณใช้อุปกรณ์ IoT เสมือน ให้ตรวจสอบว่าแอป CounterFit กำลังทำงานอยู่ และได้สร้างเซนเซอร์วัดแสงกับ LED ไว้บนพินที่ถูกต้องแล้ว

1. ปรับระดับแสงที่อุปกรณ์จริงหรืออุปกรณ์เสมือนตรวจจับได้ ข้อความที่ได้รับและคำสั่งที่ส่งจะปรากฏในเทอร์มินัล LED จะเปิดและปิดตามระดับแสงด้วย

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) หรือในโฟลเดอร์ [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) โฟลเดอร์

😀 คุณเขียนโค้ดให้อุปกรณ์ตอบสนองต่อคำสั่งจาก MQTT broker ได้สำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->