# เรียกใช้ตัวตรวจจับวัตถุจากอุปกรณ์ IoT ของคุณ - Wio Terminal

เมื่อเผยแพร่ตัวตรวจจับวัตถุแล้ว คุณจะสามารถใช้งานจากอุปกรณ์ IoT ของคุณได้

## คัดลอกโปรเจ็กต์ตัวจำแนกภาพ

ตัวตรวจจับสินค้าคงคลังส่วนใหญ่เหมือนกับตัวจำแนกภาพที่คุณสร้างไว้ในบทเรียนก่อนหน้า

### งาน - คัดลอกโปรเจ็กต์ตัวจำแนกภาพ

1. เชื่อมต่อ ArduCam กับ Wio Terminal โดยทำตามขั้นตอนจาก [บทเรียนที่ 2 ของโปรเจ็กต์การผลิต](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    คุณอาจต้องการยึดกล้องให้อยู่กับที่ด้วย เช่น แขวนสายไว้เหนือกล่องหรือกระป๋อง หรือใช้เทปกาวสองหน้าติดกล้องกับกล่อง

1. สร้างโปรเจ็กต์ Wio Terminal ใหม่ใน PlatformIO ตั้งชื่อโปรเจ็กต์นี้ว่า `stock-counter`.

1. ทำตามขั้นตอนใน [บทเรียนที่ 2 ของโปรเจ็กต์การผลิต](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) เพื่อจับภาพจากกล้อง

1. ทำตามขั้นตอนใน [บทเรียนที่ 2 ของโปรเจ็กต์การผลิต](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) เพื่อเรียกใช้ตัวจำแนกภาพ โค้ดส่วนใหญ่ในที่นี้จะนำกลับมาใช้เพื่อตรวจจับวัตถุ

## เปลี่ยนโค้ดจากตัวจำแนกภาพเป็นตัวตรวจจับภาพ

โค้ดที่ใช้จำแนกภาพมีความคล้ายคลึงกับโค้ดสำหรับตรวจจับวัตถุมาก ความแตกต่างหลักคือ URL ที่เรียกใช้ ซึ่งคุณได้จาก Custom Vision และผลลัพธ์ที่ได้จากการเรียกใช้

### งาน - เปลี่ยนโค้ดจากตัวจำแนกภาพเป็นตัวตรวจจับภาพ

1. เพิ่มคำสั่ง include ต่อไปนี้ไว้ที่ด้านบนของ `main.cpp` ไฟล์:

    ```cpp
    #include <vector>
    ```

1. เปลี่ยนชื่อ `classifyImage` ฟังก์ชันเป็น `detectStock`ทั้งชื่อฟังก์ชันและการเรียกใช้ใน `buttonPressed` ฟังก์ชัน

1. เหนือ `detectStock` ฟังก์ชัน ให้ประกาศค่าเกณฑ์เพื่อกรองการตรวจจับที่มีความน่าจะเป็นต่ำออก:

    ```cpp
    const float threshold = 0.3f;
    ```

    ตัวจำแนกภาพจะส่งกลับผลลัพธ์เพียงหนึ่งรายการต่อแท็ก แต่ตัวตรวจจับวัตถุจะส่งกลับหลายรายการ ดังนั้นจึงต้องกรองรายการที่มีความน่าจะเป็นต่ำออก

1. เหนือ `detectStock` ฟังก์ชัน ให้ประกาศฟังก์ชันสำหรับประมวลผลการคาดการณ์:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    ฟังก์ชันนี้รับรายการการคาดการณ์แล้วแสดงผลในมอนิเตอร์อนุกรม

1. ในฟังก์ชัน `detectStock` ให้แทนที่เนื้อหาของ `for` ลูปที่วนผ่านการคาดการณ์ด้วยโค้ดต่อไปนี้:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    โค้ดนี้วนผ่านการคาดการณ์และเปรียบเทียบค่าความน่าจะเป็นกับค่าเกณฑ์ การคาดการณ์ทั้งหมดที่มีค่าความน่าจะเป็นสูงกว่าค่าเกณฑ์จะถูกเพิ่มลงใน `list` แล้วส่งต่อไปยัง `processPredictions` ฟังก์ชัน

1. อัปโหลดและเรียกใช้โค้ดของคุณ หันกล้องไปยังวัตถุบนชั้นวางแล้วกดปุ่ม C คุณจะเห็นผลลัพธ์ในมอนิเตอร์อนุกรม:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 คุณอาจต้องปรับค่า `threshold` ให้เหมาะสมกับภาพของคุณ

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/th/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) โฟลเดอร์

😀 โปรแกรมนับสินค้าคงคลังของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->