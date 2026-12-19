# הפעילו את גלאי האובייקטים ממכשיר ה-IoT שלכם — חומרת IoT וירטואלית ו-Raspberry Pi

לאחר פרסום גלאי האובייקטים, אפשר להשתמש בו ממכשיר ה-IoT שלכם.

## העתקת פרויקט מסווג התמונות

רובו של גלאי המלאי שלכם זהה למסווג התמונות שיצרתם בשיעור קודם.

### משימה - העתקת פרויקט מסווג התמונות

1. צרו תיקייה בשם `stock-counter` במחשב שלכם אם אתם משתמשים במכשיר IoT וירטואלי, או ב-Raspberry Pi שלכם. אם אתם משתמשים במכשיר IoT וירטואלי, הקפידו להגדיר סביבה וירטואלית.

1. הגדירו את חומרת המצלמה.

    * אם אתם משתמשים ב-Raspberry Pi, יהיה עליכם להתקין את PiCamera. ייתכן שתרצו גם לקבע את המצלמה במקום אחד, למשל על ידי תליית הכבל מעל קופסה או פחית, או קיבוע המצלמה לקופסה באמצעות סרט הדבקה דו-צדדי.
    * אם אתם משתמשים במכשיר IoT וירטואלי, יהיה עליכם להתקין את CounterFit ואת CounterFit PyCamera shim. אם אתם מתכוונים להשתמש בתמונות סטילס, צלמו כמה תמונות חדשות שגלאי האובייקטים שלכם עדיין לא ראה. אם אתם מתכוונים להשתמש במצלמת הרשת, ודאו שהיא ממוקמת כך שתוכל לראות את המלאי שאתם מזהים.

1. חזרו על השלבים מתוך [שיעור 2 בפרויקט הייצור](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) כדי ללכוד תמונות מהמצלמה.

1. חזרו על השלבים מתוך [שיעור 2 בפרויקט הייצור](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) כדי להפעיל את מסווג התמונות. רוב הקוד הזה ישמש שוב לזיהוי אובייקטים.

## שינוי הקוד ממסווג לגלאי תמונות

הקוד שבו השתמשתם לסיווג תמונות דומה מאוד לקוד לזיהוי אובייקטים. ההבדל העיקרי הוא המתודה שנקראת ב-SDK של Custom Vision, ותוצאות הקריאה.

### משימה - שינוי הקוד ממסווג לגלאי תמונות

1. מחקו את שלוש שורות הקוד שמסווגות את התמונה ומעבדות את התחזיות:

    ```python
    results = predictor.classify_image(project_id, iteration_name, image)
    
    for prediction in results.predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    הסירו את שלוש השורות האלה.

1. הוסיפו את הקוד הבא כדי לזהות אובייקטים בתמונה:

    ```python
    results = predictor.detect_image(project_id, iteration_name, image)

    threshold = 0.3
    
    predictions = list(prediction for prediction in results.predictions if prediction.probability > threshold)
    
    for prediction in predictions:
        print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%')
    ```

    הקוד הזה קורא למתודה `detect_image` ב-predictor כדי להפעיל את גלאי האובייקטים. לאחר מכן הוא אוסף את כל התחזיות שההסתברות שלהן גבוהה מסף מסוים, ומדפיס אותן למסוף.

    Unlike an image classifier that only returns one result per tag, the object detector will return multiple results, so any with a low probability need to be filtered out.

1. הריצו את הקוד והוא יצלם תמונה, ישלח אותה לגלאי האובייקטים וידפיס את האובייקטים שזוהו. אם אתם משתמשים במכשיר IoT וירטואלי, ודאו שהגדרתם תמונה מתאימה ב-CounterFit או שבחרתם את מצלמת הרשת שלכם. אם אתם משתמשים ב-Raspberry Pi, ודאו שהמצלמה מכוונת לאובייקטים שעל מדף.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   34.13%
    tomato paste:   33.95%
    tomato paste:   35.05%
    tomato paste:   32.80%
    ```

    > 💁 ייתכן שתצטרכו להתאים את הערך של `threshold` לערך מתאים לתמונות שלכם.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/he/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-detect/pi](../../../../../5-retail/lessons/2-check-stock-device/code-detect/pi) או [code-detect/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-detect/virtual-iot-device) תיקייה.

😀 תוכנית ספירת המלאי שלכם הצליחה!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->