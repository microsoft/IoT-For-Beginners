# בניית תאורת לילה - Raspberry Pi

בחלק זה של השיעור תוסיפו LED ל-Raspberry Pi שלכם ותשתמשו בו כדי ליצור תאורת לילה.

## חומרה

כעת תאורת הלילה זקוקה למפעיל.

המפעיל הוא **LED**, המכונה [דיודה פולטת אור](https://wikipedia.org/wiki/Light-emitting_diode) שפולטת אור כאשר זרם עובר דרכה. זהו מפעיל דיגיטלי בעל שני מצבים: מופעל ומכובה. שליחת הערך 1 מדליקה את ה-LED, ו-0 מכבה אותו. ה-LED הוא מפעיל Grove חיצוני, ויש לחבר אותו ל-Grove Base hat שעל ה-Raspberry Pi.

הלוגיקה של תאורת הלילה בקוד פסאודו היא:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### חיבור ה-LED

ה-LED של Grove מגיע כמודול עם מבחר נוריות LED, כך שתוכלו לבחור את הצבע.

#### משימה - חיבור ה-LED

חברו את ה-LED.

![נורית LED של Grove](../../../../../translated_images/he/grove-led.6c853be93f473cf2.webp)

1. בחרו את נורית ה-LED המועדפת עליכם והכניסו את רגליה לשני החורים שבמודול ה-LED.

    נוריות LED הן דיודות פולטות אור, ודיודות הן רכיבים אלקטרוניים שזרם יכול לזרום דרכם בכיוון אחד בלבד. פירוש הדבר שיש לחבר את ה-LED בכיוון הנכון, אחרת הוא לא יעבוד.

    אחת מרגלי ה-LED היא הפין החיובי, והשנייה היא הפין השלילי. ה-LED אינו עגול לחלוטין, והוא מעט שטוח יותר בצד אחד. הצד השטוח מעט הוא הפין השלילי. כשמחברים את ה-LED למודול, ודאו שהפין שבצד המעוגל מחובר לשקע המסומן **+** בצדו החיצוני של המודול, ושהצד השטוח מחובר לשקע הקרוב יותר למרכז המודול.

1. במודול ה-LED יש כפתור סיבובי שמאפשר לשלוט בבהירות. תחילה סובבו אותו עד הסוף נגד כיוון השעון באמצעות מברג פיליפס קטן, כדי להגדיר את הבהירות למרבית.

1. הכניסו קצה אחד של כבל Grove לשקע שבמודול ה-LED. אפשר להכניס אותו בכיוון אחד בלבד.

1. כשה-Raspberry Pi כבוי, חברו את הקצה השני של כבל Grove לשקע הדיגיטלי המסומן **D5** שב-Grove Base hat המחובר ל-Pi. זהו השקע השני משמאל, בשורת השקעים שליד פיני GPIO.

![נורית LED של Grove מחוברת לשקע D5](../../../../../translated_images/he/pi-led.97f1d474981dc35d.webp)

## תכנות תאורת הלילה

כעת אפשר לתכנת את תאורת הלילה באמצעות חיישן האור של Grove ונורית ה-LED של Grove.

### משימה - תכנות תאורת הלילה

תכנתו את תאורת הלילה.

1. הפעילו את ה-Pi והמתינו עד שיסיים לעלות.

1. פתחו ב-VS Code את פרויקט תאורת הלילה שיצרתם בחלק הקודם של המטלה, כשהוא מופעל ישירות ב-Pi או מחובר באמצעות התוסף Remote SSH.

1. הוסיפו את הקוד הבא לקובץ `app.py` כדי לייבא ספרייה נדרשת. יש להוסיף זאת בראש הקובץ, מתחת לשורות האחרות `import` של

    ```python
    from grove.grove_led import GroveLed
    ```

    הפקודה `from grove.grove_led import GroveLed` מייבאת את `GroveLed` מספריות Grove Python. הספרייה הזו כוללת קוד לאינטראקציה עם נורית LED של Grove.

1. הוסיפו את הקוד הבא אחרי ההצהרה על `light_sensor` כדי ליצור מופע של המחלקה שמנהלת את נורית ה-LED:

    ```python
    led = GroveLed(5)
    ```

    השורה `led = GroveLed(5)` יוצרת מופע של המחלקה `GroveLed` ומחברת אותה לפין **D5** — פין Grove דיגיטלי שאליו מחוברת נורית ה-LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. הוסיפו בדיקה בתוך לולאת `while` , ולפני `time.sleep` כדי לבדוק את רמות האור ולהדליק או לכבות את נורית ה-LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    הקוד הזה בודק את הערך של `light` . אם הוא נמוך מ-300, הקוד קורא למתודה `on` של המחלקה `GroveLed` ששולחת ערך דיגיטלי 1 לנורית ה-LED ומדליקה אותה. אם ערך האור גדול מ-300 או שווה לו, הקוד קורא למתודה `off` ושולח ערך דיגיטלי 0 לנורית ה-LED כדי לכבות אותה.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. במסוף של VS Code, הריצו את הפקודה הבאה כדי להפעיל את אפליקציית Python שלכם:

    ```sh
    python3 app.py
    ```

    ערכי האור יוצגו במסוף.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. כסו את חיישן האור וחשפו אותו. שימו לב שנורית ה-LED נדלקת כשרמת האור היא 300 או פחות, ונכבית כשרמת האור גדולה מ-300.

    > 💁 אם נורית ה-LED לא נדלקת, ודאו שהיא מחוברת בכיוון הנכון ושכפתור הסיבוב מכוון למקסימום.

![נורית ה-LED המחוברת ל-Pi נדלקת ונכבית כשעוצמת האור משתנה](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 תוכנית תאורת הלילה שלכם הצליחה!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->