# ถ่ายภาพ - ฮาร์ดแวร์ IoT เสมือน

ในส่วนนี้ของบทเรียน คุณจะเพิ่มเซ็นเซอร์กล้องให้กับอุปกรณ์ IoT เสมือน และอ่านภาพจากกล้อง

## ฮาร์ดแวร์

อุปกรณ์ IoT เสมือนจะใช้กล้องจำลองที่ส่งภาพจากไฟล์หรือจากเว็บแคมของคุณ

### เพิ่มกล้องไปยัง CounterFit

หากต้องการใช้กล้องเสมือน คุณต้องเพิ่มกล้องลงในแอป CounterFit

#### งาน - เพิ่มกล้องไปยัง CounterFit

เพิ่ม Camera ไปยังแอป CounterFit

1. สร้างแอป Python ใหม่บนคอมพิวเตอร์ของคุณในโฟลเดอร์ชื่อ `fruit-quality-detector` โดยมีไฟล์เดียวชื่อ `app.py` และสภาพแวดล้อมเสมือนของ Python จากนั้นเพิ่มแพ็กเกจ pip ของ CounterFit

    > ⚠️ หากจำเป็น คุณสามารถดู [คำแนะนำในการสร้างและตั้งค่าโปรเจกต์ Python ของ CounterFit ในบทเรียนที่ 1 ได้](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. ติดตั้งแพ็กเกจ Pip เพิ่มเติมเพื่อติดตั้ง shim ของ CounterFit ที่สามารถสื่อสารกับเซ็นเซอร์กล้องได้ โดยจำลองบางส่วนของ [แพ็กเกจ Pip ของ Picamera](https://pypi.org/project/picamera/)ตรวจสอบให้แน่ใจว่าคุณติดตั้งแพ็กเกจนี้จากเทอร์มินัลที่เปิดใช้งานสภาพแวดล้อมเสมือนแล้ว

    ```sh
    pip install counterfit-shims-picamera
    ```

1. ตรวจสอบให้แน่ใจว่าเว็บแอป CounterFit กำลังทำงานอยู่

1. สร้างกล้อง:

    1. ในกล่อง *Create sensor* ในแผง *Sensors* ให้เปิดรายการแบบเลื่อนลงของกล่อง *Sensor type* แล้วเลือก *Camera*.

    1. ตั้งค่า *Name* เป็น `Picamera`

    1. เลือกปุ่ม **Add** เพื่อสร้างกล้อง

    ![การตั้งค่ากล้อง](../../../../../translated_images/th/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    กล้องจะถูกสร้างและปรากฏในรายการเซ็นเซอร์

    ![กล้องที่สร้างแล้ว](../../../../../translated_images/th/counterfit-camera.001ec52194c8ee5d.webp)

## เขียนโปรแกรมให้กล้อง

ตอนนี้สามารถเขียนโปรแกรมให้อุปกรณ์ IoT เสมือนใช้กล้องเสมือนได้แล้ว

### งาน - เขียนโปรแกรมให้กล้อง

เขียนโปรแกรมให้อุปกรณ์

1. ตรวจสอบให้แน่ใจว่าแอป `fruit-quality-detector` เปิดอยู่ใน VS Code

1. เปิดไฟล์ `app.py` ไฟล์

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านบนของ `app.py` เพื่อเชื่อมต่อแอปกับ CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในไฟล์ `app.py` ไฟล์:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    โค้ดนี้นำเข้าคลังบางรายการที่จำเป็น ซึ่งรวมถึงคลาส `PiCamera` จากคลัง counterfit_shims_picamera คลัง

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อตั้งค่าเริ่มต้นให้กล้อง:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    โค้ดนี้สร้างออบเจ็กต์ PiCamera และตั้งค่าความละเอียดเป็น 640x480 แม้ว่าจะรองรับความละเอียดที่สูงกว่านี้ แต่ตัวจำแนกภาพทำงานกับภาพที่มีขนาดเล็กกว่ามาก (227x227) จึงไม่จำเป็นต้องถ่ายและส่งภาพขนาดใหญ่กว่า

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อถ่ายภาพเป็นข้อมูลไบนารี:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    โค้ดนี้สร้างออบเจ็กต์ `BytesIO` เพื่อจัดเก็บข้อมูลไบนารี ภาพจะถูกอ่านจากกล้องเป็นไฟล์ JPEG และจัดเก็บไว้ในออบเจ็กต์นี้ ออบเจ็กต์นี้มีตัวระบุตำแหน่งเพื่อให้ทราบว่ากำลังอยู่ตรงไหนในข้อมูล และสามารถเขียนข้อมูลเพิ่มเติมต่อท้ายได้หากจำเป็น ดังนั้นบรรทัด `image.seek(0)` จึงเลื่อนตำแหน่งนี้กลับไปยังจุดเริ่มต้น เพื่อให้สามารถอ่านข้อมูลทั้งหมดได้ในภายหลัง

1. ด้านล่างนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อบันทึกภาพลงในไฟล์:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    โค้ดนี้เปิดไฟล์ชื่อ `image.jpg` เพื่อเขียนข้อมูล จากนั้นอ่านข้อมูลทั้งหมดจากออบเจ็กต์ `BytesIO` แล้วเขียนข้อมูลนั้นลงในไฟล์

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. กำหนดค่าภาพที่กล้องใน CounterFit จะถ่าย คุณสามารถตั้งค่า *Source* เป็น *File*, แล้วอัปโหลดไฟล์ภาพ หรือตั้งค่า *Source* เป็น *WebCam*, แล้วระบบจะถ่ายภาพจากเว็บแคมของคุณ ตรวจสอบให้แน่ใจว่าได้เลือกปุ่ม **Set** หลังจากเลือกภาพหรือเลือกเว็บแคมแล้ว

    ![CounterFit ที่ตั้งค่าไฟล์เป็นแหล่งที่มาของภาพ และตั้งค่าเว็บแคมให้แสดงภาพตัวอย่างของคนถือกล้วย](../../../../../translated_images/th/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. ภาพจะถูกถ่ายและบันทึกเป็น `image.jpg` ในโฟลเดอร์ปัจจุบัน คุณจะเห็นไฟล์นี้ในตัวสำรวจของ VS Code เลือกไฟล์เพื่อดูภาพ หากจำเป็นต้องหมุนภาพ ให้อัปเดตบรรทัด `camera.rotation = 0` ตามความเหมาะสม แล้วถ่ายภาพอีกครั้ง

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมกล้องของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->