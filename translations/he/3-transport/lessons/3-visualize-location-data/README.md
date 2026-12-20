# הצגה חזותית של נתוני מיקום

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-13.a259db1485021be7.webp)

> איור מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות גרסה גדולה יותר.

הסרטון הזה מציג סקירה כללית של Azure Maps עם IoT, שירות שנעסוק בו בשיעור הזה.

[![Azure Maps - פלטפורמת המיקום הארגונית של Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 לחצו על התמונה למעלה כדי לצפות בסרטון

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## מבוא

בשיעור הקודם למדתם כיצד לקבל נתוני GPS מהחיישנים שלכם ולשמור אותם בענן במאגר אחסון באמצעות קוד ללא שרת. כעת תגלו כיצד להציג את הנקודות האלה באופן חזותי במפת Azure. תלמדו כיצד ליצור מפה בדף אינטרנט, תכירו את פורמט הנתונים GeoJSON וכיצד להשתמש בו כדי לשרטט במפה את כל נקודות ה-GPS שנאספו.

בשיעור הזה נעסוק בנושאים הבאים:

* [מהי הצגה חזותית של נתונים](#what-is-data-visualization)
* [שירותי מפות](#map-services)
* [יצירת משאב Azure Maps](#create-an-azure-maps-resource)
* [הצגת מפה בדף אינטרנט](#show-a-map-on-a-web-page)
* [פורמט GeoJSON](#the-geojson-format)
* [שרטוט נתוני GPS במפה באמצעות GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 השיעור הזה יכלול כמות קטנה של HTML ו-JavaScript. אם תרצו ללמוד עוד על פיתוח אתרים באמצעות HTML ו-JavaScript, היכנסו אל [פיתוח אתרים למתחילים](https://github.com/microsoft/Web-Dev-For-Beginners).

## מהי הצגה חזותית של נתונים

הצגה חזותית של נתונים, כפי שמשתמע מהשם, עוסקת בהצגת נתונים באופן שמקל על בני אדם להבין אותם. בדרך כלל מקשרים אותה לתרשימים ולגרפים, אך למעשה מדובר בכל דרך לייצג נתונים באופן חזותי כדי לעזור לבני אדם לא רק להבין אותם טוב יותר, אלא גם לקבל החלטות.

לדוגמה פשוטה, בפרויקט החווה אספתם נתוני לחות קרקע. טבלה של נתוני לחות הקרקע שנאספו מדי שעה ב-1 ביוני 2021 עשויה להיראות כך:

| תאריך             | מדידה |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

כבני אדם, קשה להבין את הנתונים האלה. זהו רצף ארוך של מספרים חסרי משמעות. כצעד ראשון להצגה חזותית של הנתונים האלה, אפשר לשרטט אותם בתרשים קו:

![תרשים קו של הנתונים שלעיל](../../../../../translated_images/he/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

אפשר לשפר זאת עוד יותר באמצעות הוספת קו שמציין מתי מערכת ההשקיה האוטומטית הופעלה, כשמדידת לחות הקרקע עמדה על 450:

![תרשים קו של לחות הקרקע, עם קו בגובה 450](../../../../../translated_images/he/chart-soil-moisture-relay.fbb391236d34a64d.webp)

התרשים הזה מציג במהירות לא רק את רמות הלחות בקרקע, אלא גם את הנקודות שבהן הופעלה מערכת ההשקיה.

תרשימים אינם הכלי היחיד להצגה חזותית של נתונים. למכשירי IoT שעוקבים אחר מזג האוויר יכולים להיות יישומי אינטרנט או יישומים לנייד שמציגים את תנאי מזג האוויר באמצעות סמלים, למשל סמל של ענן לימים מעוננים וענן גשם לימים גשומים. יש דרכים רבות מאוד להציג נתונים באופן חזותי, רבות מהן רציניות וחלקן משעשעות.

✅ חשבו על דרכים שבהן ראיתם נתונים מוצגים באופן חזותי. אילו שיטות היו הברורות ביותר ואפשרו לכם לקבל החלטות במהירות הרבה ביותר?

ההמחשות החזותיות הטובות ביותר עוזרות לבני אדם לקבל החלטות במהירות. למשל, קשה לעבד מידע כשיש קיר של מדי מחוג המציגים כל מיני מדידות ממכונות תעשייתיות, אבל נורה אדומה מהבהבת כשמשהו משתבש מאפשרת לאדם לקבל החלטה. לפעמים ההמחשה החזותית הטובה ביותר היא נורה מהבהבת!

בעבודה עם נתוני GPS, ההמחשה החזותית הברורה ביותר עשויה להיות הצגת הנתונים על מפה. לדוגמה, מפה המציגה משאיות משלוחים יכולה לעזור לעובדים במפעל עיבוד לראות מתי המשאיות יגיעו. אם המפה מציגה לא רק תמונות של המשאיות במיקומן הנוכחי, אלא גם מידע על תכולתן, העובדים במפעל יכולים להתכונן בהתאם — אם הם רואים שמשאית קירור קרובה, הם יודעים להכין לה מקום במקרר.

## שירותי מפות

עבודה עם מפות היא פעילות מעניינת, ויש שירותים רבים לבחירה, כמו Bing Maps, Leaflet, Open Street Maps ו-Google Maps. בשיעור הזה תלמדו על [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) וכיצד ניתן להציג באמצעותו את נתוני ה-GPS שלכם.

![הלוגו של Azure Maps](../../../../../translated_images/he/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps הוא "אוסף של שירותים גאומרחביים וערכות SDK המשתמשים בנתוני מיפוי עדכניים כדי לספק הקשר גאוגרפי ליישומי אינטרנט וניידים." למפתחים ניתנים כלים ליצירת מפות יפות ואינטראקטיביות, שיכולות לספק מסלולים מומלצים בהתאם לתנועה, מידע על אירועי תנועה, ניווט בתוך מבנים, יכולות חיפוש, מידע על גובה, שירותי מזג אוויר ועוד.

✅ התנסו בכמה [דוגמאות קוד למיפוי](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

אפשר להציג את המפות כמשטח ריק, כאריחים, כתמונות לוויין, כתמונות לוויין שעליהן מוטבעות דרכים, כמפות בגווני אפור מסוגים שונים, כמפות תבליט מוצל להצגת גובה, כמפות בתצוגת לילה וכמפות בעלות ניגודיות גבוהה. אפשר לקבל עדכונים בזמן אמת במפות באמצעות שילובן עם [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). אפשר לשלוט בהתנהגות המפה ובמראה שלה על ידי הפעלת פקדים שונים, המאפשרים למפה להגיב לאירועים כמו צביטה, גרירה ולחיצה. כדי לשלוט במראה המפה, אפשר להוסיף שכבות הכוללות בועות, קווים, מצולעים, מפות חום ועוד. סגנון המפה שתבחרו ליישם תלוי בערכת ה-SDK שבה תשתמשו.

אפשר לגשת לממשקי ה-API של Azure Maps באמצעות [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), באמצעות [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn), או, אם אתם בונים יישום לנייד, באמצעות [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

בשיעור הזה תשתמשו ב-Web SDK כדי לצייר מפה ולהציג עליה את מסלול מיקום ה-GPS של החיישן שלכם.

## יצירת משאב Azure Maps

הצעד הראשון הוא ליצור חשבון Azure Maps.

### משימה — יצירת משאב Azure Maps

1. הריצו את הפקודה הבאה ב-Terminal או ב-Command Prompt כדי ליצור משאב Azure Maps ב `gps-sensor` קבוצת המשאבים שלכם:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    הפקודה תיצור משאב Azure Maps בשם `gps-sensor`הרמה שבה נעשה שימוש היא `S1`, שהיא רמה בתשלום הכוללת מגוון תכונות, אך גם מכסה נדיבה של קריאות בחינם.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. תזדקקו למפתח API עבור משאב המפות. השתמשו בפקודה הבאה כדי לקבל את המפתח הזה:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    שמרו עותק של `PrimaryKey` הערך.

## הצגת מפה בדף אינטרנט

כעת אפשר לעבור לשלב הבא, שהוא הצגת המפה בדף אינטרנט. נשתמש רק בקובץ אחד מסוג `html` עבור יישום האינטרנט הקטן שלכם; שימו לב שבסביבת ייצור או בעבודה בצוות, סביר להניח שיישום האינטרנט שלכם יהיה מורכב מחלקים רבים יותר!

### משימה — הצגת מפה בדף אינטרנט

1. צרו קובץ בשם index.html בתיקייה כלשהי במחשב המקומי שלכם. הוסיפו סימון HTML שיכיל מפה:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    המפה תיטען בתוך ה `myMap` `div`. כמה כללי עיצוב מאפשרים לה לתפוס את מלוא הרוחב והגובה של הדף.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. מתחת לתג הפותח `<head>` הוסיפו גיליון סגנונות חיצוני לשליטה בתצוגת המפה, וסקריפט חיצוני מ-Web SDK לניהול ההתנהגות שלה:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    גיליון הסגנונות הזה מכיל את ההגדרות למראה המפה, וקובץ הסקריפט מכיל קוד לטעינת המפה. הוספת הקוד הזה דומה להכללת קובצי כותרת של C++ או לייבוא מודולים של Python.

1. מתחת לסקריפט הזה, הוסיפו בלוק סקריפט להפעלת המפה.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    החליפו את `<subscription_key>` במפתח ה-API של חשבון Azure Maps שלכם.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/he/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 דרך טובה יותר לעבוד עם יישומי אינטרנט באופן מקומי היא להתקין את [http-server](https://www.npmjs.com/package/http-server). תזדקקו ל- [node.js](https://nodejs.org/) ול- [npm](https://www.npmjs.com/) מותקנים לפני שתשתמשו בכלי הזה. לאחר התקנת הכלים האלה, תוכלו לנווט למיקום של קובץ ה `index.html` ולהקליד `http-server`. יישום האינטרנט ייפתח בשרת אינטרנט מקומי [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## פורמט GeoJSON

כעת, כשיישום האינטרנט שלכם מוכן והמפה מוצגת בו, עליכם לחלץ נתוני GPS מחשבון האחסון שלכם ולהציג אותם בשכבת סמנים מעל המפה. לפני שנעשה זאת, נבחן את פורמט [GeoJSON](https://wikipedia.org/wiki/GeoJSON) שנדרש עבור Azure Maps.

[GeoJSON](https://geojson.org/) הוא מפרט JSON פתוח בתקן פתוח, עם עיצוב מיוחד שנועד לטפל בנתונים גאוגרפיים. תוכלו ללמוד עליו באמצעות בדיקת נתונים לדוגמה ב [geojson.io](https://geojson.io), שהוא גם כלי שימושי לניפוי שגיאות בקובצי GeoJSON.

נתוני GeoJSON לדוגמה נראים כך:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

מעניין במיוחד האופן שבו הנתונים מקוננים כ- `Feature` בתוך `FeatureCollection`. בתוך האובייקט הזה אפשר למצוא `geometry` עם ה- `coordinates` שמציינים קו רוחב וקו אורך.

✅ כשאתם בונים את ה-geoJSON שלכם, שימו לב לסדר של `latitude` ו- `longitude` באובייקט, אחרת הנקודות לא יופיעו במקומות הנכונים! GeoJSON מצפה שהנתונים יהיו בסדר של `lon,lat` עבור נקודות, ולא `lat,lon`.

`Geometry` יכולים להיות מסוגים שונים, למשל נקודה בודדת או מצולע. בדוגמה הזו מדובר בנקודה שמצוינות בה שתי קואורדינטות: קו האורך וקו הרוחב.

✅ Azure Maps תומך ב-GeoJSON תקני וכן בכמה [תכונות מורחבות](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) כולל היכולת לצייר מעגלים וצורות גאומטריות אחרות.

## שרטוט נתוני GPS במפה באמצעות GeoJSON

כעת אתם מוכנים לצרוך נתונים מהאחסון שבניתם בשיעור הקודם. כזכור, הנתונים מאוחסנים במספר קבצים באחסון blob, ולכן תצטרכו לאחזר את הקבצים ולנתח אותם כדי ש-Azure Maps יוכל להשתמש בנתונים.

### משימה — הגדרת גישה לאחסון מדף אינטרנט

אם תבצעו קריאה לאחסון שלכם כדי לאחזר את הנתונים, ייתכן שתופתעו לראות שגיאות במסוף של הדפדפן. הסיבה לכך היא שעליכם להגדיר הרשאות עבור [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) באחסון הזה, כדי לאפשר ליישומי אינטרנט חיצוניים לקרוא את הנתונים שלו.

> 🎓 CORS הוא ראשי תיבות של ״שיתוף משאבים בין מקורות״ (Cross-Origin Resource Sharing), ובדרך כלל צריך להגדיר אותו במפורש ב-Azure מטעמי אבטחה. כך נמנע מאתרים שלא ציפיתם להם לגשת לנתונים שלכם.

1. הריצו את הפקודה הבאה כדי להפעיל את CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    החליפו את `<storage_name>` בשם חשבון האחסון שלכם. החליפו את `<key1>` במפתח החשבון של חשבון האחסון שלכם.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### משימה - טעינת נתוני GPS מהאחסון

1. החליפו את התוכן כולו של `init` הפונקציה בקוד הבא:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    החליפו את `<storage_name>` בשם חשבון האחסון שלכם. החליפו את `<subscription_key>` במפתח ה-API של חשבון Azure Maps שלכם.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. הוסיפו את הפונקציה `loadJSON` לבלוק הסקריפט שלכם, מתחת לפונקציה `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    הפונקציה הזו נקראת על ידי שגרת האחזור כדי לעבור על נתוני ה-JSON ולנתח אותם, ולהמיר אותם לקואורדינטות של קווי אורך ורוחב בפורמט geoJSON.
    לאחר הניתוח, הנתונים מוגדרים כחלק מ-geoJSON `Feature`. המפה תאותחל ובועות קטנות יופיעו לאורך הנתיב שהנתונים שלכם משרטטים:

1. טענו את דף ה-HTML בדפדפן. המפה תיטען, ולאחר מכן ייטענו כל נתוני ה-GPS מהאחסון ויוצגו על המפה.

    ![מפה של פארק סנט אדוארד ליד סיאטל, ובה עיגולים המציגים נתיב לאורך שולי הפארק](../../../../../translated_images/he/map-path.896832e72dc696ff.webp)

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [הקוד](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 אתגר

נחמד להציג נתונים סטטיים על מפה כסמנים. האם תוכלו לשפר את יישום האינטרנט הזה ולהוסיף הנפשה שתציג את מסלול הסמנים לאורך זמן, באמצעות קובצי ה-JSON עם חותמות הזמן? הנה [כמה דוגמאות](https://azuremapscodesamples.azurewebsites.net/) לשימוש בהנפשה במפות.

## בוחן לאחר ההרצאה

[בוחן לאחר ההרצאה](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## סקירה ולימוד עצמי

Azure Maps שימושי במיוחד לעבודה עם מכשירי IoT.

* חקרו כמה מהשימושים המתוארים ב [תיעוד Azure Maps ב-Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* העמיקו את הידע שלכם ביצירת מפות ובנקודות ציון באמצעות [מודול הלמידה העצמית ״יצירת אפליקציה ראשונה למציאת מסלולים באמצעות Azure Maps״ ב-Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## מטלה

[פריסת האפליקציה שלכם](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->