# ספירת מלאי ממכשיר ה-IoT שלכם – Wio Terminal

אפשר להשתמש בשילוב של התחזיות והתיבות התוחמות שלהן כדי לספור פריטים בתמונה.

## ספירת מלאי

![4 פחיות של רסק עגבניות, עם תיבות תוחמות סביב כל פחית](../../../../../translated_images/he/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

בתמונה שלמעלה, התיבות התוחמות חופפות מעט. אם החפיפה הייתה גדולה בהרבה, ייתכן שהתיבות היו מצביעות על אותו אובייקט. כדי לספור את האובייקטים כראוי, צריך להתעלם מתיבות שחופפות במידה משמעותית.

### משימה – ספירת מלאי תוך התעלמות מחפיפות

1. פתחו את `stock-counter` הפרויקט שלכם אם הוא עדיין לא פתוח.

1. מעל ל `processPredictions` פונקציה, הוסיפו את הקוד הבא:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    הקוד הזה מגדיר את אחוז החפיפה המרבי המותר לפני שהתיבות התוחמות נחשבות לאותו אובייקט. הערך 0.20 מציין חפיפה של 20%.

1. מתחת לזה, ומעל ל `processPredictions` פונקציה, הוסיפו את הקוד הבא לחישוב החפיפה בין שני מלבנים:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    הקוד הזה מגדיר `Point` struct לאחסון נקודות בתמונה, ו- `Rect` struct להגדרת מלבן באמצעות קואורדינטות הפינה השמאלית העליונה והפינה הימנית התחתונה. לאחר מכן הוא מגדיר `area` פונקציה שמחשבת את שטח המלבן לפי הקואורדינטות של הפינה השמאלית העליונה והפינה הימנית התחתונה.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. מתחת ל `overlappingArea` פונקציה, הכריזו על פונקציה להמרת תיבה תוחמת ל- `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    הפונקציה מקבלת תחזית מגלאי האובייקטים, מחלצת את התיבה התוחמת ומשתמשת בערכים שלה כדי להגדיר מלבן. הצד הימני מחושב על ידי הוספת הרוחב לצד השמאלי. החלק התחתון מחושב על ידי הוספת הגובה לחלק העליון.

1. צריך להשוות בין התחזיות, ואם החפיפה בין שתי תחזיות גדולה מהסף, צריך למחוק אחת מהן. סף החפיפה הוא אחוז, ולכן צריך להכפיל אותו בשטח התיבה התוחמת הקטנה ביותר כדי לבדוק שהחפיפה עולה על האחוז הנתון משטח התיבה התוחמת, ולא על האחוז הנתון משטח התמונה כולה. התחילו במחיקת התוכן של `processPredictions` הפונקציה.

1. הוסיפו לפונקציה הריקה `processPredictions` את הקוד הבא:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    הקוד הזה מכריז על וקטור לאחסון התחזיות שאינן חופפות. לאחר מכן הוא עובר על כל התחזיות ויוצר `Rect` מהתיבה התוחמת.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. לאחר מכן, הוסיפו את הקוד הבא כדי לשלוח את פרטי התחזיות שעברו את הבדיקות לצג הטורי:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    הקוד הזה עובר על התחזיות שעברו את הבדיקות ומדפיס את פרטיהן לצג הטורי.

1. מתחת לזה, הוסיפו קוד להדפסת מספר הפריטים שנספרו לצג הטורי:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    לאחר מכן אפשר לשלוח את המידע הזה לשירות IoT כדי לקבל התראה כשמלאי הפריטים נמוך.

1. העלו והפעילו את הקוד. כוונו את המצלמה אל חפצים על מדף ולחצו על כפתור C. נסו לשנות את הערך של `overlap_threshold` כדי לראות אילו תחזיות מתעלמים מהן.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 תוכנית ספירת המלאי שלכם פועלת בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->