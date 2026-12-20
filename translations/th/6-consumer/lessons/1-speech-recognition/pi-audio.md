# บันทึกเสียง - Raspberry Pi

ในส่วนนี้ของบทเรียน คุณจะเขียนโค้ดเพื่อบันทึกเสียงบน Raspberry Pi โดยควบคุมการบันทึกเสียงด้วยปุ่ม

## ฮาร์ดแวร์

Raspberry Pi ต้องมีปุ่มสำหรับควบคุมการบันทึกเสียง

ปุ่มที่คุณจะใช้คือปุ่ม Grove ซึ่งเป็นเซ็นเซอร์ดิจิทัลที่เปิดหรือปิดสัญญาณได้ ปุ่มเหล่านี้สามารถตั้งค่าให้ส่งสัญญาณระดับสูงเมื่อกด และระดับต่ำเมื่อไม่ได้กด หรือส่งสัญญาณระดับต่ำเมื่อกด และระดับสูงเมื่อไม่ได้กดได้

หากคุณใช้ ReSpeaker 2-Mics Pi HAT เป็นไมโครโฟน ก็ไม่จำเป็นต้องเชื่อมต่อปุ่ม เพราะ HAT นี้มีปุ่มติดตั้งมาให้แล้ว ให้ข้ามไปยังส่วนถัดไป

### เชื่อมต่อปุ่ม

สามารถเชื่อมต่อปุ่มเข้ากับ Grove base hat ได้

#### งาน - เชื่อมต่อปุ่ม

![ปุ่ม Grove](../../../../../translated_images/th/grove-button.a70cfbb809a85636.webp)

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนโมดูลปุ่ม โดยจะเสียบได้เพียงด้านเดียว

1. ขณะที่ปิดเครื่อง Raspberry Pi ให้เชื่อมต่อปลายอีกด้านของสาย Grove เข้ากับช่องดิจิทัลที่มีเครื่องหมาย **D5** บน Grove Base hat ที่ติดตั้งอยู่กับ Pi ช่องนี้เป็นช่องที่สองจากซ้ายในแถวช่องเสียบที่อยู่ถัดจากขา GPIO

![ปุ่ม Grove ที่เชื่อมต่อกับช่อง D5](../../../../../translated_images/th/pi-button.c7a1a4f55943341c.webp)

## บันทึกเสียง

คุณสามารถบันทึกเสียงจากไมโครโฟนโดยใช้โค้ด Python ได้

### งาน - บันทึกเสียง

1. เปิดเครื่อง Pi แล้วรอให้เริ่มทำงาน

1. เปิด VS Code โดยตรงบน Pi หรือเชื่อมต่อผ่านส่วนขยาย Remote SSH

1. แพ็กเกจ PyAudio Pip มีฟังก์ชันสำหรับบันทึกและเล่นเสียง แพ็กเกจนี้ต้องใช้ไลบรารีเสียงบางรายการ ซึ่งจำเป็นต้องติดตั้งก่อน ให้เรียกใช้คำสั่งต่อไปนี้ในเทอร์มินัลเพื่อติดตั้งไลบรารีเหล่านี้:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. ติดตั้งแพ็กเกจ PyAudio Pip

    ```sh
    pip3 install pyaudio
    ```

1. สร้างโฟลเดอร์ใหม่ชื่อ `smart-timer` และเพิ่มไฟล์ชื่อ `app.py` ลงในโฟลเดอร์นี้

1. เพิ่มคำสั่ง import ต่อไปนี้ที่ส่วนต้นของไฟล์นี้:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    คำสั่งนี้นำเข้า `pyaudio` โมดูล พร้อมด้วยโมดูล Python มาตรฐานบางรายการสำหรับจัดการไฟล์ wave และ `grove.factory` โมดูลเพื่อนำเข้า `Factory` สำหรับสร้างคลาสปุ่ม

1. ด้านล่างนี้ ให้เพิ่มโค้ดสำหรับสร้างปุ่ม Grove

    หากคุณใช้ ReSpeaker 2-Mics Pi HAT ให้ใช้โค้ดต่อไปนี้:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    โค้ดนี้สร้างปุ่มบนพอร์ต **D17**, ซึ่งเป็นพอร์ตที่ปุ่มบน ReSpeaker 2-Mics Pi HAT เชื่อมต่ออยู่ โดยตั้งค่าปุ่มนี้ให้ส่งสัญญาณระดับต่ำเมื่อกด

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    โค้ดนี้สร้างปุ่มบนพอร์ต **D5** โดยตั้งค่าให้ส่งสัญญาณระดับสูงเมื่อกด

