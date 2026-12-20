# آڈیو ریکارڈ کریں - Raspberry Pi

اس سبق کے اس حصے میں، آپ اپنے Raspberry Pi پر آڈیو ریکارڈ کرنے کے لیے کوڈ لکھیں گے۔ آڈیو ریکارڈنگ کو ایک بٹن سے کنٹرول کیا جائے گا۔

## ہارڈویئر

آڈیو ریکارڈنگ کو کنٹرول کرنے کے لیے Raspberry Pi کو ایک بٹن درکار ہے۔

آپ Grove بٹن استعمال کریں گے۔ یہ ایک ڈیجیٹل سینسر ہے جو سگنل کو آن یا آف کرتا ہے۔ ان بٹنوں کو اس طرح ترتیب دیا جا سکتا ہے کہ بٹن دبانے پر ہائی سگنل اور نہ دبانے پر لو سگنل بھیجیں، یا دبانے پر لو سگنل اور نہ دبانے پر ہائی سگنل بھیجیں۔

اگر آپ مائیکروفون کے طور پر ReSpeaker 2-Mics Pi HAT استعمال کر رہے ہیں، تو بٹن جوڑنے کی ضرورت نہیں، کیونکہ اس HAT میں پہلے ہی ایک بٹن موجود ہے۔ اگلے حصے پر جائیں۔

### بٹن جوڑیں

بٹن کو Grove بیس HAT سے جوڑا جا سکتا ہے۔

#### کام - بٹن جوڑیں

![ایک Grove بٹن](../../../../../translated_images/ur/grove-button.a70cfbb809a85636.webp)

1. Grove کیبل کا ایک سرا بٹن ماڈیول کے ساکٹ میں لگائیں۔ یہ صرف ایک ہی سمت میں لگے گی۔

1. Raspberry Pi کو بند حالت میں رکھتے ہوئے، Grove کیبل کا دوسرا سرا اس ڈیجیٹل ساکٹ سے جوڑیں جس پر یہ نشان درج ہے **D5** Pi سے منسلک Grove Base HAT پر۔ GPIO پنوں کے ساتھ والی ساکٹوں کی قطار میں یہ ساکٹ بائیں طرف سے دوسری ہے۔

![Grove بٹن ساکٹ D5 سے منسلک ہے](../../../../../translated_images/ur/pi-button.c7a1a4f55943341c.webp)

## آڈیو ریکارڈ کریں

آپ Python کوڈ کے ذریعے مائیکروفون سے آڈیو ریکارڈ کر سکتے ہیں۔

### کام - آڈیو ریکارڈ کریں

1. Pi کو آن کریں اور اس کے بوٹ ہونے کا انتظار کریں

1. VS Code کھولیں، یا تو براہِ راست Pi پر، یا Remote SSH ایکسٹینشن کے ذریعے جڑ کر۔

1. PyAudio Pip پیکیج میں آڈیو ریکارڈ کرنے اور چلانے کے فنکشنز موجود ہیں۔ یہ پیکیج کچھ آڈیو لائبریریوں پر منحصر ہے، جنہیں پہلے انسٹال کرنا ضروری ہے۔ انہیں انسٹال کرنے کے لیے ٹرمینل میں درج ذیل کمانڈز چلائیں:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip پیکیج انسٹال کریں۔

    ```sh
    pip3 install pyaudio
    ```

1. ایک نیا فولڈر بنائیں جس کا نام ہو `smart-timer` اور اس فولڈر میں اس نام کی ایک فائل شامل کریں `app.py` ۔

1. اس فائل کے شروع میں درج ذیل imports شامل کریں:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    یہ `pyaudio` ماڈیول، wave فائلوں کو سنبھالنے کے لیے Python کے کچھ معیاری ماڈیولز، اور `grove.factory` ماڈیول کو درآمد کرتا ہے تاکہ ایک `Factory` بٹن کلاس بنائی جا سکے۔

1. اس کے نیچے، Grove بٹن بنانے کے لیے کوڈ شامل کریں۔

    اگر آپ ReSpeaker 2-Mics Pi HAT استعمال کر رہے ہیں، تو درج ذیل کوڈ استعمال کریں:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    یہ پورٹ **D17**, پر ایک بٹن بناتا ہے؛ ReSpeaker 2-Mics Pi HAT کا بٹن اسی پورٹ سے منسلک ہوتا ہے۔ اس بٹن کو دبانے پر لو سگنل بھیجنے کے لیے ترتیب دیا گیا ہے۔

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    یہ پورٹ **D5** پر ایک بٹن بناتا ہے، جسے دبانے پر ہائی سگنل بھیجنے کے لیے ترتیب دیا گیا ہے۔

