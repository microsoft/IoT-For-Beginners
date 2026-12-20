# แปลงข้อความเป็นเสียง - Wio Terminal

ในส่วนนี้ของบทเรียน คุณจะแปลงข้อความเป็นเสียงพูดเพื่อให้คำตอบกลับด้วยเสียง

## แปลงข้อความเป็นเสียง

SDK ของบริการเสียงพูดที่คุณใช้ในบทเรียนก่อนหน้าเพื่อแปลงเสียงพูดเป็นข้อความ สามารถใช้แปลงข้อความกลับเป็นเสียงพูดได้

## รับรายการเสียง

เมื่อขอเสียงพูด คุณต้องระบุเสียงที่จะใช้ เนื่องจากสามารถสร้างเสียงพูดได้ด้วยเสียงที่หลากหลาย แต่ละภาษารองรับเสียงหลายแบบ และคุณสามารถรับรายการเสียงที่รองรับสำหรับแต่ละภาษาได้จาก SDK ของบริการเสียงพูด ข้อจำกัดของไมโครคอนโทรลเลอร์เข้ามาเกี่ยวข้องในขั้นตอนนี้ การเรียกเพื่อรับรายการเสียงที่บริการแปลงข้อความเป็นเสียงพูดรองรับจะส่งเอกสาร JSON ที่มีขนาดมากกว่า 77KB ซึ่งใหญ่เกินกว่าที่ Wio Terminal จะประมวลผลได้ ในขณะที่เขียนบทเรียนนี้ รายการทั้งหมดมีเสียง 215 แบบ โดยแต่ละแบบกำหนดด้วยเอกสาร JSON ดังต่อไปนี้:

```json
{
    "Name": "Microsoft Server Speech Text to Speech Voice (en-US, AriaNeural)",
    "DisplayName": "Aria",
    "LocalName": "Aria",
    "ShortName": "en-US-AriaNeural",
    "Gender": "Female",
    "Locale": "en-US",
    "StyleList": [
        "chat",
        "customerservice",
        "narration-professional",
        "newscast-casual",
        "newscast-formal",
        "cheerful",
        "empathetic"
    ],
    "SampleRateHertz": "24000",
    "VoiceType": "Neural",
    "Status": "GA"
}
```

JSON นี้เป็นของเสียง **Aria** ซึ่งมีรูปแบบเสียงหลายแบบ สิ่งเดียวที่จำเป็นเมื่อแปลงข้อความเป็นเสียงพูดคือชื่อย่อ `en-US-AriaNeural`.

แทนที่จะดาวน์โหลดและถอดรหัสรายการทั้งหมดนี้บนไมโครคอนโทรลเลอร์ คุณจะต้องเขียนโค้ดแบบ serverless เพิ่มเติมเพื่อเรียกรายการเสียงสำหรับภาษาที่คุณใช้ แล้วเรียกใช้โค้ดนี้จาก Wio Terminal จากนั้นโค้ดของคุณสามารถเลือกเสียงที่เหมาะสมจากรายการ เช่น เสียงแรกที่พบ

### งาน - สร้างฟังก์ชันแบบ serverless เพื่อรับรายการเสียง

1. เปิด `smart-timer-trigger` โปรเจกต์ของคุณใน VS Code แล้วเปิดเทอร์มินัลโดยตรวจสอบให้แน่ใจว่าเปิดใช้งาน virtual environment แล้ว หากยังไม่ได้เปิด ให้ปิดและสร้างเทอร์มินัลขึ้นใหม่

1. เปิดไฟล์ `local.settings.json` แล้วเพิ่มการตั้งค่าสำหรับคีย์และตำแหน่งของ Speech API:

    ```json
    "SPEECH_KEY": "<key>",
    "SPEECH_LOCATION": "<location>"
    ```

    แทนที่ `<key>` ด้วยคีย์ API ของทรัพยากรบริการเสียงพูดของคุณ แทนที่ `<location>` ด้วยตำแหน่งที่คุณใช้เมื่อสร้างทรัพยากรบริการเสียงพูด

1. เพิ่ม HTTP trigger ใหม่ให้กับแอปนี้ โดยตั้งชื่อว่า `get-voices` โดยใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code ในโฟลเดอร์รากของโปรเจกต์แอป functions:

    ```sh
    func new --name get-voices --template "HTTP trigger"
    ```

    คำสั่งนี้จะสร้าง HTTP trigger ชื่อ `get-voices`.

