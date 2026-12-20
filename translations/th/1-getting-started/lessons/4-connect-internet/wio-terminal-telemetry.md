# ควบคุมไฟกลางคืนผ่านอินเทอร์เน็ต - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะส่งข้อมูลเทเลเมทรีระดับแสงจาก Wio Terminal ไปยังโบรกเกอร์ MQTT

## ติดตั้งไลบรารี JSON สำหรับ Arduino

วิธีที่ได้รับความนิยมในการส่งข้อความผ่าน MQTT คือการใช้ JSON มีไลบรารี JSON สำหรับ Arduino ที่ช่วยให้อ่านและเขียนเอกสาร JSON ได้ง่ายขึ้น

### งาน

ติดตั้งไลบรารี Arduino JSON

1. เปิดโปรเจกต์ nightlight ใน VS Code

1. เพิ่มบรรทัดต่อไปนี้เป็นอีกหนึ่งบรรทัดใน `lib_deps` รายการในไฟล์ `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    บรรทัดนี้นำเข้า [ArduinoJson](https://arduinojson.org)ซึ่งเป็นไลบรารี JSON สำหรับ Arduino

## เผยแพร่ข้อมูลเทเลเมทรี

ขั้นตอนถัดไปคือสร้างเอกสาร JSON ที่มีข้อมูลเทเลเมทรี แล้วส่งไปยังโบรกเกอร์ MQTT

### งาน - เผยแพร่ข้อมูลเทเลเมทรี

เผยแพร่ข้อมูลเทเลเมทรีไปยังโบรกเกอร์ MQTT

1. เพิ่มโค้ดต่อไปนี้ที่ท้ายไฟล์ `config.h` เพื่อกำหนดชื่อหัวข้อเทเลเมทรีสำหรับโบรกเกอร์ MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ค่า `CLIENT_TELEMETRY_TOPIC` คือหัวข้อที่อุปกรณ์จะใช้เผยแพร่ระดับแสง

1. เปิดไฟล์ `main.cpp` ไฟล์

1. เพิ่มคำสั่ง `#include` ต่อไปนี้ไว้ที่ด้านบนของไฟล์:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. เพิ่มโค้ดต่อไปนี้ภายในฟังก์ชัน `loop` ก่อนหน้า `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    โค้ดนี้อ่านระดับแสงและสร้างเอกสาร JSON โดยใช้ ArduinoJson ซึ่งมีระดับแสงนี้อยู่ จากนั้นจะแปลงเอกสารเป็นสตริงและเผยแพร่ไปยังหัวข้อ MQTT สำหรับเทเลเมทรีโดยไคลเอ็นต์ MQTT

1. อัปโหลดโค้ดไปยัง Wio Terminal แล้วใช้ Serial Monitor เพื่อดูระดับแสงที่ส่งไปยังโบรกเกอร์ MQTT

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 คุณส่งข้อมูลเทเลเมทรีจากอุปกรณ์ของคุณสำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->