1. اس کے نیچے، آڈیو سنبھالنے کے لیے PyAudio کلاس کا ایک انسٹنس بنائیں:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. مائیکروفون اور اسپیکر کے ہارڈویئر کارڈ نمبر متعین کریں۔ یہ وہ نمبر ہوگا جو آپ نے اس سبق میں پہلے `arecord -l` اور `aplay -l` چلا کر معلوم کیا تھا۔

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    اسے `<microphone card number>` اپنے مائیکروفون کارڈ کے نمبر سے بدلیں۔

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. اس کے نیچے، آڈیو ریکارڈنگ اور پلے بیک کے لیے استعمال ہونے والی سیمپل ریٹ متعین کریں۔ آپ کے استعمال کردہ ہارڈویئر کے مطابق اسے تبدیل کرنے کی ضرورت پڑ سکتی ہے۔

    ```python
    rate = 48000 #48KHz
    ```

    اگر بعد میں یہ کوڈ چلاتے ہوئے سیمپل ریٹ کی خرابیوں کا سامنا ہو، تو اس قدر کو `44100` یا `16000`پر تبدیل کریں۔ قدر جتنی زیادہ ہوگی، آواز کا معیار اتنا ہی بہتر ہوگا۔

1. اس کے نیچے، ایک نیا فنکشن بنائیں جس کا نام ہو `capture_audio`۔ اسے مائیکروفون سے آڈیو ریکارڈ کرنے کے لیے بلایا جائے گا:

    ```python
    def capture_audio():
    ```

1. آڈیو ریکارڈ کرنے کے لیے اس فنکشن کے اندر درج ذیل شامل کریں:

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

    یہ کوڈ PyAudio آبجیکٹ کے ذریعے آڈیو اِن پٹ اسٹریم کھولتا ہے۔ یہ اسٹریم مائیکروفون سے 16KHz پر آڈیو ریکارڈ کرے گی، اور اسے 4096 بائٹ سائز کے بفرز میں محفوظ کرے گی۔

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. اس فنکشن کے آخر میں درج ذیل شامل کریں:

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

    یہ کوڈ ایک بائنری بفر بناتا ہے اور ریکارڈ شدہ تمام آڈیو اس میں بطور [WAV فائل](https://wikipedia.org/wiki/WAV)لکھتا ہے۔ غیر کمپریسڈ آڈیو کو فائل میں لکھنے کا یہ ایک معیاری طریقہ ہے۔ پھر یہ بفر واپس کیا جاتا ہے۔

1. درج ذیل `play_audio` فنکشن آڈیو بفر چلانے کے لیے شامل کریں:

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

    یہ فنکشن ایک اور آڈیو اسٹریم کھولتا ہے، اس بار آؤٹ پٹ کے لیے، تاکہ آڈیو چلائی جا سکے۔ یہ اِن پٹ اسٹریم جیسی ہی ترتیبات استعمال کرتا ہے۔ پھر بفر کو wave فائل کے طور پر کھولا جاتا ہے اور 4096 بائٹ کے حصوں میں آؤٹ پٹ اسٹریم پر لکھا جاتا ہے، جس سے آڈیو چلتی ہے۔ اس کے بعد اسٹریم بند ہو جاتی ہے۔

1. درج ذیل کوڈ `capture_audio` فنکشن کے نیچے شامل کریں تاکہ بٹن دبائے جانے تک چکر چلتا رہے۔ بٹن دبانے پر آڈیو ریکارڈ کی جائے گی، پھر چلائی جائے گی۔

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. کوڈ چلائیں۔ بٹن دبائیں اور مائیکروفون میں بولیں۔ جب آپ فارغ ہو جائیں تو بٹن چھوڑ دیں، اور آپ کو اپنی ریکارڈنگ سنائی دے گی۔

    PyAudio انسٹنس بناتے وقت آپ کو کچھ ALSA کی خرابیاں نظر آ سکتی ہیں۔ یہ Pi پر ان آڈیو آلات کی ترتیب کی وجہ سے ہوتا ہے جو آپ کے پاس موجود نہیں ہیں۔ آپ ان خرابیوں کو نظرانداز کر سکتے ہیں۔

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    اگر آپ کو درج ذیل خرابی ملے:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    تو `rate` کو 44100 یا 16000 میں سے کسی ایک پر تبدیل کریں۔

> 💁 آپ یہ کوڈ یہاں تلاش کر سکتے ہیں: [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) فولڈر۔

😀 آپ کا آڈیو ریکارڈنگ پروگرام کامیاب رہا!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->