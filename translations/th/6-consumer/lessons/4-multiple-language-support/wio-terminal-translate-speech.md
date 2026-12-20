# แปลเสียงพูด - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลข้อความโดยใช้บริการแปลภาษา

## แปลงข้อความเป็นเสียงพูดโดยใช้บริการแปลภาษา

Speech service REST API ไม่รองรับการแปลโดยตรง แต่คุณสามารถใช้บริการ Translator เพื่อแปลข้อความที่สร้างโดยบริการแปลงเสียงพูดเป็นข้อความ รวมถึงข้อความของคำตอบที่พูดออกมาได้ บริการนี้มี REST API ที่คุณใช้แปลข้อความได้ แต่เพื่อให้ใช้งานง่ายขึ้น เราจะห่อหุ้ม API นี้ไว้ใน HTTP trigger อีกตัวในแอปฟังก์ชันของคุณ

### งาน - สร้างฟังก์ชันแบบไร้เซิร์ฟเวอร์เพื่อแปลข้อความ

1. เปิด `smart-timer-trigger` โปรเจกต์ของคุณใน VS Code แล้วเปิดเทอร์มินัลโดยตรวจสอบให้แน่ใจว่าได้เปิดใช้งานสภาพแวดล้อมเสมือนแล้ว หากยังไม่ได้เปิดใช้งาน ให้ปิดเทอร์มินัลแล้วสร้างเทอร์มินัลใหม่

1. เปิดไฟล์ `local.settings.json` และเพิ่มการตั้งค่าสำหรับคีย์ API และตำแหน่งที่ตั้งของ Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    แทนที่ `<key>` ด้วยคีย์ API สำหรับทรัพยากรบริการ Translator ของคุณ แทนที่ `<location>` ด้วยตำแหน่งที่ตั้งที่คุณใช้เมื่อสร้างทรัพยากรบริการ Translator

1. เพิ่ม HTTP trigger ใหม่ให้กับแอปนี้ โดยตั้งชื่อว่า `translate-text` โดยใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code ภายในโฟลเดอร์รากของโปรเจกต์แอปฟังก์ชัน:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    คำสั่งนี้จะสร้าง HTTP trigger ชื่อ `translate-text`.

1. แทนที่เนื้อหาของไฟล์ `__init__.py` ในโฟลเดอร์ `translate-text` ด้วยโค้ดต่อไปนี้:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    โค้ดนี้ดึงข้อความและภาษาจากคำขอ HTTP จากนั้นส่งคำขอไปยัง Translator REST API โดยส่งภาษาเป็นพารามิเตอร์ใน URL และส่งข้อความที่ต้องการแปลไว้ใน body สุดท้าย ระบบจะส่งคำแปลกลับมา

1. เรียกใช้แอปฟังก์ชันในเครื่อง จากนั้นคุณสามารถเรียกใช้ฟังก์ชันนี้ด้วยเครื่องมืออย่าง curl ได้เช่นเดียวกับที่คุณทดสอบ HTTP trigger `text-to-timer` ตรวจสอบให้แน่ใจว่าได้ส่งข้อความที่ต้องการแปลและภาษาไปในรูปแบบ JSON body:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ตัวอย่างนี้แปลข้อความ *Définir une minuterie de 30 secondes* จากภาษาฝรั่งเศสเป็นภาษาอังกฤษแบบสหรัฐอเมริกา โดยจะแสดงผลเป็น *Set a 30-second timer*.

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [โค้ด/ฟังก์ชัน](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### งาน - ใช้ฟังก์ชัน Translator เพื่อแปลข้อความ

1. เปิด `smart-timer` โปรเจกต์ใน VS Code หากยังไม่ได้เปิด

1. ตัวตั้งเวลาอัจฉริยะของคุณจะตั้งค่าไว้ 2 ภาษา ได้แก่ ภาษาของเซิร์ฟเวอร์ที่ใช้ฝึก LUIS (และยังใช้ภาษาเดียวกันนี้สร้างข้อความที่จะพูดกับผู้ใช้ด้วย)และภาษาที่ผู้ใช้พูด อัปเดต `LANGUAGE` ค่าคงที่ในไฟล์ `config.h` ส่วนหัวให้เป็นภาษาที่ผู้ใช้จะพูด และเพิ่มค่าคงที่ใหม่ชื่อ `SERVER_LANGUAGE` สำหรับภาษาที่ใช้ฝึก LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    แทนที่ `<user language>` ด้วยชื่อโลแคลของภาษาที่คุณจะพูด เช่น `fr-FR` สำหรับภาษาฝรั่งเศส หรือ `zn-HK` สำหรับภาษากวางตุ้ง

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/th/bing-translate.348aa796d6efe2a9.webp)

