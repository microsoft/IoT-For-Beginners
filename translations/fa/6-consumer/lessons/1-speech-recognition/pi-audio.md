# ضبط صدا - Raspberry Pi

در این بخش از درس، کدی می‌نویسید تا صدا را روی Raspberry Pi ضبط کنید. ضبط صدا با یک دکمه کنترل خواهد شد.

## سخت‌افزار

Raspberry Pi برای کنترل ضبط صدا به یک دکمه نیاز دارد.

دکمه‌ای که استفاده خواهید کرد، دکمهٔ Grove است. این یک حسگر دیجیتال است که سیگنال را روشن یا خاموش می‌کند. می‌توان این دکمه‌ها را طوری پیکربندی کرد که هنگام فشرده‌شدن دکمه سیگنال بالا و در غیر این صورت سیگنال پایین ارسال کنند، یا هنگام فشرده‌شدن سیگنال پایین و در غیر این صورت سیگنال بالا بفرستند.

اگر از ReSpeaker 2-Mics Pi HAT به‌عنوان میکروفون استفاده می‌کنید، نیازی به اتصال دکمه نیست، چون این HAT از قبل یک دکمه دارد. به بخش بعدی بروید.

### اتصال دکمه

دکمه را می‌توان به Grove base hat وصل کرد.

#### وظیفه - اتصال دکمه

![یک دکمهٔ Grove](../../../../../translated_images/fa/grove-button.a70cfbb809a85636.webp)

1. یک سر کابل Grove را به سوکت روی ماژول دکمه وصل کنید. کابل فقط از یک جهت وارد می‌شود.

1. درحالی‌که Raspberry Pi خاموش است، سر دیگر کابل Grove را به سوکت دیجیتالِ علامت‌گذاری‌شده با **D5** روی Grove Base hat متصل به Pi وصل کنید. این سوکت، در ردیف سوکت‌های کنار پایه‌های GPIO، دومین سوکت از سمت چپ است.

![دکمهٔ Grove متصل به سوکت D5](../../../../../translated_images/fa/pi-button.c7a1a4f55943341c.webp)

## ضبط صدا

می‌توانید با استفاده از کد Python صدا را از میکروفون ضبط کنید.

### وظیفه - ضبط صدا

1. Pi را روشن کنید و منتظر بمانید تا راه‌اندازی شود

1. VS Code را مستقیماً روی Pi اجرا کنید یا از طریق افزونهٔ Remote SSH متصل شوید.

1. بستهٔ PyAudio در Pip توابعی برای ضبط و پخش صدا دارد. این بسته به چند کتابخانهٔ صوتی وابسته است که باید ابتدا نصب شوند. برای نصب آن‌ها، فرمان‌های زیر را در ترمینال اجرا کنید:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. بستهٔ PyAudio را با Pip نصب کنید.

    ```sh
    pip3 install pyaudio
    ```

1. یک پوشهٔ جدید با نام `smart-timer` ایجاد کنید و فایلی با نام `app.py` در این پوشه اضافه کنید.

1. importهای زیر را در ابتدای این فایل اضافه کنید:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    این دستور `pyaudio` ماژول، چند ماژول استاندارد Python برای کار با فایل‌های wave و ماژول `grove.factory` را برای واردکردن یک `Factory` و ایجاد یک کلاس دکمه وارد می‌کند.

1. در زیر این بخش، کدی برای ایجاد یک دکمهٔ Grove اضافه کنید.

    اگر از ReSpeaker 2-Mics Pi HAT استفاده می‌کنید، از کد زیر استفاده کنید:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    این کد دکمه‌ای روی درگاه **D17**, ایجاد می‌کند؛ درگاهی که دکمهٔ ReSpeaker 2-Mics Pi HAT به آن متصل است. این دکمه طوری تنظیم شده است که هنگام فشرده‌شدن سیگنال پایین بفرستد.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    این کد دکمه‌ای روی درگاه **D5** ایجاد می‌کند که طوری تنظیم شده است تا هنگام فشرده‌شدن سیگنال بالا بفرستد.

1. در زیر این بخش، یک نمونه از کلاس PyAudio برای مدیریت صدا ایجاد کنید:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. شمارهٔ کارت سخت‌افزاری میکروفون و بلندگو را تعریف کنید. این شماره همان شمارهٔ کارتی است که با اجرای `arecord -l` و `aplay -l` در بخش قبلی این درس پیدا کردید.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    جایگزین کنید `<microphone card number>` با شمارهٔ کارت میکروفون خود.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. در زیر این بخش، نرخ نمونه‌برداری مورد استفاده برای ضبط و پخش صدا را تعریف کنید. بسته به سخت‌افزاری که استفاده می‌کنید، ممکن است لازم باشد آن را تغییر دهید.

    ```python
    rate = 48000 #48KHz
    ```

    اگر هنگام اجرای این کد در ادامه با خطای نرخ نمونه‌برداری روبه‌رو شدید، این مقدار را به `44100` یا `16000`تغییر دهید. هرچه این مقدار بیشتر باشد، کیفیت صدا بهتر خواهد بود.

1. در زیر این بخش، تابع جدیدی با نام `capture_audio`ایجاد کنید. این تابع برای ضبط صدا از میکروفون فراخوانی می‌شود:

    ```python
    def capture_audio():
    ```

1. برای ضبط صدا، کد زیر را داخل این تابع اضافه کنید:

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

    این کد با استفاده از شیء PyAudio یک جریان ورودی صوتی باز می‌کند. این جریان صدا را با نرخ 16KHz از میکروفون ضبط می‌کند و آن را در بافرهایی با اندازهٔ 4096 بایت می‌ریزد.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. کد زیر را به انتهای این تابع اضافه کنید:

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

    این کد یک بافر دودویی ایجاد می‌کند و تمام صدای ضبط‌شده را به‌صورت یک فایل [WAV](https://wikipedia.org/wiki/WAV)در آن می‌نویسد. این روش استانداردی برای نوشتن صدای غیرفشرده در فایل است. سپس این بافر برگردانده می‌شود.

1. تابع زیر را اضافه کنید `play_audio` تا بافر صوتی را پخش کند:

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

    این تابع جریان صوتی دیگری را باز می‌کند؛ این بار برای خروجی و پخش صدا. از همان تنظیمات جریان ورودی استفاده می‌کند. سپس بافر به‌صورت فایل wave باز می‌شود و در قطعه‌های 4096 بایتی در جریان خروجی نوشته می‌شود تا صدا پخش شود. سپس جریان بسته می‌شود.

1. کد زیر را در ادامهٔ تابع `capture_audio` اضافه کنید تا اجرا ادامه یابد تا دکمه فشرده شود. پس از فشردن دکمه، صدا ضبط و سپس پخش می‌شود.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. کد را اجرا کنید. دکمه را فشار دهید و در میکروفون صحبت کنید. وقتی کارتان تمام شد، دکمه را رها کنید تا صدای ضبط‌شده را بشنوید.

    هنگام ایجاد نمونهٔ PyAudio ممکن است با چند خطای ALSA روبه‌رو شوید. این خطاها به پیکربندی دستگاه‌های صوتی روی Pi مربوط می‌شوند؛ دستگاه‌هایی که در اختیار ندارید. می‌توانید این خطاها را نادیده بگیرید.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    اگر با خطای زیر روبه‌رو شدید:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    آن‌گاه مقدار `rate` را به 44100 یا 16000 تغییر دهید.

> 💁 می‌توانید این کد را در پوشهٔ [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) پیدا کنید.

😀 برنامهٔ ضبط صدای شما با موفقیت اجرا شد!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->