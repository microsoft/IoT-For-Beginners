# שלוט במנורת הלילה שלך דרך האינטרנט - Wio Terminal

יש לתכנת את התקן ה-IoT כדי שיתקשר עם *test.mosquitto.org* באמצעות MQTT, כדי לשלוח ערכי טלמטריה עם הקריאה מחיישן האור ולקבל פקודות לשליטה בנורית ה-LED.

בחלק זה של השיעור תחברו את Wio Terminal שלכם למתווך MQTT.

## התקנת ספריות Arduino ל-WiFi ול-MQTT

כדי לתקשר עם מתווך MQTT, עליכם להתקין כמה ספריות Arduino שישמשו את שבב ה-WiFi ב-Wio Terminal ויאפשרו תקשורת עם MQTT. בפיתוח למכשירי Arduino ניתן להשתמש במגוון רחב של ספריות שמכילות קוד פתוח ומספקות מגוון עצום של יכולות. Seeed מפרסמת ספריות עבור Wio Terminal שמאפשרות לו לתקשר דרך WiFi. מפתחים אחרים פרסמו ספריות לתקשורת עם מתווכי MQTT, ובהן תשתמשו במכשיר שלכם.

הספריות האלה מסופקות כקוד מקור שאפשר לייבא באופן אוטומטי ל-PlatformIO ולקמפל עבור המכשיר שלכם. כך ספריות Arduino יפעלו בכל מכשיר שתומך במסגרת Arduino, בהנחה שיש במכשיר את החומרה הספציפית הדרושה לספרייה. ספריות מסוימות, כגון ספריות ה-WiFi של Seeed, מיועדות לחומרה מסוימת.

אפשר להתקין ספריות באופן גלובלי ולקמפל אותן לפי הצורך, או להתקין אותן בפרויקט מסוים. עבור מטלה זו, הספריות יותקנו בפרויקט.

