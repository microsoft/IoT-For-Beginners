# שליטה בפנס הלילה דרך האינטרנט - חומרת IoT וירטואלית ו-Raspberry Pi

יש לתכנת את התקן ה-IoT כדי שיתקשר עם *test.mosquitto.org* באמצעות MQTT, כדי לשלוח ערכי טלמטריה עם קריאות החיישן לאור, ולקבל פקודות לשליטה בנורית ה-LED.

בחלק הזה של השיעור תחברו את ה-Raspberry Pi או את התקן ה-IoT הווירטואלי שלכם למתווך MQTT.

## התקנת חבילת לקוח MQTT

כדי לתקשר עם מתווך ה-MQTT, עליכם להתקין חבילת pip של ספריית MQTT ב-Pi שלכם או בסביבה הווירטואלית שלכם, אם אתם משתמשים בהתקן וירטואלי.

### משימה

התקנת חבילת pip

1. פתחו את פרויקט פנס הלילה ב-VS Code.

1. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שהמסוף פועל בסביבה הווירטואלית. אם אתם משתמשים ב-Raspberry Pi, לא תשתמשו בסביבה וירטואלית.

1. הריצו את הפקודה הבאה כדי להתקין את חבילת ה-pip של MQTT:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## תכנות ההתקן

ההתקן מוכן לתכנות.

### משימה

כתבו את קוד ההתקן.

1. הוסיפו את הוראת הייבוא הבאה לראש קובץ ה `app.py` קובץ:

    ```python
    import paho.mqtt.client as mqtt
    ```

    ספריית `paho.mqtt.client` מאפשרת לאפליקציה שלכם לתקשר באמצעות MQTT.

1. הוסיפו את הקוד הבא אחרי ההגדרות של חיישן האור והנורית:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    החליפו את `<ID>` במזהה ייחודי שישמש כשם של לקוח ההתקן הזה, ובהמשך גם עבור הנושאים שההתקן הזה מפרסם ונרשם אליהם. המתווך *test.mosquitto.org* הוא ציבורי ומשמש אנשים רבים, כולל תלמידים אחרים שעובדים על המטלה הזאת. שימוש בשם ייחודי ללקוח MQTT ולשמות הנושאים יבטיח שהקוד שלכם לא יתנגש בקוד של אחרים. תצטרכו גם את המזהה הזה כשתיצרו את קוד השרת בהמשך המטלה.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. הוסיפו את הקוד הבא מתחת לקוד החדש הזה כדי ליצור אובייקט לקוח MQTT ולהתחבר למתווך MQTT:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    הקוד הזה יוצר את אובייקט הלקוח באמצעות ממשק ה-Callback API של Paho בגרסה 2, כאשר הפרמטר `client_id` מוגדר לשם הלקוח הייחודי שלכם. הוא מתחבר למתווך MQTT הציבורי ומפעיל לולאת עיבוד שפועלת בשרשור רקע ומאזינה להודעות בכל הנושאים שהלקוח רשום אליהם. Paho 2 דורשת Python בגרסה 3.7 ומעלה; השתמשו בגרסת Python שעדיין נתמכת.

1. הריצו את הקוד באותו אופן שבו הרצתם את הקוד מהחלק הקודם של המטלה. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שאפליקציית CounterFit פועלת ושחיישן האור והנורית נוצרו בפינים הנכונים.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) או בתיקיית [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) .

😀 חיברתם בהצלחה את ההתקן שלכם למתווך MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->