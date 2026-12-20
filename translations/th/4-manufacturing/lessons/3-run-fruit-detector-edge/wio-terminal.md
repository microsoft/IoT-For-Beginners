# จำแนกภาพโดยใช้ตัวจำแนกภาพที่ทำงานบน IoT Edge - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะใช้ Image Classifier ที่ทำงานบนอุปกรณ์ IoT Edge

## ใช้ตัวจำแนกภาพบน IoT Edge

อุปกรณ์ IoT สามารถเปลี่ยนเส้นทางไปใช้ตัวจำแนกภาพบน IoT Edge ได้ URL ของ Image Classifier คือ `http://<IP address or name>/image`, โดยแทนที่ `<IP address or name>` ด้วยที่อยู่ IP หรือชื่อโฮสต์ของคอมพิวเตอร์ที่ใช้งาน IoT Edge

### งาน - ใช้ตัวจำแนกภาพบน IoT Edge

1. เปิด `fruit-quality-detector` โปรเจกต์แอป หากยังไม่ได้เปิด

1. ตัวจำแนกภาพทำงานเป็น REST API โดยใช้ HTTP ไม่ใช่ HTTPS ดังนั้นการเรียกใช้งานจึงต้องใช้ไคลเอ็นต์ WiFi ที่รองรับเฉพาะการเรียกใช้งาน HTTP ซึ่งหมายความว่าไม่จำเป็นต้องใช้ใบรับรอง ลบ `CERTIFICATE` ออกจาก `config.h` ไฟล์

1. URL สำหรับการคาดคะเนในไฟล์ `config.h` จำเป็นต้องอัปเดตให้เป็น URL ใหม่ คุณสามารถลบ `PREDICTION_KEY` ได้ด้วย เนื่องจากไม่จำเป็นต้องใช้

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    แทนที่ `<URL>` ด้วย URL ของตัวจำแนกภาพของคุณ

1. ใน `main.cpp`ให้เปลี่ยนคำสั่ง include สำหรับ WiFi Client Secure เพื่อนำเข้าเวอร์ชัน HTTP มาตรฐาน:

    ```cpp
    #include <WiFiClient.h>
    ```

1. เปลี่ยนการประกาศของ `WiFiClient` ให้เป็นเวอร์ชัน HTTP:

    ```cpp
    WiFiClient client;
    ```

1. เลือกบรรทัดที่กำหนดใบรับรองบนไคลเอ็นต์ WiFi แล้วลบบรรทัด `client.setCACert(CERTIFICATE);` ออกจาก `connectWiFi` ฟังก์ชัน

1. ในฟังก์ชัน `classifyImage` ให้ลบ `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` บรรทัดที่กำหนดคีย์การคาดคะเนในส่วนหัว

1. อัปโหลดและเรียกใช้โค้ดของคุณ หันกล้องไปที่ผลไม้ แล้วกดปุ่ม C คุณจะเห็นผลลัพธ์ในมอนิเตอร์อนุกรม:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) โฟลเดอร์

😀 โปรแกรมจำแนกคุณภาพผลไม้ของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->