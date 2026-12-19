# Wio Terminal

התקן [Wio Terminal של Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) הוא מיקרו-בקר תואם Arduino, עם WiFi וחיישנים ומפעילים מובנים, וכן יציאות להוספת חיישנים ומפעילים באמצעות מערכת חומרה בשם [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal של Seeed Studios](../../../../../translated_images/he/wio-terminal.b8299ee16587db9a.webp)

## הגדרה

כדי להשתמש ב-Wio Terminal, יש להתקין תוכנות חינמיות במחשב. יש גם לעדכן את הקושחה של Wio Terminal לפני שניתן יהיה לחבר אותו ל-WiFi.

### משימה - הגדרה

התקינו את התוכנות הנדרשות ועדכנו את הקושחה.

1. התקינו את Visual Studio Code (VS Code). זהו העורך שבו תשתמשו כדי לכתוב את הקוד של ההתקן ב-C/C++. עיינו בתיעוד [של VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) לקבלת הוראות להתקנת VS Code.

    > 💁 סביבת פיתוח משולבת נוספת ופופולרית לפיתוח ב-Arduino היא [Arduino IDE](https://www.arduino.cc/en/software). אם אתם כבר מכירים את הכלי הזה, תוכלו להשתמש בו במקום VS Code ו-PlatformIO, אך ההוראות בשיעורים מבוססות על שימוש ב-VS Code.

1. התקינו את ההרחבה PlatformIO ל-VS Code. זוהי הרחבה ל-VS Code התומכת בתכנות מיקרו-בקרים ב-C/C++. עיינו בתיעוד [של ההרחבה PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) לקבלת הוראות להתקנת ההרחבה ב-VS Code. הרחבה זו תלויה בהרחבת Microsoft C/C++ לעבודה עם קוד C ו-C++, והרחבת C/C++ מותקנת אוטומטית בעת התקנת PlatformIO.

1. חברו את Wio Terminal למחשב. בתחתית Wio Terminal יש יציאת USB-C, שאותה יש לחבר ליציאת USB במחשב. Wio Terminal מגיע עם כבל USB-C ל-USB-A, אך אם במחשב שלכם יש רק יציאות USB-C, תזדקקו לכבל USB-C או למתאם USB-A ל-USB-C.

1. פעלו לפי ההוראות [בתיעוד סקירת ה-WiFi ב-Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) כדי להגדיר את Wio Terminal ולעדכן את הקושחה.

## שלום עולם

נהוג להתחיל לעבוד עם שפת תכנות או טכנולוגיה חדשה באמצעות יצירת יישום 'Hello World' - יישום קטן שמפיק פלט כמו הטקסט `"Hello World"` כדי להראות שכל הכלים מוגדרים כראוי.

יישום Hello World עבור Wio Terminal יאפשר לוודא ש-Visual Studio Code מותקן כראוי עם PlatformIO ומוגדר לפיתוח למיקרו-בקרים.

### יצירת פרויקט PlatformIO

השלב הראשון הוא יצירת פרויקט חדש באמצעות PlatformIO, המוגדר עבור Wio Terminal.

#### משימה - יצירת פרויקט PlatformIO

צרו את פרויקט PlatformIO.

1. חברו את Wio Terminal למחשב

1. הפעילו את VS Code

1. הסמל של PlatformIO יופיע בסרגל התפריט הצדדי:

    ![אפשרות PlatformIO בתפריט](../../../../../translated_images/he/vscode-platformio-menu.297be26b9733e5c4.webp)

    בחרו בפריט זה בתפריט, ואז בחרו *PIO Home -> Open*

    ![אפשרות הפתיחה של PlatformIO](../../../../../translated_images/he/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. במסך הפתיחה, בחרו בלחצן **+ New Project** כדי ליצור פרויקט חדש

    ![הלחצן ליצירת פרויקט חדש](../../../../../translated_images/he/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. הגדירו את הפרויקט באמצעות *Project Wizard*:

    1. תנו לפרויקט שלכם את השם `nightlight`

    1. בתפריט הנפתח *Board* הקלידו `WIO` כדי לסנן את הלוחות, ובחרו *Seeeduino Wio Terminal*

    1. השאירו את *Framework* כ- *Arduino*

    1. השאירו את תיבת הסימון *Use default location* מסומנת, או בטלו את הסימון ובחרו מיקום לפרויקט

    1. בחרו בלחצן **Finish** כדי לסיים

    ![אשף הפרויקט לאחר השלמת ההגדרות](../../../../../translated_images/he/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO יוריד את הרכיבים הדרושים להידור קוד עבור Wio Terminal וייצור את הפרויקט. פעולה זו עשויה להימשך מספר דקות.

### בחינת פרויקט PlatformIO

סייר הקבצים של VS Code יציג כמה קבצים ותיקיות שנוצרו על ידי האשף של PlatformIO.

#### תיקיות

* `.pio` - תיקייה זו מכילה נתונים זמניים ש-PlatformIO זקוק להם, כגון ספריות או קוד מהודר. היא נוצרת מחדש באופן אוטומטי אם היא נמחקת, ואין צורך להוסיף אותה לבקרת גרסאות אם משתפים את הפרויקט באתרים כגון GitHub.
* `.vscode` - תיקייה זו מכילה את ההגדרות המשמשות את PlatformIO ואת VS Code. היא נוצרת מחדש באופן אוטומטי אם היא נמחקת, ואין צורך להוסיף אותה לבקרת גרסאות אם משתפים את הפרויקט באתרים כגון GitHub.
* `include` - תיקייה זו מיועדת לקובצי כותרת חיצוניים הנדרשים בעת הוספת ספריות לקוד. לא תשתמשו בתיקייה זו באף אחד מהשיעורים.
* `lib` - תיקייה זו מיועדת לספריות חיצוניות שברצונכם לקרוא להן מהקוד. לא תשתמשו בתיקייה זו באף אחד מהשיעורים.
* `src` - תיקייה זו מכילה את קוד המקור הראשי של היישום. בתחילה היא תכיל קובץ יחיד - `main.cpp`.
* `test` - בתיקייה זו ניתן לשים בדיקות יחידה לקוד

#### קבצים

* `main.cpp` - קובץ זה בתיקייה `src` מכיל את נקודת הכניסה ליישום. פתחו את הקובץ והוא יכיל את הקוד הבא:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    כאשר ההתקן מופעל, מסגרת העבודה של Arduino תפעיל את הפונקציה `setup` פעם אחת, ולאחר מכן תפעיל את הפונקציה `loop` שוב ושוב עד לכיבוי ההתקן.

* `.gitignore` - קובץ זה מפרט את הקבצים והתיקיות שיש להתעלם מהם בעת הוספת הקוד לבקרת גרסאות באמצעות git, למשל בעת העלאה למאגר ב-GitHub.

* `platformio.ini` - קובץ זה מכיל הגדרות עבור ההתקן והיישום. פתחו את הקובץ והוא יכיל את הקוד הבא:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    המקטע `[env:seeed_wio_terminal]` מכיל הגדרות עבור Wio Terminal. אפשר להגדיר כמה מקטעי `env` כדי שניתן יהיה להדר את הקוד עבור כמה לוחות.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` מגדיר את החומרה שבה משתמש Wio Terminal (מיקרו-בקר המבוסס על ATSAMD51)
  * `board = seeed_wio_terminal` מגדיר את סוג לוח המיקרו-בקר (Wio Terminal)
  * `framework = arduino` מגדיר שהפרויקט משתמש במסגרת העבודה Arduino.

### כתיבת יישום Hello World

כעת אתם מוכנים לכתוב את יישום Hello World.

#### משימה - כתיבת יישום Hello World

כתבו את יישום Hello World.

1. פתחו את הקובץ `main.cpp` ב-VS Code

1. שנו את הקוד כך שיתאים לקוד הבא:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    הפונקציה `setup` מאתחלת חיבור ליציאה הטורית - במקרה זה, יציאת ה-USB המשמשת לחיבור Wio Terminal למחשב. הפרמטר `9600` הוא [קצב הבאוד](https://wikipedia.org/wiki/Symbol_rate) (המכונה גם קצב הסמלים), או המהירות שבה הנתונים יישלחו דרך היציאה הטורית, בסיביות לשנייה. הגדרה זו פירושה ש-9,600 סיביות (אפסים ואחדות) של נתונים נשלחות בכל שנייה. לאחר מכן הפונקציה ממתינה עד שהיציאה הטורית תהיה מוכנה.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. העבירו את Wio Terminal למצב העלאה. יש לעשות זאת בכל פעם שמעלים קוד חדש להתקן:

    1. משכו את מתג ההפעלה כלפי מטה פעמיים במהירות - הוא יחזור למצב הפעיל בכל פעם.

    1. בדקו את נורית המצב הכחולה שמימין ליציאת ה-USB. היא אמורה להבהב בפעימות.
    
    [![סרטון המציג כיצד להעביר את Wio Terminal למצב העלאה](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    לחצו על התמונה למעלה לצפייה בסרטון המדגים כיצד לעשות זאת.

1. בנו והעלו את הקוד אל Wio Terminal

    1. פתחו את לוח הפקודות של VS Code

    1. הקלידו `PlatformIO Upload` כדי לחפש את אפשרות ההעלאה, ובחרו *PlatformIO: Upload*

        ![אפשרות ההעלאה של PlatformIO בלוח הפקודות](../../../../../translated_images/he/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO יבנה את הקוד אוטומטית לפני ההעלאה, אם הדבר נדרש.

    1. הקוד יהודר ויועלה אל Wio Terminal

        > 💁 אם אתם משתמשים ב-macOS, תופיע הודעת *DISK NOT EJECTED PROPERLY* . הסיבה לכך היא ש-Wio Terminal מחובר ככונן כחלק מתהליך צריבת הקושחה, ומנותק כאשר הקוד המהודר נכתב להתקן. אפשר להתעלם מההודעה.

    ⚠️ אם מתקבלות שגיאות על כך שיציאת ההעלאה אינה זמינה, ודאו תחילה ש-Wio Terminal מחובר למחשב, מופעל באמצעות המתג בצד שמאל של המסך ונמצא במצב העלאה. הנורית הירוקה בתחתית אמורה לדלוק, והנורית הכחולה אמורה להבהב בפעימות. אם השגיאה עדיין מופיעה, משכו שוב את מתג ההפעלה/כיבוי כלפי מטה פעמיים ברצף מהיר כדי להעביר את Wio Terminal למצב העלאה, ונסו להעלות שוב.

ל-PlatformIO יש צג טורי שיכול לנטר נתונים הנשלחים מ-Wio Terminal דרך כבל ה-USB. כך אפשר לנטר את הנתונים שנשלחים על ידי הפקודה `Serial.println("Hello World");` .

1. פתחו את לוח הפקודות של VS Code

1. הקלידו `PlatformIO Serial` כדי לחפש את אפשרות הצג הטורי, ובחרו *PlatformIO: Serial Monitor*

    ![אפשרות הצג הטורי של PlatformIO בלוח הפקודות](../../../../../translated_images/he/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    מסוף חדש ייפתח, והנתונים הנשלחים דרך היציאה הטורית יוזרמו אליו:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` יודפס בצג הטורי כל 5 שניות.

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 תוכנית ה-'Hello World' שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->