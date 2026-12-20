# גדרות גאוגרפיות

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-14.63980c5150ae3c15.webp)

> איור מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי להציג גרסה גדולה יותר.

בסרטון הזה מוצגת סקירה של גדרות גאוגרפיות ושל השימוש בהן ב-Azure Maps — נושאים שיילמדו בשיעור הזה:

[![גידור גאוגרפי באמצעות Azure Maps, מתוך תוכנית Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 לחצו על התמונה למעלה כדי לצפות בסרטון

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## מבוא

בשלושת השיעורים האחרונים השתמשתם ב-IoT כדי לאתר את המשאיות שמובילות את התוצרת מהחווה שלכם למרכז עיבוד. אספתם נתוני GPS, שלחתם אותם לענן כדי לאחסן אותם, והצגתם אותם במפה. הצעד הבא לשיפור היעילות של שרשרת האספקה שלכם הוא לקבל התראה כשמשאית עומדת להגיע למרכז העיבוד, כדי שהצוות שצריך לפרוק את הסחורה יוכל להתכונן עם מלגזות וציוד אחר ברגע שהרכב מגיע. כך הם יוכלו לפרוק במהירות, ולא תצטרכו לשלם לנהג ולמשאית על זמן המתנה.

בשיעור הזה תלמדו על גדרות גאוגרפיות — אזורים גאוגרפיים מוגדרים, כגון שטח שנמצא במרחק נסיעה של 2 דקות ממרכז עיבוד — ועל בדיקה אם קואורדינטות GPS נמצאות בתוך גדר גאוגרפית או מחוצה לה, כדי שתוכלו לראות אם חיישן ה-GPS שלכם נכנס לאזור או יצא ממנו.

בשיעור הזה נעסוק בנושאים הבאים:

* [מהן גדרות גאוגרפיות](#what-are-geofences)
* [הגדרת גדר גאוגרפית](#defining-a-geofence)
* [בדיקת נקודות מול גדר גאוגרפית](#testing-points-against-a-geofence)
* [שימוש בגדרות גאוגרפיות מתוך קוד ללא שרת](#use-geofences-from-serverless-code)

> 🗑 זהו השיעור האחרון בפרויקט הזה, לכן לאחר שתשלימו את השיעור ואת המטלה, אל תשכחו לנקות את שירותי הענן שלכם. תצטרכו את השירותים כדי להשלים את המטלה, לכן הקפידו להשלים אותה תחילה.
>
> עיינו במדריך [לניקוי הפרויקט](../../../clean-up.md) אם אתם זקוקים להנחיות כיצד לעשות זאת.

## מהן גדרות גאוגרפיות

גדר גאוגרפית היא גבול וירטואלי של אזור גאוגרפי בעולם האמיתי. גדרות גאוגרפיות יכולות להיות מעגלים המוגדרים באמצעות נקודה ורדיוס (לדוגמה, מעגל ברוחב 100 מטר סביב בניין), או מצולע המכסה אזור, כגון אזור בית ספר, גבולות עיר או מתחם של אוניברסיטה או משרד.

![דוגמאות לגדרות גאוגרפיות: גדר מעגלית סביב חנות החברה של Microsoft, וגדר בצורת מצולע סביב הקמפוס המערבי של Microsoft](../../../../../translated_images/he/geofence-examples.172fbc534665769f.webp)

> 💁 ייתכן שכבר השתמשתם בגדרות גאוגרפיות בלי לדעת זאת. אם הגדרתם תזכורת על סמך מיקום באמצעות אפליקציית התזכורות של iOS או Google Keep, השתמשתם בגדר גאוגרפית. האפליקציות האלה יוצרות גדר גאוגרפית על סמך המיקום שהוזן ומתריעות כשאתם נכנסים אליה.

יש סיבות רבות לרצות לדעת אם רכב נמצא בתוך גדר גאוגרפית או מחוצה לה:

* היערכות לפריקה — קבלת התראה שרכב הגיע לאתר מאפשרת לצוות להתכונן לפריקתו, וכך מצטמצם זמן ההמתנה של הרכב. כך הנהג יכול לבצע יותר משלוחים ביום ולהמתין פחות.
* עמידה בדרישות מס — מדינות מסוימות, כגון ניו זילנד, גובות מסי כביש מכלי רכב המונעים בסולר, לפי משקל הרכב, ורק בעת נסיעה בכבישים ציבוריים. שימוש בגדרות גאוגרפיות מאפשר לעקוב אחר המרחק שנסע הרכב בכבישים ציבוריים, בניגוד לכבישים פרטיים באתרים כגון חוות או אזורי כריתת עצים.
* ניטור גניבות — אם רכב אמור להישאר באזור מסוים, כגון בחווה, והוא יוצא מהגדר הגאוגרפית, ייתכן שהוא נגנב.
* עמידה בדרישות מיקום — חלקים מסוימים באתר עבודה, בחווה או במפעל עשויים להיות אסורים לכניסת כלי רכב מסוימים, למשל כדי להרחיק מכלי רכב הנושאים דשנים מלאכותיים וחומרי הדברה שדות שבהם מגדלים תוצרת אורגנית. אם רכב נכנס לאזור שמוגדר בגדר גאוגרפית, הוא אינו עומד בדרישות וניתן להודיע לנהג.

✅ האם תוכלו לחשוב על שימושים נוספים בגדרות גאוגרפיות?

Azure Maps, השירות שבו השתמשתם בשיעור הקודם כדי להציג נתוני GPS, מאפשר להגדיר גדרות גאוגרפיות ולבדוק אם נקודה נמצאת בתוכן או מחוצה להן.

## הגדרת גדר גאוגרפית

מגדירים גדרות גאוגרפיות באמצעות GeoJSON, בדיוק כמו הנקודות שנוספו למפה בשיעור הקודם. במקרה הזה, במקום להיות `FeatureCollection` של `Point` ערכים, מדובר ב- `FeatureCollection` המכיל `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

כל נקודה במצולע מוגדרת כצמד של קו אורך וקו רוחב במערך, והנקודות האלה מאוחסנות במערך שמוגדר בתור `coordinates`. ב- `Point` מהשיעור הקודם, ה- `coordinates` היה מערך שהכיל שני ערכים, קו רוחב וקו אורך, עבור `Polygon` מדובר במערך של מערכים, שכל אחד מהם מכיל שני ערכים: קו אורך וקו רוחב.

> 💁 זכרו, GeoJSON משתמש ב- `longitude, latitude` עבור נקודות, ולא ב- `latitude, longitude`

מערך הקואורדינטות של המצולע תמיד מכיל איבר אחד יותר ממספר הנקודות במצולע, כאשר האיבר האחרון זהה לראשון וסוגר את המצולע. לדוגמה, למלבן יהיו 5 נקודות.

![מלבן עם קואורדינטות](../../../../../translated_images/he/polygon-points.302193da381cb415.webp)

בתמונה למעלה מופיע מלבן. הקואורדינטות של המצולע מתחילות בפינה השמאלית העליונה בנקודה 47,-122, ממשיכות ימינה ל-47,-121, ואז למטה ל-46,-121, אחר כך ימינה ל-46,-122, ולבסוף חוזרות למעלה לנקודת ההתחלה, 47,-122. כך מתקבלות במצולע 5 נקודות — שמאלית עליונה, ימנית עליונה, ימנית תחתונה, שמאלית תחתונה, ואז שוב שמאלית עליונה כדי לסגור אותו.

✅ נסו ליצור מצולע GeoJSON סביב הבית או בית הספר שלכם. השתמשו בכלי כמו [GeoJSON.io](https://geojson.io/).

### משימה — הגדרת גדר גאוגרפית

כדי להשתמש בגדר גאוגרפית ב-Azure Maps, צריך תחילה להעלות אותה לחשבון Azure Maps שלכם. לאחר ההעלאה, תקבלו מזהה ייחודי שבעזרתו תוכלו לבדוק נקודה מול הגדר הגאוגרפית. כדי להעלות גדרות גאוגרפיות ל-Azure Maps, צריך להשתמש ב-Web API של מפות. אפשר לקרוא ל-Web API של Azure Maps באמצעות כלי בשם [curl](https://curl.se).

> 🎓 Curl הוא כלי שורת פקודה לשליחת בקשות לנקודות קצה באינטרנט

1. אם אתם משתמשים ב-Linux, ב-macOS או בגרסה עדכנית של Windows 10, כנראה ש-curl כבר מותקן. הריצו את הפקודה הבאה במסוף או בשורת הפקודה כדי לבדוק:

    ```sh
    curl --version
    ```

    אם אינכם רואים פרטי גרסה של curl, יהיה עליכם להתקין אותו מתוך [דף ההורדות של curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. צרו קובץ GeoJSON שמכיל מצולע. תבדקו אותו באמצעות חיישן ה-GPS שלכם, לכן צרו מצולע סביב המיקום הנוכחי שלכם. תוכלו ליצור אותו ידנית על ידי עריכת דוגמת ה-GeoJSON שלמעלה, או להשתמש בכלי כמו [GeoJSON.io](https://geojson.io/).

    קובץ ה-GeoJSON צריך להכיל `FeatureCollection`, שמכיל `Feature` עם `geometry` מהסוג `Polygon`.

    עליכם **חובה** להוסיף גם `properties` ברמה זהה ל- `geometry` ועליו להכיל `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    אם תשתמשו ב- [GeoJSON.io](https://geojson.io/), יהיה עליכם להוסיף את הפריט הזה ידנית אל ה- `properties` הריק, לאחר הורדת קובץ ה-JSON או בעורך ה-JSON שבאפליקציה.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. שמרו את הקובץ בשם `geofence.json`, ועברו במסוף או בשורת הפקודה אל המיקום שבו הוא נשמר.

1. הריצו את פקודת curl הבאה כדי ליצור את הגדר הגאוגרפית:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    החליפו את `<subscription_key>` בכתובת ה-URL במפתח ה-API של חשבון Azure Maps שלכם.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 כשקוראים לנקודת קצה באינטרנט, אפשר להעביר פרמטרים לקריאה באמצעות הוספת `?` ולאחריו זוגות של מפתח וערך, כאשר `key=value`ומפרידים בין הזוגות באמצעות `&`.

1. Azure Maps אינו מעבד זאת מיד, לכן תצטרכו לבדוק אם בקשת ההעלאה הסתיימה באמצעות הכתובת שמופיעה בכותרת `location` . שלחו בקשת GET למיקום הזה כדי לבדוק את המצב. יהיה עליכם להוסיף את מפתח המנוי שלכם לסוף כתובת ה- `location` על ידי הוספת `&subscription-key=<subscription_key>` בסופה, תוך החלפת `<subscription_key>` במפתח ה-API של חשבון Azure Maps שלכם. הריצו את הפקודה הבאה:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    החליפו את `<location>` בערך של הכותרת `location` , ואת `<subscription_key>` במפתח ה-API של חשבון Azure Maps שלכם.

1. בדקו את הערך של `status` בתגובה. אם הוא אינו `Succeeded`, המתינו דקה ונסו שוב.

1. כאשר המצב חוזר כ- `Succeeded`, בדקו את `resourceLocation` שבתגובה. הוא מכיל פרטים על המזהה הייחודי (המכונה UDID) של אובייקט ה-GeoJSON. ערך ה-UDID מופיע אחרי `metadata/`, ואינו כולל את `api-version`. לדוגמה, אם ה- `resourceLocation` היה:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    אז ה-UDID יהיה `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## בדיקת נקודות מול גדר גאוגרפית

לאחר העלאת המצולע ל-Azure Maps, תוכלו לבדוק נקודה כדי לראות אם היא נמצאת בתוך הגדר הגאוגרפית או מחוצה לה. עושים זאת באמצעות שליחת בקשת Web API, ובה מעבירים את ה-UDID של הגדר הגאוגרפית ואת קו הרוחב וקו האורך של הנקודה לבדיקה.

כששולחים את הבקשה, אפשר גם להעביר ערך בשם `searchBuffer`. הערך הזה מורה ל-Maps API מהי רמת הדיוק הרצויה בתוצאות. הסיבה לכך היא ש-GPS אינו מדויק לחלוטין, ולעיתים המיקומים יכולים לסטות במטרים ואף יותר. ערך ברירת המחדל של מרחק החיפוש הוא 50 מטר, אך ניתן להגדיר ערכים בין 0 ל-500 מטר.

כאשר התוצאות מוחזרות מקריאת ה-API, אחד מרכיבי התוצאה הוא `distance` המרחק עד לנקודה הקרובה ביותר בשולי הגדר הגאוגרפית. הוא חיובי אם הנקודה מחוץ לגדר הגאוגרפית, ושלילי אם היא בתוכה. אם המרחק הזה קטן ממרחק החיפוש, המרחק בפועל מוחזר במטרים; אחרת הערך יהיה 999 או ‎-999. הערך 999 מציין שהנקודה נמצאת מחוץ לגדר הגאוגרפית, במרחק גדול ממרחק החיפוש; ‎-999 מציין שהיא נמצאת בתוך הגדר הגאוגרפית, במרחק גדול ממרחק החיפוש.

![גדר גאוגרפית עם מרחק חיפוש של 50 מטר סביבה](../../../../../translated_images/he/search-buffer-and-distance.e6a79af3898183c7.webp)

בתמונה למעלה, לגדר הגאוגרפית יש מרחק חיפוש של 50 מטר.

* לנקודה במרכז הגדר הגאוגרפית, הרחק בתוך מרחק החיפוש, יש מרחק של **-999**
* לנקודה שנמצאת הרחק מחוץ למרחק החיפוש יש מרחק של **999**
* לנקודה בתוך הגדר הגאוגרפית ובתוך מרחק החיפוש, במרחק 6 מטרים מהגדר הגאוגרפית, יש מרחק של **6 מטרים**
* לנקודה מחוץ לגדר הגאוגרפית ובתוך מרחק החיפוש, במרחק 39 מטרים מהגדר הגאוגרפית, יש מרחק של **39 מטרים**

חשוב לדעת מהו המרחק עד לשולי הגדר הגאוגרפית, ולשלב מידע זה עם נתונים אחרים, כגון קריאות GPS נוספות, מהירות ונתוני כבישים, כשמקבלים החלטות על סמך מיקום הרכב.

לדוגמה, דמיינו שקריאות GPS מראות שרכב נוסע בכביש שממשיך בסופו של דבר לצד גדר גאוגרפית. אם ערך GPS יחיד אינו מדויק וממקם את הרכב בתוך הגדר הגאוגרפית, אף שאין גישה לכלי רכב, אפשר להתעלם ממנו.

![מסלול GPS המציג רכב חולף ליד קמפוס Microsoft בכביש 520, עם קריאות GPS לאורך הכביש למעט קריאה אחת בקמפוס, בתוך גדר גאוגרפית](../../../../../translated_images/he/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

בתמונה שלמעלה יש גדר גאוגרפית מעל חלק מקמפוס Microsoft. הקו האדום מציג משאית שנוסעת בכביש 520, והעיגולים מציגים את קריאות ה-GPS. רובן מדויקות ונמצאות לאורך כביש 520, אך יש קריאה אחת לא מדויקת בתוך הגדר הגאוגרפית. אין שום אפשרות שהקריאה הזאת נכונה — אין כבישים שיאפשרו למשאית לסטות פתאום מכביש 520 אל הקמפוס ואז לחזור לכביש 520. הקוד שבודק את הגדר הגאוגרפית יצטרך להביא בחשבון את הקריאות הקודמות לפני שיפעל על סמך תוצאות הבדיקה של הגדר הגאוגרפית.

✅ אילו נתונים נוספים תצטרכו לבדוק כדי לקבוע אם אפשר להתייחס לקריאת GPS כנכונה?

### משימה — בדיקת נקודות מול גדר גאוגרפית

1. התחילו בבניית כתובת ה-URL עבור שאילתת ה-Web API. התבנית היא:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    החליפו את `<subscription_key>` במפתח ה-API של חשבון Azure Maps שלכם.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. השתמשו ב-curl כדי לשלוח בקשת GET לכתובת ה-URL הזאת:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 אם תקבלו קוד תגובה `BadRequest`, עם השגיאה:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > אז חסר ב-GeoJSON שלכם המקטע `properties` עם ה- `geometryId`. יהיה עליכם לתקן את ה-GeoJSON, ואז לחזור על השלבים שלמעלה כדי להעלות אותו מחדש ולקבל UDID חדש.

1. התגובה תכיל רשימה של `geometries`, אחד לכל מצולע שהוגדר ב-GeoJSON ששימש ליצירת הגדר הגאוגרפית. לכל גאומטריה יש 3 שדות רלוונטיים, `distance`, `nearestLat` ו- `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` ו- `nearestLon` הם קו הרוחב וקו האורך של הנקודה על קצה הגדר הגאוגרפית הקרובה ביותר למיקום שנבדק.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. חזרו על הפעולה כמה פעמים עם מיקומים בתוך הגדר הגאוגרפית ומחוצה לה.

## שימוש בגדרות גאוגרפיות מקוד ללא שרת

כעת תוכלו להוסיף גורם מפעיל חדש לאפליקציית Functions שלכם כדי לבדוק את נתוני אירועי ה-GPS של IoT Hub מול הגדר הגאוגרפית.

### קבוצות צרכנים

כפי שאתם זוכרים משיעורים קודמים, IoT Hub מאפשר להפעיל מחדש אירועים שהתקבלו על-ידי הרכזת אך לא עובדו. אבל מה יקרה אם יתחברו כמה גורמים מפעילים? איך המערכת תדע מי מהם עיבד אילו אירועים?

התשובה היא שהיא לא יכולה! במקום זאת, אפשר להגדיר כמה חיבורים נפרדים לקריאת אירועים, וכל אחד מהם יכול לנהל את ההפעלה מחדש של הודעות שלא נקראו. אלה נקראות *קבוצות צרכנים*. בעת התחברות לנקודת הקצה, תוכלו לציין לאיזו קבוצת צרכנים ברצונכם להתחבר. כל רכיב באפליקציה שלכם יתחבר לקבוצת צרכנים אחרת

![IoT Hub אחד עם 3 קבוצות צרכנים שמפיצות את אותן הודעות ל-3 אפליקציות Functions שונות](../../../../../translated_images/he/consumer-groups.a3262e26fc27ba20.webp)

תאורטית, עד 5 אפליקציות יכולות להתחבר לכל קבוצת צרכנים, וכולן יקבלו הודעות עם הגעתן. מומלץ לפעול לפי השיטה המומלצת ולתת לאפליקציה אחת בלבד גישה לכל קבוצת צרכנים, כדי למנוע עיבוד כפול של הודעות ולהבטיח שבהפעלה מחדש כל ההודעות שבתור יעובדו כראוי. לדוגמה, אם תפעילו את אפליקציית Functions באופן מקומי וגם בענן, שתיהן יעבדו את ההודעות, וכתוצאה מכך יישמרו בלובים כפולים בחשבון האחסון.

אם תעיינו בקובץ `function.json` עבור הגורם המפעיל של IoT Hub שיצרתם בשיעור קודם, תראו את קבוצת הצרכנים במקטע קישור הגורם המפעיל של event hub:

```json
"consumerGroup": "$Default"
```

בעת יצירת IoT Hub, תקבלו את קבוצת הצרכנים `$Default` שנוצרת כברירת מחדל. אם תרצו להוסיף גורם מפעיל נוסף, תוכלו לעשות זאת באמצעות קבוצת צרכנים חדשה.

> 💁 בשיעור הזה תשתמשו בפונקציה אחרת כדי לבדוק את הגדר הגאוגרפית, ולא בזו שמשמשת לאחסון נתוני ה-GPS. כך נראה איך להשתמש בקבוצות צרכנים ולהפריד את הקוד כדי שיהיה קל יותר לקרוא ולהבין אותו. באפליקציית ייצור יש דרכים רבות לתכנן זאת — למקם את שניהם בפונקציה אחת, להשתמש בגורם מפעיל בחשבון האחסון כדי להפעיל פונקציה שבודקת את הגדר הגאוגרפית, או להשתמש בכמה פונקציות. אין דרך אחת ״נכונה״; הבחירה תלויה בשאר האפליקציה ובצרכים שלכם.

### משימה — יצירת קבוצת צרכנים חדשה

1. הריצו את הפקודה הבאה כדי ליצור קבוצת צרכנים חדשה בשם `geofence` עבור IoT Hub שלכם:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    החליפו את `<hub_name>` בשם שבחרתם עבור IoT Hub שלכם.

1. אם תרצו לראות את כל קבוצות הצרכנים של IoT Hub, הריצו את הפקודה הבאה:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    החליפו את `<hub_name>` בשם שבחרתם עבור IoT Hub שלכם. הפקודה תציג את כל קבוצות הצרכנים.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 כשהרצתם את צג האירועים של IoT Hub בשיעור קודם, הוא התחבר לקבוצת הצרכנים `$Default` . לכן אי אפשר להפעיל את צג האירועים ואת גורם מפעיל האירועים בו-זמנית. אם תרצו להפעיל את שניהם, תוכלו להשתמש בקבוצות צרכנים אחרות עבור כל אפליקציות הפונקציות שלכם, ולהשאיר את `$Default` עבור צג האירועים.

### משימה — יצירת גורם מפעיל חדש של IoT Hub

1. הוסיפו גורם מפעיל חדש של אירועי IoT Hub לאפליקציית ה- `gps-trigger` Functions שיצרתם בשיעור קודם. קראו לפונקציה הזאת `geofence-trigger`.

    > ⚠️ תוכלו לעיין ב- [ההוראות ליצירת גורם מפעיל של אירועי IoT Hub בפרויקט 2, שיעור 5, אם תזדקקו לכך](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. הגדירו את מחרוזת החיבור של IoT Hub בקובץ `function.json` . ה- `local.settings.json` משותף לכל הגורמים המפעילים באפליקציית Function.

1. עדכנו את הערך של `consumerGroup` בקובץ `function.json` כך שיפנה לקבוצת הצרכנים החדשה `geofence` :

    ```json
    "consumerGroup": "geofence"
    ```

1. יהיה עליכם להשתמש במפתח המנוי של חשבון Azure Maps שלכם בגורם המפעיל הזה, ולכן הוסיפו רשומה חדשה לקובץ `local.settings.json` בשם `MAPS_KEY`.

1. הפעילו את אפליקציית Functions כדי לוודא שהיא מתחברת ומעבדת הודעות. גם ה- `iot-hub-trigger` מהשיעור הקודם יפעל ויעלה בלובים לאחסון.

    > כדי למנוע קריאות GPS כפולות באחסון הבלובים, תוכלו לעצור את אפליקציית Functions שפועלת בענן. לשם כך, השתמשו בפקודה הבאה:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > החליפו את `<functions_app_name>` בשם שבחרתם עבור אפליקציית Functions שלכם.
    >
    > בהמשך תוכלו להפעיל אותה מחדש באמצעות הפקודה הבאה:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > החליפו את `<functions_app_name>` בשם שבחרתם עבור אפליקציית Functions שלכם.

### משימה — בדיקת הגדר הגאוגרפית מתוך הגורם המפעיל

מוקדם יותר בשיעור הזה השתמשתם ב-curl כדי לשלוח שאילתה לגדר גאוגרפית ולבדוק אם נקודה נמצאת בתוכה או מחוצה לה. תוכלו לשלוח בקשת Web דומה מתוך הגורם המפעיל שלכם.

1. כדי לשלוח שאילתה לגדר הגאוגרפית, תזדקקו ל-UDID שלה. הוסיפו רשומה חדשה לקובץ `local.settings.json` בשם `GEOFENCE_UDID` עם הערך הזה.

1. פתחו את הקובץ `__init__.py` מתוך הגורם המפעיל החדש של `geofence-trigger` .

1. הוסיפו את פקודת ה-import הבאה בראש הקובץ:

    ```python
    import json
    import os
    import requests
    ```

    חבילת `requests` מאפשרת לכם לבצע קריאות Web API. ל-Azure Maps אין SDK של Python, ולכן כדי להשתמש בו מקוד Python עליכם לבצע קריאות Web API.

1. הוסיפו את שתי השורות הבאות לתחילת המתודה `main` כדי לקבל את מפתח המנוי של Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. בתוך לולאת `for event in events` , הוסיפו את הקוד הבא כדי לקבל את קו הרוחב ואת קו האורך מכל אירוע:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    הקוד הזה ממיר את ה-JSON מגוף האירוע למילון, ואז מחלץ את `lat` ואת `lon` מהשדה `gps` .

1. בעת שימוש ב- `requests`, במקום לבנות כתובת URL ארוכה כפי שעשיתם עם curl, תוכלו להשתמש רק בחלק של כתובת ה-URL ולהעביר את הפרמטרים כמילון. הוסיפו את הקוד הבא כדי להגדיר את כתובת ה-URL שאליה יש לקרוא ולהגדיר את הפרמטרים:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    הפריטים שבמילון `params` יתאימו לזוגות המפתח-ערך שבהם השתמשתם בקריאה ל-Web API באמצעות curl.

1. הוסיפו את שורות הקוד הבאות כדי לקרוא ל-Web API:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    הקוד הזה קורא לכתובת ה-URL עם הפרמטרים ומקבל אובייקט תגובה.

1. הוסיפו את הקוד הבא אחריו:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    הקוד הזה מניח שיש גאומטריה אחת ומחלץ את המרחק מאותה גאומטריה. לאחר מכן הוא רושם הודעות שונות בהתאם למרחק.

1. הריצו את הקוד הזה. בפלט הרישום תוכלו לראות אם קואורדינטות ה-GPS נמצאות בתוך הגדר הגאוגרפית או מחוצה לה, וכן את המרחק אם הנקודה נמצאת בטווח של 50 מטר. נסו את הקוד הזה עם גדרות גאוגרפיות שונות בהתאם למיקום של חיישן ה-GPS שלכם, ונסו להזיז את החיישן (לדוגמה, כשהוא מחובר באמצעות שיתוף חיבור Wi-Fi מטלפון נייד, או השתמשו בקואורדינטות שונות במכשיר IoT וירטואלי) כדי לראות את השינוי.

1. כשתהיו מוכנים, פרסו את הקוד הזה לאפליקציית Functions שלכם בענן. אל תשכחו לפרוס את הגדרות היישום החדשות.

    > ⚠️ תוכלו לעיין ב- [ההוראות להעלאת הגדרות יישום מפרויקט 2, שיעור 5, אם תזדקקו לכך](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ תוכלו לעיין ב- [ההוראות לפריסת אפליקציית Functions שלכם מפרויקט 2, שיעור 5, אם תזדקקו לכך](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 תוכלו למצוא את הקוד הזה בתיקייה [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 אתגר

בשיעור הזה הוספתם גדר גאוגרפית אחת באמצעות קובץ GeoJSON עם מצולע יחיד. אפשר להעלות כמה מצולעים בו-זמנית, כל עוד יש להם ערכי `geometryId` שונים במקטע `properties` .

נסו להעלות קובץ GeoJSON עם כמה מצולעים ולעדכן את הקוד שלכם כך שימצא לאיזה מצולע קואורדינטות ה-GPS הכי קרובות, או באיזה מצולע הן נמצאות.

## בוחן לאחר ההרצאה

[בוחן לאחר ההרצאה](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## סקירה ולימוד עצמי

* קראו עוד על גדרות גאוגרפיות ועל כמה מהשימושים שלהן ב- [דף הגידור הגאוגרפי בוויקיפדיה](https://en.wikipedia.org/wiki/Geo-fence).
* קראו עוד על ה-API של גידור גאוגרפי ב-Azure Maps בתיעוד של [Azure Maps Spatial של Microsoft — Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* קראו עוד על קבוצות צרכנים בתיעוד של [תכונות ומונחים ב-Azure Event Hubs — צרכני אירועים, באתר התיעוד של Microsoft](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## מטלה

[שליחת הודעות באמצעות Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->