# זיהוי קרבה - חומרת IoT וירטואלית

בחלק הזה של השיעור תוסיפו חיישן קרבה למכשיר ה-IoT הווירטואלי שלכם, ותקראו ממנו את המרחק.

## חומרה

מכשיר ה-IoT הווירטואלי ישתמש בחיישן מרחק מדומה.

במכשיר IoT פיזי הייתם משתמשים בחיישן עם מודול למדידת מרחק באמצעות לייזר כדי לזהות מרחק.

### הוספת חיישן המרחק ל-CounterFit

כדי להשתמש בחיישן מרחק וירטואלי, צריך להוסיף אותו לאפליקציית CounterFit

#### משימה - הוספת חיישן המרחק ל-CounterFit

הוסיפו את חיישן המרחק לאפליקציית CounterFit.

1. פתחו את `fruit-quality-detector` הקוד ב-VS Code, וודאו שהסביבה הווירטואלית מופעלת.

1. התקינו חבילת Pip נוספת, כדי להתקין shim של CounterFit שיכול לתקשר עם חיישני מרחק באמצעות הדמיה של [חבילת Pip‏ rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), חבילת Python שמתקשרת עם [חיישן מרחק VL53L0X למדידת זמן מעבר](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). ודאו שאתם מתקינים את החבילה מהמסוף כשהסביבה הווירטואלית מופעלת.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. ודאו שאפליקציית האינטרנט CounterFit פועלת

1. צרו חיישן מרחק:

    1. בתיבה *יצירת חיישן* שבחלונית *חיישנים* פתחו את הרשימה הנפתחת של התיבה *סוג חיישן* ובחרו *מרחק*.

    1. השאירו את *יחידות* בתור `Millimeter`

    1. החיישן הזה הוא חיישן I<sup>2</sup>C, לכן הגדירו את הכתובת ל- `0x29`. אם הייתם משתמשים בחיישן VL53L0X פיזי, הכתובת הזו הייתה מוגדרת בו מראש.

    1. בחרו בלחצן **הוספה** כדי ליצור את חיישן המרחק

    ![ההגדרות של חיישן המרחק](../../../../../translated_images/he/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    חיישן המרחק ייווצר ויופיע ברשימת החיישנים.

    ![חיישן המרחק שנוצר](../../../../../translated_images/he/counterfit-distance-sensor.079eefeeea0b68af.webp)

## תכנות חיישן המרחק

כעת אפשר לתכנת את מכשיר ה-IoT הווירטואלי כך שישתמש בחיישן המרחק המדומה.

### משימה - תכנות חיישן מדידת זמן מעבר

1. צרו קובץ חדש בפרויקט `fruit-quality-detector` בשם `distance-sensor.py`.

    > 💁 דרך קלה לדמות כמה מכשירי IoT היא ליצור קובץ Python נפרד לכל אחד מהם, ואז להריץ אותם בו-זמנית.

1. התחילו חיבור ל-CounterFit באמצעות הקוד הבא:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. הוסיפו את הקוד הבא מתחתיו:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    פעולה זו מייבאת את ספריית ה-shim של החיישן עבור חיישן מדידת זמן מעבר VL53L0X.

1. מתחת לזה, הוסיפו את הקוד הבא כדי לגשת לחיישן:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    קוד זה מכריז על חיישן מרחק, ואז מפעיל אותו.

1. לבסוף, הוסיפו לולאה אינסופית לקריאת מרחקים:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    הקוד הזה ממתין עד שערך יהיה מוכן לקריאה מהחיישן, ואז מדפיס אותו למסוף.

1. הריצו את הקוד הזה.

    > 💁 אל תשכחו שקוראים לקובץ הזה `distance-sensor.py`! הקפידו להריץ אותו באמצעות Python, ולא באמצעות `app.py`.

1. תראו מדידות מרחק מופיעות במסוף. שנו את הערך ב-CounterFit כדי לראות איך הערך משתנה, או השתמשו בערכים אקראיים.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 תוכנית חיישן הקרבה שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->