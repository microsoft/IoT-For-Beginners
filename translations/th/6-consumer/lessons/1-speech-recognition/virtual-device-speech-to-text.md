# แปลงเสียงพูดเป็นข้อความ - อุปกรณ์ IoT เสมือน

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลงเสียงพูดที่บันทึกจากไมโครโฟนเป็นข้อความโดยใช้บริการเสียงพูด

## แปลงเสียงพูดเป็นข้อความ

บน Windows, Linux และ macOS คุณสามารถใช้ Python SDK ของบริการเสียงพูดเพื่อฟังเสียงจากไมโครโฟนและแปลงเสียงพูดที่ตรวจพบเป็นข้อความได้ ระบบจะฟังอย่างต่อเนื่อง ตรวจจับระดับเสียง และส่งเสียงพูดไปแปลงเป็นข้อความเมื่อระดับเสียงลดลง เช่น เมื่อจบช่วงคำพูด

### งาน - แปลงเสียงพูดเป็นข้อความ

1. สร้างแอป Python ใหม่บนคอมพิวเตอร์ของคุณในโฟลเดอร์ชื่อ `smart-timer` โดยมีไฟล์เดียวชื่อ `app.py` และสภาพแวดล้อมเสมือนของ Python

1. ติดตั้งแพ็กเกจ Pip สำหรับบริการเสียงพูด ตรวจสอบให้แน่ใจว่าคุณติดตั้งจากเทอร์มินัลที่เปิดใช้งานสภาพแวดล้อมเสมือนแล้ว

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ หากคุณได้รับข้อผิดพลาดต่อไปนี้:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > คุณจะต้องอัปเดต Pip โดยใช้คำสั่งต่อไปนี้ จากนั้นลองติดตั้งแพ็กเกจอีกครั้ง
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. เพิ่มคำสั่งนำเข้าต่อไปนี้ลงในไฟล์ `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    คำสั่งนี้นำเข้าคลาสบางรายการที่ใช้จดจำเสียงพูด

1. เพิ่มโค้ดต่อไปนี้เพื่อประกาศการกำหนดค่าบางอย่าง:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    แทนที่ `<key>` ด้วยคีย์ API สำหรับบริการเสียงพูดของคุณ แทนที่ `<location>` ด้วยตำแหน่งที่คุณใช้เมื่อสร้างทรัพยากรบริการเสียงพูด

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. เพิ่มโค้ดต่อไปนี้เพื่อสร้างตัวจดจำเสียงพูด:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. ตัวจดจำเสียงพูดทำงานในเธรดเบื้องหลัง โดยรับฟังเสียงและแปลงเสียงพูดที่ตรวจพบเป็นข้อความ คุณสามารถรับข้อความได้โดยใช้ฟังก์ชันเรียกกลับ ซึ่งเป็นฟังก์ชันที่คุณกำหนดและส่งให้ตัวจดจำ ทุกครั้งที่ตรวจพบเสียงพูด ระบบจะเรียกใช้ฟังก์ชันเรียกกลับ เพิ่มโค้ดต่อไปนี้เพื่อกำหนดฟังก์ชันเรียกกลับและส่งฟังก์ชันนี้ให้ตัวจดจำ รวมถึงกำหนดฟังก์ชันสำหรับประมวลผลข้อความและเขียนข้อความนั้นไปยังคอนโซล:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. ตัวจดจำจะเริ่มฟังเมื่อคุณสั่งให้เริ่มอย่างชัดเจนเท่านั้น เพิ่มโค้ดต่อไปนี้เพื่อเริ่มการจดจำ กระบวนการนี้ทำงานในเบื้องหลัง ดังนั้นแอปพลิเคชันของคุณจะต้องมีลูปไม่รู้จบที่หยุดพักเป็นระยะเพื่อให้แอปพลิเคชันทำงานต่อไป

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. เรียกใช้แอปนี้ พูดใส่ไมโครโฟน แล้วเสียงที่แปลงเป็นข้อความจะปรากฏในคอนโซล

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    ลองพูดประโยคหลายรูปแบบ รวมถึงประโยคที่มีคำซึ่งออกเสียงเหมือนกันแต่มีความหมายต่างกัน ตัวอย่างเช่น หากคุณพูดภาษาอังกฤษ ให้พูดว่า 'I want to buy two bananas and an apple too' แล้วสังเกตว่าระบบจะเลือกใช้ to, two และ too ได้ถูกต้องตามบริบทของคำ ไม่ใช่แค่ตามเสียงที่ได้ยิน

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) ภายใน

😀 โปรแกรมแปลงเสียงพูดเป็นข้อความของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->