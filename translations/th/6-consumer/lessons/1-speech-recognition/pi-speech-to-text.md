# แปลงเสียงพูดเป็นข้อความ - Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลงเสียงพูดในเสียงที่บันทึกไว้ให้เป็นข้อความโดยใช้บริการแปลงเสียงพูด

## ส่งเสียงไปยังบริการแปลงเสียงพูด

สามารถส่งเสียงไปยังบริการแปลงเสียงพูดผ่าน REST API ได้ หากต้องการใช้บริการนี้ ก่อนอื่นคุณต้องขอโทเค็นการเข้าถึง จากนั้นใช้โทเค็นดังกล่าวเพื่อเข้าถึง REST API โทเค็นการเข้าถึงเหล่านี้จะหมดอายุหลังจาก 10 นาที ดังนั้นโค้ดของคุณควรขอโทเค็นใหม่เป็นประจำเพื่อให้แน่ใจว่าโทเค็นเป็นข้อมูลล่าสุดอยู่เสมอ

### งาน - ขอรับโทเค็นการเข้าถึง

1. เปิด `smart-timer` โปรเจ็กต์บน Pi ของคุณ

1. นำ `play_audio` ฟังก์ชันออก ฟังก์ชันนี้ไม่จำเป็นอีกต่อไป เพราะคุณไม่ต้องการให้ตัวจับเวลาอัจฉริยะพูดสิ่งที่คุณพูดซ้ำกลับมา

1. เพิ่มคำสั่งนำเข้าต่อไปนี้ไว้ที่ด้านบนของ `app.py` ไฟล์:

    ```python
    import requests
    ```

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือ `while True` ลูป เพื่อประกาศการตั้งค่าบางอย่างสำหรับบริการแปลงเสียงพูด:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    แทนที่ `<key>` ด้วยคีย์ API สำหรับทรัพยากรบริการแปลงเสียงพูดของคุณ แทนที่ `<location>` ด้วยตำแหน่งที่ตั้งที่คุณใช้เมื่อสร้างทรัพยากรบริการแปลงเสียงพูด

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. ด้านล่างนี้ ให้เพิ่มฟังก์ชันต่อไปนี้เพื่อขอโทเค็นการเข้าถึง:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ฟังก์ชันนี้เรียกใช้ปลายทางสำหรับออกโทเค็น โดยส่งคีย์ API ไปเป็นส่วนหัว การเรียกนี้จะส่งคืนโทเค็นการเข้าถึงที่ใช้เรียกบริการแปลงเสียงพูดได้

1. ด้านล่างนี้ ให้ประกาศฟังก์ชันสำหรับแปลงเสียงพูดในเสียงที่บันทึกไว้ให้เป็นข้อความโดยใช้ REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. ภายในฟังก์ชันนี้ ให้ตั้งค่า URL และส่วนหัวของ REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    ส่วนนี้สร้าง URL โดยใช้ตำแหน่งที่ตั้งของทรัพยากรบริการแปลงเสียงพูด จากนั้นจะกำหนดส่วนหัวด้วยโทเค็นการเข้าถึงจากฟังก์ชัน `get_access_token` รวมถึงอัตราการสุ่มตัวอย่างที่ใช้บันทึกเสียง สุดท้ายจะกำหนดพารามิเตอร์บางอย่างที่จะส่งไปกับ URL ซึ่งระบุภาษาที่ใช้ในเสียง

1. ด้านล่างนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อเรียก REST API และรับข้อความกลับมา:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    ส่วนนี้เรียก URL และถอดรหัสค่า JSON ที่ได้รับในคำตอบ ค่า `RecognitionStatus` ในคำตอบจะระบุว่าการเรียกสามารถแยกเสียงพูดออกมาเป็นข้อความได้สำเร็จหรือไม่ และหากเป็น `Success` ก็จะส่งข้อความกลับจากฟังก์ชัน มิฉะนั้นจะส่งคืนสตริงว่าง

1. เหนือ `while True:` ลูป ให้กำหนดฟังก์ชันเพื่อประมวลผลข้อความที่ส่งกลับมาจากบริการแปลงเสียงพูดเป็นข้อความ ตอนนี้ฟังก์ชันนี้จะแสดงข้อความในคอนโซลเท่านั้น

    ```python
    def process_text(text):
        print(text)
    ```

1. สุดท้าย ให้แทนที่การเรียก `play_audio` ใน `while True` ลูป ด้วยการเรียก `convert_speech_to_text` ฟังก์ชัน โดยส่งข้อความไปยัง `process_text` ฟังก์ชัน:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. เรียกใช้โค้ด กดปุ่มแล้วพูดใส่ไมโครโฟน เมื่อพูดเสร็จแล้วให้ปล่อยปุ่ม เสียงจะถูกแปลงเป็นข้อความและแสดงในคอนโซล

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    ลองพูดประโยคหลาย ๆ แบบ รวมถึงประโยคที่มีคำซึ่งออกเสียงเหมือนกันแต่มีความหมายต่างกัน ตัวอย่างเช่น หากคุณพูดภาษาอังกฤษ ให้พูดว่า 'I want to buy two bananas and an apple too' แล้วสังเกตว่าระบบจะเลือกใช้ to, two และ too ได้ถูกต้องตามบริบทของคำ ไม่ใช่แค่ตามเสียงที่ได้ยิน

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) โฟลเดอร์

😀 โปรแกรมแปลงเสียงพูดเป็นข้อความของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->