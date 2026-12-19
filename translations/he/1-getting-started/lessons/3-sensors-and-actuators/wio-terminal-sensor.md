# הוספת חיישן – Wio Terminal

בחלק זה של השיעור תשתמשו בחיישן האור שב-Wio Terminal שלכם.

## חומרה

החיישן בשיעור זה הוא **חיישן אור** המשתמש ב [פוטודיודה](https://wikipedia.org/wiki/Photodiode) כדי להמיר אור לאות חשמלי. זהו חיישן אנלוגי ששולח ערך שלם בין 0 ל-1,023 המציין כמות יחסית של אור, שאינה מתאימה לאף יחידת מדידה תקנית, כגון [לוקס](https://wikipedia.org/wiki/Lux).

חיישן האור מובנה ב-Wio Terminal ונראה דרך חלון הפלסטיק השקוף שבגב המכשיר.

![חיישן האור שבגב ה-Wio Terminal](../../../../../translated_images/he/wio-light-sensor.b1f529f3c95f5165.webp)

## תכנות חיישן האור

כעת ניתן לתכנת את המכשיר כך שישתמש בחיישן האור המובנה.

### משימה

תכנתו את המכשיר.

1. פתחו ב-VS Code את פרויקט תאורת הלילה שיצרתם בחלק הקודם של המטלה

1. הוסיפו את השורה הבאה לתחתית ה `setup` פונקציה:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    שורה זו מגדירה את הפינים המשמשים לתקשורת עם חומרת החיישן.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. מחקו את התוכן של ה `loop` פונקציה.

1. הוסיפו את הקוד הבא ל `loop` פונקציה הריקה כעת.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    הקוד הזה קורא ערך אנלוגי מה `WIO_LIGHT` פין. פעולה זו קוראת ערך בין 0 ל-1,023 מחיישן האור המובנה. לאחר מכן הערך נשלח ליציאה הטורית, כך שתוכלו לקרוא אותו ב-Serial Monitor בזמן שהקוד פועל. `Serial.print` כותב את הטקסט בלי שורה חדשה בסופו, ולכן כל שורה תתחיל ב `Light value:` ותסתיים בערך האור עצמו.

1. הוסיפו השהיה קצרה של שנייה אחת ((1,000ms)) בסוף ה `loop` מכיוון שאין צורך לבדוק את רמות האור ברציפות. השהיה מפחיתה את צריכת החשמל של המכשיר.

    ```cpp
    delay(1000);
    ```

1. חברו מחדש את ה-Wio Terminal למחשב והעלו את הקוד החדש כפי שעשיתם קודם.

1. חברו את Serial Monitor. ערכי האור יוצגו במסוף. כסו וחשפו לסירוגין את חיישן האור שבגב ה-Wio Terminal, ותראו שהערכים משתנים.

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

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) .

😀 הוספת חיישן לתוכנית תאורת הלילה שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->