# จัดประเภทภาพโดยใช้ตัวจำแนกประเภทภาพบน IoT Edge - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะใช้ตัวจำแนกประเภทภาพที่ทำงานบนอุปกรณ์ IoT Edge

## ใช้ตัวจำแนกประเภทบน IoT Edge

สามารถเปลี่ยนเส้นทางอุปกรณ์ IoT ให้ใช้ตัวจำแนกประเภทภาพบน IoT Edge ได้ URL สำหรับตัวจำแนกประเภทภาพคือ `http://<IP address or name>/image`โดยแทนที่ `<IP address or name>` ด้วยที่อยู่ IP หรือชื่อโฮสต์ของคอมพิวเตอร์ที่ใช้งาน IoT Edge

ไลบรารี Python สำหรับ Custom Vision ใช้ได้กับโมเดลที่โฮสต์บนคลาวด์เท่านั้น ไม่ใช่โมเดลที่โฮสต์บน IoT Edge ซึ่งหมายความว่าคุณจะต้องใช้ REST API เพื่อเรียกใช้ตัวจำแนกประเภท

### งาน - ใช้ตัวจำแนกประเภทบน IoT Edge

1. เปิด `fruit-quality-detector` โปรเจ็กต์ใน VS Code หากยังไม่ได้เปิด หากคุณใช้อุปกรณ์ IoT เสมือน ให้ตรวจสอบว่าได้เปิดใช้งานสภาพแวดล้อมเสมือนแล้ว

1. เปิด `app.py` ไฟล์ แล้วลบคำสั่ง import ออกจาก `azure.cognitiveservices.vision.customvision.prediction` และ `msrest.authentication`.

1. เพิ่มคำสั่ง import ต่อไปนี้ที่ด้านบนของไฟล์:

    ```python
    import requests
    ```

1. ลบโค้ดทั้งหมดหลังจากบันทึกภาพลงในไฟล์แล้ว ตั้งแต่ `image_file.write(image.read())` จนถึงท้ายไฟล์

1. เพิ่มโค้ดต่อไปนี้ที่ท้ายไฟล์:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    แทนที่ `<URL>` ด้วย URL สำหรับตัวจำแนกประเภทของคุณ

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. เรียกใช้โค้ดโดยหันกล้องไปยังผลไม้ ชุดภาพที่เหมาะสม หรือผลไม้ที่ปรากฏบนเว็บแคม หากใช้อุปกรณ์ IoT เสมือน คุณจะเห็นผลลัพธ์ในคอนโซล:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ใน [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) หรือ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมตัวจำแนกคุณภาพผลไม้ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->