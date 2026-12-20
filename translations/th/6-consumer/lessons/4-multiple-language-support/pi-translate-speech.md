# แปลคำพูด - Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลข้อความโดยใช้บริการแปลภาษา

## แปลงข้อความเป็นคำพูดโดยใช้บริการแปลภาษา

REST API ของบริการเสียงไม่รองรับการแปลโดยตรง แต่คุณสามารถใช้บริการ Translator เพื่อแปลข้อความที่สร้างโดยบริการแปลงคำพูดเป็นข้อความ และข้อความตอบกลับที่พูดออกมาได้ บริการนี้มี REST API ที่คุณสามารถใช้แปลข้อความ

### งาน - ใช้ทรัพยากร Translator เพื่อแปลข้อความ

1. ตัวตั้งเวลาอัจฉริยะของคุณจะกำหนดภาษาไว้ 2 ภาษา ได้แก่ ภาษาของเซิร์ฟเวอร์ที่ใช้ฝึก LUIS (ภาษาเดียวกันนี้ยังใช้สร้างข้อความสำหรับพูดกับผู้ใช้ด้วย), และภาษาที่ผู้ใช้พูด ให้อัปเดต `language` ตัวแปรให้เป็นภาษาที่ผู้ใช้จะพูด และเพิ่มตัวแปรใหม่ชื่อ `server_language` สำหรับภาษาที่ใช้ฝึก LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    แทนที่ `<user language>` ด้วยชื่อโลแคลของภาษาที่คุณจะใช้พูด เช่น `fr-FR` สำหรับภาษาฝรั่งเศส หรือ `zn-HK` สำหรับภาษากวางตุ้ง

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/th/bing-translate.348aa796d6efe2a9.webp)

1. เพิ่มคีย์ API ของ Translator ไว้ใต้ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    แทนที่ `<key>` ด้วยคีย์ API ของทรัพยากรบริการ Translator ของคุณ

1. เหนือ `say` ฟังก์ชัน ให้กำหนด `translate_text` ฟังก์ชันที่จะแปลข้อความจากภาษาเซิร์ฟเวอร์เป็นภาษาของผู้ใช้:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    ฟังก์ชันนี้รับภาษา from และ to เป็นพารามิเตอร์ แอปของคุณต้องแปลงจากภาษาของผู้ใช้เป็นภาษาเซิร์ฟเวอร์เมื่อรู้จำคำพูด และแปลงจากภาษาเซิร์ฟเวอร์เป็นภาษาของผู้ใช้เมื่อให้ข้อมูลตอบกลับด้วยเสียง

1. ภายในฟังก์ชันนี้ ให้กำหนด URL และส่วนหัวสำหรับการเรียก REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL สำหรับ API นี้ไม่ได้เจาะจงตามตำแหน่งที่ตั้ง แต่จะส่งตำแหน่งที่ตั้งมาในส่วนหัวแทน โดยใช้คีย์ API โดยตรง ดังนั้นจึงไม่จำเป็นต้องรับโทเค็นการเข้าถึงจาก API ผู้ออกโทเค็นเหมือนกับบริการเสียง

1. ด้านล่างนี้ ให้กำหนดพารามิเตอร์และเนื้อหาสำหรับการเรียก:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    ตัว `params` ใช้กำหนดพารามิเตอร์ที่จะส่งไปกับการเรียก API โดยส่งภาษา from และ to การเรียกนี้จะแปลข้อความในภาษา `from` เป็นภาษา `to` ภาษา

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. เรียก REST API และรับการตอบกลับ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    การตอบกลับที่ได้รับกลับมาเป็นอาร์เรย์ JSON ซึ่งมีหนึ่งรายการที่ประกอบด้วยคำแปล รายการนี้มีอาร์เรย์สำหรับคำแปลของทุกรายการที่ส่งไปในเนื้อหาคำขอ

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. ส่งคืนพร็อพเพอร์ตี้ `test` จากคำแปลรายการแรกของรายการแรกในอาร์เรย์:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. อัปเดตลูป `while True` เพื่อแปลข้อความจากการเรียกไปยัง `convert_speech_to_text` จากภาษาของผู้ใช้เป็นภาษาเซิร์ฟเวอร์:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    โค้ดนี้ยังพิมพ์ข้อความต้นฉบับและข้อความที่แปลแล้วลงในคอนโซลด้วย

1. อัปเดต `say` ฟังก์ชันเพื่อแปลข้อความที่จะพูดจากภาษาเซิร์ฟเวอร์เป็นภาษาของผู้ใช้:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    โค้ดนี้ยังพิมพ์ข้อความต้นฉบับและข้อความที่แปลแล้วลงในคอนโซลด้วย

1. เรียกใช้โค้ด ตรวจสอบว่าแอปฟังก์ชันของคุณกำลังทำงานอยู่ แล้วขอตั้งเวลาเป็นภาษาของผู้ใช้ โดยพูดภาษานั้นด้วยตนเองหรือใช้แอปแปลภาษา

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 เนื่องจากแต่ละภาษามีวิธีพูดสิ่งเดียวกันได้หลายแบบ คำแปลที่ได้อาจแตกต่างจากตัวอย่างที่คุณให้ LUIS เล็กน้อย หากเป็นเช่นนี้ ให้เพิ่มตัวอย่างเพิ่มเติมใน LUIS ฝึกโมเดลอีกครั้ง แล้วเผยแพร่โมเดลอีกครั้ง

> คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) โฟลเดอร์

😀 โปรแกรมตั้งเวลาหลายภาษาของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->