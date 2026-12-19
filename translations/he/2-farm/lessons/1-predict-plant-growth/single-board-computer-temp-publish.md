# פרסום טמפרטורה - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תפרסמו באמצעות MQTT את ערכי הטמפרטורה שזוהו על ידי ה-Raspberry Pi או התקן ה-IoT הווירטואלי, כדי שאפשר יהיה להשתמש בהם בהמשך לחישוב GDD.

## פרסום הטמפרטורה

לאחר קריאת הטמפרטורה, אפשר לפרסם אותה באמצעות MQTT לקוד כלשהו ב'שרת', שיקרא את הערכים וישמור אותם לשימוש בחישוב GDD.

### משימה - פרסום הטמפרטורה

תכנתו את ההתקן לפרסם את נתוני הטמפרטורה.

1. פתחו את `temperature-sensor` פרויקט האפליקציה אם הוא עדיין לא פתוח

1. חזרו על השלבים שביצעתם בשיעור 4 כדי להתחבר ל-MQTT ולשלוח נתוני טלמטריה. תשתמשו באותו מתווך Mosquitto ציבורי.

    השלבים הם:

    - הוסיפו את חבילת pip של MQTT
    - הוסיפו את הקוד להתחברות למתווך MQTT
    - הוסיפו את הקוד לפרסום נתוני טלמטריה

    > ⚠️ עיינו ב [ההנחיות להתחברות ל-MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) וב [ההנחיות לשליחת נתוני טלמטריה](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) משיעור 4, אם יש צורך.

1. ודאו שה `client_name` משקף את שם הפרויקט הזה:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. בנתוני הטלמטריה, במקום לשלוח ערך של אור, שלחו את ערך הטמפרטורה שנקרא מחיישן DHT במאפיין במסמך JSON בשם `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. אין צורך לקרוא את ערך הטמפרטורה לעיתים קרובות — הוא לא ישתנה הרבה בפרק זמן קצר, לכן הגדירו את `time.sleep` ל-10 דקות:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 הפונקציה `sleep` מקבלת את הזמן בשניות, ולכן כדי להקל על קריאת הערך, הוא מועבר כתוצאה של חישוב. בדקה יש 60 שניות, לכן 10 כפול (60 שניות בדקה) נותנים השהיה של 10 דקות.

1. הריצו את הקוד באותו אופן שבו הרצתם את הקוד מהחלק הקודם של המטלה. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ושחיישני הלחות והטמפרטורה נוצרו בפינים הנכונים.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) או בתיקייה [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) .

😀 פרסמתם בהצלחה את הטמפרטורה כנתוני טלמטריה מההתקן שלכם.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->