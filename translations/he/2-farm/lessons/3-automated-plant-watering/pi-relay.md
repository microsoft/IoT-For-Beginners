# שליטה בממסר - Raspberry Pi

בחלק זה של השיעור תוסיפו ממסר ל-Raspberry Pi שלכם, בנוסף לחיישן לחות הקרקע, ותשלוט בו בהתאם לרמת הלחות בקרקע.

## חומרה

ה-Raspberry Pi זקוק לממסר.

הממסר שבו תשתמשו הוא [ממסר Grove](https://www.seeedstudio.com/Grove-Relay.html), ממסר פתוח בדרך כלל (כלומר, מעגל היציאה פתוח או מנותק כשלא נשלח אות לממסר) שיכול להתמודד עם מעגלי יציאה של עד 250V ו-10A.

זהו מפעיל דיגיטלי, ולכן הוא מתחבר לפין דיגיטלי ב-Grove Base Hat.

### חברו את הממסר

אפשר לחבר את ממסר Grove ל-Raspberry Pi.

#### משימה

חברו את הממסר.

![ממסר Grove](../../../../../translated_images/he/grove-relay.d426958ca210fbd0.webp)

1. הכניסו קצה אחד של כבל Grove לשקע שבממסר. אפשר להכניס אותו רק בכיוון אחד.

1. כשה-Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לשקע הדיגיטלי המסומן **D5** ב-Grove Base Hat שמחובר ל-Pi. שקע זה הוא השני משמאל, בשורת השקעים שליד פיני GPIO. השאירו את חיישן לחות הקרקע מחובר לשקע **A0** .

![ממסר Grove המחובר לשקע D5, וחיישן לחות הקרקע המחובר לשקע A0](../../../../../translated_images/he/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. הכניסו את חיישן לחות הקרקע לאדמה, אם הוא עדיין לא נמצא בה מהשיעור הקודם.

## תכנתו את הממסר

כעת אפשר לתכנת את ה-Raspberry Pi כדי להשתמש בממסר המחובר אליו.

### משימה

תכנתו את ההתקן.

1. הדליקו את ה-Pi והמתינו לאתחול שלו

1. פתחו את `soil-moisture-sensor` הפרויקט מהשיעור הקודם ב-VS Code, אם הוא עדיין לא פתוח. תוסיפו לפרויקט הזה.

1. הוסיפו את הקוד הבא ל `app.py` קובץ שמתחת לייבוא הקיים:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    ההוראה הזאת מייבאת את `GroveRelay` מספריות Grove Python כדי ליצור אינטראקציה עם ממסר Grove.

1. הוסיפו את הקוד הבא מתחת להכרזה על המחלקה `ADC` כדי ליצור מופע של `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    הקוד הזה יוצר ממסר באמצעות הפין **D5**, הפין הדיגיטלי שאליו חיברתם את הממסר.

1. כדי לבדוק שהממסר פועל, הוסיפו את הקוד הבא ל `while True:` לולאה:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    הקוד מפעיל את הממסר, ממתין 0.5 שניות ואז מכבה אותו.

1. הריצו את אפליקציית Python. הממסר יידלק וייכבה כל 10 שניות, עם השהיה של חצי שנייה בין ההדלקה לכיבוי. תשמעו את הממסר נדרך ואז משתחרר. נורית LED בלוח Grove תידלק כשהממסר פועל, ותיכבה כשהממסר כבוי.

    ![הממסר נדלק ונכבה](../../../../../images/relay-turn-on-off.gif)

## שליטה בממסר לפי לחות הקרקע

כעת, כשהממסר פועל, אפשר לשלוט בו בתגובה לקריאות של לחות הקרקע.

### משימה

שלטו בממסר.

1. מחקו את שלוש שורות הקוד שהוספתם כדי לבדוק את הממסר. החליפו אותן בקוד הבא:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    הקוד הזה בודק את רמת הלחות בקרקע באמצעות חיישן לחות הקרקע. אם היא גבוהה מ-450, הוא מפעיל את הממסר, ומכבה אותו כשהיא יורדת מתחת ל-450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. הריצו את אפליקציית Python. תראו שהממסר נדלק או נכבה בהתאם לרמת הלחות בקרקע. נסו באדמה יבשה ואז הוסיפו מים.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 תוכלו למצוא את הקוד בתיקייה [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 התוכנית שלכם, שבה חיישן לחות הקרקע שולט בממסר, פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->