# เชื่อมต่ออุปกรณ์ IoT ของคุณกับคลาวด์ - ฮาร์ดแวร์ IoT เสมือนและ Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเชื่อมต่ออุปกรณ์ IoT เสมือนหรือ Raspberry Pi ของคุณกับ IoT Hub เพื่อส่งข้อมูลเทเลเมทรีและรับคำสั่ง

## เชื่อมต่ออุปกรณ์ของคุณกับ IoT Hub

ขั้นตอนถัดไปคือเชื่อมต่ออุปกรณ์ของคุณกับ IoT Hub

### งาน - เชื่อมต่อกับ IoT Hub

1. เปิดโฟลเดอร์ `soil-moisture-sensor` ใน VS Code ตรวจสอบให้แน่ใจว่าสภาพแวดล้อมเสมือนกำลังทำงานอยู่ในเทอร์มินัล หากคุณใช้อุปกรณ์ IoT เสมือน

1. ติดตั้งแพ็กเกจ Pip เพิ่มเติมดังนี้:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` เป็นไลบรารีสำหรับสื่อสารกับ IoT Hub ของคุณ

1. เพิ่มคำสั่ง import ต่อไปนี้ไว้ด้านบนสุดของไฟล์ `app.py` โดยวางไว้ใต้คำสั่ง import ที่มีอยู่:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    โค้ดนี้นำเข้า SDK สำหรับสื่อสารกับ IoT Hub ของคุณ

1. ลบ `import paho.mqtt.client as mqtt` บรรทัดนี้ออก เนื่องจากไม่จำเป็นต้องใช้ไลบรารีนี้อีกต่อไป ลบโค้ด MQTT ทั้งหมด รวมถึงชื่อหัวข้อ และโค้ดทั้งหมดที่ใช้ `mqtt_client` และ `handle_command`เก็บลูป `while True:` ไว้ เพียงลบบรรทัด `mqtt_client.publish` ออกจากลูปนี้

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้คำสั่ง import:

    ```python
    connection_string = "<connection string>"
    ```

    แทนที่ `<connection string>` ด้วยสตริงการเชื่อมต่อที่คุณเรียกดูสำหรับอุปกรณ์ในบทเรียนนี้ก่อนหน้านี้

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้โค้ดนี้ เพื่อสร้างออบเจ็กต์ไคลเอ็นต์อุปกรณ์ที่สามารถสื่อสารกับ IoT Hub และเชื่อมต่อได้:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. เรียกใช้โค้ดนี้ คุณจะเห็นว่าอุปกรณ์ของคุณเชื่อมต่อแล้ว

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## ส่งข้อมูลเทเลเมทรี

เมื่ออุปกรณ์ของคุณเชื่อมต่อแล้ว คุณสามารถส่งข้อมูลเทเลเมทรีไปยัง IoT Hub แทนโบรกเกอร์ MQTT ได้

### งาน - ส่งข้อมูลเทเลเมทรี

1. เพิ่มโค้ดต่อไปนี้ภายใน `while True` ลูป โดยวางไว้ก่อนคำสั่ง sleep:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    โค้ดนี้สร้างข้อความ IoT Hub `Message` ที่มีค่าการอ่านความชื้นในดินในรูปแบบสตริง JSON จากนั้นจึงส่งข้อความนี้ไปยัง IoT Hub ในรูปแบบข้อความจากอุปกรณ์ไปยังคลาวด์

## จัดการคำสั่ง

อุปกรณ์ของคุณต้องจัดการคำสั่งจากโค้ดฝั่งเซิร์ฟเวอร์เพื่อควบคุมรีเลย์ โดยคำสั่งนี้จะถูกส่งเป็นคำขอเมธอดโดยตรง

## งาน - จัดการคำขอเมธอดโดยตรง

1. เพิ่มโค้ดต่อไปนี้ก่อน `while True` ลูป:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    โค้ดนี้กำหนดเมธอดชื่อ `handle_method_request`ซึ่งจะถูกเรียกเมื่อ IoT Hub เรียกใช้เมธอดโดยตรง เมธอดโดยตรงแต่ละรายการจะมีชื่อ และโค้ดนี้คาดว่าจะมีเมธอดชื่อ `relay_on` เพื่อเปิดรีเลย์ และ `relay_off` เพื่อปิดรีเลย์

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. เมธอดโดยตรงต้องส่งการตอบกลับเพื่อแจ้งโค้ดที่เรียกว่ามีการจัดการคำขอแล้ว เพิ่มโค้ดต่อไปนี้ที่ท้ายฟังก์ชัน `handle_method_request` เพื่อสร้างการตอบกลับคำขอ:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    โค้ดนี้ส่งการตอบกลับคำขอเมธอดโดยตรงด้วยรหัสสถานะ HTTP 200 แล้วส่งการตอบกลับนี้กลับไปยัง IoT Hub

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้ส่วนกำหนดฟังก์ชันนี้:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    โค้ดนี้สั่งให้ไคลเอ็นต์ IoT Hub เรียกใช้ฟังก์ชัน `handle_method_request` เมื่อมีการเรียกใช้เมธอดโดยตรง

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) หรือ [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ได้

😀 โปรแกรมเซ็นเซอร์วัดความชื้นในดินของคุณเชื่อมต่อกับ IoT Hub แล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->