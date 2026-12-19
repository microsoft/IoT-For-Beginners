# פרסום הטמפרטורה - Wio Terminal

בחלק זה של השיעור תפרסמו את ערכי הטמפרטורה שזוהו על ידי Wio Terminal באמצעות MQTT, כדי שניתן יהיה להשתמש בהם בהמשך לחישוב GDD.

## פרסום הטמפרטורה

לאחר קריאת הטמפרטורה, ניתן לפרסם אותה באמצעות MQTT לקוד 'שרת' כלשהו, שיקרא את הערכים וישמור אותם כדי שיהיו מוכנים לשימוש בחישוב GDD. בקרי מיקרו אינם קוראים את השעה מהאינטרנט ואינם עוקבים אחריה באמצעות שעון זמן אמת כברירת מחדל. יש לתכנת את המכשיר לעשות זאת, בהנחה שיש לו את החומרה הדרושה.

כדי לפשט את הדברים בשיעור הזה, השעה לא תישלח עם נתוני החיישן. במקום זאת, ניתן להוסיף אותה מאוחר יותר בקוד השרת, עם קבלת ההודעות.

### משימה

תכנתו את המכשיר לפרסם את נתוני הטמפרטורה.

1. פתחו את `temperature-sensor` פרויקט Wio Terminal

1. חזרו על השלבים שביצעתם בשיעור 4 כדי להתחבר ל-MQTT ולשלוח נתוני טלמטריה. תשתמשו באותו מתווך Mosquitto ציבורי.

    השלבים לכך הם:

    - הוסיפו את ספריות Seeed WiFi ו-MQTT לקובץ `.ini` של
    - הוסיפו את קובץ התצורה ואת הקוד להתחברות ל-WiFi
    - הוסיפו את הקוד להתחברות למתווך MQTT
    - הוסיפו את הקוד לפרסום נתוני טלמטריה

    > ⚠️ עיינו ב [ההוראות להתחברות ל-MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) וב [ההוראות לשליחת נתוני טלמטריה](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) משיעור 4, אם יש צורך.

1. ודאו שה `CLIENT_NAME` שבקובץ ה `config.h` כותרת משקף את הפרויקט הזה:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. במקום לשלוח ערך של אור, שלחו עבור נתוני הטלמטריה את ערך הטמפרטורה שנקרא מחיישן DHT, במאפיין של מסמך JSON שנקרא `temperature` על ידי שינוי הפונקציה `loop` בקובץ `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. אין צורך לקרוא את ערך הטמפרטורה לעיתים קרובות — הוא לא ישתנה הרבה בפרק זמן קצר, לכן הגדירו את `delay` בפונקציה `loop` ל-10 דקות:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 הפונקציה `delay` מקבלת את הזמן באלפיות שנייה, ולכן כדי להקל על קריאת הערך, הוא מועבר כתוצאה של חישוב. יש 1,000ms בשנייה ו-60s בדקה, ולכן 10 כפול (60s בדקה) כפול (1000ms בשנייה) נותנים השהיה של 10 דקות.

1. העלו את הקוד הזה ל-Wio Terminal והשתמשו בצג הטורי כדי לראות את הטמפרטורה שנשלחת למתווך MQTT.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) של.

😀 פרסמתם בהצלחה את הטמפרטורה כנתוני טלמטריה מהמכשיר שלכם.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->