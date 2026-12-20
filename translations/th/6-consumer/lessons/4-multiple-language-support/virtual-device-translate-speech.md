# แปลคำพูด - อุปกรณ์ IoT เสมือน

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลคำพูดขณะแปลงเป็นข้อความโดยใช้บริการ Speech จากนั้นแปลข้อความด้วยบริการ Translator ก่อนสร้างคำตอบในรูปแบบเสียงพูด

## ใช้บริการ Speech เพื่อแปลคำพูด

บริการ Speech สามารถรับคำพูดแล้วไม่เพียงแปลงเป็นข้อความในภาษาเดียวกันเท่านั้น แต่ยังแปลผลลัพธ์เป็นภาษาอื่นได้ด้วย

### งาน - ใช้บริการ Speech เพื่อแปลคำพูด

1. เปิด `smart-timer` โปรเจ็กต์ใน VS Code และตรวจสอบให้แน่ใจว่าได้โหลดสภาพแวดล้อมเสมือนในเทอร์มินัลแล้ว

1. เพิ่มคำสั่ง import ต่อไปนี้ไว้ใต้คำสั่ง import ที่มีอยู่:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    คำสั่งนี้นำเข้าคลาสที่ใช้แปลคำพูด และ `requests` ไลบรารีที่จะใช้เรียกบริการ Translator ในภายหลังของบทเรียนนี้

1. ตัวจับเวลาอัจฉริยะของคุณจะกำหนดไว้ 2 ภาษา ได้แก่ ภาษาของเซิร์ฟเวอร์ที่ใช้ฝึก LUIS (ภาษาเดียวกันนี้ยังใช้สร้างข้อความที่จะพูดกับผู้ใช้ด้วย)และภาษาที่ผู้ใช้พูด ให้อัปเดต `language` ตัวแปรให้เป็นภาษาที่ผู้ใช้จะพูด และเพิ่มตัวแปรใหม่ชื่อ `server_language` สำหรับภาษาที่ใช้ฝึก LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    แทนที่ `<user language>` ด้วยชื่อโลแคลของภาษาที่คุณจะพูด เช่น `fr-FR` สำหรับภาษาฝรั่งเศส หรือ `zn-HK` สำหรับภาษากวางตุ้ง

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/th/bing-translate.348aa796d6efe2a9.webp)

1. แทนที่ `recognizer_config` และ `recognizer` คำประกาศด้วยโค้ดต่อไปนี้:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    โค้ดนี้สร้างการกำหนดค่าการแปลเพื่อรู้จำคำพูดในภาษาของผู้ใช้ และสร้างคำแปลในภาษาของผู้ใช้และภาษาเซิร์ฟเวอร์ จากนั้นใช้การกำหนดค่านี้สร้างตัวรู้จำการแปล ซึ่งเป็นตัวรู้จำคำพูดที่สามารถแปลผลลัพธ์ของการรู้จำคำพูดเป็นหลายภาษาได้

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. อัปเดต `recognized` ฟังก์ชัน โดยแทนที่เนื้อหาทั้งหมดของฟังก์ชันด้วยโค้ดต่อไปนี้:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    โค้ดนี้ตรวจสอบว่าเหตุการณ์ที่รู้จำได้ถูกเรียกใช้เนื่องจากมีการแปลคำพูดหรือไม่ (เหตุการณ์นี้อาจถูกเรียกใช้ในเวลาอื่นได้ด้วย เช่น เมื่อรู้จำคำพูดได้แต่ไม่ได้แปล)หากมีการแปลคำพูด โค้ดจะค้นหาคำแปลใน `args.result.translations` พจนานุกรมที่ตรงกับภาษาเซิร์ฟเวอร์

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. เรียกใช้โค้ดนี้เพื่อทดสอบการแปล ตรวจสอบให้แน่ใจว่าแอปฟังก์ชันกำลังทำงานอยู่ แล้วขอตั้งเวลาเป็นภาษาของผู้ใช้ โดยพูดภาษานั้นเองหรือใช้แอปแปลภาษา

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## แปลข้อความโดยใช้บริการ Translator

บริการ Speech ไม่รองรับการแปลข้อความกลับเป็นคำพูด แต่คุณสามารถใช้บริการ Translator เพื่อแปลข้อความได้ บริการนี้มี REST API ที่คุณใช้แปลข้อความได้

### งาน - ใช้ทรัพยากร Translator เพื่อแปลข้อความ

1. เพิ่มคีย์ API ของ Translator ไว้ใต้ `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    แทนที่ `<key>` ด้วยคีย์ API สำหรับทรัพยากรบริการ Translator ของคุณ

1. เหนือ `say` ฟังก์ชัน ให้กำหนด `translate_text` ฟังก์ชันที่จะใช้แปลข้อความจากภาษาเซิร์ฟเวอร์เป็นภาษาของผู้ใช้:

    ```python
    def translate_text(text):
    ```

1. ภายในฟังก์ชันนี้ ให้กำหนด URL และส่วนหัวสำหรับการเรียก REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL สำหรับ API นี้ไม่ได้เจาะจงตามตำแหน่งที่ตั้ง แต่จะส่งตำแหน่งที่ตั้งไปในส่วนหัวแทน โดยใช้คีย์ API โดยตรง ดังนั้นจึงไม่จำเป็นต้องรับโทเค็นการเข้าถึงจาก API ของผู้ออกโทเค็นเหมือนกับบริการ Speech

1. กำหนดพารามิเตอร์และเนื้อหาสำหรับการเรียกใช้ไว้ด้านล่างนี้:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    ส่วน `params` ใช้กำหนดพารามิเตอร์ที่จะส่งไปยังการเรียก API โดยส่งภาษาเริ่มต้นและภาษาเป้าหมาย การเรียกนี้จะแปลข้อความในภาษา `from` เป็นภาษา `to` อีกภาษา

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. เรียก REST API และรับการตอบกลับ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    การตอบกลับที่ได้รับเป็นอาร์เรย์ JSON ซึ่งมีหนึ่งรายการที่ประกอบด้วยคำแปล รายการนี้มีอาร์เรย์สำหรับคำแปลของทุกรายการที่ส่งไปในเนื้อหาคำขอ

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. ส่งคืนพร็อพเพอร์ตี `test` จากคำแปลรายการแรกของรายการแรกในอาร์เรย์:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. อัปเดตฟังก์ชัน `say` เพื่อแปลข้อความที่จะพูดก่อนสร้าง SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    โค้ดนี้ยังพิมพ์ข้อความต้นฉบับและข้อความที่แปลแล้วลงในคอนโซลด้วย

1. เรียกใช้โค้ด ตรวจสอบให้แน่ใจว่าแอปฟังก์ชันกำลังทำงานอยู่ แล้วขอตั้งเวลาเป็นภาษาของผู้ใช้ โดยพูดภาษานั้นเองหรือใช้แอปแปลภาษา

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 เนื่องจากวิธีพูดสิ่งเดียวกันแตกต่างกันไปในแต่ละภาษา คำแปลที่ได้อาจแตกต่างจากตัวอย่างที่คุณให้ LUIS เล็กน้อย หากเป็นเช่นนี้ ให้เพิ่มตัวอย่างใน LUIS แล้วฝึกและเผยแพร่โมเดลอีกครั้ง

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [โค้ด/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) โฟลเดอร์

😀 โปรแกรมตัวจับเวลาหลายภาษาของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->