1. เพิ่มคีย์ API และตำแหน่งที่ตั้งของ Translator ไว้ด้านล่าง `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    แทนที่ `<KEY>` ด้วยคีย์ API สำหรับทรัพยากรบริการ Translator ของคุณ แทนที่ `<LOCATION>` ด้วยตำแหน่งที่ตั้งที่คุณใช้เมื่อสร้างทรัพยากรบริการ Translator

1. เพิ่ม URL ของ Translator trigger ไว้ด้านล่าง `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    แทนที่ `<URL>` ด้วย URL ของ `translate-text` HTTP trigger ในแอปฟังก์ชันของคุณ ค่านี้จะเหมือนกับค่า `TEXT_TO_TIMER_FUNCTION_URL`แต่ใช้ชื่อฟังก์ชันเป็น `translate-text` แทน `text-to-timer`.

1. เพิ่มไฟล์ใหม่ในโฟลเดอร์ `src` โดยตั้งชื่อว่า `text_translator.h`.

1. ไฟล์ใหม่นี้ `text_translator.h` ซึ่งเป็นไฟล์ส่วนหัวจะมีคลาสสำหรับแปลข้อความ เพิ่มเนื้อหาต่อไปนี้ในไฟล์เพื่อประกาศคลาสนี้:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    โค้ดนี้ประกาศคลาส `TextTranslator` พร้อมกับอินสแตนซ์ของคลาสนี้ คลาสมีฟิลด์เดียวสำหรับไคลเอ็นต์ WiFi

1. ในส่วน `public` ของคลาสนี้ ให้เพิ่มเมธอดสำหรับแปลข้อความ:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    เมธอดนี้รับภาษาต้นทางและภาษาปลายทางที่ต้องการแปล เมื่อจัดการกับเสียงพูด ระบบจะแปลจากภาษาของผู้ใช้เป็นภาษาของเซิร์ฟเวอร์ LUIS และเมื่อตอบกลับ ระบบจะแปลจากภาษาของเซิร์ฟเวอร์ LUIS เป็นภาษาของผู้ใช้

1. ในเมธอดนี้ ให้เพิ่มโค้ดสำหรับสร้าง JSON body ที่มีข้อความและภาษาที่ต้องการแปล:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. ด้านล่างส่วนนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อส่ง body ไปยังแอปฟังก์ชันแบบไร้เซิร์ฟเวอร์:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. จากนั้น เพิ่มโค้ดเพื่อรับคำตอบ:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. สุดท้าย เพิ่มโค้ดเพื่อปิดการเชื่อมต่อและส่งคืนข้อความที่แปลแล้ว:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### งาน - แปลเสียงพูดที่รู้จำได้และคำตอบ

1. เปิดไฟล์ `main.cpp` .

1. เพิ่มคำสั่ง include ที่ด้านบนของไฟล์สำหรับ `TextTranslator` ไฟล์ส่วนหัวของคลาส:

    ```cpp
    #include "text_translator.h"
    ```

1. ข้อความที่พูดเมื่อตั้งเวลาหรือตัวจับเวลาหมดลงจำเป็นต้องได้รับการแปล โดยเพิ่มบรรทัดต่อไปนี้เป็นบรรทัดแรกของฟังก์ชัน `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    โค้ดนี้จะแปลข้อความเป็นภาษาของผู้ใช้

1. ในฟังก์ชัน `processAudio` ระบบจะดึงข้อความจากเสียงที่บันทึกไว้ด้วยการเรียกใช้ `String text = speechToText.convertSpeechToText();` หลังจากเรียกใช้ส่วนนี้แล้ว ให้แปลข้อความ:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    โค้ดนี้จะแปลข้อความจากภาษาของผู้ใช้เป็นภาษาที่ใช้บนเซิร์ฟเวอร์

1. สร้างโค้ดนี้ อัปโหลดไปยัง Wio Terminal แล้วทดสอบผ่าน serial monitor เมื่อเห็น `Ready` ใน serial monitor ให้กดปุ่ม C (ซึ่งเป็นปุ่มทางซ้ายมือ ใกล้กับสวิตช์เปิดปิดมากที่สุด)แล้วพูด ตรวจสอบให้แน่ใจว่าแอปฟังก์ชันกำลังทำงานอยู่ แล้วขอตั้งเวลาตามภาษาของผู้ใช้ โดยพูดภาษานั้นด้วยตัวเองหรือใช้แอปแปลภาษา

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [โค้ด/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 โปรแกรมตั้งเวลาหลายภาษาของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->