1. ด้านล่างนี้ ให้สร้างอินสแตนซ์ของคลาส PyAudio เพื่อจัดการเสียง:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. ประกาศหมายเลขการ์ดฮาร์ดแวร์สำหรับไมโครโฟนและลำโพง ซึ่งเป็นหมายเลขของการ์ดที่คุณพบจากการเรียกใช้ `arecord -l` และ `aplay -l` ก่อนหน้านี้ในบทเรียนนี้

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    แทนที่ `<microphone card number>` ด้วยหมายเลขการ์ดไมโครโฟนของคุณ

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. ด้านล่างนี้ ให้ประกาศอัตราการสุ่มตัวอย่างที่จะใช้สำหรับการบันทึกและเล่นเสียง คุณอาจต้องเปลี่ยนค่านี้ตามฮาร์ดแวร์ที่ใช้งาน

    ```python
    rate = 48000 #48KHz
    ```

    หากพบข้อผิดพลาดเกี่ยวกับอัตราการสุ่มตัวอย่างเมื่อเรียกใช้โค้ดนี้ในภายหลัง ให้เปลี่ยนค่านี้เป็น `44100` หรือ `16000`ค่า càngสูง คุณภาพเสียงก็ยิ่งดีขึ้น

1. ด้านล่างนี้ ให้สร้างฟังก์ชันใหม่ชื่อ `capture_audio`ฟังก์ชันนี้จะถูกเรียกใช้เพื่อบันทึกเสียงจากไมโครโฟน:

    ```python
    def capture_audio():
    ```

1. ภายในฟังก์ชันนี้ ให้เพิ่มโค้ดต่อไปนี้เพื่อบันทึกเสียง:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    โค้ดนี้เปิดสตรีมอินพุตเสียงโดยใช้วัตถุ PyAudio สตรีมนี้จะบันทึกเสียงจากไมโครโฟนที่ความถี่ 16KHz โดยเก็บเสียงไว้ในบัฟเฟอร์ขนาด 4096 ไบต์

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. เพิ่มโค้ดต่อไปนี้ที่ส่วนท้ายของฟังก์ชันนี้:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    โค้ดนี้สร้างบัฟเฟอร์ไบนารีและเขียนเสียงที่บันทึกไว้ทั้งหมดลงในไฟล์รูปแบบ [ไฟล์ WAV](https://wikipedia.org/wiki/WAV)ซึ่งเป็นวิธีมาตรฐานในการเขียนเสียงที่ไม่มีการบีบอัดลงในไฟล์ จากนั้นจะส่งคืนบัฟเฟอร์นี้

1. เพิ่มฟังก์ชัน `play_audio` ต่อไปนี้เพื่อเล่นเสียงจากบัฟเฟอร์:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    ฟังก์ชันนี้เปิดสตรีมเสียงอีกชุดหนึ่ง คราวนี้เป็นเอาต์พุตเพื่อเล่นเสียง โดยใช้การตั้งค่าเดียวกับสตรีมอินพุต จากนั้นจะเปิดบัฟเฟอร์เป็นไฟล์ wave และเขียนข้อมูลลงในสตรีมเอาต์พุตเป็นชุดละ 4096 ไบต์เพื่อเล่นเสียง แล้วจึงปิดสตรีม

1. เพิ่มโค้ดต่อไปนี้ด้านล่างฟังก์ชัน `capture_audio` เพื่อวนทำงานจนกว่าจะกดปุ่ม เมื่อกดปุ่มแล้ว ระบบจะบันทึกเสียงและเล่นเสียงนั้น

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. เรียกใช้โค้ด กดปุ่มแล้วพูดใส่ไมโครโฟน เมื่อพูดเสร็จให้ปล่อยปุ่ม แล้วคุณจะได้ยินเสียงที่บันทึกไว้

    คุณอาจพบข้อผิดพลาด ALSA เมื่อสร้างอินสแตนซ์ PyAudio ซึ่งเกิดจากการกำหนดค่าอุปกรณ์เสียงบน Pi ที่คุณไม่มี คุณสามารถละเว้นข้อผิดพลาดเหล่านี้ได้

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    หากพบข้อผิดพลาดต่อไปนี้:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ให้เปลี่ยนค่า `rate` เป็น 44100 หรือ 16000

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) โฟลเดอร์

😀 โปรแกรมบันทึกเสียงของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->