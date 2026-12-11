# שליטה במנורת הלילה דרך האינטרנט – חומרת IoT וירטואלית ו-Raspberry Pi

יש לתכנת את מכשיר ה-IoT כדי שיתקשר עם *test.mosquitto.org* באמצעות MQTT, כדי לשלוח ערכי טלמטריה עם הקריאה מחיישן האור ולקבל פקודות לשליטה בנורית ה-LED.

בחלק זה של השיעור תחברו את ה-Raspberry Pi או את מכשיר ה-IoT הווירטואלי שלכם למתווך MQTT.

## התקנת חבילת לקוח MQTT

כדי לתקשר עם מתווך MQTT, צריך להתקין חבילת pip של ספריית MQTT, ב-Pi או בסביבה הווירטואלית אם משתמשים במכשיר וירטואלי.

### משימה

התקנת חבילת pip

1. פתחו את פרויקט מנורת הלילה ב-VS Code.

1. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שהטרמינל פועל בסביבה הווירטואלית. אם אתם משתמשים ב-Raspberry Pi, לא תשתמשו בסביבה וירטואלית.

1. הריצו את הפקודה הבאה כדי להתקין את חבילת ה-pip של MQTT:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## תכנות המכשיר

המכשיר מוכן לתכנות.

### משימה

כתבו את קוד המכשיר.

1. הוסיפו את פקודת הייבוא הבאה בראש `app.py` הקובץ:

    ```python
    import paho.mqtt.client as mqtt
    ```

    ספריית `paho.mqtt.client` מאפשרת לאפליקציה שלכם לתקשר באמצעות MQTT.

1. הוסיפו את הקוד הבא אחרי ההגדרות של חיישן האור וה-LED:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    החליפו את `<ID>` במזהה ייחודי שישמש כשם של לקוח המכשיר הזה, ובהמשך גם עבור הנושאים שהמכשיר מפרסם אליהם ונרשם אליהם. המתווך *test.mosquitto.org* הוא ציבורי ומשמש אנשים רבים, לרבות תלמידים אחרים שעובדים על המטלה הזאת. שימוש בשם לקוח MQTT ייחודי ובשמות נושאים ייחודיים מבטיח שהקוד שלכם לא יתנגש בקוד של אחרים. תזדקקו למזהה הזה גם בעת יצירת קוד השרת בהמשך המטלה.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. הוסיפו את הקוד הבא מתחת לקוד החדש הזה כדי ליצור אובייקט לקוח MQTT ולהתחבר למתווך MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    הקוד הזה יוצר את אובייקט הלקוח באמצעות API הקריאות החוזרות בגרסה 2 של Paho, כאשר `client_id` מוגדר לשם הלקוח הייחודי שלכם. הוא מתחבר למתווך MQTT הציבורי ומפעיל לולאת עיבוד שרצה בשרשור רקע ומאזינה להודעות בכל הנושאים שאליהם נרשמתם. Paho 2 דורשת Python 3.7 ומעלה; השתמשו בגרסת Python שעדיין נתמכת.

1. הריצו את הקוד באותו אופן שבו הרצתם את הקוד בחלק הקודם של המטלה. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ושחיישן האור וה-LED נוצרו בפינים הנכונים.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) או בתיקייה [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 המכשיר שלכם התחבר בהצלחה למתווך MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->