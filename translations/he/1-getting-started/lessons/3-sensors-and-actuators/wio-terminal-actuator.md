# בניית מנורת לילה - Wio Terminal

בחלק זה של השיעור, תוסיפו נורית LED ל־Wio Terminal ותשתמשו בה כדי ליצור מנורת לילה.

## חומרה

מנורת הלילה זקוקה כעת למפעיל.

המפעיל הוא **נורית LED**, כלומר [דיודה פולטת אור](https://wikipedia.org/wiki/Light-emitting_diode) שפולטת אור כאשר זרם עובר דרכה. זהו מפעיל דיגיטלי בעל שני מצבים: דולק וכבוי. שליחת הערך 1 מדליקה את נורית ה־LED, ושליחת 0 מכבה אותה. זהו מפעיל Grove חיצוני, ויש לחבר אותו ל־Wio Terminal.

הלוגיקה של מנורת הלילה בפסאודו־קוד היא:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### חיבור נורית ה־LED

נורית ה־LED של Grove מגיעה כמודול עם מבחר נוריות LED, כך שאפשר לבחור את הצבע.

#### משימה - חיבור נורית ה־LED

חברו את נורית ה־LED.

![נורית LED של Grove](../../../../../translated_images/he/grove-led.6c853be93f473cf2.webp)

1. בחרו את נורית ה־LED האהובה עליכם והכניסו את הרגליים שלה לשני החורים שבמודול ה־LED.

    נוריות LED הן דיודות פולטות אור, ודיודות הן רכיבים אלקטרוניים שמעבירים זרם בכיוון אחד בלבד. פירוש הדבר שיש לחבר את נורית ה־LED בכיוון הנכון, אחרת היא לא תפעל.

    אחת מרגלי נורית ה־LED היא הפין החיובי, והשנייה היא הפין השלילי. נורית ה־LED אינה עגולה לחלוטין, וצד אחד שלה מעט שטוח יותר. הצד השטוח מעט הוא הפין השלילי. כשמחברים את נורית ה־LED למודול, יש לוודא שהפין שבצד המעוגל מחובר לשקע המסומן **+** בצד החיצוני של המודול, ושהצד השטוח מחובר לשקע הקרוב יותר למרכז המודול.

1. במודול ה־LED יש כפתור סיבובי שמאפשר לשלוט בבהירות. התחילו כשהבהירות מוגדרת למקסימום: סובבו את הכפתור נגד כיוון השעון עד הסוף באמצעות מברג פיליפס קטן.

1. הכניסו קצה אחד של כבל Grove לשקע שבמודול ה־LED. אפשר להכניס אותו רק בכיוון אחד.

1. כאשר ה־Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove שבצד ימין של Wio Terminal, כפי שהוא נראה כשמסתכלים על המסך. זהו השקע המרוחק ביותר מכפתור ההפעלה.

    > 💁 אפשר להשתמש בשקע Grove הימני עם חיישנים ומפעילים אנלוגיים או דיגיטליים. השקע השמאלי מיועד ל־I<sup>2</sup>C ולחיישנים ולמפעילים דיגיטליים בלבד. I<sup>2</sup>C יכוסה בשיעור מאוחר יותר.

![נורית LED של Grove מחוברת לשקע הימני](../../../../../translated_images/he/wio-led.265a1897e72d7f21.webp)

## תכנות מנורת הלילה

כעת אפשר לתכנת את מנורת הלילה באמצעות חיישן האור המובנה ונורית ה־LED של Grove.

### משימה - תכנות מנורת הלילה

תכנתו את מנורת הלילה.

1. פתחו ב־VS Code את פרויקט מנורת הלילה שיצרתם בחלק הקודם של המטלה הזאת

1. הוסיפו את השורה הבאה בתחתית פונקציית `setup` :

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    השורה הזאת מגדירה את הפין שמשמש לתקשורת עם נורית ה־LED דרך יציאת Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. הוסיפו את הקוד הבא מיד לפני `delay` בפונקציית הלולאה:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    הקוד הזה בודק את ערך ה־ `light` . אם הוא קטן מ־300, הקוד שולח ערך `HIGH` אל הפין הדיגיטלי `D0` . הערך הזה `HIGH` הוא 1, וכך נורית ה־LED נדלקת. אם עוצמת האור גדולה מ־300 או שווה ל־300, נשלח ערך `LOW` של 0 אל הפין, וכך נורית ה־LED נכבית.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. חברו מחדש את Wio Terminal למחשב והעלו את הקוד החדש כפי שעשיתם קודם.

1. חברו את הצג הטורי. ערכי האור יוצגו במסוף.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. כסו את חיישן האור וחשפו אותו. שימו לב שנורית ה־LED נדלקת כאשר רמת האור היא 300 או פחות, ונכבית כאשר רמת האור גדולה מ־300.

![נורית ה־LED המחוברת ל־WIO נדלקת ונכבית בהתאם לשינויים ברמת האור](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) תיקייה.

😀 תוכנית מנורת הלילה שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->