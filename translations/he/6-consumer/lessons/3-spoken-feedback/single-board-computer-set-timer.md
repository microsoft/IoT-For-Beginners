# הגדרת טיימר - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק הזה של השיעור, תפעילו את הקוד ללא השרת שלכם כדי להבין את הדיבור ולהגדיר טיימר במכשיר ה-IoT הווירטואלי או ב-Raspberry Pi שלכם, על סמך התוצאות.

## הגדרת טיימר

את הטקסט שמתקבל מקריאת המרת הדיבור לטקסט צריך לשלוח לקוד ללא השרת שלכם כדי ש-LUIS יעבד אותו ויחזיר את מספר השניות של הטיימר. אפשר להשתמש במספר השניות הזה כדי להגדיר טיימר.

אפשר להגדיר טיימרים באמצעות מחלקת ה-Python `threading.Timer` המחלקה הזו מקבלת זמן השהיה ופונקציה, ולאחר זמן ההשהיה הפונקציה מופעלת.

### משימה - שליחת הטקסט לפונקציה ללא שרת

1. פתחו את פרויקט `smart-timer` ב-VS Code, וודאו שהסביבה הווירטואלית נטענה במסוף אם אתם משתמשים במכשיר IoT וירטואלי.

1. מעל לפונקציית `process_text` הכריזו על פונקציה בשם `get_timer_time` כדי לקרוא לנקודת הקצה של REST שיצרתם:

    ```python
    def get_timer_time(text):
    ```

1. הוסיפו לפונקציה הזו את הקוד הבא כדי להגדיר את כתובת ה-URL שאליה תתבצע הקריאה:

    ```python
    url = '<URL>'
    ```

    החליפו את `<URL>` בכתובת ה-URL של נקודת הקצה של REST שבניתם בשיעור הקודם, במחשב שלכם או בענן.

1. הוסיפו את הקוד הבא כדי להגדיר את הטקסט כמאפיין שמועבר כ-JSON בקריאה:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. מתחת לזה, אחזרו את `seconds` ממטען התגובה, והחזירו 0 אם הקריאה נכשלה:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    קריאות HTTP מוצלחות מחזירות קוד מצב בטווח 200, והקוד ללא השרת שלכם מחזיר 200 אם הטקסט עובד וזוהה ככוונת הגדרת טיימר.

### משימה - הגדרת טיימר בשרשור רקע

1. הוסיפו את הוראת הייבוא הבאה בראש הקובץ כדי לייבא את ספריית ה-threading של Python:

    ```python
    import threading
    ```

1. מעל לפונקציית `process_text` הוסיפו פונקציה להקראת תגובה. לעת עתה היא רק תכתוב למסוף, אבל בהמשך השיעור היא תקריא את הטקסט.

    ```python
    def say(text):
        print(text)
    ```

1. מתחת לזה, הוסיפו פונקציה שתיקרא על ידי טיימר כדי להודיע שהטיימר הסתיים:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    הפונקציה הזו מקבלת את מספר הדקות והשניות של הטיימר ובונה משפט שאומר שהטיימר הסתיים. היא בודקת את מספר הדקות והשניות, וכוללת כל יחידת זמן רק אם יש לה ערך. לדוגמה, אם מספר הדקות הוא 0, ההודעה תכלול רק שניות. לאחר מכן המשפט הזה נשלח לפונקציית `say` הפונקציה.

1. מתחת לזה, הוסיפו את הפונקציה הבאה `create_timer` כדי ליצור טיימר:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    הפונקציה הזו מקבלת את מספר השניות הכולל של הטיימר שיועבר בפקודה, וממירה אותו לדקות ולשניות. לאחר מכן היא יוצרת ומפעילה אובייקט טיימר באמצעות מספר השניות הכולל, ומעבירה את פונקציית `announce_timer` ואת הרשימה שמכילה את מספר הדקות והשניות. כשהטיימר יסתיים, הוא יקרא לפונקציית `announce_timer` ויעביר את תוכן הרשימה כפרמטרים - כך שהפריט הראשון ברשימה יועבר כפרמטר `minutes` והפריט השני כפרמטר `seconds` .

1. בסוף פונקציית `create_timer` הוסיפו קוד לבניית הודעה שתוקרא למשתמש ותודיע שהטיימר מתחיל:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    גם כאן נכללת רק יחידת הזמן שיש לה ערך. לאחר מכן המשפט הזה נשלח לפונקציית `say` הפונקציה.

1. הוסיפו את הדברים הבאים בסוף פונקציית `process_text` כדי לקבל מהטקסט את משך הזמן של הטיימר, ולאחר מכן ליצור את הטיימר:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    הטיימר נוצר רק אם מספר השניות גדול מ-0.

1. הפעילו את האפליקציה וודאו שגם אפליקציית הפונקציות פועלת. הגדירו כמה טיימרים, והפלט יציג את הגדרת הטיימר ולאחר מכן יציג מתי הוא מסתיים:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code-timer/של pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) או בתיקיית [code-timer/של virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 תוכנית הטיימר שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->