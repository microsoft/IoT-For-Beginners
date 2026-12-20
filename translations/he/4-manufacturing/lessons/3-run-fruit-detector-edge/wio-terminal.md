# סיווג תמונה באמצעות מסווג תמונות מבוסס IoT Edge - Wio Terminal

בחלק זה של השיעור תשתמשו במסווג התמונות שפועל במכשיר IoT Edge.

## שימוש במסווג IoT Edge

אפשר להפנות את מכשיר ה-IoT לשימוש במסווג התמונות של IoT Edge. כתובת ה-URL של מסווג התמונות היא `http://<IP address or name>/image`, ולהחליף את `<IP address or name>` בכתובת ה-IP או בשם המארח של המחשב שמפעיל את IoT Edge.

### משימה - שימוש במסווג IoT Edge

1. פתחו את `fruit-quality-detector` של הפרויקט, אם הוא עדיין לא פתוח.

1. מסווג התמונות פועל כ-REST API באמצעות HTTP, ולא HTTPS, ולכן הקריאה צריכה להשתמש בלקוח WiFi שתומך בקריאות HTTP בלבד. פירוש הדבר שאין צורך באישור. מחקו את `CERTIFICATE` מתוך `config.h` הקובץ.

1. יש לעדכן את כתובת ה-URL של התחזית בקובץ `config.h` לכתובת ה-URL החדשה. אפשר גם למחוק את `PREDICTION_KEY` מכיוון שאין בו צורך.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    החליפו את `<URL>` בכתובת ה-URL של המסווג שלכם.

1. בקובץ `main.cpp`, שנו את הוראת ה-include של WiFi Client Secure כך שתייבא את גרסת HTTP הרגילה:

    ```cpp
    #include <WiFiClient.h>
    ```

1. שנו את ההצהרה של `WiFiClient` כך שתהיה הגרסה של HTTP:

    ```cpp
    WiFiClient client;
    ```

1. בחרו את השורה שמגדירה את האישור בלקוח ה-WiFi. הסירו את השורה `client.setCACert(CERTIFICATE);` מהפונקציה `connectWiFi` .

1. בפונקציה `classifyImage` , הסירו את השורה `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` שמגדירה את מפתח התחזית בכותרת.

1. העלו והפעילו את הקוד. כוונו את המצלמה לעבר פירות ולחצו על הלחצן C. הפלט יופיע בצג הטורי:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) .

😀 תוכנית סיווג איכות הפירות שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->