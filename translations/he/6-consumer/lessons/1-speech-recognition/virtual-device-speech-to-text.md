# דיבור לטקסט – מכשיר IoT וירטואלי

בחלק זה של השיעור תכתבו קוד שימיר לטקסט דיבור שנקלט מהמיקרופון שלכם באמצעות שירות הדיבור.

## המרת דיבור לטקסט

ב-Windows, ב-Linux וב-macOS, אפשר להשתמש ב-SDK של שירותי הדיבור ל-Python כדי להאזין למיקרופון ולהמיר לטקסט כל דיבור שמזוהה. השירות יאזין ברציפות, יזהה את רמות השמע וישלח את הדיבור להמרה לטקסט כאשר רמת השמע יורדת, למשל בסוף מקטע של דיבור.

### משימה – המרת דיבור לטקסט

1. צרו במחשב שלכם אפליקציית Python חדשה בתיקייה בשם `smart-timer` עם קובץ יחיד בשם `app.py` וסביבה וירטואלית של Python.

1. התקינו את חבילת Pip של שירותי הדיבור. הקפידו להתקין אותה ממסוף שבו הסביבה הווירטואלית מופעלת.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ אם מתקבלת השגיאה הבאה:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > יהיה עליכם לעדכן את Pip. עשו זאת באמצעות הפקודה הבאה, ולאחר מכן נסו להתקין את החבילה שוב
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. הוסיפו את פקודות הייבוא הבאות לקובץ `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    פעולה זו מייבאת מחלקות המשמשות לזיהוי דיבור.

1. הוסיפו את הקוד הבא כדי להגדיר תצורה:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    החליפו את `<key>` במפתח ה-API של שירות הדיבור שלכם. החליפו את `<location>` במיקום שבחרתם בעת יצירת משאב שירות הדיבור.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. הוסיפו את הקוד הבא כדי ליצור מזהה דיבור:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. מזהה הדיבור פועל בתהליך רקע, מאזין לשמע וממיר לטקסט כל דיבור שנקלט בו. תוכלו לקבל את הטקסט באמצעות פונקציית callback — פונקציה שתגדירו ותעבירו למזהה. בכל פעם שמזוהה דיבור, פונקציית ה-callback נקראת. הוסיפו את הקוד הבא כדי להגדיר פונקציית callback ולהעביר אותה למזהה, וכן כדי להגדיר פונקציה שמעבדת את הטקסט וכותבת אותו למסוף:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. מזהה הדיבור מתחיל להאזין רק כאשר מפעילים אותו במפורש. הוסיפו את הקוד הבא כדי להתחיל בזיהוי. הוא פועל ברקע, ולכן האפליקציה שלכם תצטרך גם לולאה אינסופית עם השהיה כדי להשאיר אותה פעילה.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. הריצו את האפליקציה. דברו אל המיקרופון שלכם, והטקסט שהומר מהשמע יוצג במסוף.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    נסו סוגים שונים של משפטים, וגם משפטים שבהם מילים נשמעות זהות אך יש להן משמעויות שונות. לדוגמה, אם אתם מדברים באנגלית, אמרו 'I want to buy two bananas and an apple too', ושימו לב שהמערכת תבחר ב-to, ב-two וב-too המתאימות לפי ההקשר, ולא רק לפי הצליל שלהן.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 תוכנית המרת הדיבור לטקסט שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->