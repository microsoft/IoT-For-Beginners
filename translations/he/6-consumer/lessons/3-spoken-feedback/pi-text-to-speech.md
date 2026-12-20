# המרת טקסט לדיבור - Raspberry Pi

בחלק הזה של השיעור תכתבו קוד להמרת טקסט לדיבור באמצעות שירות הדיבור.

## המרת טקסט לדיבור באמצעות שירות הדיבור

אפשר לשלוח את הטקסט לשירות הדיבור באמצעות REST API כדי לקבל קובץ שמע שאפשר להשמיע במכשיר ה-IoT שלכם. כשמבקשים יצירת דיבור, צריך לציין באיזה קול להשתמש, מכיוון שאפשר ליצור דיבור במגוון קולות.

כל שפה תומכת במגוון קולות, ואפשר לשלוח בקשת REST לשירות הדיבור כדי לקבל את רשימת הקולות הנתמכים בכל שפה.

### משימה - קבלת קול

1. פתחו את הפרויקט `smart-timer` ב-VS Code.

1. הוסיפו את הקוד הבא מעל הפונקציה `say` כדי לבקש את רשימת הקולות לשפה:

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

    הקוד הזה מגדיר פונקציה בשם `get_voice` שמשתמשת בשירות הדיבור כדי לקבל רשימת קולות. לאחר מכן היא מוצאת את הקול הראשון שתואם לשפה שבה נעשה שימוש.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### משימה - המרת טקסט לדיבור

1. מתחת לכך, הגדירו קבוע עבור פורמט השמע שיתקבל משירותי הדיבור. כשמבקשים שמע, אפשר לבחור מתוך מגוון פורמטים.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    הפורמט שבו אפשר להשתמש תלוי בחומרה שלכם. אם מתקבלות `Invalid sample rate` שגיאות בעת השמעת השמע, שנו אותו לערך אחר. תוכלו למצוא את רשימת הערכים הנתמכים ב [בתיעוד של Text to speech REST API ב-Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). תצטרכו להשתמש בפורמט `riff` שמע מסוג format, והערכים שכדאי לנסות הם `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ו- `riff-48khz-16bit-mono-pcm`.

1. מתחת לכך, הצהירו על פונקציה בשם `get_speech` שתמיר טקסט לדיבור באמצעות REST API של שירות הדיבור:

    ```python
    def get_speech(text):
    ```

1. בפונקציה `get_speech` הגדירו את כתובת ה-URL שאליה יש לשלוח את הבקשה ואת הכותרות להעברה:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    הכותרות האלה מגדירות שימוש באסימון גישה שנוצר, הגדרת התוכן כ-SSML והגדרת פורמט השמע הנדרש.

1. מתחת לכך, הגדירו את ה-SSML שיש לשלוח ל-REST API:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    ה-SSML הזה מגדיר את השפה ואת הקול לשימוש, וכן את הטקסט להמרה.

1. לבסוף, הוסיפו לפונקציה קוד שישלח את בקשת ה-REST ויחזיר את נתוני השמע הבינאריים:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### משימה - השמעת השמע

1. מתחת לפונקציה `get_speech` הגדירו פונקציה חדשה להשמעת השמע שמוחזר מקריאת REST API:

    ```python
    def play_speech(speech):
    ```

1. הנתון `speech` שיועבר לפונקציה הזאת יהיה נתוני השמע הבינאריים שהוחזרו מ-REST API. השתמשו בקוד הבא כדי לפתוח אותם כקובץ wave ולהעביר אותם ל-PyAudio להשמעת השמע:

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

    הקוד הזה משתמש בזרם PyAudio, בדומה ללכידת שמע. ההבדל הוא שכאן הזרם מוגדר כזרם פלט, והנתונים נקראים מנתוני השמע ונשלחים לזרם.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. החליפו את התוכן של הפונקציה `say` בקוד הבא:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    הקוד הזה ממיר את הטקסט לנתוני שמע בינאריים ומשמיע את השמע.

1. הריצו את האפליקציה וודאו שגם אפליקציית הפונקציות פועלת. הגדירו כמה טיימרים, ותשמעו תגובה קולית שמודיעה שהטיימר הוגדר, ולאחר מכן תגובה קולית נוספת כשהטיימר מסתיים.

    אם מתקבלות שגיאות `Invalid sample rate` שגיאות, שנו את `playback_format` כפי שתואר לעיל.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 תוכנית הטיימר שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->