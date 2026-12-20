# בניית תאורת לילה - Raspberry Pi

בחלק הזה של השיעור תוסיפו חיישן אור ל-Raspberry Pi שלכם.

## חומרה

החיישן לשיעור הזה הוא **חיישן אור** המשתמש ב [פוטודיודה](https://wikipedia.org/wiki/Photodiode) כדי להמיר אור לאות חשמלי. זהו חיישן אנלוגי ששולח ערך שלם בין 0 ל-1,000, המציין את כמות האור היחסית ואינו תואם לאף יחידת מידה תקנית, כגון [לוקס](https://wikipedia.org/wiki/Lux).

חיישן האור הוא חיישן Grove חיצוני ויש לחבר אותו לכרטיס Grove Base שעל ה-Raspberry Pi.

### חיבור חיישן האור

יש לחבר ל-Raspberry Pi את חיישן האור Grove שמשמש לזיהוי רמות האור.

#### משימה - חיבור חיישן האור

חברו את חיישן האור

![חיישן אור Grove](../../../../../translated_images/he/grove-light-sensor.b8127b7c434e632d.webp)

1. חברו קצה אחד של כבל Grove לשקע שבמודול חיישן האור. ניתן להכניס אותו רק בכיוון אחד.

1. כשה-Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לשקע האנלוגי המסומן **A0** בכרטיס Grove Base שמחובר ל-Pi. זהו השקע השני מימין, בשורת השקעים שליד פיני GPIO.

![חיישן האור Grove מחובר לשקע A0](../../../../../translated_images/he/pi-light-sensor.66cc1e31fa48cd7d.webp)

## תכנות חיישן האור

כעת אפשר לתכנת את ההתקן באמצעות חיישן האור Grove.

### משימה - תכנות חיישן האור

תכנתו את ההתקן.

1. הדליקו את ה-Pi והמתינו לאתחול שלו

1. פתחו ב-VS Code את פרויקט תאורת הלילה שיצרתם בחלק הקודם של המטלה, כשהוא פועל ישירות ב-Pi או מחובר באמצעות התוסף Remote SSH.

1. פתחו את הקובץ `app.py` ומחקו ממנו את כל הקוד

1. הוסיפו את הקוד הבא לקובץ `app.py` כדי לייבא כמה ספריות נחוצות:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    הפקודה `import time` מייבאת את `time` המודול שישמש בהמשך המטלה.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. הוסיפו את הקוד הבא אחרי הקוד שלמעלה כדי ליצור מופע של המחלקה שמנהלת את חיישן האור:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    השורה `light_sensor = GroveLightSensor(0)` יוצרת מופע של המחלקה `GroveLightSensor` שמתחברת לפין **A0** - פין Grove האנלוגי שאליו מחובר חיישן האור.

1. הוסיפו אחרי הקוד שלמעלה לולאה אינסופית שתדגום את ערך חיישן האור ותדפיס אותו למסוף:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    הקוד יקרא את רמת האור הנוכחית בסולם של 0–1,023 באמצעות המאפיין `light` של המחלקה `GroveLightSensor` . המאפיין הזה קורא את הערך האנלוגי מהפין. לאחר מכן הערך מודפס למסוף.

1. הוסיפו השהיה קצרה של שנייה אחת בסוף הפקודה `loop` מכיוון שאין צורך לבדוק את רמות האור ברציפות. השהיה מפחיתה את צריכת החשמל של ההתקן.

    ```python
    time.sleep(1)
    ```

1. במסוף של VS Code, הריצו את הפקודה הבאה כדי להפעיל את אפליקציית Python שלכם:

    ```sh
    python3 app.py
    ```

    ערכי האור יוצגו במסוף. כסו את חיישן האור וחשפו אותו, והערכים ישתנו:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 הצלחתם להוסיף חיישן לתוכנית תאורת הלילה שלכם!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->