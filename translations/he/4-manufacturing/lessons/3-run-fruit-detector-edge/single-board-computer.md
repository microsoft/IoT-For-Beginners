# סיווג תמונה באמצעות מסווג תמונות המבוסס על IoT Edge - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תשתמשו במסווג התמונות שפועל במכשיר IoT Edge.

## שימוש במסווג של IoT Edge

אפשר להפנות מחדש את מכשיר ה-IoT כך שישתמש במסווג התמונות של IoT Edge. כתובת ה-URL של מסווג התמונות היא `http://<IP address or name>/image`, במקום `<IP address or name>` כתובת ה-IP או שם המארח של המחשב שבו פועל IoT Edge.

ספריית Python של Custom Vision פועלת רק עם מודלים שמתארחים בענן, ולא עם מודלים שמתארחים ב-IoT Edge. לכן יהיה עליכם להשתמש ב-REST API כדי לקרוא למסווג.

### משימה - שימוש במסווג של IoT Edge

1. פתחו את `fruit-quality-detector` הפרויקט ב-VS Code אם הוא עדיין אינו פתוח. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שהסביבה הווירטואלית מופעלת.

1. פתחו את `app.py` הקובץ והסירו את פקודות הייבוא מתוך `azure.cognitiveservices.vision.customvision.prediction` ו- `msrest.authentication`.

1. הוסיפו את פקודת הייבוא הבאה בראש הקובץ:

    ```python
    import requests
    ```

1. מחקו את כל הקוד שאחרי שמירת התמונה בקובץ, החל מ- `image_file.write(image.read())` ועד סוף הקובץ.

1. הוסיפו את הקוד הבא בסוף הקובץ:

    ```python
    prediction_url = '<URL>'
    headers = {
        'Content-Type' : 'application/octet-stream'
    }
    image.seek(0)
    response = requests.post(prediction_url, headers=headers, data=image)
    results = response.json()
    
    for prediction in results['predictions']:
        print(f'{prediction["tagName"]}:\t{prediction["probability"] * 100:.2f}%')
    ```

    החליפו את `<URL>` בכתובת ה-URL של המסווג שלכם.

    This code makes a REST POST request to the classifier, sending the image as the body of the request. The results come back as JSON, and this is decoded to print out the probabilities.

1. הריצו את הקוד כשהמצלמה מכוונת לפירות, לקבוצת תמונות מתאימה או לפרי שמופיע במצלמת האינטרנט שלכם אם אתם משתמשים בחומרת IoT וירטואלית. הפלט יופיע במסוף:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code-classify/pi](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/pi) או [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/virtual-iot-device) .

😀 תוכנית סיווג איכות הפירות שלכם פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->