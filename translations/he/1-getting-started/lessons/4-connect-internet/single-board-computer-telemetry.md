# שליטה במנורת הלילה דרך האינטרנט - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תשלחו טלמטריה עם רמות האור מ-Raspberry Pi או מהתקן IoT וירטואלי לברוקר MQTT.

## פרסום טלמטריה

השלב הבא הוא ליצור מסמך JSON עם טלמטריה ולשלוח אותו לברוקר MQTT.

### משימה

פרסמו טלמטריה לברוקר MQTT.

1. פתחו את פרויקט מנורת הלילה ב-VS Code.

1. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שהמסוף מפעיל את הסביבה הווירטואלית. אם אתם משתמשים ב-Raspberry Pi, לא תשתמשו בסביבה וירטואלית.

1. הוסיפו את הייבוא הבא לראש קובץ ה `app.py` קובץ:

    ```python
    import json
    ```

    הספרייה `json` משמשת לקידוד הטלמטריה כמסמך JSON.

1. הוסיפו את הקוד הבא לאחר ההצהרה של `client_name` :

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    הנושא `client_telemetry_topic` הוא נושא MQTT שאליו ההתקן יפרסם את רמות האור.

1. החליפו את התוכן של לולאת `while True:` שבסוף הקובץ בקוד הבא:

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    הקוד הזה אורז את רמת האור במסמך JSON ומפרסם אותו בברוקר MQTT. לאחר מכן הוא ממתין כדי להפחית את תדירות שליחת ההודעות.

1. הריצו את הקוד באותו אופן שבו הרצתם את הקוד בחלק הקודם של המשימה. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ושחיישן האור והנורית נוצרו בפינים המתאימים.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) או בתיקייה [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) .

😀 שלחתם בהצלחה טלמטריה מההתקן שלכם.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->