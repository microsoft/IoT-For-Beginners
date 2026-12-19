# הפעילו את גלאי האובייקטים שלכם מהתקן ה-IoT שלכם – Wio Terminal

לאחר פרסום גלאי האובייקטים, תוכלו להשתמש בו מהתקן ה-IoT שלכם.

## העתקת פרויקט סיווג התמונות

רוב הקוד של גלאי המלאי שלכם זהה לזה של מסווג התמונות שיצרתם בשיעור קודם.

### משימה – העתקת פרויקט סיווג התמונות

1. חברו את ArduCam ל-Wio Terminal שלכם, בהתאם לשלבים שב [שיעור 2 בפרויקט הייצור](../../../4-manufacturing/lessons/2-check-fruit-from-device/wio-terminal-camera.md#task---connect-the-camera).

    ייתכן שתרצו גם לקבע את המצלמה במקום אחד, למשל, לתלות את הכבל מעל קופסה או פחית, או להצמיד את המצלמה לקופסה באמצעות סרט הדבקה דו-צדדי.

1. צרו פרויקט Wio Terminal חדש לגמרי באמצעות PlatformIO. קראו לפרויקט הזה `stock-counter`.

1. שכפלו את השלבים שב [שיעור 2 בפרויקט הייצור](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---capture-an-image-using-an-iot-device) כדי ללכוד תמונות מהמצלמה.

1. שכפלו את השלבים שב [שיעור 2 בפרויקט הייצור](../../../4-manufacturing/lessons/2-check-fruit-from-device/README.md#task---classify-images-from-your-iot-device) כדי לקרוא למסווג התמונות. רוב הקוד הזה ישמש שוב לזיהוי אובייקטים.

## שינוי הקוד ממסווג לגלאי תמונות

הקוד שבו השתמשתם לסיווג תמונות דומה מאוד לקוד לזיהוי אובייקטים. ההבדל העיקרי הוא כתובת ה-URL שאליה מתבצעת הקריאה, שאותה קיבלתם מ-Custom Vision, וכן תוצאות הקריאה.

### משימה – שינוי הקוד ממסווג לגלאי תמונות

1. הוסיפו את הוראת ה-include הבאה בראש ה- `main.cpp` קובץ:

    ```cpp
    #include <vector>
    ```

1. שנו את שם ה `classifyImage` פונקציה ל `detectStock`, הן בשם הפונקציה והן בקריאה לה בתוך הפונקציה `buttonPressed` פונקציה.

1. מעל ל `detectStock` פונקציה, הצהירו על סף לסינון זיהויים בעלי הסתברות נמוכה:

    ```cpp
    const float threshold = 0.3f;
    ```

    בניגוד למסווג תמונות שמחזיר תוצאה אחת בלבד לכל תג, גלאי האובייקטים יחזיר תוצאות רבות, ולכן צריך לסנן את התוצאות בעלות ההסתברות הנמוכה.

1. מעל ל `detectStock` פונקציה, הצהירו על פונקציה לעיבוד התחזיות:

    ```cpp
    void processPredictions(std::vector<JsonVariant> &predictions)
    {
        for(JsonVariant prediction : predictions)
        {
            String tag = prediction["tagName"].as<String>();
            float probability = prediction["probability"].as<float>();
    
            char buff[32];
            sprintf(buff, "%s:\t%.2f%%", tag.c_str(), probability * 100.0);
            Serial.println(buff);
        }
    }
    ```

    הפונקציה מקבלת רשימת תחזיות ומדפיסה אותן לצג הטורי.

1. בתוך `detectStock` , החליפו את התוכן של לולאת `for` שעוברת על התחזיות בתוכן הבא:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for(JsonVariant prediction : predictions) 
    {
        float probability = prediction["probability"].as<float>();
        if (probability > threshold)
        {
            passed_predictions.push_back(prediction);
        }
    }

    processPredictions(passed_predictions);
    ```

    הלולאה עוברת על התחזיות ומשווה את ההסתברות לסף. כל התחזיות שההסתברות שלהן גבוהה מהסף מתווספות ל- `list` ומועברות אל ה- `processPredictions` פונקציה.

1. העלו והפעילו את הקוד. כוונו את המצלמה לעבר אובייקטים שעל מדף ולחצו על כפתור C. הפלט יופיע בצג הטורי:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%
    tomato paste:   35.87%
    tomato paste:   34.11%
    tomato paste:   35.16%
    ```

    > 💁 ייתכן שתצטרכו להתאים את ה- `threshold` לערך מתאים לתמונות שלכם.

    You will be able to see the image that was taken, and these values in the **Predictions** tab in Custom Vision.

    ![4 cans of tomato paste on a shelf with predictions for the 4 detections of 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/he/custom-vision-stock-prediction.942266ab1bcca341.webp)

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-detect/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-detect/wio-terminal) .

😀 תוכנית ספירת המלאי שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->