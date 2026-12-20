# צילום תמונה - Raspberry Pi

בחלק זה של השיעור תוסיפו חיישן מצלמה ל-Raspberry Pi שלכם ותקראו ממנו תמונות.

## חומרה

ה-Raspberry Pi זקוק למצלמה.

המצלמה שבה תשתמשו היא [Raspberry Pi Camera Module](https://www.raspberrypi.org/products/camera-module-v2/). מצלמה זו מיועדת לעבודה עם ה-Raspberry Pi ומתחברת באמצעות מחבר ייעודי בלוח ה-Pi.

> 💁 מצלמה זו משתמשת ב- [Camera Serial Interface, פרוטוקול של Mobile Industry Processor Interface Alliance](https://wikipedia.org/wiki/Camera_Serial_Interface), המוכר בשם MIPI-CSI. זהו פרוטוקול ייעודי להעברת תמונות

## חיבור המצלמה

אפשר לחבר את המצלמה ל-Raspberry Pi באמצעות כבל סרט.

### משימה - חיבור המצלמה

![מצלמת Raspberry Pi](../../../../../translated_images/he/pi-camera-module.4278753c31bd6e75.webp)

1. כבו את ה-Pi.

1. חברו למצלמה את כבל הסרט המצורף אליה. לשם כך, משכו בעדינות את תפס הפלסטיק השחור שבמחזיק, כך שייצא מעט, ואז החליקו את הכבל לתוך השקע כשהצד הכחול פונה הרחק מהעדשה ורצועות פיני המתכת פונות אל העדשה. לאחר שהכבל נכנס עד הסוף, החזירו את תפס הפלסטיק השחור למקומו.

    תוכלו למצוא הנפשה שמראה כיצד לפתוח את התפס ולהכניס את הכבל בתיעוד [תחילת העבודה עם מודול המצלמה של Raspberry Pi](https://projects.raspberrypi.org/en/projects/getting-started-with-picamera/2).

    ![כבל הסרט מוכנס למודול המצלמה](../../../../../translated_images/he/pi-camera-ribbon-cable.0bf82acd251611c2.webp)

1. הסירו את Grove Base Hat מה-Pi.

1. העבירו את כבל הסרט דרך חריץ המצלמה ב-Grove Base Hat. ודאו שהצד הכחול של הכבל פונה אל היציאות האנלוגיות המסומנות **A0**, **A1** וכו׳.

    ![כבל הסרט עובר דרך Grove Base Hat](../../../../../translated_images/he/grove-base-hat-ribbon-cable.501fed202fcf73b1.webp)

1. הכניסו את כבל הסרט ליציאת המצלמה ב-Pi. שוב, הרימו את תפס הפלסטיק השחור, הכניסו את הכבל ואז דחפו את התפס בחזרה למקומו. הצד הכחול של הכבל צריך לפנות אל יציאות ה-USB וה-Ethernet.

    ![כבל הסרט מחובר לשקע המצלמה ב-Pi](../../../../../translated_images/he/pi-camera-socket-ribbon-cable.a18309920b118009.webp)

1. החזירו את Grove Base Hat למקומו

## תכנות המצלמה

כעת אפשר לתכנת את ה-Raspberry Pi לשימוש במצלמה באמצעות ספריית Python בשם [PiCamera](https://pypi.org/project/picamera/) .

### משימה - הפעלת מצב המצלמה מדור קודם

למרבה הצער, עם השקת Raspberry Pi OS Bullseye, תוכנת המצלמה שהגיעה עם מערכת ההפעלה השתנתה, ולכן PiCamera כבר אינה פועלת כברירת מחדל. מפתחים תחליף בשם PiCamera2, אך הוא עדיין אינו מוכן לשימוש.

לעת עתה, תוכלו להגדיר את ה-Pi למצב מצלמה מדור קודם כדי לאפשר ל-PiCamera לפעול. גם שקע המצלמה מושבת כברירת מחדל, אך הפעלת תוכנת המצלמה מדור קודם מפעילה את השקע באופן אוטומטי.

1. הפעילו את ה-Pi והמתינו לאתחול שלו

1. הפעילו את VS Code ישירות ב-Pi או התחברו באמצעות ההרחבה Remote SSH.

1. הריצו את הפקודות הבאות במסוף:

    ```sh
    sudo raspi-config nonint do_legacy 0
    sudo reboot
    ```

    פעולה זו תשנה הגדרה כדי להפעיל את תוכנת המצלמה מדור קודם, ולאחר מכן תאתחל את ה-Pi כדי שההגדרה תיכנס לתוקף.

1. המתינו לאתחול מחדש של ה-Pi, ואז הפעילו שוב את VS Code.

### משימה - תכנות המצלמה

תכנתו את ההתקן.

1. במסוף, צרו תיקייה חדשה ב- `pi` בתיקיית הבית של המשתמש בשם `fruit-quality-detector`. צרו בתיקייה זו קובץ בשם `app.py`.

1. פתחו את התיקייה הזו ב-VS Code

1. כדי לעבוד עם המצלמה, תוכלו להשתמש בספריית Python PiCamera. התקינו את חבילת Pip שלה באמצעות הפקודה הבאה:

    ```sh
    pip3 install picamera
    ```

1. הוסיפו את הקוד הבא לקובץ ה- `app.py` שלכם:

    ```python
    import io
    import time
    from picamera import PiCamera
    ```

    קוד זה מייבא כמה ספריות נחוצות, ובהן ספריית `PiCamera` .

1. הוסיפו את הקוד הבא אחריו כדי לאתחל את המצלמה:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    
    time.sleep(2)
    ```

    קוד זה יוצר אובייקט PiCamera ומגדיר את הרזולוציה ל-640x480. אף שנתמכות רזולוציות גבוהות יותר (עד 3280x2464), מסווג התמונות פועל עם תמונות קטנות בהרבה (227x227) ולכן אין צורך לצלם ולשלוח תמונות גדולות יותר.

    The `camera.rotation = 0` line sets the rotation of the image. The ribbon cable comes into the bottom of the camera, but if your camera was rotated to allow it to point easier at the item you want to classify, then you can change this line to the number of degrees of rotation.

    ![The camera hanging down over a drink can](../../../../../translated_images/he/pi-camera-upside-down.5376961ba3145988.webp)

    For example, if you suspend the ribbon cable over something so that it is at the top of the camera, then set the rotation to be 180:

    ```python
    camera.rotation = 180
    ```

    לוקח למצלמה כמה שניות להתחיל לפעול, ולכן `time.sleep(2)`

1. הוסיפו את הקוד הבא אחריו כדי ללכוד את התמונה כנתונים בינאריים:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    קוד זה יוצר אובייקט `BytesIO` לאחסון נתונים בינאריים. התמונה נקראת מהמצלמה כקובץ JPEG ומאוחסנת באובייקט זה. לאובייקט יש מציין מיקום שמאפשר לדעת היכן הוא נמצא בתוך הנתונים, כך שאפשר לכתוב נתונים נוספים בסוף לפי הצורך. לכן, השורה `image.seek(0)` מחזירה את המיקום להתחלה כדי שאפשר יהיה לקרוא את כל הנתונים בהמשך.

1. הוסיפו מתחת לכך את הקוד הבא כדי לשמור את התמונה בקובץ:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    קוד זה פותח קובץ בשם `image.jpg` לכתיבה, ואז קורא את כל הנתונים מתוך אובייקט ה- `BytesIO` וכותב אותם לקובץ.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. כוונו את המצלמה אל משהו והריצו את הקוד הזה.

1. תצולם תמונה והיא תישמר בשם `image.jpg` בתיקייה הנוכחית. הקובץ יופיע בסייר של VS Code. בחרו את הקובץ כדי לצפות בתמונה. אם צריך לסובב אותה, עדכנו לפי הצורך את השורה `camera.rotation = 0` וצלמו תמונה נוספת.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-camera/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/pi) .

😀 תוכנית המצלמה שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->