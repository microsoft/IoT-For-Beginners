# นับสต็อกจากอุปกรณ์ IoT ของคุณ - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

สามารถใช้การคาดการณ์ร่วมกับกรอบล้อมวัตถุเพื่อนับสต็อกในรูปภาพได้

## แสดงกรอบล้อมวัตถุ

เพื่อช่วยในการแก้ไขข้อบกพร่อง คุณไม่เพียงพิมพ์กรอบล้อมวัตถุออกมาได้เท่านั้น แต่ยังวาดกรอบเหล่านั้นลงบนรูปภาพที่บันทึกไว้ในดิสก์ขณะจับภาพได้อีกด้วย

### งาน - พิมพ์กรอบล้อมวัตถุ

1. ตรวจสอบให้แน่ใจว่า `stock-counter` โปรเจกต์เปิดอยู่ใน VS Code และเปิดใช้งานสภาพแวดล้อมเสมือนแล้ว หากคุณใช้อุปกรณ์ IoT เสมือน

1. เปลี่ยน `print` คำสั่งใน `for` ลูปให้เป็นดังต่อไปนี้ เพื่อพิมพ์กรอบล้อมวัตถุลงในคอนโซล:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. เรียกใช้แอปโดยหันกล้องไปที่สต็อกบนชั้นวาง กรอบล้อมวัตถุจะแสดงในคอนโซล โดยมีค่าซ้าย บน ความกว้าง และความสูงตั้งแต่ 0–1

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### งาน - วาดกรอบล้อมวัตถุบนรูปภาพ

