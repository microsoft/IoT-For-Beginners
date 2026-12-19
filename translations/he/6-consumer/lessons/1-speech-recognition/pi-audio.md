# לכידת שמע - Raspberry Pi

בחלק זה של השיעור תכתבו קוד ללכידת שמע ב-Raspberry Pi שלכם. לכידת השמע תישלט באמצעות לחצן.

## חומרה

ה-Raspberry Pi זקוק ללחצן כדי לשלוט בלכידת השמע.

הלחצן שבו תשתמשו הוא לחצן Grove. זהו חיישן דיגיטלי שמפעיל או מכבה אות. ניתן להגדיר את הלחצנים האלה כך שישלחו אות גבוה כשהלחצן לחוץ ואות נמוך כשהוא אינו לחוץ, או אות נמוך כשהוא לחוץ ואות גבוה כשהוא אינו לחוץ.

אם אתם משתמשים ב-ReSpeaker 2-Mics Pi HAT כמיקרופון, אין צורך לחבר לחצן, מכיוון שכבר מותקן לחצן על הכרטיס הזה. דלגו לסעיף הבא.

### חיבור הלחצן

אפשר לחבר את הלחצן לכרטיס Grove base.

#### משימה - חיבור הלחצן

![לחצן Grove](../../../../../translated_images/he/grove-button.a70cfbb809a85636.webp)

1. חברו קצה אחד של כבל Grove לשקע שבמודול הלחצן. אפשר לחבר אותו רק בכיוון אחד.

1. כשה-Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לשקע הדיגיטלי המסומן **D5** בכרטיס Grove Base המחובר ל-Pi. זהו השקע השני משמאל, בשורת השקעים הסמוכה לפיני GPIO.

![לחצן Grove המחובר לשקע D5](../../../../../translated_images/he/pi-button.c7a1a4f55943341c.webp)

## לכידת שמע

אפשר ללכוד שמע מהמיקרופון באמצעות קוד Python.

### משימה - לכידת שמע

1. הפעילו את ה-Pi והמתינו לאתחול שלו

1. הפעילו את VS Code ישירות ב-Pi, או התחברו אליו באמצעות ההרחבה Remote SSH.

1. בחבילת PyAudio של Pip יש פונקציות להקלטת שמע ולהשמעתו. החבילה הזו תלויה בכמה ספריות שמע שצריך להתקין תחילה. הריצו את הפקודות הבאות במסוף כדי להתקין אותן:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. התקינו את חבילת PyAudio של Pip.

    ```sh
    pip3 install pyaudio
    ```

1. צרו תיקייה חדשה בשם `smart-timer` והוסיפו לתיקייה קובץ בשם `app.py` לתיקייה זו.

1. הוסיפו את הייבואים הבאים בראש הקובץ:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    פעולה זו מייבאת את המודול `pyaudio` , כמה מודולים סטנדרטיים של Python לטיפול בקובצי wave, ואת המודול `grove.factory` כדי לייבא `Factory` ליצירת מחלקה של לחצן.

1. מתחת לכך, הוסיפו קוד ליצירת לחצן Grove.

    אם אתם משתמשים ב-ReSpeaker 2-Mics Pi HAT, השתמשו בקוד הבא:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    כך נוצר לחצן ביציאה **D17**, , היציאה שאליה מחובר הלחצן שב-ReSpeaker 2-Mics Pi HAT. הלחצן הזה מוגדר לשלוח אות נמוך כשהוא לחוץ.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    כך נוצר לחצן ביציאה **D5** המוגדרת לשלוח אות גבוה כשהלחצן לחוץ.

1. מתחת לכך, צרו מופע של מחלקת PyAudio לטיפול בשמע:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. הצהירו על מספר כרטיס החומרה של המיקרופון והרמקול. זה יהיה המספר שמצאתם כשהרצתם את `arecord -l` ואת `aplay -l` מוקדם יותר בשיעור.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    החליפו את `<microphone card number>` במספר כרטיס המיקרופון שלכם.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. מתחת לכך, הצהירו על קצב הדגימה שישמש ללכידת השמע ולהשמעתו. ייתכן שתצטרכו לשנות אותו בהתאם לחומרה שבה אתם משתמשים.

    ```python
    rate = 48000 #48KHz
    ```

    אם תיתקלו בשגיאות של קצב הדגימה כשתריצו את הקוד הזה בהמשך, שנו את הערך הזה ל- `44100` או `16000`. ככל שהערך גבוה יותר, כך איכות הצליל טובה יותר.

1. מתחת לכך, צרו פונקציה חדשה בשם `capture_audio`. היא תיקרא כדי ללכוד שמע מהמיקרופון:

    ```python
    def capture_audio():
    ```

1. בתוך הפונקציה הזו, הוסיפו את הקוד הבא ללכידת השמע:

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

    הקוד הזה פותח זרם קלט שמע באמצעות אובייקט PyAudio. הזרם הזה ילכוד שמע מהמיקרופון בתדר של 16KHz, וישמור אותו במאגרי נתונים שגודלם 4096 בתים.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. הוסיפו את הקוד הבא בסוף הפונקציה הזו:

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

    הקוד הזה יוצר מאגר נתונים בינארי, וכותב אליו את כל השמע שנלכד כקובץ [WAV](https://wikipedia.org/wiki/WAV). זוהי דרך סטנדרטית לכתוב לקובץ שמע לא דחוס. לאחר מכן המאגר הזה מוחזר.

1. הוסיפו את הפונקציה הבאה `play_audio` להשמעת מאגר השמע:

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

    הפונקציה הזו פותחת זרם שמע נוסף, הפעם לפלט — להשמעת השמע. היא משתמשת באותן הגדרות כמו זרם הקלט. לאחר מכן המאגר נפתח כקובץ wave ונכתב לזרם הפלט במקטעים של 4096 בתים, וכך השמע מושמע. לאחר מכן הזרם נסגר.

1. הוסיפו את הקוד הבא מתחת לפונקציה `capture_audio` כדי ליצור לולאה שנמשכת עד ללחיצה על הלחצן. לאחר הלחיצה על הלחצן, השמע נלכד ואז מושמע.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. הריצו את הקוד. לחצו על הלחצן ודברו אל המיקרופון. שחררו את הלחצן כשתסיימו, ותוכלו לשמוע את ההקלטה.

    ייתכן שיופיעו שגיאות ALSA בעת יצירת מופע PyAudio. הן נובעות מהגדרות ה-Pi עבור התקני שמע שאינם ברשותכם. אפשר להתעלם מהשגיאות האלה.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    אם מופיעה השגיאה הבאה:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    שנו את `rate` ל-44100 או ל-16000.

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 תוכנית הקלטת השמע שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->