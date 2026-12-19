# מדידת טמפרטורה - Wio Terminal

בחלק זה של השיעור תוסיפו חיישן טמפרטורה ל-Wio Terminal שלכם ותקראו ממנו ערכי טמפרטורה.

## חומרה

ה-Wio Terminal זקוק לחיישן טמפרטורה.

החיישן שבו תשתמשו הוא [חיישן לחות וטמפרטורה DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), המשלב שני חיישנים באריזה אחת. זהו חיישן נפוץ למדי, וישנם חיישנים רבים הזמינים מסחרית המשלבים טמפרטורה, לחות ולעיתים גם לחץ אטמוספרי. רכיב חיישן הטמפרטורה הוא בעל מקדם טמפרטורה שלילי (NTC) — תרמיסטור שהתנגדותו פוחתת ככל שהטמפרטורה עולה.

זהו חיישן דיגיטלי, ולכן יש בו ממיר ADC מובנה ליצירת אות דיגיטלי המכיל את נתוני הטמפרטורה והלחות שהמיקרו־בקר יכול לקרוא.

### חיבור חיישן הטמפרטורה

ניתן לחבר את חיישן הטמפרטורה Grove ליציאה הדיגיטלית של Wio Terminal.

#### משימה - חיבור חיישן הטמפרטורה

חברו את חיישן הטמפרטורה.

![חיישן טמפרטורה Grove](../../../../../translated_images/he/grove-dht11.07f8eafceee17004.webp)

1. חברו קצה אחד של כבל Grove לשקע שבחיישן הלחות והטמפרטורה. ניתן להכניס אותו רק בכיוון אחד.

1. כאשר Wio Terminal מנותק מהמחשב או ממקור מתח אחר, חברו את הקצה השני של כבל Grove לשקע Grove הימני ב-Wio Terminal, כשאתם מסתכלים על המסך. זהו השקע הרחוק ביותר מכפתור ההפעלה.

![חיישן הטמפרטורה Grove מחובר לשקע הימני](../../../../../translated_images/he/wio-temperature-sensor.2934928f38c7f79a.webp)

## תכנות חיישן הטמפרטורה

כעת ניתן לתכנת את Wio Terminal כך שישתמש בחיישן הטמפרטורה המחובר אליו.

### משימה: תכנות חיישן הטמפרטורה

תכנתו את ההתקן.

1. צרו פרויקט Wio Terminal חדש לגמרי באמצעות PlatformIO. קראו לפרויקט הזה `temperature-sensor`. הוסיפו קוד בפונקציה `setup` כדי להגדיר את היציאה הטורית.

    > ⚠️ תוכלו לעיין ב [הוראות ליצירת פרויקט PlatformIO בפרויקט 1, שיעור 1, אם יש בכך צורך](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. הוסיפו תלות ספרייה עבור ספריית חיישן הלחות והטמפרטורה Seeed Grove לקובץ `platformio.ini` של הפרויקט:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ תוכלו לעיין ב [הוראות להוספת ספריות לפרויקט PlatformIO בפרויקט 1, שיעור 4, אם יש בכך צורך](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. הוסיפו את ההנחיות הבאות `#include` לראש הקובץ, מתחת להנחיות הקיימות `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    הדבר מייבא את הקבצים הדרושים לתקשורת עם החיישן. קובץ ה- `DHT.h` מכיל את הקוד של החיישן עצמו, והוספת קובץ ה- `SPI.h` מוודאת שהקוד הדרוש לתקשורת עם החיישן מקושר בעת הידור האפליקציה.

1. לפני הפונקציה`setup` הכריזו על חיישן DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    הדבר מכריז על מופע של המחלקה `DHT` המנהלת את חיישן ה- **דיגיטלי**- **לחות**ו- **טמפרטורה**. החיישן מחובר ליציאה `D0`, שקע Grove הימני ב-Wio Terminal. הפרמטר השני מציין לקוד שהחיישן שבו משתמשים הוא *DHT11* — הספרייה שבה אתם משתמשים תומכת גם בגרסאות אחרות של חיישן זה.

1. בפונקציה `setup` הוסיפו קוד להגדרת החיבור הטורי:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. בסוף הפונקציה `setup` , אחרי ההנחיה האחרונה `delay`, הוסיפו קריאה להפעלת חיישן DHT:

    ```cpp
    dht.begin();
    ```

1. בפונקציה `loop` הוסיפו קוד לקריאת החיישן ולהדפסת הטמפרטורה ליציאה הטורית:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    קוד זה מכריז על מערך ריק של שני ערכי float ומעביר אותו לקריאה אל `readTempAndHumidity` במופע `DHT` . קריאה זו ממלאת את המערך בשני ערכים: הלחות נמצאת באיבר מספר 0 במערך (זכרו שב-C++ המערכים מתחילים באינדקס 0, ולכן איבר מספר 0 הוא האיבר הראשון במערך), והטמפרטורה נמצאת באיבר מספר 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. בנו את הקוד והעלו אותו ל-Wio Terminal.

    > ⚠️ תוכלו לעיין ב [הוראות ליצירת פרויקט PlatformIO בפרויקט 1, שיעור 1, אם יש בכך צורך](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. לאחר ההעלאה, תוכלו לעקוב אחר הטמפרטורה באמצעות הצג הטורי:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 תוכנית חיישן הטמפרטורה שלכם פועלת בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->