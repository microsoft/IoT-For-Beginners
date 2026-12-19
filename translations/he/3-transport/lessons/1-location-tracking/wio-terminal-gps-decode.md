# פענוח נתוני GPS - Wio Terminal

בחלק זה של השיעור תפענחו את הודעות NMEA שנקראו מחיישן ה-GPS באמצעות Wio Terminal, ותפיקו מהן את קווי הרוחב והאורך.

## פענוח נתוני GPS

לאחר קריאת נתוני NMEA הגולמיים מהיציאה הטורית, ניתן לפענח אותם באמצעות ספריית NMEA בקוד פתוח.

### משימה - פענוח נתוני GPS

תכנתו את ההתקן לפענוח נתוני ה-GPS.

1. פתחו את `gps-sensor` פרויקט האפליקציה, אם הוא עדיין לא פתוח

1. הוסיפו תלות בספרייה [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) לפרויקט `platformio.ini` בקובץ. ספרייה זו כוללת קוד לפענוח נתוני NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. בקובץ `main.cpp`, הוסיפו הוראת include עבור ספריית TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. מתחת להצהרה של `Serial3`, הכריזו על אובייקט TinyGPSPlus לעיבוד משפטי NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. שנו את התוכן של הפונקציה `printGPSData` לקוד הבא:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    קוד זה קורא את התו הבא מהיציאה הטורית של UART ושולח אותו אל `gps` — מפענח NMEA. לאחר כל תו, הקוד יבדוק אם המפענח קרא משפט תקין, ואז יבדוק אם הוא קרא מיקום תקין. אם המיקום תקין, הוא ישלח אותו לצג הטורי, יחד עם מספר הלוויינים שתרמו לקביעת המיקום.

1. בנו והעלו את הקוד ל-Wio Terminal.

1. לאחר ההעלאה, תוכלו לעקוב אחר נתוני מיקום ה-GPS באמצעות הצג הטורי.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) תיקייה.

😀 תוכנית חיישן ה-GPS שלכם עם פענוח נתונים פועלת בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->