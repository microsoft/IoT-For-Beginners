# צילום תמונה - חומרת IoT וירטואלית

בחלק זה של השיעור תוסיפו חיישן מצלמה למכשיר ה-IoT הווירטואלי שלכם ותקראו ממנו תמונות.

## חומרה

מכשיר ה-IoT הווירטואלי ישתמש במצלמה מדומה שתשלח תמונות מקבצים או ממצלמת האינטרנט שלכם.

### הוספת המצלמה ל-CounterFit

כדי להשתמש במצלמה וירטואלית, עליכם להוסיף אחת לאפליקציית CounterFit.

#### משימה - הוספת המצלמה ל-CounterFit

הוסיפו את המצלמה לאפליקציית CounterFit.

1. צרו במחשב אפליקציית Python חדשה בתיקייה בשם `fruit-quality-detector` עם קובץ יחיד בשם `app.py` וסביבת Python וירטואלית, והוסיפו את חבילות ה-pip של CounterFit.

    > ⚠️ אם צריך, תוכלו לעיין ב [ההוראות ליצירה ולהגדרה של פרויקט Python של CounterFit בשיעור 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. התקינו חבילת Pip נוספת כדי להתקין shim של CounterFit שיכול לתקשר עם חיישני מצלמה באמצעות הדמיה של חלקים מהחבילה [של Picamera](https://pypi.org/project/picamera/). הקפידו להתקין אותה ממסוף כאשר הסביבה הווירטואלית מופעלת.

    ```sh
    pip install counterfit-shims-picamera
    ```

1. ודאו שאפליקציית האינטרנט של CounterFit פועלת

1. צרו מצלמה:

    1. בתיבה *יצירת חיישן* בחלונית *חיישנים* פתחו את הרשימה הנפתחת של התיבה *סוג חיישן* ובחרו *מצלמה*.

    1. הגדירו את *השם* בתור `Picamera`

    1. בחרו בלחצן **הוספה** כדי ליצור את המצלמה

    ![הגדרות המצלמה](../../../../../translated_images/he/counterfit-create-camera.a5de97f59c0bd3cb.webp)

    המצלמה תיווצר ותופיע ברשימת החיישנים.

    ![המצלמה שנוצרה](../../../../../translated_images/he/counterfit-camera.001ec52194c8ee5d.webp)

## תכנות המצלמה

כעת אפשר לתכנת את מכשיר ה-IoT הווירטואלי כדי שישתמש במצלמה הווירטואלית.

### משימה - תכנות המצלמה

תכנתו את המכשיר.

1. ודאו שהאפליקציה `fruit-quality-detector` פתוחה ב-VS Code

1. פתחו את הקובץ `app.py` קובץ

1. הוסיפו את הקוד הבא לראש הקובץ `app.py` כדי לחבר את האפליקציה ל-CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. הוסיפו את הקוד הבא לקובץ `app.py` קובץ:

    ```python
    import io
    from counterfit_shims_picamera import PiCamera
    ```

    קוד זה מייבא כמה ספריות נחוצות, כולל את המחלקה `PiCamera` מתוך ספריית counterfit_shims_picamera .

1. הוסיפו את הקוד הבא מתחתיו כדי לאתחל את המצלמה:

    ```python
    camera = PiCamera()
    camera.resolution = (640, 480)
    camera.rotation = 0
    ```

    קוד זה יוצר אובייקט PiCamera ומגדיר את הרזולוציה ל-640x480. אף שנתמכות רזולוציות גבוהות יותר, מסווג התמונות פועל עם תמונות קטנות בהרבה (227x227) ולכן אין צורך לצלם ולשלוח תמונות גדולות יותר.

    The `camera.rotation = 0` line sets the rotation of the image in degrees. If you need to rotate the image from the webcam or the file, set this as appropriate. For example, if you want to change the image of a banana on a webcam in landscape mode to be portrait, set `camera.rotation = 90`.

1. הוסיפו את הקוד הבא מתחתיו כדי ללכוד את התמונה כנתונים בינאריים:

    ```python
    image = io.BytesIO()
    camera.capture(image, 'jpeg')
    image.seek(0)
    ```

    קוד זה יוצר אובייקט `BytesIO` לאחסון נתונים בינאריים. התמונה נקראת מהמצלמה כקובץ JPEG ונשמרת באובייקט זה. לאובייקט יש מצביע מיקום שמציין היכן הוא נמצא בנתונים, כך שאפשר לכתוב נתונים נוספים בסוף במידת הצורך, ולכן שורת `image.seek(0)` מחזירה את המיקום הזה להתחלה כדי שאפשר יהיה לקרוא את כל הנתונים בהמשך.

1. מתחת לזה, הוסיפו את הקוד הבא כדי לשמור את התמונה בקובץ:

    ```python
    with open('image.jpg', 'wb') as image_file:
        image_file.write(image.read())
    ```

    קוד זה פותח קובץ בשם `image.jpg` לכתיבה, ואז קורא את כל הנתונים מתוך אובייקט `BytesIO` וכותב אותם לקובץ.

    > 💁 You can capture the image directly to a file instead of a `BytesIO` object by passing the file name to the `camera.capture` call. The reason for using the `BytesIO` object is so that later in this lesson you can send the image to your image classifier.

1. הגדירו את התמונה שהמצלמה ב-CounterFit תצלם. תוכלו להגדיר את *המקור* בתור *קובץ*, ואז להעלות קובץ תמונה, או להגדיר את *המקור* בתור *מצלמת אינטרנט*, והתמונות יצולמו ממצלמת האינטרנט שלכם. הקפידו לבחור בלחצן **הגדרה** לאחר בחירת תמונה או מצלמת האינטרנט שלכם.

    ![CounterFit עם קובץ שמוגדר כמקור התמונה, ועם מצלמת אינטרנט שמציגה בתצוגה מקדימה אדם שמחזיק בננה](../../../../../translated_images/he/counterfit-camera-options.eb3bd5150a8e7dff.webp)

1. תמונה תצולם ותישמר בשם `image.jpg` בתיקייה הנוכחית. תראו את הקובץ הזה בסייר של VS Code. בחרו בקובץ כדי לצפות בתמונה. אם יש צורך לסובב אותה, עדכנו את השורה `camera.rotation = 0` בהתאם וצלמו תמונה נוספת.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-camera/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/virtual-iot-device) .

😀 תוכנית המצלמה שלכם פעלה בהצלחה!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->