✅ תוכלו ללמוד עוד על ניהול ספריות ועל איתור והתקנה של ספריות בתיעוד של [ספריות PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### משימה - התקנת ספריות Arduino ל-WiFi ול-MQTT

התקינו את ספריות Arduino.

1. פתחו ב-VS Code את פרויקט מנורת הלילה.

1. הוסיפו את הקטע הבא בסוף הקובץ `platformio.ini` ‎:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    פעולה זו מייבאת את ספריות ה-WiFi של Seeed. התחביר של `@ <number>` מתייחס למספר גרסה מסוים של הספרייה.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. הוסיפו את הקטע הבא אל `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    פעולה זו מייבאת את [PubSubClient](https://github.com/knolleary/pubsubclient), לקוח MQTT עבור Arduino

## התחברות ל-WiFi

כעת אפשר לחבר את Wio Terminal ל-WiFi.

### משימה - התחברות ל-WiFi

חברו את Wio Terminal ל-WiFi.

1. צרו קובץ חדש בתיקייה `src` בשם `config.h`. תוכלו לעשות זאת על ידי בחירת `src` התיקייה או `main.cpp` הקובץ שבתוכה, ולאחר מכן בחירת הלחצן **קובץ חדש** בסייר. הלחצן הזה מופיע רק כשהסמן נמצא מעל הסייר.

    ![הלחצן ליצירת קובץ חדש](../../../../../translated_images/he/vscode-new-file-button.182702340fe6723c.webp)

1. הוסיפו לקובץ הזה את הקוד הבא כדי להגדיר קבועים עבור פרטי הגישה שלכם ל-WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    החליפו את `<SSID>` ב-SSID של רשת ה-WiFi שלכם. החליפו את `<PASSWORD>` בסיסמת ה-WiFi שלכם.

1. פתחו את הקובץ `main.cpp` ‎

1. הוסיפו את ההנחיות הבאות `#include` בראש הקובץ:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    הפעולה כוללת קובצי כותרת של הספריות שהוספתם קודם, וכן את קובץ הכותרת של התצורה. קובצי הכותרת האלה נחוצים כדי להורות ל-PlatformIO לכלול את הקוד מהספריות. אם לא תכללו במפורש את קובצי הכותרת האלה, חלק מהקוד לא יקונמפל ותקבלו שגיאות קומפילציה.

1. הוסיפו את הקוד הבא לפני הפונקציה `setup` ‎:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    הקוד הזה ממשיך בלולאה כל עוד המכשיר אינו מחובר ל-WiFi, ומנסה להתחבר באמצעות ה-SSID והסיסמה מקובץ הכותרת של התצורה.

1. הוסיפו קריאה לפונקציה הזאת בתחתית הפונקציה `setup` ‎, לאחר הגדרת הפינים.

    ```cpp
    connectWiFi();
    ```

1. העלו את הקוד הזה למכשיר שלכם כדי לבדוק שהחיבור ל-WiFi פועל. אתם אמורים לראות את ההודעה הזאת בצג הטורי.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## התחברות ל-MQTT

לאחר חיבור Wio Terminal ל-WiFi, הוא יכול להתחבר למתווך MQTT.

### משימה - התחברות ל-MQTT

התחברו למתווך MQTT.

1. הוסיפו את הקוד הבא בתחתית הקובץ `config.h` כדי להגדיר את פרטי החיבור למתווך MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    החליפו את `<ID>` במזהה ייחודי שישמש כשם של לקוח המכשיר הזה ובהמשך גם לנושאים שהמכשיר הזה מפרסם ונרשם אליהם. המתווך של *test.mosquitto.org* הוא ציבורי ומשמש אנשים רבים, כולל תלמידים אחרים שעובדים על המטלה הזאת. שימוש בשם ייחודי ללקוח MQTT ובשמות נושאים ייחודיים יבטיח שהקוד שלכם לא יתנגש בקוד של אחרים. תזדקקו למזהה הזה גם בעת יצירת קוד השרת בהמשך המטלה.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. פתחו את הקובץ `main.cpp` ‎, והוסיפו את הקוד הבא אחרי הפונקציה `connectWiFi` ‎ ולפני הפונקציה `setup` ‎:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    הקוד הזה יוצר לקוח WiFi באמצעות ספריות ה-WiFi של Wio Terminal ומשתמש בו כדי ליצור לקוח MQTT.

1. מתחת לקוד הזה הוסיפו את הקטע הבא:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    הפונקציה הזאת בודקת את החיבור למתווך MQTT ומתחברת מחדש אם החיבור נותק. היא פועלת בלולאה כל עוד אין חיבור ומנסה להתחבר באמצעות שם הלקוח הייחודי שהוגדר בקובץ הכותרת של התצורה.

    If the connection fails, it retries after 5 seconds.

1. הוסיפו את הקוד הבא מתחת לפונקציה `reconnectMQTTClient` ‎:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    הקוד הזה מגדיר את מתווך MQTT עבור הלקוח, וכן מגדיר את פונקציית החזרה שתופעל בעת קבלת הודעה. לאחר מכן הוא מנסה להתחבר למתווך.

1. קראו לפונקציה `createMQTTClient` ‎ בתוך הפונקציה `setup` ‎, לאחר שהחיבור ל-WiFi הושלם.

1. החליפו את כל הפונקציה `loop` ‎ בקטע הבא:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    הקוד הזה מתחיל בהתחברות מחדש למתווך MQTT. קל לנתק את החיבורים האלה, לכן כדאי לבדוק באופן קבוע אם יש צורך להתחבר מחדש. לאחר מכן הוא קורא ל `loop` של לקוח MQTT כדי לעבד הודעות שמגיעות בנושא שאליו נרשמתם. היישום הזה פועל בתהליכון יחיד, ולכן אי אפשר לקבל הודעות בתהליכון רקע. כתוצאה מכך, יש להקצות זמן בתהליכון הראשי לעיבוד הודעות שממתינות בחיבור הרשת.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. העלו את הקוד ל-Wio Terminal שלכם והשתמשו בצג הטורי כדי לראות את המכשיר מתחבר ל-WiFi ול-MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ‎.

😀 התחברתם בהצלחה את המכשיר שלכם למתווך MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->