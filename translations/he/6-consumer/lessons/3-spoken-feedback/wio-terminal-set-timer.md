# הגדרת טיימר - Wio Terminal

בחלק הזה של השיעור, תקראו לקוד ללא שרת כדי להבין את הדיבור, ותגדירו טיימר ב-Wio Terminal על סמך התוצאות.

## הגדרת טיימר

צריך לשלוח את הטקסט שמתקבל מקריאת המרת הדיבור לטקסט אל הקוד ללא שרת, כדי שיעובד באמצעות LUIS ויחזיר את מספר השניות של הטיימר. אפשר להשתמש במספר השניות הזה כדי להגדיר טיימר.

בקרי מיקרו אינם תומכים באופן מובנה בריבוי תהליכונים ב-Arduino, ולכן אין מחלקות טיימר סטנדרטיות כמו אלה שאפשר למצוא בעת כתיבת קוד ב-Python או בשפות אחרות ברמה גבוהה. במקום זאת, אפשר להשתמש בספריות טיימר שפועלות על ידי מדידת הזמן שחלף בפונקציית `loop` וקריאה לפונקציות כשהזמן מסתיים.

### משימה - שליחת הטקסט לפונקציה ללא שרת

1. פתחו את `smart-timer` הפרויקט ב-VS Code, אם הוא עדיין לא פתוח.

1. פתחו את `config.h` קובץ הכותרת והוסיפו את כתובת ה-URL של אפליקציית הפונקציות שלכם:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    החליפו את `<URL>` בכתובת ה-URL של אפליקציית הפונקציות שלכם, שאותה קיבלתם בשלב האחרון של השיעור הקודם, והפנו אותה אל כתובת ה-IP של המחשב המקומי שבו אפליקציית הפונקציות פועלת.

1. צרו קובץ חדש בתיקיית `src` בשם `language_understanding.h`. הקובץ ישמש להגדרת מחלקה שתשלח את הדיבור שזוהה אל אפליקציית הפונקציות שלכם, כדי להמיר אותו למספר שניות באמצעות LUIS.

1. הוסיפו את הקוד הבא בראש הקובץ:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    הקוד הזה כולל כמה קובצי כותרת נחוצים.

1. הגדירו מחלקה בשם `LanguageUnderstanding`, והכריזו על מופע של המחלקה הזאת:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. כדי לקרוא לאפליקציית הפונקציות שלכם, צריך להכריז על לקוח WiFi. הוסיפו את הקוד הבא למקטע `private` של המחלקה:

    ```cpp
    WiFiClient _client;
    ```

1. במקטע `public` הכריזו על מתודה בשם `GetTimerDuration` שתקרא לאפליקציית הפונקציות:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. במתודה `GetTimerDuration` הוסיפו את הקוד הבא כדי ליצור את ה-JSON שיישלח לאפליקציית הפונקציות:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    הקוד הזה ממיר את הטקסט שמועבר למתודה `GetTimerDuration` ל-JSON הבא:

    ```json
    {
        "text" : "<text>"
    }
    ```

    כאשר `<text>` הוא הטקסט שמועבר לפונקציה.

1. מתחת לזה, הוסיפו את הקוד הבא כדי לבצע קריאה לאפליקציית הפונקציות:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    הקוד הזה שולח בקשת POST לאפליקציית הפונקציות, מעביר את גוף ה-JSON ומקבל את קוד התגובה.

1. הוסיפו את הקוד הבא מתחת לזה:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    הקוד הזה בודק את קוד התגובה. אם הוא 200 (הצלחה), מספר השניות של הטיימר נשלף מגוף התגובה. אחרת, שגיאה נשלחת לצג הטורי ומספר השניות נקבע ל-0.

1. הוסיפו את הקוד הבא בסוף המתודה כדי לסגור את חיבור ה-HTTP ולהחזיר את מספר השניות:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. בקובץ `main.cpp` כללו את קובץ הכותרת החדש הזה:

    ```cpp
    #include "speech_to_text.h"
    ```

1. בסוף הפונקציה `processAudio` קראו למתודה `GetTimerDuration` כדי לקבל את משך הטיימר:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    הפעולה הזאת ממירה את הטקסט שהתקבל מהקריאה למחלקה `SpeechToText` למספר השניות של הטיימר.

### משימה - הגדרת טיימר

אפשר להשתמש במספר השניות כדי להגדיר טיימר.

1. הוסיפו את התלות הבאה של ספרייה לקובץ `platformio.ini` כדי להוסיף ספרייה להגדרת טיימר:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. הוסיפו הוראת include עבור הספרייה הזאת לקובץ `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. מעל לפונקציה `processAudio` הוסיפו את הקוד הבא:

    ```cpp
    auto timer = timer_create_default();
    ```

    הקוד הזה מכריז על טיימר בשם `timer`.

1. מתחת לזה, הוסיפו את הקוד הבא:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    הפונקציה הזאת `say` תמיר בהמשך טקסט לדיבור, אבל לעת עתה היא רק תכתוב את הטקסט שהועבר אליה לצג הטורי.

1. מתחת לפונקציה `say` הוסיפו את הקוד הבא:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    זוהי פונקציית callback שתיקרא כשתוקפו של טיימר יפוג. היא מקבלת הודעה שתיאמר כשהטיימר יסתיים. אפשר לגרום לטיימרים לחזור על עצמם, ואפשר לשלוט בכך באמצעות ערך ההחזרה של ה-callback הזה — הוא מחזיר `false`, כדי להורות לטיימר לא לפעול שוב.

1. הוסיפו את הקוד הבא בסוף הפונקציה `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    הקוד הזה בודק את מספר השניות הכולל, ואם הוא 0, הוא יוצא מהקריאה לפונקציה כדי שלא יוגדרו טיימרים. לאחר מכן הוא ממיר את מספר השניות הכולל לדקות ולשניות.

1. מתחת לקוד הזה, הוסיפו את הקוד הבא כדי ליצור הודעה שתודיע כשהטיימר מופעל:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. מתחת לזה, הוסיפו קוד דומה ליצירת הודעה שתודיע כשהטיימר הסתיים:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. אחרי זה, הכריזו על הודעת תחילת הטיימר:

    ```cpp
    say(begin_message);
    ```

1. בסוף הפונקציה הזאת, הפעילו את הטיימר:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    הפעולה הזאת מפעילה את הטיימר. הטיימר מוגדר באמצעות אלפיות שנייה, ולכן מכפילים את מספר השניות הכולל ב-1,000 כדי להמיר אותו לאלפיות שנייה. הפונקציה `timerExpired` מועברת בתור ה-callback, והערך `end_message` מועבר כארגומנט ל-callback. ה-callback הזה מקבל רק `void *` ארגומנטים, ולכן המחרוזת מומרת בהתאם.

1. לבסוף, הטיימר צריך לבצע *פעימת שעון*, והדבר נעשה בפונקציה `loop` הוסיפו את הקוד הבא בסוף הפונקציה `loop` :

    ```cpp
    timer.tick();
    ```

1. בנו את הקוד הזה, העלו אותו ל-Wio Terminal ובדקו אותו באמצעות הצג הטורי. כשתראו `Ready` בצג הטורי, לחצו על כפתור C (זה שנמצא בצד שמאל, הקרוב ביותר למתג ההפעלה), ודברו. ארבע שניות של שמע ייקלטו, יומרו לטקסט ואז יישלחו לאפליקציית הפונקציות שלכם, ויוגדר טיימר. ודאו שאפליקציית הפונקציות פועלת באופן מקומי.

    תראו מתי הטיימר מתחיל ומתי הוא מסתיים.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 תוכנית הטיימר שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->