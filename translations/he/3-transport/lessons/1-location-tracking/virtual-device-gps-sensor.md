# קריאת נתוני GPS – חומרת IoT וירטואלית

בחלק הזה של השיעור תוסיפו חיישן GPS למכשיר ה-IoT הווירטואלי שלכם ותקראו ממנו ערכים.

## חומרה וירטואלית

מכשיר ה-IoT הווירטואלי ישתמש בחיישן GPS מדומה שניתן לגשת אליו דרך UART באמצעות יציאה טורית.

בחיישן GPS פיזי תהיה אנטנה לקליטת גלי רדיו מלווייני GPS ולהמרת אותות ה-GPS לנתוני GPS. הגרסה הווירטואלית מדמה זאת בכך שהיא מאפשרת לכם להגדיר קו רוחב וקו אורך, לשלוח משפטי NMEA גולמיים או להעלות קובץ GPX עם מספר מיקומים שניתן להחזיר בזה אחר זה.

> 🎓 משפטי NMEA יכוסו בהמשך השיעור

### הוספת החיישן ל-CounterFit

כדי להשתמש בחיישן GPS וירטואלי, עליכם להוסיף אותו ליישום CounterFit

#### משימה – הוספת החיישן ל-CounterFit

הוסיפו את חיישן ה-GPS ליישום CounterFit.

1. צרו במחשב יישום Python חדש בתיקייה בשם `gps-sensor` עם קובץ יחיד בשם `app.py` וסביבה וירטואלית של Python, והוסיפו את חבילות ה-Pip של CounterFit.

    > ⚠️ אפשר לעיין ב [הוראות ליצירה ולהגדרה של פרויקט Python עם CounterFit בשיעור 1, אם יש צורך](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. התקינו חבילת Pip נוספת כדי להתקין shim של CounterFit שיכול לתקשר עם חיישנים המבוססים על UART דרך חיבור טורי. הקפידו להתקין אותה ממסוף שבו הסביבה הווירטואלית מופעלת.

    ```sh
    pip install counterfit-shims-serial
    ```

1. ודאו שיישום האינטרנט של CounterFit פועל

1. צרו חיישן GPS:

    1. בתיבת *יצירת חיישן* בחלונית *חיישנים* פתחו את הרשימה הנפתחת של תיבת *סוג החיישן* ובחרו *UART GPS*.

    1. השאירו את *היציאה* מוגדרת ל- */dev/ttyAMA0*

    1. בחרו בלחצן **הוספה** כדי ליצור את חיישן ה-GPS ביציאה `/dev/ttyAMA0`

    ![הגדרות חיישן ה-GPS](../../../../../translated_images/he/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    חיישן ה-GPS ייווצר ויופיע ברשימת החיישנים.

    ![חיישן ה-GPS שנוצר](../../../../../translated_images/he/counterfit-gps-sensor.3fbb15af0a536756.webp)

## תכנות חיישן ה-GPS

כעת אפשר לתכנת את מכשיר ה-IoT הווירטואלי כך שישתמש בחיישן ה-GPS הווירטואלי.

### משימה – תכנות חיישן ה-GPS

תכנתו את יישום חיישן ה-GPS.

1. ודאו שהיישום `gps-sensor` פתוח ב-VS Code

1. פתחו את הקובץ `app.py` קובץ

1. הוסיפו את הקוד הבא בתחילת `app.py` כדי לחבר את היישום ל-CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. הוסיפו מתחת לזה את הקוד הבא כדי לייבא כמה ספריות נחוצות, כולל את הספרייה עבור היציאה הטורית של CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    הקוד הזה מייבא את `serial` המודול מתוך `counterfit_shims_serial` חבילת Pip. לאחר מכן הוא מתחבר ליציאה הטורית `/dev/ttyAMA0` — זוהי הכתובת של היציאה הטורית שבה משתמש חיישן ה-GPS הווירטואלי עבור יציאת ה-UART שלו.

1. הוסיפו מתחת לזה את הקוד הבא כדי לקרוא מהיציאה הטורית ולהדפיס את הערכים למסוף:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    מוגדרת פונקציה בשם `print_gps_data` שמדפיסה למסוף את השורה שמועברת אליה.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. הריצו את הקוד הזה, והקפידו להשתמש במסוף אחר מזה שבו פועל יישום CounterFit, כדי שהיישום CounterFit ימשיך לפעול.

1. ביישום CounterFit, שנו את הערך של חיישן ה-GPS. תוכלו לעשות זאת באחת מהדרכים הבאות:

    * הגדירו את **המקור** ל- `Lat/Lon`, והגדירו במפורש קו רוחב, קו אורך ומספר לוויינים ששימשו לקיבוע מיקום ה-GPS. הערך הזה יישלח פעם אחת בלבד, לכן סמנו את תיבת **חזרה** כדי שהנתונים יחזרו בכל שנייה.

      ![חיישן ה-GPS עם בחירת קווי רוחב ואורך](../../../../../translated_images/he/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * הגדירו את **המקור** ל- `NMEA` והוסיפו לתיבת הטקסט כמה משפטי NMEA. כל הערכים האלה יישלחו, עם השהיה של שנייה אחת לפני כל משפט GGA חדש של (קיבוע מיקום) שניתן לקרוא.

      ![חיישן ה-GPS עם משפטי NMEA מוגדרים](../../../../../translated_images/he/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      אפשר להשתמש בכלי כמו [nmeagen.org](https://www.nmeagen.org) כדי ליצור את המשפטים האלה על ידי ציור על גבי מפה. הערכים האלה יישלחו פעם אחת בלבד, לכן סמנו את תיבת **חזרה** כדי שהנתונים יחזרו שנייה אחת לאחר שכולם נשלחו.

    * הגדירו את **המקור** לקובץ GPX והעלו קובץ GPX עם מיקומי מסלול. אפשר להוריד קובצי GPX מאתרי מפות וטיולים פופולריים רבים, כגון [AllTrails](https://www.alltrails.com/). הקבצים האלה מכילים כמה מיקומי GPS לאורך מסלול, וחיישן ה-GPS יחזיר מיקום חדש בכל שנייה.

      ![חיישן ה-GPS עם קובץ GPX מוגדר](../../../../../translated_images/he/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      הערכים האלה יישלחו פעם אחת בלבד, לכן סמנו את תיבת **חזרה** כדי שהנתונים יחזרו שנייה אחת לאחר שכולם נשלחו.

    לאחר שהגדרתם את הגדרות ה-GPS, בחרו בלחצן **הגדרה** כדי להחיל את הערכים האלה על החיישן.

1. תראו את הפלט הגולמי מחיישן ה-GPS, בדומה לזה:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 תוכנית חיישן ה-GPS שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->