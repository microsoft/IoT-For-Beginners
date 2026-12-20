# ספירת מלאי ממכשיר ה-IoT שלך — חומרת IoT וירטואלית ו-Raspberry Pi

אפשר להשתמש בשילוב של התחזיות והתיבות התוחמות שלהן כדי לספור פריטים בתמונה

## הצגת תיבות תוחמות

כשלב מועיל לניפוי שגיאות, אפשר לא רק להדפיס את התיבות התוחמות, אלא גם לצייר אותן על התמונה שנשמרה בדיסק בעת צילום התמונה.

### משימה — הדפסת התיבות התוחמות

1. ודא שה־ `stock-counter` הפרויקט פתוח ב-VS Code, ושסביבת העבודה הווירטואלית מופעלת אם משתמשים במכשיר IoT וירטואלי.

1. שנו את ה־ `print` הפקודה בתוך לולאת ה־ `for` לפקודה הבאה, כדי להדפיס את התיבות התוחמות למסוף:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. הפעילו את היישום כשהמצלמה מכוונת לעבר פריטים על מדף. התיבות התוחמות יודפסו למסוף, עם ערכי שמאל, עליון, רוחב וגובה שבין 0 ל-1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### משימה — ציור תיבות תוחמות על התמונה

1. אפשר להשתמש בחבילת Pip [Pillow](https://pypi.org/project/Pillow/) כדי לצייר על תמונות. התקינו אותה באמצעות הפקודה הבאה:

    ```sh
    pip3 install pillow
    ```

    אם אתם משתמשים במכשיר IoT וירטואלי, הקפידו להריץ את הפקודה מתוך סביבת העבודה הווירטואלית המופעלת.

1. הוסיפו את פקודת הייבוא הבאה לראש קובץ ה־ `app.py` קובץ:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    פעולה זו מייבאת את הקוד הנחוץ לעריכת התמונה.

1. הוסיפו את הקוד הבא לסוף קובץ ה־ `app.py` קובץ:

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    הקוד הזה פותח לעריכה את התמונה שנשמרה קודם לכן. לאחר מכן הוא עובר על התחזיות, מקבל את התיבות התוחמות ומחשב את הקואורדינטה הימנית התחתונה באמצעות ערכי התיבה התוחמת שבין 0 ל-1. לאחר מכן הערכים האלה מומרים לקואורדינטות של התמונה על ידי הכפלה בממד המתאים של התמונה. לדוגמה, אם ערך השמאל היה 0.5 בתמונה שרוחבה 600 פיקסלים, הוא היה מומר ל-300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. הפעילו את היישום כשהמצלמה מכוונת לעבר פריטים על מדף. תוכלו לראות את קובץ ה־ `image.jpg` בסייר של VS Code, ותוכלו לבחור בו כדי לראות את התיבות התוחמות.

    ![4 פחיות של רסק עגבניות, עם תיבות תוחמות סביב כל פחית](../../../../../translated_images/he/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## ספירת מלאי

בתמונה שמוצגת למעלה, התיבות התוחמות חופפות מעט. אם החפיפה הייתה גדולה הרבה יותר, התיבות התוחמות היו עשויות להצביע על אותו פריט. כדי לספור את הפריטים בצורה נכונה, צריך להתעלם מתיבות שיש ביניהן חפיפה משמעותית.

### משימה — ספירת מלאי תוך התעלמות מחפיפות

1. אפשר להשתמש בחבילת Pip [Shapely](https://pypi.org/project/Shapely/) כדי לחשב את שטח החיתוך. אם אתם משתמשים ב-Raspberry Pi, תצטרכו להתקין תחילה תלות של ספרייה:

    ```sh
    sudo apt install libgeos-dev
    ```

1. התקינו את חבילת Pip של Shapely:

    ```sh
    pip3 install shapely
    ```

    אם אתם משתמשים במכשיר IoT וירטואלי, הקפידו להריץ את הפקודה מתוך סביבת העבודה הווירטואלית המופעלת.

1. הוסיפו את פקודת הייבוא הבאה לראש קובץ ה־ `app.py` קובץ:

    ```python
    from shapely.geometry import Polygon
    ```

    פעולה זו מייבאת את הקוד הנחוץ ליצירת מצולעים ולחישוב חפיפות.

1. הוסיפו את הקוד הבא לפני הקוד שמצייר את התיבות התוחמות:

    ```python
    overlap_threshold = 0.20
    ```

    כך מוגדר אחוז החפיפה המרבי המותר לפני שהתיבות התוחמות נחשבות לאותו פריט. הערך 0.20 מגדיר חפיפה של 20%.

1. כדי לחשב חפיפה באמצעות Shapely, צריך להמיר את התיבות התוחמות למצולעי Shapely. הוסיפו את הפונקציה הבאה כדי לבצע זאת:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    הפעולה הזאת יוצרת מצולע באמצעות התיבה התוחמת של תחזית.

1. הלוגיקה להסרת פריטים חופפים כוללת השוואה בין כל התיבות התוחמות, ואם לזוג כלשהו של תחזיות יש תיבות תוחמות שחופפות מעבר לסף, מוחקים אחת מהתחזיות. כדי להשוות בין כל התחזיות, משווים את תחזית 1 לתחזיות 2, 3, 4 וכן הלאה, ואז את תחזית 2 לתחזיות 3, 4 וכן הלאה. הקוד הבא מבצע זאת:

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    החפיפה מחושבת באמצעות השיטה של Shapely `Polygon.intersection` שמחזירה מצולע המייצג את החפיפה. לאחר מכן מחשבים את השטח מתוך המצולע הזה. סף החפיפה אינו ערך מוחלט, אלא צריך להיות אחוז מהתיבה התוחמת, ולכן מוצאים את התיבה התוחמת הקטנה ביותר ומשתמשים בסף החפיפה כדי לחשב מהו שטח החפיפה המרבי, כך שאחוז החפיפה לא יחרוג מהסף ביחס לתיבה התוחמת הקטנה ביותר. אם החפיפה חורגת מכך, התחזית מסומנת למחיקה.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. הפעילו את היישום כשהמצלמה מכוונת לעבר פריטים על מדף. הפלט יציג את מספר התיבות התוחמות ללא חפיפות שחורגות מהסף. נסו לשנות את הערך של `overlap_threshold` כדי לראות תחזיות שמתעלמים מהן.

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) או [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 התוכנית שלכם לספירת מלאי פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->