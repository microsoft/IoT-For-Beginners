# דיבור לטקסט - Raspberry Pi

בחלק זה של השיעור תכתבו קוד שימיר את הדיבור שבהקלטת השמע לטקסט באמצעות שירות הדיבור.

## שליחת השמע לשירות הדיבור

אפשר לשלוח את השמע לשירות הדיבור באמצעות REST API. כדי להשתמש בשירות הדיבור, תחילה עליכם לבקש אסימון גישה, ולאחר מכן להשתמש בו כדי לגשת ל-REST API. תוקפם של אסימוני הגישה האלה פג לאחר 10 דקות, ולכן הקוד שלכם צריך לבקש אותם באופן קבוע כדי להבטיח שהם תמיד מעודכנים.

### משימה - קבלת אסימון גישה

1. פתח את `smart-timer` הפרויקט ב-Pi.

1. הסר את `play_audio` הפונקציה. אין בה עוד צורך, מכיוון שאינכם רוצים שטיימר חכם יחזור על הדברים שאמרתם.

1. הוסף את הייבוא הבא לראש קובץ ה `app.py` קובץ:

    ```python
    import requests
    ```

1. הוסף את הקוד הבא מעל ל `while True` לולאה כדי להגדיר כמה הגדרות עבור שירות הדיבור:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    החלף את `<key>` במפתח ה-API של משאב שירות הדיבור שלך. החלף את `<location>` במיקום שבו השתמשת כשיצרת את משאב שירות הדיבור.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. מתחת לכך, הוסף את הפונקציה הבאה לקבלת אסימון גישה:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    הפעולה הזאת קוראת לנקודת קצה שמנפיקה אסימונים, ומעבירה את מפתח ה-API ככותרת. הקריאה מחזירה אסימון גישה שאפשר להשתמש בו כדי לקרוא לשירותי הדיבור.

1. מתחת לכך, הגדירו פונקציה להמרת הדיבור שבהקלטת השמע לטקסט באמצעות REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. בתוך הפונקציה הזאת, הגדירו את כתובת ה-URL ואת הכותרות של REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    הפעולה הזאת בונה כתובת URL באמצעות המיקום של משאב שירותי הדיבור. לאחר מכן היא ממלאת את הכותרות באסימון הגישה מהפונקציה `get_access_token` וכן בקצב הדגימה ששימש להקלטת השמע. לבסוף, היא מגדירה כמה פרמטרים שיועברו עם כתובת ה-URL, ובהם השפה שבה נאמרו הדברים.

1. מתחת לכך, הוסיפו את הקוד הבא כדי לקרוא ל-REST API ולקבל את הטקסט בחזרה:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    הפעולה הזאת קוראת לכתובת ה-URL ומפענחת את ערך ה-JSON שמתקבל בתשובה. הערך `RecognitionStatus` בתשובה מציין אם הקריאה הצליחה לחלץ דיבור ולהמירו לטקסט, ואם הערך הזה הוא `Success` אז הפונקציה מחזירה את הטקסט, אחרת מוחזרת מחרוזת ריקה.

1. מעל ל `while True:` לולאה, הגדירו פונקציה לעיבוד הטקסט שמוחזר משירות המרת הדיבור לטקסט. לעת עתה, הפונקציה הזאת רק תדפיס את הטקסט למסוף.

    ```python
    def process_text(text):
        print(text)
    ```

1. לבסוף, החליפו את הקריאה ל `play_audio` בלולאת `while True` בקריאה לפונקציה `convert_speech_to_text` והעבירו את הטקסט לפונקציה `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. הריצו את הקוד. לחצו על הלחצן ודברו אל המיקרופון. שחררו את הלחצן כשתסיימו, והשמע יומר לטקסט שיודפס למסוף.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    נסו משפטים מסוגים שונים, וגם משפטים שבהם מילים נשמעות זהות אך משמעותן שונה. לדוגמה, אם אתם מדברים באנגלית, אמרו 'I want to buy two bananas and an apple too', ושימו לב כיצד המערכת בוחרת את המילים to, two ו-too הנכונות לפי ההקשר, ולא רק לפי הצליל שלהן.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 תוכנית המרת הדיבור לטקסט שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->