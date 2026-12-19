# זיהוי קרבה - Wio Terminal

בחלק הזה של השיעור תוסיפו חיישן קרבה ל-Wio Terminal שלכם, ותקראו ממנו את המרחק.

## חומרה

ל-Wio Terminal דרוש חיישן קרבה.

החיישן שבו תשתמשו הוא [חיישן המרחק Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). החיישן משתמש במודול למדידת מרחק באמצעות לייזר. טווח המדידה שלו הוא 10 מ״מ עד 2000 מ״מ (1 ס״מ - 2 מ׳), והוא מדווח על ערכים בטווח הזה בדיוק רב למדי. מרחקים שמעל 1000 מ״מ מדווחים כ-8109 מ״מ.

מד טווח הלייזר נמצא בגב החיישן, בצד הנגדי לשקע Grove.

זהו חיישן I<sup>2</sup>C.

### חיבור חיישן זמן המעוף

אפשר לחבר את חיישן זמן המעוף Grove ל-Wio Terminal.

#### משימה - חיבור חיישן זמן המעוף

חברו את חיישן זמן המעוף.

![חיישן זמן מעוף Grove](../../../../../translated_images/he/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. חברו קצה אחד של כבל Grove לשקע שבחיישן זמן המעוף. אפשר להכניס אותו רק בכיוון אחד.

1. כאשר Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove שבצד שמאל של Wio Terminal, כפי שהוא נראה כשמביטים במסך. זהו השקע הקרוב ביותר ללחצן ההפעלה. זהו שקע משולב לדיגיטל ול-I<sup>2</sup>C.

![חיישן זמן המעוף Grove מחובר לשקע השמאלי](../../../../../translated_images/he/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. כעת אפשר לחבר את Wio Terminal למחשב.

## תכנות חיישן זמן המעוף

כעת אפשר לתכנת את Wio Terminal כדי להשתמש בחיישן זמן המעוף המחובר אליו.

### משימה - תכנות חיישן זמן המעוף

1. צרו פרויקט Wio Terminal חדש לגמרי באמצעות PlatformIO. קראו לפרויקט `distance-sensor`. הוסיפו קוד לפונקציה `setup` כדי להגדיר את היציאה הטורית.

1. הוסיפו תלות בספרייה של Seeed עבור חיישן המרחק Grove Time of Flight לקובץ `platformio.ini` קובץ:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. ב- `main.cpp`, הוסיפו את הקוד הבא מתחת להוראות include הקיימות, כדי להגדיר מופע של המחלקה `Seeed_vl53l0x` שמשמשת לתקשורת עם חיישן זמן המעוף:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. הוסיפו את הקוד הבא בסוף הפונקציה `setup` כדי לאתחל את החיישן:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. בפונקציה `loop` קראו ערך מהחיישן:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    הקוד הזה מאתחל מבנה נתונים שאליו ייקראו הנתונים, ואז מעביר אותו לשיטה `PerformSingleRangingMeasurement` שתמלא אותו במדידת המרחק.

1. לאחר מכן, הציגו את מדידת המרחק ועכבו את התוכנית לשנייה אחת:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. בנו, העלו והפעילו את הקוד הזה. תוכלו לראות מדידות מרחק בצג הטורי. הציבו עצמים בקרבת החיישן ותראו את מדידת המרחק:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    מד הטווח נמצא בגב החיישן, לכן הקפידו להשתמש בצד הנכון בעת מדידת המרחק.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/he/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) תיקייה.

😀 תוכנית חיישן הקרבה שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->