# แปลงข้อความเป็นเสียง - อุปกรณ์ IoT เสมือน

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลงข้อความเป็นเสียงโดยใช้บริการ Speech

## แปลงข้อความเป็นเสียง

SDK ของบริการ Speech ที่คุณใช้ในบทเรียนก่อนหน้าเพื่อแปลงเสียงเป็นข้อความ สามารถใช้แปลงข้อความกลับเป็นเสียงได้ด้วย เมื่อขอให้ระบบสร้างเสียง คุณต้องระบุเสียงที่ต้องการใช้ เนื่องจากสามารถสร้างเสียงพูดได้จากเสียงหลายรูปแบบ

แต่ละภาษารองรับเสียงพูดหลายรูปแบบ และคุณสามารถดูรายการเสียงพูดที่รองรับสำหรับแต่ละภาษาได้จาก SDK ของบริการ Speech

### งาน - แปลงข้อความเป็นเสียง

1. เปิด `smart-timer` โปรเจ็กต์ใน VS Code และตรวจสอบว่าได้โหลดสภาพแวดล้อมเสมือนในเทอร์มินัลแล้ว

1. นำเข้า `SpeechSynthesizer` จาก `azure.cognitiveservices.speech` แพ็กเกจโดยเพิ่มเข้าไปในรายการนำเข้าที่มีอยู่:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. เหนือ `say` ฟังก์ชัน ให้สร้างการกำหนดค่าสำหรับ Speech เพื่อใช้กับตัวสังเคราะห์เสียงพูด:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    ส่วนนี้ใช้คีย์ API ตำแหน่งที่ตั้ง และภาษาชุดเดียวกับที่ตัวรู้จำใช้

1. จากนั้น ให้เพิ่มโค้ดต่อไปนี้เพื่อรับเสียงพูดและกำหนดให้กับการกำหนดค่า Speech:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    ส่วนนี้จะดึงรายการเสียงพูดที่ใช้ได้ทั้งหมด จากนั้นค้นหาเสียงแรกที่ตรงกับภาษาที่กำลังใช้งาน

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. อัปเดตเนื้อหาของ `say` ฟังก์ชันเพื่อสร้าง SSML สำหรับการตอบกลับ:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. จากนั้น ให้หยุดการรู้จำเสียงพูด พูด SSML แล้วเริ่มการรู้จำอีกครั้ง:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    การรู้จำจะหยุดชั่วคราวขณะที่ระบบกำลังพูดข้อความ เพื่อป้องกันไม่ให้ระบบตรวจจับประกาศเริ่มตัวจับเวลา ส่งไปยัง LUIS และอาจตีความว่าเป็นคำขอให้ตั้งตัวจับเวลาใหม่

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. เรียกใช้แอป และตรวจสอบว่าแอปฟังก์ชันกำลังทำงานด้วย ตั้งตัวจับเวลาสักสองสามรายการ แล้วคุณจะได้ยินเสียงตอบกลับแจ้งว่าตั้งตัวจับเวลาแล้ว จากนั้นจะมีเสียงตอบกลับอีกครั้งเมื่อตัวจับเวลาหมด

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมตั้งเวลาของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->