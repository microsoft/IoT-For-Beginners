# שליטה בממסר – Wio Terminal

בחלק הזה של השיעור תוסיפו ממסר ל-Wio Terminal שלכם, בנוסף לחיישן לחות הקרקע, ותשלוטו בו בהתאם לרמת הלחות בקרקע.

## חומרה

ל-Wio Terminal דרוש ממסר.

הממסר שבו תשתמשו הוא [ממסר Grove](https://www.seeedstudio.com/Grove-Relay.html), ממסר פתוח בדרך כלל (כלומר, מעגל היציאה פתוח או מנותק כשלא נשלח אות לממסר) והוא יכול להתמודד עם מעגלי יציאה של עד 250V ו-10A.

זהו מפעיל דיגיטלי, ולכן הוא מתחבר לפינים דיגיטליים ב-Wio Terminal. היציאה המשולבת האנלוגית/והדיגיטלית כבר נמצאת בשימוש עם חיישן לחות הקרקע, לכן מחברים את הממסר ליציאה השנייה, שהיא יציאת I משולבת<sub>2</sub>C ודיגיטלית.

### חיבור הממסר

אפשר לחבר את ממסר Grove ליציאה הדיגיטלית של Wio Terminal.

#### משימה

חברו את הממסר.

![ממסר Grove](../../../../../translated_images/he/grove-relay.d426958ca210fbd0.webp)

1. חברו קצה אחד של כבל Grove לשקע שבממסר. אפשר לחבר אותו רק בכיוון אחד.

1. כש-Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove השמאלי ב-Wio Terminal, כשאתם מסתכלים על המסך. השאירו את חיישן לחות הקרקע מחובר לשקע הימני.

![ממסר Grove המחובר לשקע השמאלי, וחיישן לחות הקרקע המחובר לשקע הימני](../../../../../translated_images/he/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. הכניסו את חיישן לחות הקרקע לאדמה, אם הוא עדיין לא נמצא בה מהשיעור הקודם.

## תכנות הממסר

כעת אפשר לתכנת את Wio Terminal להשתמש בממסר המחובר אליו.

### משימה

תכנתו את ההתקן.

1. פתחו את `soil-moisture-sensor` הפרויקט מהשיעור הקודם ב-VS Code, אם הוא עדיין לא פתוח. תוסיפו לפרויקט הזה.

2. אין ספרייה למפעיל הזה — זהו מפעיל דיגיטלי הנשלט באמצעות אות גבוה או נמוך. כדי להפעיל אותו, שולחים אות גבוה לפין (3.3V), וכדי לכבות אותו שולחים אות נמוך (0V). אפשר לעשות זאת באמצעות הפונקציה המובנית של Arduino. התחילו בהוספת הקוד הבא בסוף פונקציית [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) כדי להגדיר את יציאת I המשולבת `setup` להגדרת היציאה המשולבת I<sub>2</sub>C/והדיגיטלית כפין יציאה ששולח מתח לממסר:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` הוא מספר היציאה של יציאת I המשולבת<sub>2</sub>C/והדיגיטלית.

1. כדי לבדוק שהממסר פועל, הוסיפו את הקוד הבא לפונקציית `loop` מתחת לקטע האחרון של `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    הקוד שולח אות גבוה לפין שאליו מחובר הממסר כדי להפעיל אותו, ממתין 500ms (חצי שנייה), ואז שולח אות נמוך כדי לכבות את הממסר.

1. בנו והעלו את הקוד ל-Wio Terminal.

1. לאחר העלאת הקוד, הממסר יופעל וייכבה כל 10 שניות, עם השהיה של חצי שנייה בין ההפעלה לכיבוי. תשמעו את הממסר נלחץ ואז משתחרר. נורית LED בלוח Grove תידלק כשהממסר יופעל, ותכבה כשהממסר ייכבה.

    ![הממסר נדלק ונכבה](../../../../../images/relay-turn-on-off.gif)

## שליטה בממסר באמצעות לחות הקרקע

כעת, כשהממסר פועל, אפשר לשלוט בו בהתאם לקריאות הלחות בקרקע.

### משימה

שלטו בממסר.

1. מחקו את שלוש שורות הקוד שהוספתם כדי לבדוק את הממסר. החליפו אותן בקוד הבא:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    הקוד הזה בודק את רמת הלחות בקרקע באמצעות חיישן לחות הקרקע. אם הערך גבוה מ-450, הוא מפעיל את הממסר, ומכבה אותו כשהערך יורד מתחת ל-450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. בנו והעלו את הקוד ל-Wio Terminal.

1. עקבו אחר ההתקן באמצעות הצג הטורי. תראו את הממסר נדלק או נכבה בהתאם לרמת הלחות בקרקע. נסו באדמה יבשה, ואז הוסיפו מים.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 הצלחתם ליצור תוכנית שבה חיישן לחות הקרקע שולט בממסר!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->