# שלוט במנורת הלילה שלך דרך האינטרנט - Wio Terminal

בחלק הזה של השיעור תירשם לקבלת פקודות שנשלחות ממתווך MQTT אל ה-Wio Terminal שלך.

## הירשם לקבלת פקודות

השלב הבא הוא להירשם לקבלת הפקודות שנשלחות ממתווך MQTT ולהגיב להן.

### משימה

הירשם לקבלת פקודות.

1. פתח את פרויקט מנורת הלילה ב-VS Code.

1. הוסף את הקוד הבא בתחתית הקובץ `config.h` כדי להגדיר את שם הנושא עבור הפקודות:

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    ה- `SERVER_COMMAND_TOPIC` הוא הנושא שאליו המכשיר יירשם כדי לקבל פקודות LED.

1. הוסף את השורה הבאה בסוף הפונקציה `reconnectMQTTClient` כדי להירשם לנושא הפקודות כאשר לקוח MQTT מתחבר מחדש:

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. הוסף את הקוד הבא מתחת לפונקציה `reconnectMQTTClient` זו.

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    הפונקציה הזאת תשמש כ-callback שלקוח MQTT יקרא לה כאשר הוא יקבל הודעה מהשרת.

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. הוסף את הקוד הבא לפונקציה `createMQTTClient` :

    ```cpp
    client.setCallback(clientCallback);
    ```

    הקוד הזה מגדיר את `clientCallback` כפונקציית callback שתיקרא כאשר מתקבלת הודעה ממתווך MQTT.

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. העלה את הקוד ל-Wio Terminal שלך והשתמש ב-Serial Monitor כדי לראות את רמות האור שנשלחות למתווך MQTT.

1. שנה את רמות האור שהמכשיר הפיזי או הווירטואלי שלך מזהה. תראה הודעות מתקבלות ופקודות נשלחות במסוף. כמו כן, תראה את ה-LED נדלק ונכבה בהתאם לרמת האור.

> 💁 אפשר למצוא את הקוד הזה בנתיב [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) של התיקייה.

😀 תכנתת בהצלחה את המכשיר שלך להגיב לפקודות ממתווך MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->