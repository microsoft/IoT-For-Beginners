# שליטה בפנס הלילה שלך דרך האינטרנט - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק הזה של השיעור תירשמו לפקודות שנשלחות ממתווך MQTT אל ה-Raspberry Pi או אל מכשיר ה-IoT הווירטואלי שלכם.

## הרשמה לפקודות

השלב הבא הוא להירשם לפקודות שנשלחות ממתווך MQTT ולהגיב להן.

### משימה

הירשמו לפקודות.

1. פתחו את פרויקט פנס הלילה ב-VS Code.

1. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שהמסוף מפעיל את הסביבה הווירטואלית. אם אתם משתמשים ב-Raspberry Pi, לא תשתמשו בסביבה וירטואלית.

1. הוסיפו את הקוד הבא אחרי ההגדרות של `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    המשתנה `server_command_topic` הוא נושא ה-MQTT שאליו המכשיר יירשם כדי לקבל פקודות LED.

1. הוסיפו את הקוד הבא ממש לפני הלולאה הראשית, אחרי `mqtt_client.loop_start()` השורה:

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    קוד זה מגדיר פונקציה `handle_command`, שקוראת הודעה כמסמך JSON ומחפשת את הערך של `led_on` המאפיין. אם הוא מוגדר לערך `True` ה-LED נדלק, אחרת הוא נכבה.

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. הריצו את הקוד באותו אופן שבו הרצתם את הקוד מהחלק הקודם של המטלה. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ושחיישן האור וה-LED נוצרו בפינים הנכונים.

1. שנו את רמות האור שמזהה המכשיר הפיזי או הווירטואלי שלכם. הודעות שמתקבלות ופקודות שנשלחות יופיעו במסוף. ה-LED גם יידלק וייכבה בהתאם לרמת האור.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [קוד-פקודות/מכשיר-וירטואלי](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) או בתיקייה [קוד-פקודות/פי](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) .

😀 כתבתם בהצלחה קוד שגורם למכשיר שלכם להגיב לפקודות ממתווך MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->