# שליטה בממסר - Wio Terminal

בחלק הזה של השיעור תוסיפו ממסר ל-Wio Terminal שלכם, בנוסף לחיישן לחות הקרקע, ותשלוט בו בהתאם לרמת הלחות בקרקע.

## חומרה

ל-Wio Terminal דרוש ממסר.

הממסר שבו תשתמשו הוא [ממסר Grove](https://www.seeedstudio.com/Grove-Relay.html), ממסר פתוח בדרך כלל (כלומר מעגל המוצא פתוח, או מנותק, כשלא נשלח אות לממסר) שיכול להתמודד עם מעגלי מוצא עד 250V ו-10A.

זהו מפעיל דיגיטלי, ולכן הוא מתחבר לפינים דיגיטליים ב-Wio Terminal. יציאת האנלוגי המשולבת/יציאת הדיגיטלי כבר בשימוש עם חיישן לחות הקרקע, לכן יש לחבר את הממסר ליציאה האחרת, שהיא יציאת I<sub>2</sub>C ודיגיטלית.

### חיבור הממסר

אפשר לחבר את ממסר Grove ליציאה הדיגיטלית של Wio Terminal.

#### משימה

חברו את הממסר.

![ממסר Grove](../../../../../translated_images/he/grove-relay.d426958ca210fbd0.webp)

1. חברו קצה אחד של כבל Grove לשקע שבממסר. אפשר להכניס אותו רק בכיוון אחד.

1. כאשר Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove שבצד שמאל של Wio Terminal, כפי שהוא נראה כשמסתכלים על המסך. השאירו את חיישן לחות הקרקע מחובר לשקע שבצד ימין.

![ממסר Grove מחובר לשקע השמאלי, וחיישן לחות הקרקע מחובר לשקע הימני](../../../../../translated_images/he/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. נעצו את חיישן לחות הקרקע באדמה, אם עדיין לא עשיתם זאת בשיעור הקודם.

## תכנות הממסר

כעת אפשר לתכנת את Wio Terminal כך שישתמש בממסר המחובר אליו.

### משימה

תכנתו את ההתקן.

1. פתחו את `soil-moisture-sensor` הפרויקט מהשיעור הקודם ב-VS Code, אם הוא עדיין לא פתוח. תוסיפו לפרויקט הזה.

2. אין ספרייה למפעיל הזה — זהו מפעיל דיגיטלי הנשלט באמצעות אות גבוה או נמוך. כדי להפעיל אותו, שולחים אות גבוה לפין (3.3V), וכדי לכבות אותו שולחים אות נמוך (0V). אפשר לעשות זאת באמצעות הפונקציה המובנית של Arduino. תחילה הוסיפו את הקוד הבא לתחתית הפונקציה [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) כדי להגדיר את יציאת I `setup` של הפונקציה להגדרת יציאת I המשולבת<sub>2</sub>C/הדיגיטלית כפין פלט, שישלח מתח לממסר:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` הוא מספר היציאה של יציאת I<sub>2</sub>C/הדיגיטלית.

1. כדי לבדוק שהממסר פועל, הוסיפו את הקוד הבא לפונקציה `loop` מתחת לשורה האחרונה `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    הקוד כותב אות גבוה לפין שאליו מחובר הממסר כדי להפעיל אותו, ממתין 500ms (חצי שנייה), ואז כותב אות נמוך כדי לכבות את הממסר.

1. בנו והעלו את הקוד ל-Wio Terminal.

1. לאחר העלאת הקוד, הממסר יופעל וייכבה כל 10 שניות, עם השהיה של חצי שנייה בין ההפעלה לכיבוי. תשמעו את הממסר נדרך ואז משתחרר. נורית LED בלוח Grove תידלק כשהממסר יופעל ותכבה כשהממסר ייכבה.

    ![הממסר נדלק ונכבה](../../../../../images/relay-turn-on-off.gif)

## שליטה בממסר לפי לחות הקרקע

כעת, לאחר שהממסר פועל, אפשר לשלוט בו בהתאם לקריאות של לחות הקרקע.

### משימה

שלוט בממסר.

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

😀 הצלחתם ליצור תוכנית שבה חיישן לחות הקרקע שלכם שולט בממסר!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->