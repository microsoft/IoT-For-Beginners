# חברו את מכשיר ה-IoT שלכם לענן — חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תחברו את מכשיר ה-IoT הווירטואלי או את ה-Raspberry Pi שלכם ל-IoT Hub, כדי לשלוח טלמטריה ולקבל פקודות.

## חיבור המכשיר ל-IoT Hub

השלב הבא הוא לחבר את המכשיר שלכם ל-IoT Hub.

### משימה — התחברות ל-IoT Hub

1. פתחו את `soil-moisture-sensor` התיקייה ב-VS Code. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שהסביבה הווירטואלית פועלת במסוף.

1. התקינו כמה חבילות Pip נוספות:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` היא ספרייה לתקשורת עם IoT Hub שלכם.

1. הוסיפו את הייבואים הבאים בראש קובץ ה- `app.py` , מתחת לייבואים הקיימים:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    הקוד הזה מייבא את ה-SDK לתקשורת עם IoT Hub שלכם.

1. הסירו את השורה `import paho.mqtt.client as mqtt` מכיוון שאין עוד צורך בספרייה הזו. הסירו את כל קוד ה-MQTT, כולל שמות הנושאים, את כל הקוד שמשתמש ב- `mqtt_client` וב- `handle_command`. השאירו את לולאת `while True:` , פשוט מחקו את השורה `mqtt_client.publish` מהלולאה הזו.

1. הוסיפו את הקוד הבא מתחת להצהרות הייבוא:

    ```python
    connection_string = "<connection string>"
    ```

    החליפו את `<connection string>` במחרוזת החיבור שאחזרתם עבור המכשיר מוקדם יותר בשיעור.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. מתחת לקוד הזה, הוסיפו את הקוד הבא כדי ליצור אובייקט לקוח של המכשיר שיוכל לתקשר עם IoT Hub ולהתחבר אליו:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. הריצו את הקוד הזה. תראו שהמכשיר שלכם מתחבר.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## שליחת טלמטריה

כעת, כשהמכשיר שלכם מחובר, תוכלו לשלוח טלמטריה ל-IoT Hub במקום למתווך MQTT.

### משימה — שליחת טלמטריה

1. הוסיפו את הקוד הבא בתוך לולאת `while True` , ממש לפני ההשהיה:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    הקוד הזה יוצר הודעת IoT Hub מסוג `Message` שמכילה את קריאת לחות הקרקע כמחרוזת JSON, ואז שולח אותה ל-IoT Hub כהודעה מהמכשיר לענן.

## טיפול בפקודות

המכשיר שלכם צריך לטפל בפקודה מקוד השרת כדי לשלוט בממסר. הפקודה נשלחת כבקשת מתודה ישירה.

## משימה — טיפול בבקשת מתודה ישירה

1. הוסיפו את הקוד הבא לפני לולאת `while True` :

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    הקוד הזה מגדיר מתודה בשם `handle_method_request`, שתיקרא כאשר IoT Hub יפעיל מתודה ישירה. לכל מתודה ישירה יש שם, והקוד הזה מצפה למתודה בשם `relay_on` כדי להפעיל את הממסר, ובשם `relay_off` כדי לכבות את הממסר.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. מתודות ישירות דורשות תגובה שתודיע לקוד הקורא שהן טופלו. הוסיפו את הקוד הבא בסוף הפונקציה `handle_method_request` כדי ליצור תגובה לבקשה:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    הקוד הזה שולח תגובה לבקשת המתודה הישירה עם קוד מצב HTTP ‏200, ושולח אותה בחזרה ל-IoT Hub.

1. הוסיפו את הקוד הבא מתחת להגדרת הפונקציה הזו:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    הקוד הזה מורה ללקוח של IoT Hub לקרוא לפונקציה `handle_method_request` כאשר נקראת מתודה ישירה.

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) או בתיקיית [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) .

😀 התוכנית של חיישן לחות הקרקע שלכם מחוברת ל-IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->