1. แทนที่เนื้อหาในไฟล์ `__init__.py` ในโฟลเดอร์ `get-voices` ด้วยเนื้อหาต่อไปนี้:

    ```python
    import json
    import os
    import requests
    
    import azure.functions as func
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        location = os.environ['SPEECH_LOCATION']
        speech_key = os.environ['SPEECH_KEY']
    
        req_body = req.get_json()
        language = req_body['language']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        voices = filter(lambda x: x['Locale'].lower() == language.lower(), voices_json)
        voices = map(lambda x: x['ShortName'], voices)
    
        return func.HttpResponse(json.dumps(list(voices)), status_code=200)
    ```

    โค้ดนี้ส่งคำขอ HTTP ไปยัง endpoint เพื่อรับรายการเสียง รายการเสียงนี้เป็นบล็อก JSON ขนาดใหญ่ที่มีเสียงสำหรับทุกภาษา จึงกรองเสียงให้เหลือเฉพาะภาษาที่ส่งมาในเนื้อหาคำขอ จากนั้นดึงชื่อย่อออกมาและส่งกลับเป็นรายการ JSON ชื่อย่อคือค่าที่จำเป็นสำหรับการแปลงข้อความเป็นเสียงพูด จึงส่งกลับเฉพาะค่านี้

    > 💁 You can change the filter as necessary to select just the voices you want.

    This reduces the size of the data from 77KB (at the time of writing), to a much smaller JSON document. For example, for US voices this is 408 bytes.

1. เรียกใช้แอป function ของคุณในเครื่อง จากนั้นคุณสามารถเรียกใช้ฟังก์ชันนี้ด้วยเครื่องมืออย่าง curl ได้ เช่นเดียวกับที่คุณทดสอบ `text-to-timer` HTTP trigger ตรวจสอบให้แน่ใจว่าได้ส่งภาษาของคุณเป็นเนื้อหา JSON:

    ```json
    {
        "language":"<language>"
    }
    ```

    แทนที่ `<language>` ด้วยภาษาของคุณ เช่น `en-GB`หรือ `zh-CN`.

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) โฟลเดอร์

### งาน - ดึงข้อมูลเสียงจาก Wio Terminal

1. เปิด `smart-timer` โปรเจกต์ใน VS Code หากยังไม่ได้เปิด

1. เปิดไฟล์ `config.h` ส่วนหัว แล้วเพิ่ม URL สำหรับแอป function ของคุณ:

    ```cpp
    const char *GET_VOICES_FUNCTION_URL = "<URL>";
    ```

    แทนที่ `<URL>` ด้วย URL ของ `get-voices` HTTP trigger ในแอป function ของคุณ ซึ่งจะเหมือนกับค่าของ `TEXT_TO_TIMER_FUNCTION_URL`แต่ใช้ชื่อฟังก์ชันเป็น `get-voices` แทน `text-to-timer`.

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `text_to_speech.h`ไฟล์นี้จะใช้กำหนดคลาสสำหรับแปลงข้อความเป็นเสียงพูด

1. เพิ่มคำสั่ง include ต่อไปนี้ไว้ที่ส่วนบนของไฟล์ `text_to_speech.h` ใหม่:

    ```cpp
    #pragma once

    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <Seeed_FS.h>
    #include <SD/Seeed_SD.h>
    #include <WiFiClient.h>
    #include <WiFiClientSecure.h>
    
    #include "config.h"
    #include "speech_to_text.h"
    ```

1. เพิ่มโค้ดต่อไปนี้ด้านล่างเพื่อประกาศคลาส `TextToSpeech` พร้อมกับอินสแตนซ์ที่สามารถใช้ในส่วนอื่นของแอปพลิเคชันได้:

    ```cpp
    class TextToSpeech
    {
    public:
    private:
    };
    
    TextToSpeech textToSpeech;
    ```

1. หากต้องการเรียกใช้แอป functions คุณต้องประกาศไคลเอ็นต์ WiFi เพิ่มโค้ดต่อไปนี้ในส่วน `private` ของคลาส:

    ```cpp
    WiFiClient _client;
    ```

1. ในส่วน `private` ให้เพิ่มฟิลด์สำหรับเสียงที่เลือก:

    ```cpp
    String _voice;
    ```

1. ในส่วน `public` ให้เพิ่มฟังก์ชัน `init` เพื่อรับเสียงแรก:

    ```cpp
    void init()
    {
    }
    ```

