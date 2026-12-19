# השתמשו באישור X.509 בקוד המכשיר שלכם - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק הזה של השיעור תחברו את מכשיר ה-IoT הווירטואלי שלכם או את Raspberry Pi ל-IoT Hub באמצעות אישור X.509.

## חיבור המכשיר שלכם ל-IoT Hub

השלב הבא הוא לחבר את המכשיר שלכם ל-IoT Hub באמצעות אישורי X.509.

### משימה - התחברות ל-IoT Hub

1. העתיקו את קובצי המפתח והאישור לתיקייה שמכילה את קוד מכשיר ה-IoT שלכם. אם אתם משתמשים ב-Raspberry Pi דרך VS Code Remote SSH ויצרתם את המפתחות במחשב PC או Mac, תוכלו לגרור ולשחרר את הקבצים בסייר של VS Code כדי להעתיק אותם.

1. פתחו את `app.py` הקובץ

1. כדי להתחבר באמצעות אישור X.509, תזדקקו לשם המארח של IoT Hub ולאישור X.509. תחילה צרו משתנה שמכיל את שם המארח, על ידי הוספת הקוד הבא לפני יצירת לקוח המכשיר:

    ```python
    host_name = "<host_name>"
    ```

    החליפו את `<host_name>` בשם המארח של IoT Hub שלכם. תוכלו לקבל אותו מהמקטע `HostName` במקטע `connection_string`. זה יהיה השם של IoT Hub שלכם, המסתיים ב- `.azure-devices.net`

1. מתחת לזה, הכריזו על משתנה עם מזהה המכשיר:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. תזדקקו למופע של המחלקה `X509` שמכיל את קובצי X.509. הוסיפו את `X509` לרשימת המחלקות המיובאות מתוך המודול `azure.iot.device` :

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. צרו מופע של מחלקת `X509` באמצעות קובצי האישור והמפתח שלכם, על ידי הוספת הקוד הזה מתחת להכרזה על `host_name` :

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    פעולה זו תיצור את המחלקה `X509` באמצעות הקבצים `soil-moisture-sensor-x509-cert.pem` ו- `soil-moisture-sensor-x509-key.pem` שנוצרו קודם לכן.

1. החליפו את שורת הקוד שיוצרת את `device_client` ממחרוזת חיבור, בקוד הבא:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    פעולה זו תתחבר באמצעות אישור X.509 במקום באמצעות מחרוזת חיבור.
    
1. מחקו את השורה שבה מופיע `connection_string` המשתנה.

1. הריצו את הקוד. עקבו אחר ההודעות שנשלחות ל-IoT Hub, ושלחו בקשות לשיטות ישירות כמו קודם. תראו שהמכשיר מתחבר ושולח קריאות של לחות הקרקע, וכן מקבל בקשות לשיטות ישירות.

> תוכלו למצוא את הקוד הזה בתיקייה [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) או [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) תיקייה.

😀 תוכנית חיישן לחות הקרקע שלכם מחוברת ל-IoT Hub באמצעות אישור X.509!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->