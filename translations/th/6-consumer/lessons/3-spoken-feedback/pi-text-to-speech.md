# แปลงข้อความเป็นเสียง - Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อแปลงข้อความเป็นเสียงโดยใช้บริการเสียงพูด

## แปลงข้อความเป็นเสียงโดยใช้บริการเสียงพูด

สามารถส่งข้อความไปยังบริการเสียงพูดผ่าน REST API เพื่อรับไฟล์เสียงที่เล่นบนอุปกรณ์ IoT ของคุณได้ เมื่อร้องขอเสียงพูด คุณต้องระบุเสียงที่จะใช้ เนื่องจากสามารถสร้างเสียงพูดได้จากเสียงหลายแบบ

แต่ละภาษารองรับเสียงพูดหลายแบบ และคุณสามารถส่งคำขอ REST ไปยังบริการเสียงพูดเพื่อรับรายการเสียงที่รองรับสำหรับแต่ละภาษาได้

### งาน - รับเสียงพูด

1. เปิด `smart-timer` โปรเจ็กต์ใน VS Code

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือ `say` ฟังก์ชัน เพื่อร้องขอรายการเสียงพูดสำหรับภาษา:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    โค้ดนี้กำหนดฟังก์ชันชื่อ `get_voice` ซึ่งใช้บริการเสียงพูดเพื่อรับรายการเสียงพูด จากนั้นจะค้นหาเสียงพูดรายการแรกที่ตรงกับภาษาที่กำลังใช้งาน

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### งาน - แปลงข้อความเป็นเสียงพูด

1. ด้านล่างนี้ ให้กำหนดค่าคงที่สำหรับรูปแบบเสียงที่จะดึงมาจากบริการเสียงพูด เมื่อร้องขอเสียง คุณสามารถเลือกรูปแบบได้หลายแบบ

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    รูปแบบที่ใช้ได้ขึ้นอยู่กับฮาร์ดแวร์ของคุณ หากพบ `Invalid sample rate` ข้อผิดพลาดขณะเล่นเสียง ให้เปลี่ยนเป็นค่าอื่น คุณดูรายการค่าที่รองรับได้ใน [เอกสารประกอบ REST API สำหรับการแปลงข้อความเป็นเสียงของ Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)คุณจะต้องใช้ `riff` รูปแบบเสียง และค่าที่ควรลองคือ `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` และ `riff-48khz-16bit-mono-pcm`.

1. ด้านล่างนี้ ให้ประกาศฟังก์ชันชื่อ `get_speech` ซึ่งจะแปลงข้อความเป็นเสียงพูดโดยใช้ REST API ของบริการเสียงพูด:

    ```python
    def get_speech(text):
    ```

1. ในฟังก์ชัน `get_speech` ให้กำหนด URL ที่จะเรียกและส่วนหัวที่จะส่ง:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    ส่วนนี้จะกำหนดส่วนหัวให้ใช้โทเค็นการเข้าถึงที่สร้างขึ้น กำหนดเนื้อหาเป็น SSML และระบุรูปแบบเสียงที่ต้องการ

1. ด้านล่างนี้ ให้กำหนด SSML ที่จะส่งไปยัง REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    SSML นี้กำหนดภาษาและเสียงพูดที่จะใช้ รวมถึงข้อความที่ต้องการแปลง

1. สุดท้าย เพิ่มโค้ดในฟังก์ชันนี้เพื่อส่งคำขอ REST และส่งคืนข้อมูลเสียงแบบไบนารี:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### งาน - เล่นเสียง

1. ใต้ `get_speech` ฟังก์ชัน ให้กำหนดฟังก์ชันใหม่เพื่อเล่นเสียงที่ส่งคืนจากการเรียก REST API:

    ```python
    def play_speech(speech):
    ```

1. ข้อมูล `speech` ที่ส่งให้ฟังก์ชันนี้จะเป็นข้อมูลเสียงแบบไบนารีที่ส่งคืนจาก REST API ใช้โค้ดต่อไปนี้เพื่อเปิดข้อมูลนี้เป็นไฟล์ wave และส่งให้ PyAudio เล่นเสียง:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    โค้ดนี้ใช้สตรีม PyAudio เช่นเดียวกับการบันทึกเสียง แต่ต่างกันตรงที่ตั้งค่าสตรีมนี้เป็นสตรีมเอาต์พุต จากนั้นอ่านข้อมูลจากข้อมูลเสียงแล้วส่งไปยังสตรีม

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. แทนที่เนื้อหาของ `say` ฟังก์ชันด้วยโค้ดต่อไปนี้:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    โค้ดนี้จะแปลงข้อความเป็นข้อมูลเสียงแบบไบนารี แล้วเล่นเสียงนั้น

1. เรียกใช้แอป และตรวจสอบให้แน่ใจว่าแอปฟังก์ชันกำลังทำงานอยู่ด้วย ตั้งตัวจับเวลาสักสองสามรายการ แล้วคุณจะได้ยินเสียงพูดแจ้งว่าตั้งตัวจับเวลาแล้ว จากนั้นจะมีเสียงพูดแจ้งอีกครั้งเมื่อตัวจับเวลาครบกำหนด

    หากพบ `Invalid sample rate` ข้อผิดพลาด ให้เปลี่ยน `playback_format` ตามที่อธิบายไว้ข้างต้น

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) โฟลเดอร์

😀 โปรแกรมตั้งเวลาของคุณทำงานสำเร็จ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->