1. ในการรับเสียง ต้องส่งเอกสาร JSON ที่มีภาษาไปยังแอป function เพิ่มโค้ดต่อไปนี้ในฟังก์ชัน `init` เพื่อสร้างเอกสาร JSON นี้:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;

    String body;
    serializeJson(doc, body);
    ```

1. จากนั้นสร้าง `HTTPClient`แล้วใช้เพื่อเรียกแอป functions ให้ส่งเอกสาร JSON เพื่อรับรายการเสียง:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, GET_VOICES_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ด้านล่างนี้ ให้เพิ่มโค้ดเพื่อตรวจสอบรหัสการตอบกลับ และหากเป็น 200 (สำเร็จ)ให้ดึงรายการเสียง แล้วเลือกเสียงแรกจากรายการ:

    ```cpp
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonArray obj = doc.as<JsonArray>();
        _voice = obj[0].as<String>();

        Serial.print("Using voice ");
        Serial.println(_voice);
    }
    else
    {
        Serial.print("Failed to get voices - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. หลังจากนี้ ให้ปิดการเชื่อมต่อไคลเอ็นต์ HTTP:

    ```cpp
    httpClient.end();
    ```

1. เปิดไฟล์ `main.cpp` แล้วเพิ่มคำสั่ง include ต่อไปนี้ไว้ที่ส่วนบน เพื่อนำเข้าไฟล์ส่วนหัวใหม่นี้:

    ```cpp
    #include "text_to_speech.h"
    ```

1. ในฟังก์ชัน `setup` ใต้คำสั่งเรียก `speechToText.init();`ให้เพิ่มโค้ดต่อไปนี้เพื่อเริ่มต้นคลาส `TextToSpeech` :

    ```cpp
    textToSpeech.init();
    ```

1. สร้างโค้ดนี้ อัปโหลดไปยัง Wio Terminal แล้วทดสอบผ่าน serial monitor ตรวจสอบให้แน่ใจว่าแอป function กำลังทำงาน

    คุณจะเห็นรายการเสียงที่ใช้ได้ซึ่งส่งกลับจากแอป function พร้อมกับเสียงที่เลือก

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    ["en-US-JennyNeural", "en-US-JennyMultilingualNeural", "en-US-GuyNeural", "en-US-AriaNeural", "en-US-AmberNeural", "en-US-AnaNeural", "en-US-AshleyNeural", "en-US-BrandonNeural", "en-US-ChristopherNeural", "en-US-CoraNeural", "en-US-ElizabethNeural", "en-US-EricNeural", "en-US-JacobNeural", "en-US-MichelleNeural", "en-US-MonicaNeural", "en-US-AriaRUS", "en-US-BenjaminRUS", "en-US-GuyRUS", "en-US-ZiraRUS"]
    Using voice en-US-JennyNeural
    Ready.
    ```

## แปลงข้อความเป็นเสียงพูด

เมื่อมีเสียงที่จะใช้แล้ว ก็สามารถนำมาแปลงข้อความเป็นเสียงพูดได้ ข้อจำกัดด้านหน่วยความจำที่เกี่ยวข้องกับเสียงยังคงมีผลเช่นเดียวกันเมื่อแปลงข้อความเป็นเสียงพูด ดังนั้นคุณจะต้องเขียนเสียงลงในการ์ด SD เพื่อเตรียมเล่นผ่าน ReSpeaker

> 💁 ในบทเรียนก่อนหน้าในโปรเจกต์นี้ คุณใช้หน่วยความจำแฟลชเพื่อจัดเก็บเสียงพูดที่บันทึกจากไมโครโฟน บทเรียนนี้ใช้การ์ด SD เพราะเล่นเสียงจากการ์ดได้ง่ายกว่าด้วยไลบรารีเสียงของ Seeed

ยังมีข้อจำกัดอีกอย่างที่ต้องพิจารณา นั่นคือข้อมูลเสียงที่บริการเสียงพูดมีให้ และรูปแบบเสียงที่ Wio Terminal รองรับ ต่างจากคอมพิวเตอร์ทั่วไป ไลบรารีเสียงสำหรับไมโครคอนโทรลเลอร์อาจรองรับรูปแบบเสียงได้จำกัดมาก ตัวอย่างเช่น ไลบรารี Seeed Arduino Audio ที่เล่นเสียงผ่าน ReSpeaker รองรับเสียงที่อัตราสุ่มตัวอย่าง 44.1KHz เท่านั้น บริการเสียงพูด Azure สามารถให้เสียงได้หลายรูปแบบ แต่ไม่มีรูปแบบใดใช้อัตราสุ่มตัวอย่างนี้ โดยรองรับเพียง 8KHz, 16KHz, 24KHz และ 48KHz ซึ่งหมายความว่าต้องปรับอัตราสุ่มตัวอย่างของเสียงเป็น 44.1KHz แต่ต้องใช้ทรัพยากรมากกว่าที่ Wio Terminal มี โดยเฉพาะหน่วยความจำ

เมื่อต้องจัดการข้อมูลในลักษณะนี้ มักจะเหมาะกว่าหากใช้โค้ดแบบ serverless โดยเฉพาะเมื่อดึงข้อมูลผ่านการเรียกเว็บ Wio Terminal สามารถเรียกฟังก์ชันแบบ serverless โดยส่งข้อความที่ต้องการแปลงไปให้ และฟังก์ชันแบบ serverless สามารถเรียกบริการเสียงพูดเพื่อแปลงข้อความเป็นเสียงพูด รวมถึงปรับอัตราสุ่มตัวอย่างเสียงตามที่ต้องการ จากนั้นจึงส่งเสียงกลับมาในรูปแบบที่ Wio Terminal ต้องการ เพื่อจัดเก็บลงในการ์ด SD และเล่นผ่าน ReSpeaker

### งาน - สร้างฟังก์ชันแบบ serverless เพื่อแปลงข้อความเป็นเสียงพูด

1. เปิด `smart-timer-trigger` โปรเจกต์ของคุณใน VS Code แล้วเปิดเทอร์มินัลโดยตรวจสอบให้แน่ใจว่าเปิดใช้งาน virtual environment แล้ว หากยังไม่ได้เปิด ให้ปิดและสร้างเทอร์มินัลขึ้นใหม่

1. เพิ่ม HTTP trigger ใหม่ให้กับแอปนี้ โดยตั้งชื่อว่า `text-to-speech` โดยใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code ในโฟลเดอร์รากของโปรเจกต์แอป functions:

    ```sh
    func new --name text-to-speech --template "HTTP trigger"
    ```

    คำสั่งนี้จะสร้าง HTTP trigger ชื่อ `text-to-speech`.

1. แพ็กเกจ Pip [librosa](https://librosa.org) มีฟังก์ชันสำหรับปรับอัตราสุ่มตัวอย่างเสียง ดังนั้นให้เพิ่มรายการนี้ในไฟล์ `requirements.txt` :

    ```sh
    librosa
    ```

    เมื่อเพิ่มรายการนี้แล้ว ให้ติดตั้งแพ็กเกจ Pip โดยใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code:

    ```sh
    pip install -r requirements.txt
    ```

    > ⚠️ หากคุณใช้ Linux รวมถึง Raspberry Pi OS คุณอาจต้องติดตั้ง `libsndfile` ด้วยคำสั่งต่อไปนี้:
    >
    > ```sh
    > sudo apt update
    > sudo apt install libsndfile1-dev
    > ```

1. ในการแปลงข้อความเป็นเสียงพูด คุณไม่สามารถใช้คีย์ Speech API ได้โดยตรง แต่ต้องขอโทเค็นการเข้าถึงก่อน โดยใช้คีย์ API เพื่อยืนยันคำขอโทเค็นการเข้าถึง เปิดไฟล์ `__init__.py` จากโฟลเดอร์ `text-to-speech` แล้วแทนที่โค้ดทั้งหมดในไฟล์ด้วยโค้ดต่อไปนี้:

    ```python
    import io
    import os
    import requests
    
    import librosa
    import soundfile as sf
    import azure.functions as func
    
    location = os.environ['SPEECH_LOCATION']
    speech_key = os.environ['SPEECH_KEY']
    
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    ส่วนนี้กำหนดค่าคงที่สำหรับตำแหน่งและคีย์ Speech ซึ่งจะอ่านจากการตั้งค่า จากนั้นกำหนดฟังก์ชัน `get_access_token` ซึ่งจะรับโทเค็นการเข้าถึงสำหรับบริการเสียงพูด

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้โค้ดนี้:

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'

    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        language = req_body['language']
        voice = req_body['voice']
        text = req_body['text']
    
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    
        ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
        ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
        ssml += text
        ssml += '</voice>'
        ssml += '</speak>'
    
        response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    
        raw_audio, sample_rate = librosa.load(io.BytesIO(response.content), sr=48000)
        resampled = librosa.resample(raw_audio, sample_rate, 44100)
        
        output_buffer = io.BytesIO()
        sf.write(output_buffer, resampled, 44100, 'PCM_16', format='wav')
        output_buffer.seek(0)
    
        return func.HttpResponse(output_buffer.read(), status_code=200)
    ```

    ส่วนนี้กำหนด HTTP trigger ที่แปลงข้อความเป็นเสียงพูด โดยดึงข้อความที่ต้องการแปลง ภาษา และเสียงจากเนื้อหา JSON ที่ส่งมากับคำขอ สร้าง SSML เพื่อขอเสียงพูด จากนั้นเรียก REST API ที่เกี่ยวข้องโดยยืนยันตัวตนด้วยโทเค็นการเข้าถึง การเรียก REST API นี้จะส่งกลับเสียงที่เข้ารหัสเป็นไฟล์ WAV โมโน 16-bit, 48KHz ซึ่งกำหนดโดยค่าของ `playback_format`ที่ส่งไปกับการเรียก REST API

    This is then re-sampled by `librosa` from a sample rate of 48KHz to a sample rate of 44.1KHz, then this audio is saved to a binary buffer that is then returned.

1. เรียกใช้แอป function ของคุณในเครื่อง หรือปรับใช้บนคลาวด์ จากนั้นคุณสามารถเรียกใช้ฟังก์ชันนี้ด้วยเครื่องมืออย่าง curl ได้ เช่นเดียวกับที่คุณทดสอบ `text-to-timer` HTTP trigger ตรวจสอบให้แน่ใจว่าได้ส่งภาษา เสียง และข้อความเป็นเนื้อหา JSON:

    ```json
    {
        "language": "<language>",
        "voice": "<voice>",
        "text": "<text>"
    }
    ```

    แทนที่ `<language>` ด้วยภาษาของคุณ เช่น `en-GB`หรือ `zh-CN`แทนที่ `<voice>` ด้วยเสียงที่คุณต้องการใช้ แทนที่ `<text>` ด้วยข้อความที่คุณต้องการแปลงเป็นเสียงพูด คุณสามารถบันทึกผลลัพธ์ลงในไฟล์ แล้วเล่นด้วยเครื่องเล่นเสียงที่เล่นไฟล์ WAV ได้

    For example, to convert "Hello" to speech using US English with the Jenny Neural voice, with the function app running locally, you can use the following curl command:

    ```sh
    curl -X GET 'http://localhost:7071/api/text-to-speech' \
         -H 'Content-Type: application/json' \
         -o hello.wav \
         -d '{
           "language":"en-US",
           "voice": "en-US-JennyNeural",
           "text": "Hello"
         }'
    ```

    การดำเนินการนี้จะบันทึกเสียงลงใน `hello.wav` ในไดเรกทอรีปัจจุบัน

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-spoken-response/functions](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/functions) โฟลเดอร์

### งาน - ดึงเสียงพูดจาก Wio Terminal

1. เปิด `smart-timer` โปรเจกต์ใน VS Code หากยังไม่ได้เปิด

1. เปิดไฟล์ `config.h` ส่วนหัว แล้วเพิ่ม URL สำหรับแอป function ของคุณ:

    ```cpp
    const char *TEXT_TO_SPEECH_FUNCTION_URL = "<URL>";
    ```

    แทนที่ `<URL>` ด้วย URL ของ `text-to-speech` HTTP trigger ในแอป function ของคุณ ซึ่งจะเหมือนกับค่าของ `TEXT_TO_TIMER_FUNCTION_URL`แต่ใช้ชื่อฟังก์ชันเป็น `text-to-speech` แทน `text-to-timer`.

1. เปิดไฟล์ `text_to_speech.h` ส่วนหัว แล้วเพิ่มเมธอดต่อไปนี้ในส่วน `public` ของคลาส `TextToSpeech` :

    ```cpp
    void convertTextToSpeech(String text)
    {
    }
    ```

1. ในเมธอด `convertTextToSpeech` ให้เพิ่มโค้ดต่อไปนี้เพื่อสร้าง JSON ที่จะส่งไปยังแอป function:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["language"] = LANGUAGE;
    doc["voice"] = _voice;
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    โค้ดนี้เขียนภาษา เสียง และข้อความลงในเอกสาร JSON แล้วแปลงเอกสารเป็นสตริง

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านล่าง เพื่อเรียกแอป function:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_SPEECH_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    โค้ดนี้สร้าง HTTPClient แล้วส่งคำขอ POST โดยใช้เอกสาร JSON ไปยัง HTTP trigger สำหรับแปลงข้อความเป็นเสียงพูด

1. หากการเรียกใช้สำเร็จ ข้อมูลไบนารีดิบที่ส่งกลับจากแอป function สามารถสตรีมไปยังไฟล์ในการ์ด SD ได้ เพิ่มโค้ดต่อไปนี้เพื่อดำเนินการนี้:

    ```cpp
    if (httpResponseCode == 200)
    {            
        File wav_file = SD.open("SPEECH.WAV", FILE_WRITE);
        httpClient.writeToStream(&wav_file);
        wav_file.close();
    }
    else
    {
        Serial.print("Failed to get speech - error ");
        Serial.println(httpResponseCode);
    }
    ```

    โค้ดนี้ตรวจสอบการตอบกลับ และหากเป็น 200 (สำเร็จ)ข้อมูลไบนารีจะถูกสตรีมไปยังไฟล์ในไดเรกทอรีรากของการ์ด SD ชื่อ `SPEECH.WAV`.

1. เมื่อสิ้นสุดเมธอดนี้ ให้ปิดการเชื่อมต่อ HTTP

    ```cpp
    httpClient.end();
    ```

1. ตอนนี้สามารถแปลงข้อความที่จะพูดให้เป็นเสียงได้แล้ว ใน `main.cpp` ไฟล์ ให้เพิ่มบรรทัดต่อไปนี้ที่ท้าย `say` ฟังก์ชัน เพื่อแปลงข้อความที่ต้องการพูดเป็นเสียง:

    ```cpp
    textToSpeech.convertTextToSpeech(text);
    ```

### งาน - เล่นเสียงจาก Wio Terminal

**เร็ว ๆ นี้**

## การนำแอปฟังก์ชันของคุณไปใช้งานบนคลาวด์

เหตุผลที่เรียกใช้แอปฟังก์ชันในเครื่องคือ `librosa` แพ็กเกจ Pip บน Linux ขึ้นอยู่กับไลบรารีที่ไม่ได้ติดตั้งมาให้โดยปริยาย และต้องติดตั้งก่อนจึงจะเรียกใช้แอปฟังก์ชันได้ แอปฟังก์ชันเป็นแบบไร้เซิร์ฟเวอร์ กล่าวคือไม่มีเซิร์ฟเวอร์ที่คุณจัดการเองได้ จึงไม่มีวิธีติดตั้งไลบรารีนี้ไว้ล่วงหน้า

วิธีดำเนินการคือปรับใช้แอปฟังก์ชันโดยใช้คอนเทนเนอร์ Docker คอนเทนเนอร์นี้จะถูกปรับใช้โดยคลาวด์ทุกครั้งที่จำเป็นต้องเริ่มอินสแตนซ์ใหม่ของแอปฟังก์ชัน (เช่น เมื่อความต้องการใช้งานเกินทรัพยากรที่มีอยู่ หรือเมื่อไม่มีการใช้งานแอปฟังก์ชันมาระยะหนึ่งและแอปถูกปิดลง).

ดูคำแนะนำในการตั้งค่าแอปฟังก์ชันและปรับใช้ผ่าน Docker ได้ที่เอกสาร [การสร้างฟังก์ชันบน Linux โดยใช้คอนเทนเนอร์แบบกำหนดเองบน Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-create-function-linux-custom-image?WT.mc_id=academic-17441-jabenn&tabs=bash%2Cazurecli&pivots=programming-language-python).

เมื่อปรับใช้แล้ว คุณสามารถปรับโค้ด Wio Terminal เพื่อเข้าถึงฟังก์ชันนี้ได้:

1. เพิ่มใบรับรอง Azure Functions ลงใน `config.h`:

    ```cpp
    const char *FUNCTIONS_CERTIFICATE =
        "-----BEGIN CERTIFICATE-----\r\n"
        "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\r\n"
        "-----END CERTIFICATE-----\r\n";
    ```

1. เปลี่ยน include ทั้งหมดของ `<WiFiClient.h>` เป็น `<WiFiClientSecure.h>`.

1. เปลี่ยนฟิลด์ `WiFiClient` ทั้งหมดให้เป็น `WiFiClientSecure`.

1. ในทุกคลาสที่มี `WiFiClientSecure` ฟิลด์ ให้เพิ่มคอนสตรักเตอร์และตั้งค่าใบรับรองในคอนสตรักเตอร์นั้น:

    ```cpp
    _client.setCACert(FUNCTIONS_CERTIFICATE);
    ```

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->