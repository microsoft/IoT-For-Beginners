# קריאת נתוני GPS - Wio Terminal

בחלק זה של השיעור, תוסיפו חיישן GPS ל-Wio Terminal שלכם ותקראו ממנו ערכים.

## חומרה

ה-Wio Terminal זקוק לחיישן GPS.

החיישן שבו תשתמשו הוא [חיישן Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). חיישן זה יכול להתחבר למספר מערכות GPS כדי להשיג מיקום במהירות ובדיוק. החיישן מורכב משני חלקים — הרכיבים האלקטרוניים המרכזיים של החיישן ואנטנה חיצונית המחוברת אליהם בחוט דק כדי לקלוט את גלי הרדיו מהלוויינים.

זהו חיישן UART, ולכן הוא שולח נתוני GPS דרך UART.

### חיבור חיישן ה-GPS

אפשר לחבר את חיישן Grove GPS ל-Wio Terminal.

#### משימה - חיבור חיישן ה-GPS

חברו את חיישן ה-GPS.

![חיישן Grove GPS](../../../../../translated_images/he/grove-gps-sensor.247943bf69b03f0d.webp)

1. הכניסו קצה אחד של כבל Grove לשקע שבחיישן ה-GPS. אפשר להכניס אותו רק בכיוון אחד.

1. כאשר ה-Wio Terminal מנותק מהמחשב או ממקור חשמל אחר, חברו את הקצה השני של כבל Grove לשקע Grove שבצד שמאל של ה-Wio Terminal, כשאתם מסתכלים על המסך. זהו השקע הקרוב ביותר ללחצן ההפעלה.

    ![חיישן Grove GPS מחובר לשקע השמאלי](../../../../../translated_images/he/wio-gps-sensor.19fd52b81ce58095.webp)

1. מקמו את חיישן ה-GPS כך שלאנטנה המחוברת אליו תהיה גישה לשמיים — רצוי ליד חלון פתוח או בחוץ. קל יותר לקבל אות ברור כאשר אין דבר שחוסם את האנטנה.

1. כעת תוכלו לחבר את ה-Wio Terminal למחשב.

1. בחיישן ה-GPS יש שתי נוריות LED — נורית כחולה מהבהבת כשנתונים משודרים, ונורית ירוקה מהבהבת מדי שנייה כשמתקבלים נתונים מלוויינים. ודאו שהנורית הכחולה מהבהבת כשאתם מפעילים את ה-Wio Terminal. לאחר כמה דקות הנורית הירוקה תהבהב — אם לא, ייתכן שתצטרכו לשנות את מיקום האנטנה.

## תכנות חיישן ה-GPS

כעת אפשר לתכנת את ה-Wio Terminal להשתמש בחיישן ה-GPS המחובר אליו.

### משימה - תכנות חיישן ה-GPS

תכנתו את ההתקן.

1. צרו פרויקט חדש לגמרי של Wio Terminal באמצעות PlatformIO. קראו לפרויקט `gps-sensor`. הוסיפו קוד בפונקציה `setup` כדי להגדיר את היציאה הטורית.

1. הוסיפו את הוראת include הבאה בראש הקובץ `main.cpp` . הוראה זו כוללת קובץ כותרת עם פונקציות להגדרת שקע Grove השמאלי עבור UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. מתחת לכך, הוסיפו את שורת הקוד הבאה כדי להצהיר על חיבור יציאה טורית ליציאת UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. עליכם להוסיף קוד כדי לנתב מחדש כמה מטפלי אותות פנימיים ליציאה הטורית הזו. הוסיפו את הקוד הבא מתחת להצהרת `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. בפונקציה `setup` שמתחת, במקום שבו מוגדרת יציאת `Serial` , הגדירו את יציאת UART הטורית באמצעות הקוד הבא:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. מתחת לקוד הזה, בפונקציה `setup` , הוסיפו את הקוד הבא כדי לחבר את פין Grove ליציאה הטורית:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. הוסיפו את הפונקציה הבאה לפני הפונקציה `loop` כדי לשלוח את נתוני ה-GPS לצג הטורי:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. בפונקציה `loop` , הוסיפו את הקוד הבא כדי לקרוא נתונים מיציאה טורית UART ולהדפיס את הפלט לצג הטורי:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    הקוד הזה קורא נתונים מיציאה טורית UART. הפונקציה `readStringUntil` קוראת עד לתו סיום, במקרה זה תו של שורה חדשה. כך נקרא משפט NMEA שלם (משפטי NMEA מסתיימים בתו של שורה חדשה). כל עוד אפשר לקרוא נתונים מיציאה טורית UART, הם נקראים ונשלחים לצג הטורי באמצעות הפונקציה `printGPSData` . כשלא ניתן לקרוא עוד נתונים, הפונקציה `loop` ממתינה שנייה אחת (1,000ms).

1. בנו והעלו את הקוד ל-Wio Terminal.

1. לאחר העלאת הקוד, תוכלו לצפות בנתוני ה-GPS באמצעות הצג הטורי.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 התוכנית של חיישן ה-GPS שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->