# שלוט בתאורת הלילה שלך דרך האינטרנט - Wio Terminal

בחלק הזה של השיעור תשלחו טלמטריה עם רמות האור מ-Wio Terminal שלכם אל מתווך MQTT.

## התקנת ספריות JSON של Arduino

דרך נפוצה לשליחת הודעות באמצעות MQTT היא שימוש ב-JSON. קיימת ספריית Arduino ל-JSON שמקלה על קריאה וכתיבה של מסמכי JSON.

### משימה

התקינו את ספריית Arduino JSON.

1. פתחו את פרויקט תאורת הלילה ב-VS Code.

1. הוסיפו את השורה הבאה כשורה נוספת לרשימת `lib_deps` שבקובץ `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    הדבר מייבא את [ArduinoJson](https://arduinojson.org), ספריית JSON ל-Arduino.

## פרסום טלמטריה

השלב הבא הוא ליצור מסמך JSON עם טלמטריה ולשלוח אותו אל מתווך MQTT.

### משימה - פרסום טלמטריה

פרסמו טלמטריה אל מתווך MQTT.

1. הוסיפו את הקוד הבא לתחתית הקובץ `config.h` כדי להגדיר את שם נושא הטלמטריה עבור מתווך MQTT:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    ה- `CLIENT_TELEMETRY_TOPIC` הוא הנושא שאליו ההתקן יפרסם את רמות האור.

1. פתחו את `main.cpp` כקובץ

1. הוסיפו את `#include` כהנחיה בראש הקובץ:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. הוסיפו את הקוד הבא בתוך הפונקציה `loop` ממש לפני `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    הקוד הזה קורא את רמת האור ויוצר מסמך JSON באמצעות ArduinoJson שמכיל את הרמה הזאת. לאחר מכן המסמך מסודר כמחרוזת ומתפרסם בנושא ה-MQTT של הטלמטריה באמצעות לקוח MQTT.

1. העלו את הקוד אל Wio Terminal שלכם והשתמשו בצג הטורי כדי לראות את רמות האור שנשלחות אל מתווך MQTT.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) תיקייה.

😀 שלחתם בהצלחה טלמטריה מההתקן שלכם.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->