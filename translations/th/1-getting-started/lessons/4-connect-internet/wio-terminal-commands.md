# ควบคุมไฟกลางคืนของคุณผ่านอินเทอร์เน็ต - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะสมัครรับคำสั่งที่ส่งจาก MQTT broker ไปยัง Wio Terminal ของคุณ

## สมัครรับคำสั่ง

ขั้นตอนถัดไปคือสมัครรับคำสั่งที่ส่งจาก MQTT broker และตอบสนองต่อคำสั่งเหล่านั้น

### งาน

สมัครรับคำสั่ง

1. เปิดโปรเจกต์ไฟกลางคืนใน VS Code

1. เพิ่มโค้ดต่อไปนี้ที่ท้ายไฟล์ `config.h` เพื่อกำหนดชื่อหัวข้อสำหรับคำสั่ง:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    หัวข้อ `SERVER_COMMAND_TOPIC` คือหัวข้อที่อุปกรณ์จะสมัครรับเพื่อรับคำสั่งควบคุม LED

1. เพิ่มบรรทัดต่อไปนี้ที่ท้ายฟังก์ชัน `reconnectMQTTClient` เพื่อสมัครรับหัวข้อคำสั่งเมื่อเชื่อมต่อไคลเอ็นต์ MQTT อีกครั้ง:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. เพิ่มโค้ดต่อไปนี้ใต้ฟังก์ชัน `reconnectMQTTClient` .

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    ฟังก์ชันนี้จะเป็น callback ที่ไคลเอ็นต์ MQTT เรียกใช้เมื่อได้รับข้อความจากเซิร์ฟเวอร์

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. เพิ่มโค้ดต่อไปนี้ในฟังก์ชัน `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    โค้ดนี้กำหนดให้ `clientCallback` เป็น callback ที่จะเรียกใช้เมื่อได้รับข้อความจาก MQTT broker

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. อัปโหลดโค้ดไปยัง Wio Terminal ของคุณ แล้วใช้ Serial Monitor เพื่อดูระดับแสงที่ส่งไปยัง MQTT broker

1. ปรับระดับแสงที่อุปกรณ์จริงหรืออุปกรณ์เสมือนของคุณตรวจจับได้ คุณจะเห็นข้อความที่ได้รับและคำสั่งที่ส่งในเทอร์มินัล นอกจากนี้ คุณจะเห็น LED เปิดและปิดตามระดับแสงด้วย

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) นี่

😀 คุณเขียนโค้ดให้อุปกรณ์ตอบสนองต่อคำสั่งจาก MQTT broker ได้สำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->