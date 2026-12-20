# เรียกใช้ตัวตรวจจับวัตถุจากอุปกรณ์ IoT ของคุณ - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

เมื่อตัวตรวจจับวัตถุของคุณได้รับการเผยแพร่แล้ว คุณก็สามารถใช้งานจากอุปกรณ์ IoT ได้

## คัดลอกโปรเจกต์ตัวจำแนกภาพ

ตัวตรวจจับสินค้าคงคลังส่วนใหญ่เหมือนกับตัวจำแนกภาพที่คุณสร้างในบทเรียนก่อนหน้า

### งาน - คัดลอกโปรเจกต์ตัวจำแนกภาพ

1. สร้างโฟลเดอร์ชื่อ `stock-counter` บนคอมพิวเตอร์ของคุณหากกำลังใช้อุปกรณ์ IoT เสมือน หรือบน Raspberry Pi ของคุณ หากกำลังใช้อุปกรณ์ IoT เสมือน อย่าลืมตั้งค่าสภาพแวดล้อมเสมือน

1. ตั้งค่าฮาร์ดแวร์กล้อง

    * หากคุณใช้ Raspberry Pi คุณจะต้องติดตั้ง PiCamera คุณอาจต้องการยึดกล้องให้อยู่ในตำแหน่งเดียว เช่น แขวนสายไว้เหนือกล่องหรือกระป๋อง หรือใช้เทปกาวสองหน้าติดกล้องไว้กับกล่อง
    * หากคุณใช้อุปกรณ์ IoT เสมือน คุณจะต้องติดตั้ง CounterFit และ CounterFit PyCamera shim หากคุณจะใช้ภาพนิ่ง ให้ถ่ายภาพบางภาพที่ตัวตรวจจับวัตถุของคุณยังไม่เคยเห็น หากคุณจะใช้เว็บแคม ตรวจสอบให้แน่ใจว่าได้วางไว้ในตำแหน่งที่มองเห็นสินค้าคงคลังที่คุณต้องการตรวจจับ

1. ทำตามขั้นตอนใน [บทเรียนที่ 2 ของโปรเจกต์การผลิต](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) เพื่อบันทึกภาพจากกล้อง

1. ทำตามขั้นตอนใน [บทเรียนที่ 2 ของโปรเจกต์การผลิต](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) เพื่อเรียกใช้ตัวจำแนกภาพ โค้ดส่วนใหญ่จะนำกลับมาใช้เพื่อตรวจจับวัตถุ

## เปลี่ยนโค้ดจากตัวจำแนกเป็นตัวตรวจจับภาพ

โค้ดที่คุณใช้จำแนกภาพคล้ายกับโค้ดสำหรับตรวจจับวัตถุมาก ความแตกต่างหลักคือเมธอดที่เรียกใช้จาก Custom Vision SDK และผลลัพธ์จากการเรียกใช้

### งาน - เปลี่ยนโค้ดจากตัวจำแนกเป็นตัวตรวจจับภาพ

1. ลบโค้ดสามบรรทัดที่ใช้จำแนกภาพและประมวลผลการคาดการณ์:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    ลบสามบรรทัดนี้

1. เพิ่มโค้ดต่อไปนี้เพื่อตรวจจับวัตถุในภาพ:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    โค้ดนี้เรียกใช้ `detect_image` เมธอดบนตัวทำนายเพื่อเรียกใช้ตัวตรวจจับวัตถุ จากนั้นจะรวบรวมการคาดการณ์ทั้งหมดที่มีความน่าจะเป็นสูงกว่าค่าขีดจำกัด แล้วพิมพ์ลงในคอนโซล

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. เรียกใช้โค้ดนี้เพื่อถ่ายภาพ ส่งภาพไปยังตัวตรวจจับวัตถุ และพิมพ์วัตถุที่ตรวจพบออกมา หากคุณใช้อุปกรณ์ IoT เสมือน ตรวจสอบให้แน่ใจว่าตั้งค่าภาพที่เหมาะสมไว้ใน CounterFit หรือเลือกเว็บแคมของคุณไว้ หากคุณใช้ Raspberry Pi ตรวจสอบให้แน่ใจว่ากล้องหันไปทางวัตถุบนชั้นวาง

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 คุณอาจต้องปรับ `threshold` ให้เป็นค่าที่เหมาะสมกับภาพของคุณ

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/th/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) หรือ [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมนับสินค้าคงคลังของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->