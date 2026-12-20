# จัดประเภทภาพ - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะส่งภาพที่กล้องถ่ายไปยังบริการ Custom Vision เพื่อจัดประเภทภาพ

## ส่งภาพไปยัง Custom Vision

บริการ Custom Vision มี Python SDK ที่คุณสามารถใช้จัดประเภทภาพได้

### งาน - ส่งภาพไปยัง Custom Vision

1. เปิด `fruit-quality-detector` โฟลเดอร์ใน VS Code หากคุณใช้อุปกรณ์ IoT เสมือน ตรวจสอบให้แน่ใจว่าสภาพแวดล้อมเสมือนกำลังทำงานอยู่ในเทอร์มินัล

1. Python SDK สำหรับส่งภาพไปยัง Custom Vision มีให้ใช้งานเป็นแพ็กเกจ Pip ติดตั้งด้วยคำสั่งต่อไปนี้:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. เพิ่มคำสั่ง import ต่อไปนี้ที่ด้านบนของ `app.py` ไฟล์:

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    โค้ดนี้จะนำเข้าบางโมดูลจากไลบรารี Custom Vision โดยโมดูลหนึ่งใช้ยืนยันตัวตนด้วยคีย์การคาดการณ์ และอีกโมดูลใช้จัดเตรียมคลาสไคลเอ็นต์การคาดการณ์ที่เรียกใช้ Custom Vision ได้

1. เพิ่มโค้ดต่อไปนี้ที่ท้ายไฟล์:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    แทนที่ `<prediction_url>` ด้วย URL ที่คุณคัดลอกมาจาก *URL การคาดการณ์* ก่อนหน้านี้ในบทเรียนนี้ แทนที่ `<prediction key>` ด้วยคีย์การคาดการณ์ที่คุณคัดลอกจากกล่องโต้ตอบเดียวกัน

1. URL การคาดการณ์ที่ระบุไว้ในกล่องโต้ตอบ *URL การคาดการณ์* ออกแบบมาเพื่อใช้เมื่อเรียกใช้ REST endpoint โดยตรง ส่วน Python SDK จะใช้ส่วนต่าง ๆ ของ URL ในตำแหน่งที่แตกต่างกัน เพิ่มโค้ดต่อไปนี้เพื่อแยก URL นี้ออกเป็นส่วนที่จำเป็น:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    โค้ดนี้จะแยก URL โดยดึง endpoint ของ `https://<location>.api.cognitive.microsoft.com`โปรเจกต์ ID และชื่อของการทำซ้ำที่เผยแพร่แล้วออกมา

1. สร้างออบเจ็กต์ predictor เพื่อดำเนินการคาดการณ์ด้วยโค้ดต่อไปนี้:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ใช้ห่อหุ้มคีย์การคาดการณ์ จากนั้นจะนำสิ่งเหล่านี้ไปสร้างออบเจ็กต์ไคลเอ็นต์การคาดการณ์ที่ชี้ไปยัง endpoint `prediction_credentials` คลาสนี้จะห่อหุ้มคีย์การคาดการณ์ จากนั้นจะนำสิ่งเหล่านี้ไปสร้างออบเจ็กต์ไคลเอ็นต์การคาดการณ์ที่ชี้ไปยัง endpoint

1. ส่งภาพไปยัง Custom Vision ด้วยโค้ดต่อไปนี้:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    โค้ดนี้จะย้อนตำแหน่งอ่านภาพกลับไปยังจุดเริ่มต้น แล้วส่งภาพไปยังไคลเอ็นต์การคาดการณ์

1. สุดท้าย แสดงผลลัพธ์ด้วยโค้ดต่อไปนี้:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    โค้ดนี้จะวนดูการคาดการณ์ทั้งหมดที่ส่งกลับมา แล้วแสดงผลบนเทอร์มินัล ค่าความน่าจะเป็นที่ส่งกลับมาเป็นตัวเลขทศนิยมตั้งแต่ 0 ถึง 1 โดย 0 หมายถึงมีโอกาส 0% ที่จะตรงกับแท็ก และ 1 หมายถึงมีโอกาส 100%

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. เรียกใช้โค้ดโดยหันกล้องไปที่ผลไม้ หรือชุดภาพที่เหมาะสม หรือผลไม้ที่มองเห็นได้จากเว็บแคมหากใช้ฮาร์ดแวร์ IoT เสมือน คุณจะเห็นผลลัพธ์ในคอนโซล:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    คุณจะเห็นภาพที่ถ่ายได้และค่าเหล่านี้ในแท็บ **การคาดการณ์** ใน Custom Vision

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/th/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) หรือ [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมจัดประเภทคุณภาพผลไม้ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->