1. แพ็กเกจ Pip [Pillow](https://pypi.org/project/Pillow/) ใช้วาดลงบนรูปภาพได้ ติดตั้งด้วยคำสั่งต่อไปนี้:

    ```sh
    pip3 install pillow
    ```

    หากคุณใช้อุปกรณ์ IoT เสมือน อย่าลืมเรียกใช้คำสั่งนี้ภายในสภาพแวดล้อมเสมือนที่เปิดใช้งานอยู่

1. เพิ่มคำสั่ง import ต่อไปนี้ไว้ที่ด้านบนของ `app.py` ไฟล์:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    คำสั่งนี้นำเข้าโค้ดที่จำเป็นสำหรับแก้ไขรูปภาพ

1. เพิ่มโค้ดต่อไปนี้ไว้ท้าย `app.py` ไฟล์:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    โค้ดนี้เปิดรูปภาพที่บันทึกไว้ก่อนหน้านี้เพื่อแก้ไข จากนั้นจะวนดูการคาดการณ์เพื่อรับกรอบล้อมวัตถุ และคำนวณพิกัดมุมล่างขวาโดยใช้ค่ากรอบล้อมวัตถุตั้งแต่ 0–1 จากนั้นจะแปลงค่าเหล่านี้เป็นพิกัดบนรูปภาพโดยคูณด้วยมิติที่เกี่ยวข้องของรูปภาพ ตัวอย่างเช่น หากค่าซ้ายเป็น 0.5 ในรูปภาพที่กว้าง 600 พิกเซล ค่าที่แปลงแล้วจะเป็น 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. เรียกใช้แอปโดยหันกล้องไปที่สต็อกบนชั้นวาง คุณจะเห็นไฟล์ `image.jpg` ในตัวสำรวจของ VS Code และเลือกไฟล์เพื่อดูกรอบล้อมวัตถุได้

    ![กระป๋องซอสมะเขือเทศ 4 กระป๋อง โดยมีกรอบล้อมรอบแต่ละกระป๋อง](../../../../../translated_images/th/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## นับสต็อก

ในรูปภาพด้านบน กรอบล้อมวัตถุทับซ้อนกันเล็กน้อย หากทับซ้อนกันมากกว่านี้ กรอบล้อมวัตถุอาจระบุถึงวัตถุชิ้นเดียวกัน หากต้องการนับวัตถุให้ถูกต้อง คุณต้องไม่นับกรอบที่ทับซ้อนกันมากเกินไป

### งาน - นับสต็อกโดยไม่นับกรอบที่ทับซ้อนกัน

1. แพ็กเกจ Pip [Shapely](https://pypi.org/project/Shapely/) ใช้คำนวณพื้นที่ที่ทับซ้อนกันได้ หากคุณใช้ Raspberry Pi คุณจะต้องติดตั้งไลบรารีที่จำเป็นก่อน:

    ```sh
    sudo apt install libgeos-dev
    ```

1. ติดตั้งแพ็กเกจ Pip ของ Shapely:

    ```sh
    pip3 install shapely
    ```

    หากคุณใช้อุปกรณ์ IoT เสมือน อย่าลืมเรียกใช้คำสั่งนี้ภายในสภาพแวดล้อมเสมือนที่เปิดใช้งานอยู่

1. เพิ่มคำสั่ง import ต่อไปนี้ไว้ที่ด้านบนของ `app.py` ไฟล์:

    ```python
    from shapely.geometry import Polygon
    ```

    คำสั่งนี้นำเข้าโค้ดที่จำเป็นสำหรับสร้างรูปหลายเหลี่ยมเพื่อคำนวณการทับซ้อน

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือโค้ดที่ใช้วาดกรอบล้อมวัตถุ:

    ```python
    overlap_threshold = 0.20
    ```

    กำหนดเปอร์เซ็นต์การทับซ้อนที่ยอมรับได้ ก่อนที่จะถือว่ากรอบล้อมวัตถุเป็นวัตถุชิ้นเดียวกัน ค่า 0.20 หมายถึงทับซ้อนกัน 20%

1. หากต้องการคำนวณการทับซ้อนโดยใช้ Shapely ต้องแปลงกรอบล้อมวัตถุเป็นรูปหลายเหลี่ยมของ Shapely เพิ่มฟังก์ชันต่อไปนี้เพื่อดำเนินการดังกล่าว:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ฟังก์ชันนี้สร้างรูปหลายเหลี่ยมโดยใช้กรอบล้อมวัตถุของการคาดการณ์

1. ตรรกะสำหรับนำวัตถุที่ทับซ้อนกันออกนั้นเกี่ยวข้องกับการเปรียบเทียบกรอบล้อมวัตถุทั้งหมด หากกรอบล้อมวัตถุของการคาดการณ์คู่ใดทับซ้อนกันเกินค่าขีดจำกัด ให้ลบการคาดการณ์รายการหนึ่งออก หากต้องการเปรียบเทียบการคาดการณ์ทั้งหมด ให้เปรียบเทียบการคาดการณ์ที่ 1 กับ 2, 3, 4 และอื่น ๆ จากนั้นเปรียบเทียบ 2 กับ 3, 4 และอื่น ๆ โค้ดต่อไปนี้ทำเช่นนี้:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    คำนวณการทับซ้อนโดยใช้เมธอดของ Shapely `Polygon.intersection` ซึ่งส่งคืนรูปหลายเหลี่ยมที่แสดงส่วนที่ทับซ้อนกัน จากนั้นคำนวณพื้นที่จากรูปหลายเหลี่ยมนี้ ค่าขีดจำกัดการทับซ้อนนี้ไม่ใช่ค่าตายตัว แต่ต้องเป็นเปอร์เซ็นต์ของกรอบล้อมวัตถุ จึงต้องหากรอบล้อมวัตถุที่เล็กที่สุด แล้วใช้ค่าขีดจำกัดการทับซ้อนคำนวณว่าพื้นที่ส่วนที่ทับซ้อนกันจะมีขนาดได้เท่าใดโดยไม่เกินเปอร์เซ็นต์การทับซ้อนของกรอบล้อมวัตถุที่เล็กที่สุด หากการทับซ้อนเกินค่านี้ จะทำเครื่องหมายการคาดการณ์นั้นเพื่อลบออก

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. เรียกใช้แอปโดยหันกล้องไปที่สต็อกบนชั้นวาง ผลลัพธ์จะแสดงจำนวนกรอบล้อมวัตถุที่ไม่มีการทับซ้อนเกินค่าขีดจำกัด ลองปรับค่า `overlap_threshold` เพื่อดูว่ามีการละเว้นการคาดการณ์ใดบ้าง

> 💁 คุณค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) หรือ [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ได้

😀 โปรแกรมนับสต็อกของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->