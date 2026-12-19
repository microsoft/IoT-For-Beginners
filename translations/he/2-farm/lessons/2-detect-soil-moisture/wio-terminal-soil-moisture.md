# מדידת לחות הקרקע – Wio Terminal

בחלק הזה של השיעור תחברו ל-Wio Terminal חיישן קיבולי ללחות הקרקע ותקראו ממנו ערכים.

## חומרה

ל-Wio Terminal דרוש חיישן קיבולי ללחות הקרקע.

החיישן שבו תשתמשו הוא [חיישן קיבולי ללחות הקרקע](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), המודד את לחות הקרקע באמצעות זיהוי הקיבול החשמלי של הקרקע, תכונה שמשתנה עם שינויי הלחות. ככל שלחות הקרקע עולה, המתח יורד.

זהו חיישן אנלוגי, ולכן הוא מתחבר לפינים אנלוגיים ב-Wio Terminal, ומשתמש בממיר ADC מובנה כדי ליצור ערך בטווח 0–1,023.

### חיבור חיישן לחות הקרקע

אפשר לחבר את חיישן לחות הקרקע של Grove ליציאה האנלוגית/הדיגיטלית הניתנת להגדרה של Wio Terminal.

#### משימה – חיבור חיישן לחות הקרקע

חברו את חיישן לחות הקרקע.

![חיישן לחות קרקע של Grove](../../../../../translated_images/he/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. הכניסו קצה אחד של כבל Grove לשקע שבחיישן לחות הקרקע. אפשר להכניס אותו רק בכיוון אחד.

1. כאשר Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove הימני ב-Wio Terminal, כשאתם מביטים במסך. זהו השקע הרחוק ביותר מכפתור ההפעלה.

![חיישן לחות הקרקע של Grove מחובר לשקע הימני](../../../../../translated_images/he/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. הכניסו את חיישן לחות הקרקע לאדמה. עליו מסומן ״קו הגבול העליון״ — קו לבן לרוחב החיישן. הכניסו את החיישן עד לקו הזה, אך לא מעבר לו.

![חיישן לחות הקרקע של Grove באדמה](../../../../../translated_images/he/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. כעת אפשר לחבר את Wio Terminal למחשב.

## תכנות חיישן לחות הקרקע

כעת אפשר לתכנת את Wio Terminal לשימוש בחיישן לחות הקרקע המחובר אליו.

### משימה – תכנות חיישן לחות הקרקע

תכנתו את ההתקן.

1. צרו פרויקט חדש לגמרי של Wio Terminal באמצעות PlatformIO. קראו לפרויקט `soil-moisture-sensor`. הוסיפו קוד לפונקציית `setup` כדי להגדיר את היציאה הטורית.

    > ⚠️ אפשר לעיין ב [ההוראות ליצירת פרויקט PlatformIO בפרויקט 1, שיעור 1, אם יש צורך](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. אין ספרייה עבור החיישן הזה, ולכן אפשר לקרוא מהפין האנלוגי באמצעות פונקציית Arduino המובנית [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . התחילו בהגדרת הפין האנלוגי כקלט, כדי שניתן יהיה לקרוא ממנו ערכים, והוסיפו את הקוד הבא לפונקציית `setup` .

    ```cpp
    pinMode(A0, INPUT);
    ```

    הקוד הזה מגדיר את פין `A0` , הפין המשולב האנלוגי/הדיגיטלי, כפין קלט שממנו ניתן לקרוא מתח.

1. הוסיפו את הקוד הבא לפונקציית `loop` כדי לקרוא את המתח מהפין הזה:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. מתחת לקוד הזה, הוסיפו את הקוד הבא כדי להדפיס את הערך ליציאה הטורית:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. לבסוף, הוסיפו השהיה של 10 שניות בסוף:

    ```cpp
    delay(10000);
    ```

1. בנו והעלו את הקוד ל-Wio Terminal.

    > ⚠️ אפשר לעיין ב [ההוראות ליצירת פרויקט PlatformIO בפרויקט 1, שיעור 1, אם יש צורך](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. לאחר העלאת הקוד, תוכלו לעקוב אחר לחות הקרקע באמצעות הצג הטורי. הוסיפו מעט מים לאדמה או הוציאו ממנה את החיישן, ובדקו כיצד הערך משתנה.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    בפלט לדוגמה שלמעלה אפשר לראות שהמתח יורד כשמוסיפים מים.

> 💁 אפשר למצוא את הקוד הזה בתיקייה [הקוד/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 תוכנית חיישן לחות הקרקע שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->