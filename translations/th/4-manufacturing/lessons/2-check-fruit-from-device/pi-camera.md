# จับภาพ - Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเพิ่มเซ็นเซอร์กล้องให้กับ Raspberry Pi และอ่านภาพจากกล้อง

## ฮาร์ดแวร์

Raspberry Pi ต้องใช้กล้อง

กล้องที่คุณจะใช้คือ [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/)กล้องนี้ออกแบบมาให้ทำงานร่วมกับ Raspberry Pi และเชื่อมต่อผ่านขั้วต่อเฉพาะบน Pi

> 💁 กล้องนี้ใช้ [Camera Serial Interface ซึ่งเป็นโพรโทคอลจาก Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface)หรือเรียกสั้น ๆ ว่า MIPI-CSI เป็นโพรโทคอลเฉพาะสำหรับส่งภาพ

## เชื่อมต่อกล้อง

สามารถเชื่อมต่อกล้องกับ Raspberry Pi โดยใช้สายแพ

### งาน - เชื่อมต่อกล้อง

![กล้อง Raspberry Pi](../../../../../translated_images/th/pi-camera-module.4278753c31bd6e75.webp)

1. ปิดเครื่อง Pi

1. เชื่อมต่อสายแพที่มาพร้อมกับกล้องเข้ากับกล้อง โดยดึงคลิปพลาสติกสีดำในตัวยึดเบา ๆ ให้โผล่ออกมาเล็กน้อย จากนั้นเลื่อนสายเข้าไปในช่องเสียบ โดยให้ด้านสีน้ำเงินหันออกจากเลนส์ และให้แถบขาโลหะหันเข้าหาเลนส์ เมื่อเสียบสายเข้าไปจนสุดแล้ว ให้ดันคลิปพลาสติกสีดำกลับเข้าที่

    คุณดูภาพเคลื่อนไหวสาธิตวิธีเปิดคลิปและเสียบสายได้ในเอกสาร [การเริ่มต้นใช้งาน Raspberry Pi Camera module](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![สายแพที่เสียบเข้ากับโมดูลกล้อง](../../../../../translated_images/th/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. ถอด Grove Base Hat ออกจาก Pi

1. สอดสายแพผ่านช่องกล้องบน Grove Base Hat โดยให้ด้านสีน้ำเงินของสายหันไปทางพอร์ตแอนะล็อกที่มีป้ายกำกับว่า **A0**, **A1** เป็นต้น

    ![สายแพที่สอดผ่าน Grove Base Hat](../../../../../translated_images/th/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. เสียบสายแพเข้ากับพอร์ตกล้องบน Pi อีกครั้ง ให้ดึงคลิปพลาสติกสีดำขึ้น เสียบสาย แล้วดันคลิปกลับลง ด้านสีน้ำเงินของสายควรหันไปทางพอร์ต USB และอีเทอร์เน็ต

    ![สายแพที่เชื่อมต่อกับช่องเสียบกล้องบน Pi](../../../../../translated_images/th/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. ประกอบ Grove Base Hat กลับเข้าที่

## เขียนโปรแกรมควบคุมกล้อง

ตอนนี้สามารถเขียนโปรแกรมให้ Raspberry Pi ใช้กล้องได้โดยใช้ไลบรารี Python [PiCamera](https://pypi.org/project/picamera/) ไลบรารี Python

### งาน - เปิดใช้โหมดกล้องแบบเดิม

น่าเสียดายที่เมื่อ Raspberry Pi OS Bullseye เปิดตัว ซอฟต์แวร์กล้องที่มาพร้อมกับระบบปฏิบัติการก็เปลี่ยนไป ทำให้ PiCamera ใช้งานไม่ได้ตามค่าเริ่มต้น ขณะนี้กำลังพัฒนาซอฟต์แวร์ทดแทนที่ชื่อ PiCamera2 แต่ยังไม่พร้อมให้ใช้งาน

ในตอนนี้ คุณสามารถตั้งค่า Pi ให้อยู่ในโหมดกล้องแบบเดิมเพื่อให้ PiCamera ทำงานได้ นอกจากนี้ ช่องเสียบกล้องยังถูกปิดใช้งานไว้ตามค่าเริ่มต้น แต่การเปิดใช้ซอฟต์แวร์กล้องแบบเดิมจะเปิดใช้ช่องเสียบโดยอัตโนมัติ

1. เปิดเครื่อง Pi แล้วรอให้บูตเสร็จ

1. เปิด VS Code โดยตรงบน Pi หรือเชื่อมต่อผ่านส่วนขยาย Remote SSH

1. เรียกใช้คำสั่งต่อไปนี้จากเทอร์มินัล:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    คำสั่งนี้จะสลับการตั้งค่าเพื่อเปิดใช้ซอฟต์แวร์กล้องแบบเดิม จากนั้นรีบูต Pi เพื่อให้การตั้งค่ามีผล

1. รอให้ Pi รีบูต แล้วเปิด VS Code อีกครั้ง

### งาน - เขียนโปรแกรมควบคุมกล้อง

เขียนโปรแกรมสำหรับอุปกรณ์

1. จากเทอร์มินัล สร้างโฟลเดอร์ใหม่ใน `pi` ไดเรกทอรีบ้านของผู้ใช้ โดยตั้งชื่อว่า `fruit-quality-detector`. สร้างไฟล์ในโฟลเดอร์นี้ชื่อ `app.py`.

1. เปิดโฟลเดอร์นี้ใน VS Code

1. คุณสามารถใช้ไลบรารี Python PiCamera เพื่อสั่งงานกล้องได้ ติดตั้งแพ็กเกจ Pip ด้วยคำสั่งต่อไปนี้:

    ```sh
    pip3 install picamera
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในไฟล์ `app.py` ของคุณ:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    โค้ดนี้นำเข้าไลบรารีบางตัวที่จำเป็น รวมถึงไลบรารี `PiCamera` ด้วย

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อเริ่มต้นใช้งานกล้อง:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    โค้ดนี้สร้างออบเจ็กต์ PiCamera และกำหนดความละเอียดเป็น 640x480 แม้จะรองรับความละเอียดที่สูงกว่านี้ (สูงสุดถึง 3280x2464)แต่ตัวจำแนกภาพทำงานกับภาพที่มีขนาดเล็กกว่ามาก (227x227) ดังนั้นจึงไม่จำเป็นต้องจับภาพและส่งภาพที่มีขนาดใหญ่กว่า

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/th/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    กล้องใช้เวลาสองสามวินาทีในการเริ่มทำงาน ดังนั้น `time.sleep(2)`

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อจับภาพเป็นข้อมูลไบนารี:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    โค้ดนี้สร้างออบเจ็กต์ `BytesIO` เพื่อจัดเก็บข้อมูลไบนารี ภาพจะถูกอ่านจากกล้องเป็นไฟล์ JPEG แล้วจัดเก็บไว้ในออบเจ็กต์นี้ ออบเจ็กต์มีตัวบ่งชี้ตำแหน่งเพื่อระบุตำแหน่งในข้อมูล จึงสามารถเขียนข้อมูลเพิ่มเติมต่อท้ายได้หากจำเป็น ดังนั้นบรรทัด `image.seek(0)` จึงเลื่อนตำแหน่งนี้กลับไปยังจุดเริ่มต้น เพื่อให้สามารถอ่านข้อมูลทั้งหมดได้ในภายหลัง

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อบันทึกภาพลงในไฟล์:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    โค้ดนี้เปิดไฟล์ชื่อ `image.jpg` เพื่อเขียนข้อมูล จากนั้นอ่านข้อมูลทั้งหมดจากออบเจ็กต์ `BytesIO` แล้วเขียนข้อมูลนั้นลงในไฟล์

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. หันกล้องไปยังสิ่งของสักอย่าง แล้วเรียกใช้โค้ดนี้

1. ภาพจะถูกจับภาพและบันทึกเป็น `image.jpg` ในโฟลเดอร์ปัจจุบัน คุณจะเห็นไฟล์นี้ในหน้าต่าง Explorer ของ VS Code เลือกไฟล์เพื่อดูภาพ หากต้องหมุนภาพ ให้อัปเดตบรรทัด `camera.rotation = 0` ตามต้องการ แล้วถ่ายภาพอีกครั้ง

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) โฟลเดอร์

😀 โปรแกรมกล้องของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->