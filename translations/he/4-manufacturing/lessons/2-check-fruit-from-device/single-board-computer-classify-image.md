# סיווג תמונה - חומרת IoT וירטואלית ו-Raspberry Pi

בחלק זה של השיעור תשלחו את התמונה שצולמה במצלמה אל השירות Custom Vision כדי לסווג אותה.

## שליחת תמונות אל Custom Vision

לשירות Custom Vision יש SDK של Python שאפשר להשתמש בו כדי לסווג תמונות.

### משימה - שליחת תמונות אל Custom Vision

1. פתחו את `fruit-quality-detector` התיקייה ב-VS Code. אם אתם משתמשים בהתקן IoT וירטואלי, ודאו שהסביבה הווירטואלית פועלת במסוף.

1. ה-SDK של Python לשליחת תמונות אל Custom Vision זמין כחבילת Pip. התקינו אותו באמצעות הפקודה הבאה:

    ```sh
    pip3 install azure-cognitiveservices-vision-customvision
    ```

1. הוסיפו את פקודות הייבוא הבאות בראש קובץ ה- `app.py` :

    ```python
    from msrest.authentication import ApiKeyCredentials
    from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient
    ```

    פעולה זו מייבאת כמה מודולים מספריות Custom Vision: אחד לאימות באמצעות מפתח החיזוי, ואחד שמספק מחלקת לקוח לחיזויים שיכולה לקרוא לשירות Custom Vision.

1. הוסיפו את הקוד הבא לסוף הקובץ:

    ```python
    prediction_url = '<prediction_url>'
    prediction_key = '<prediction key>'
    ```

    החליפו את `<prediction_url>` בכתובת ה-URL שהעתקתם מתוך תיבת הדו-שיח *Prediction URL* מוקדם יותר בשיעור. החליפו את `<prediction key>` במפתח החיזוי שהעתקתם מאותה תיבת דו-שיח.

1. כתובת ה-URL לחיזוי שסופקה על ידי תיבת הדו-שיח *Prediction URL* מיועדת לשימוש בעת קריאה ישירה לנקודת הקצה של REST. ה-SDK של Python משתמש בחלקים מכתובת ה-URL במקומות שונים. הוסיפו את הקוד הבא כדי לפרק את כתובת ה-URL לחלקים הדרושים:

    ```python
    parts = prediction_url.split('/')
    endpoint = 'https://' + parts[2]
    project_id = parts[6]
    iteration_name = parts[9]
    ```

    פעולה זו מפצלת את כתובת ה-URL ומחלצת את נקודת הקצה של `https://<location>.api.cognitive.microsoft.com`, את מזהה הפרויקט ואת שם האיטרציה שפורסמה.

1. צרו אובייקט חיזוי לביצוע החיזוי באמצעות הקוד הבא:

    ```python
    prediction_credentials = ApiKeyCredentials(in_headers={"Prediction-key": prediction_key})
    predictor = CustomVisionPredictionClient(endpoint, prediction_credentials)
    ```

    ה- `prediction_credentials` עוטפים את מפתח החיזוי. לאחר מכן משתמשים בהם כדי ליצור אובייקט לקוח לחיזויים שמצביע אל נקודת הקצה.

1. שלחו את התמונה אל Custom Vision באמצעות הקוד הבא:

    ```python
    image.seek(0)
    results = predictor.classify_image(project_id, iteration_name, image)
    ```

    פעולה זו מחזירה את התמונה לתחילתה, ואז שולחת אותה אל לקוח החיזויים.

1. לבסוף, הציגו את התוצאות באמצעות הקוד הבא:

    ```python
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    פעולה זו תעבור בלולאה על כל החיזויים שהוחזרו ותציג אותם במסוף. ההסתברויות המוחזרות הן מספרים עשרוניים בטווח 0–1: 0 פירושו סיכוי של 0% להתאמה לתג, ו-1 פירושו סיכוי של 100%.

    > 💁 Image classifiers will return the percentages for all tags that have been used. Each tag will have a probability that the image matches that tag.

1. הריצו את הקוד כשהמצלמה מכוונת לפירות, לתמונה מתאימה או לפירות שנראים במצלמת האינטרנט שלכם, אם אתם משתמשים בחומרת IoT וירטואלית. הפלט יופיע במסוף:

    ```output
    (.venv) ➜  fruit-quality-detector python app.py
    ripe:   56.84%
    unripe: 43.16%
    ```

    תוכלו לראות את התמונה שצולמה ואת הערכים האלה בכרטיסייה **Predictions** ב-Custom Vision.

    ![A banana in custom vision predicted ripe at 56.8% and unripe at 43.1%](../../../../../translated_images/he/custom-vision-banana-prediction.30cdff4e1d72db5d.webp)

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-classify/pi](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/pi) או [code-classify/virtual-iot-device](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-classify/virtual-iot-device) .

😀 תוכנית סיווג איכות הפירות שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->