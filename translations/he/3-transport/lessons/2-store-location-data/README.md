# אחסון נתוני מיקום

![סקיצת סקירה של השיעור](../../../../../translated_images/he/lesson-12.ca7f53039712a3ec.webp)

> סקיצה מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות גרסה גדולה יותר.

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/23)

## מבוא

בשיעור הקודם למדתם כיצד להשתמש בחיישן GPS כדי ללכוד נתוני מיקום. כדי להשתמש בנתונים האלה להצגת מיקומו של משאית עמוסה במזון והמסלול שלה, צריך לשלוח אותם לשירות IoT בענן, ואז לאחסן אותם במקום כלשהו.

בשיעור הזה תלמדו על הדרכים השונות לאחסן נתוני IoT, ותלמדו כיצד לאחסן נתונים משירות ה-IoT שלכם באמצעות קוד ללא שרת.

בשיעור הזה נעסוק בנושאים הבאים:

* [נתונים מובְנים ולא מובְנים](#structured-and-unstructured-data)
* [שליחת נתוני GPS אל IoT Hub](#send-gps-data-to-an-iot-hub)
* [נתיבים חמים, פושרים וקרים](#hot-warm-and-cold-paths)
* [טיפול באירועי GPS באמצעות קוד ללא שרת](#handle-gps-events-using-serverless-code)
* [חשבונות Azure Storage](#azure-storage-accounts)
* [חיבור הקוד ללא שרת שלכם לאחסון](#connect-your-serverless-code-to-storage)

## נתונים מובְנים ולא מובְנים

מערכות מחשב עובדות עם נתונים, והנתונים האלה מגיעים במגוון רחב של צורות וגדלים. הם יכולים להיות מספרים בודדים, כמויות גדולות של טקסט, סרטונים ותמונות, וגם נתוני IoT. בדרך כלל אפשר לחלק נתונים לאחת משתי קטגוריות — *מובְנים* נתונים ונתונים *לא מובְנים* .

* **נתונים מובְנים** הם נתונים בעלי מבנה מוגדר ונוקשה שאינו משתנה, ובדרך כלל ממופים לטבלאות נתונים שיש ביניהן קשרים. דוגמה אחת היא פרטים אישיים של אדם, לרבות שמו, תאריך הלידה שלו וכתובתו.

* **נתונים לא מובְנים** הם נתונים ללא מבנה מוגדר ונוקשה, לרבות נתונים שמבנם עשוי להשתנות לעיתים קרובות. דוגמה אחת היא מסמכים, כגון מסמכים כתובים או גיליונות אלקטרוניים.

✅ ערכו מחקר: האם תוכלו לחשוב על דוגמאות נוספות לנתונים מובְנים ולא מובְנים?

> 💁 קיימים גם נתונים מובְנים למחצה: הם מובְנים, אך אינם מתאימים לטבלאות נתונים קבועות.

נתוני IoT נחשבים בדרך כלל לנתונים לא מובְנים.

דמיינו שאתם מוסיפים התקני IoT לצי כלי רכב של חווה מסחרית גדולה. ייתכן שתרצו להשתמש בהתקנים שונים עבור סוגי כלי רכב שונים. לדוגמה:

* בכלי רכב חקלאיים, כגון טרקטורים, תרצו נתוני GPS כדי לוודא שהם עובדים בשדות הנכונים
* במשאיות משלוחים שמובילות מזון למחסנים תרצו נתוני GPS, וכן נתוני מהירות ותאוצה כדי לוודא שהנהג נוהג בבטחה, ונתוני זהות הנהג ושעת התחלת/הנסיעה והפסקתה, כדי לוודא עמידה של הנהג בחוקים המקומיים בנוגע לשעות העבודה
* במשאיות קירור תרצו גם נתוני טמפרטורה כדי לוודא שהמזון לא יתחמם או יתקרר יותר מדי ויתקלקל במהלך ההובלה

הנתונים האלה יכולים להשתנות ללא הרף. לדוגמה, אם התקן ה-IoT נמצא בתא הנהג של משאית, הנתונים שהוא שולח עשויים להשתנות כאשר מחליפים את הנגרר; למשל, הוא עשוי לשלוח נתוני טמפרטורה רק כאשר מחובר נגרר מקורר.

✅ אילו נתוני IoT נוספים אפשר ללכוד? חשבו על סוגי המטענים שמשאיות עשויות לשאת, וכן על נתוני תחזוקה.

הנתונים האלה משתנים מרכב לרכב, אך כולם נשלחים לאותו שירות IoT לצורך עיבוד. שירות ה-IoT צריך להיות מסוגל לעבד את הנתונים הלא מובְנים האלה ולאחסן אותם באופן שמאפשר לחפש בהם או לנתח אותם, תוך תמיכה במבנים השונים של הנתונים.

### אחסון SQL לעומת NoSQL

מסדי נתונים הם שירותים שמאפשרים לאחסן נתונים ולבצע בהם שאילתות. יש שני סוגים של מסדי נתונים — SQL ו-NoSQL

#### מסדי נתונים של SQL

מסדי הנתונים הראשונים היו מערכות לניהול מסדי נתונים יחסיים (RDBMS), או מסדי נתונים יחסיים. הם מוכרים גם כמסדי נתונים של SQL, על שם שפת השאילתות המובְנית (SQL) שמשמשת לאינטראקציה איתם לצורך הוספה, הסרה ועדכון של נתונים, או לביצוע שאילתות. מסדי הנתונים האלה מורכבים מסכימה — אוסף מוגדר היטב של טבלאות נתונים, בדומה לגיליון אלקטרוני. בכל טבלה יש כמה עמודות בעלות שם. כשמוסיפים נתונים, מוסיפים שורה לטבלה ומציבים ערכים בכל אחת מהעמודות. כך הנתונים נשמרים במבנה נוקשה מאוד — אף שאפשר להשאיר עמודות ריקות, אם רוצים להוסיף עמודה חדשה צריך לעשות זאת במסד הנתונים ולמלא ערכים גם בשורות הקיימות. מסדי הנתונים האלה הם יחסיים, כלומר טבלה אחת יכולה להיות קשורה לטבלה אחרת.

![מסד נתונים יחסי, שבו מזהה הטבלה User קשור לעמודת מזהה המשתמש בטבלת הרכישות, ומזהה טבלת המוצרים קשור למזהה המוצר בטבלת הרכישות](../../../../../translated_images/he/sql-database.be160f12bfccefd3.webp)

לדוגמה, אם אחסנתם פרטים אישיים של משתמשים בטבלה, יהיה לכם מזהה פנימי ייחודי כלשהו לכל משתמש, שמופיע בשורה בטבלה המכילה את שמו וכתובתו. אם תרצו לאחסן פרטים נוספים על אותו משתמש, כגון הרכישות שלו, בטבלה אחרת, תוסיפו בטבלה החדשה עמודה אחת עבור מזהה המשתמש. כשמחפשים משתמש, אפשר להשתמש במזהה שלו כדי לקבל את הפרטים האישיים שלו מטבלה אחת ואת הרכישות שלו מטבלה אחרת.

מסדי נתונים של SQL מתאימים במיוחד לאחסון נתונים מובְנים, ולמקרים שבהם רוצים לוודא שהנתונים תואמים לסכימה שלכם.

✅ אם עוד לא השתמשתם ב-SQL, הקדישו רגע לקריאה עליו ב [דף SQL בוויקיפדיה](https://wikipedia.org/wiki/SQL).

כמה מסדי נתונים מוכרים של SQL הם Microsoft SQL Server,‏ MySQL ו-PostgreSQL.

✅ ערכו מחקר: קראו על כמה ממסדי הנתונים האלה של SQL ועל היכולות שלהם.

#### מסד נתונים של NoSQL

מסדי נתונים של NoSQL נקראים כך משום שאין להם את אותו מבנה נוקשה כמו למסדי נתונים של SQL. הם מוכרים גם כמסדי נתונים של מסמכים, משום שהם יכולים לאחסן נתונים לא מובְנים, כגון מסמכים.

> 💁 למרות שמם, בחלק ממסדי הנתונים של NoSQL אפשר להשתמש ב-SQL כדי לבצע שאילתות על הנתונים.

![מסמכים בתיקיות במסד נתונים של NoSQL](../../../../../translated_images/he/noqsl-database.62d24ccf5b73f60d.webp)

למסדי נתונים של NoSQL אין סכימה מוגדרת מראש שמגבילה את אופן אחסון הנתונים. במקום זאת, אפשר להוסיף כל נתון לא מובְנה, בדרך כלל באמצעות מסמכי JSON. אפשר לארגן את המסמכים האלה בתיקיות, בדומה לקבצים במחשב שלכם. לכל מסמך יכולים להיות שדות שונים מאלה שבמסמכים אחרים — לדוגמה, אם תאחסנו נתוני IoT מכלי הרכב החקלאיים שלכם, בחלקם עשויים להיות שדות של נתוני מד תאוצה ומהירות, ובאחרים שדות של הטמפרטורה בנגרר. אם תוסיפו סוג חדש של משאית, למשל משאית עם מאזניים מובְנים למעקב אחר משקל התוצרת שהיא נושאת, התקן ה-IoT יוכל להוסיף את השדה החדש הזה והוא יאוחסן ללא צורך בשינויים במסד הנתונים.

כמה מסדי נתונים מוכרים של NoSQL הם Azure CosmosDB,‏ MongoDB ו-CouchDB.

✅ ערכו מחקר: קראו על כמה ממסדי הנתונים האלה של NoSQL ועל היכולות שלהם.

בשיעור הזה תשתמשו באחסון NoSQL כדי לאחסן נתוני IoT.

## שליחת נתוני GPS אל IoT Hub

בשיעור הקודם לכדתם נתוני GPS מחיישן GPS המחובר להתקן ה-IoT שלכם. כדי לאחסן את נתוני ה-IoT האלה בענן, צריך לשלוח אותם לשירות IoT. שוב תשתמשו ב-Azure IoT Hub, אותו שירות IoT בענן שבו השתמשתם בפרויקט הקודם.

![שליחת נתוני GPS טלמטריים מהתקן IoT אל IoT Hub](../../../../../translated_images/he/gps-telemetry-iot-hub.8115335d51cd2c12.webp)

### משימה — שליחת נתוני GPS אל IoT Hub

1. צרו IoT Hub חדש באמצעות השכבה החינמית.

    > ⚠️ תוכלו להיעזר ב [הוראות ליצירת IoT Hub מפרויקט 2, שיעור 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#create-an-iot-service-in-the-cloud) במידת הצורך.

    זכרו ליצור קבוצת משאבים חדשה. תנו לקבוצת המשאבים החדשה את השם `gps-sensor`, ול-IoT Hub החדש שם ייחודי המבוסס על `gps-sensor`, למשל `gps-sensor-<your name>`.

    > 💁 אם עדיין יש לכם את ה-IoT Hub מהפרויקט הקודם, תוכלו להשתמש בו שוב. זכרו להשתמש בשם של IoT Hub זה ובשם קבוצת המשאבים שבה הוא נמצא בעת יצירת שירותים אחרים.

1. הוסיפו התקן חדש ל-IoT Hub. תנו להתקן את השם `gps-sensor`. העתיקו את מחרוזת החיבור של ההתקן.

1. עדכנו את קוד ההתקן כך שישלח את נתוני ה-GPS אל ה-IoT Hub החדש באמצעות מחרוזת החיבור של ההתקן מהשלב הקודם.

    > ⚠️ תוכלו להיעזר ב [הוראות לחיבור ההתקן שלכם ל-IoT מפרויקט 2, שיעור 4](../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/README.md#connect-your-device-to-the-iot-service) במידת הצורך.

1. בעת שליחת נתוני ה-GPS, שלחו אותם בפורמט JSON הבא:

    ```json
    {
        "gps" :
        {
            "lat" : <latitude>,
            "lon" : <longitude>
        }
    }
    ```

1. שלחו נתוני GPS פעם בדקה כדי לא לנצל את כל מכסת ההודעות היומית שלכם.

אם אתם משתמשים ב-Wio Terminal, זכרו להוסיף את כל הספריות הדרושות ולהגדיר את השעה באמצעות שרת NTP. הקוד שלכם יצטרך גם לוודא שקרא את כל הנתונים מהיציאה הטורית לפני שליחת מיקום ה-GPS, באמצעות הקוד הקיים מהשיעור הקודם. השתמשו בקוד הבא כדי ליצור את מסמך ה-JSON:

```cpp
DynamicJsonDocument doc(1024);
doc["gps"]["lat"] = gps.location.lat();
doc["gps"]["lon"] = gps.location.lng();
```

אם אתם משתמשים בהתקן IoT וירטואלי, זכרו להתקין את כל הספריות הדרושות באמצעות סביבה וירטואלית.

גם עבור Raspberry Pi וגם עבור התקן IoT וירטואלי, השתמשו בקוד הקיים מהשיעור הקודם כדי לקבל את ערכי קו הרוחב וקו האורך, ואז שלחו אותם בפורמט JSON הנכון באמצעות הקוד הבא:

```python
message_json = { "gps" : { "lat":lat, "lon":lon } }
print("Sending telemetry", message_json)
message = Message(json.dumps(message_json))
```

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [הקוד/wio-terminal](../../../../../3-transport/lessons/2-store-location-data/code/wio-terminal), [הקוד/pi](../../../../../3-transport/lessons/2-store-location-data/code/pi) או [הקוד/virtual-device](../../../../../3-transport/lessons/2-store-location-data/code/virtual-device) .

הריצו את קוד ההתקן שלכם וודאו שהודעות מגיעות אל IoT Hub באמצעות פקודת `az iot hub monitor-events` CLI.

## נתיבים חמים, פושרים וקרים

נתונים העוברים מהתקן IoT לענן אינם תמיד מעובדים בזמן אמת. נתונים מסוימים דורשים עיבוד בזמן אמת, אחרים יכולים להיות מעובדים כעבור זמן קצר, ואחרים יכולים להיות מעובדים הרבה יותר מאוחר. זרימת נתונים לשירותים שונים המעבדים אותם בזמנים שונים נקראת נתיב חם, נתיב פושר ונתיב קר.

### נתיב חם

נתיב חם מתייחס לנתונים שיש לעבד בזמן אמת או כמעט בזמן אמת. משתמשים בנתיב חם עבור התראות, למשל כדי לקבל התראה כאשר רכב מתקרב למרכז חלוקה, או כשהטמפרטורה במשאית קירור גבוהה מדי.

כדי להשתמש בנתוני נתיב חם, הקוד שלכם יגיב לאירועים מיד עם קבלתם בשירותי הענן.

### נתיב פושר

נתיב פושר מתייחס לנתונים שאפשר לעבד זמן קצר לאחר קבלתם, למשל לצורך דיווח או ניתוח לטווח קצר. משתמשים בנתוני נתיב פושר עבור דוחות יומיים על המרחק שעברו כלי הרכב, המבוססים על נתונים שנאספו ביום הקודם.

נתוני נתיב פושר מאוחסנים לאחר קבלתם בשירות הענן, בסוג כלשהו של אחסון שאפשר לגשת אליו במהירות.

### נתיב קר

נתיב קר מתייחס לנתונים היסטוריים, המאוחסנים לטווח ארוך ומעובדים לפי הצורך. לדוגמה, אפשר להשתמש בנתיב קר כדי להפיק דוחות שנתיים על המרחק שעברו כלי הרכב, או לנתח מסלולים כדי למצוא את המסלול האופטימלי ביותר ולהפחית את עלויות הדלק.

נתוני נתיב קר מאוחסנים במחסני נתונים — מסדי נתונים המיועדים לאחסון כמויות גדולות של נתונים שאינם משתנים ושאפשר לבצע בהם שאילתות במהירות ובקלות. בדרך כלל תהיה לכם באפליקציית הענן משימה קבועה שתפעל במועד קבוע מדי יום, שבוע או חודש, כדי להעביר נתונים מאחסון הנתיב הפושר למחסן הנתונים.

✅ חשבו על הנתונים שלכדתם עד כה בשיעורים האלה. האם מדובר בנתוני נתיב חם, פושר או קר?

## טיפול באירועי GPS באמצעות קוד ללא שרת

לאחר שהנתונים מתחילים לזרום אל IoT Hub, תוכלו לכתוב קוד ללא שרת שיאזין לאירועים המתפרסמים בנקודת הקצה התואמת ל-Event Hub. זהו הנתיב הפושר — הנתונים האלה יאוחסנו וישמשו בשיעור הבא לדיווח על המסלול.

![שליחת נתוני GPS טלמטריים מהתקן IoT אל IoT Hub, ומשם אל Azure Functions באמצעות גורם מפעיל של Event Hub](../../../../../translated_images/he/gps-telemetry-iot-hub-functions.24d3fa5592455e9f.webp)

### משימה — טיפול באירועי GPS באמצעות קוד ללא שרת

1. צרו אפליקציית Azure Functions באמצעות ה-CLI של Azure Functions. השתמשו בסביבת הריצה של Python וצרו אותה בתיקייה בשם `gps-trigger`, והשתמשו באותו שם כשם הפרויקט של Functions App. הקפידו ליצור סביבה וירטואלית לשימוש בפרויקט.

    > ⚠️ תוכלו להיעזר ב [הוראות ליצירת פרויקט Azure Functions מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-a-serverless-application) במידת הצורך.

1. הוסיפו גורם מפעיל של אירועי IoT Hub המשתמש בנקודת הקצה התואמת ל-Event Hub של IoT Hub.

    > ⚠️ תוכלו להיעזר ב [הוראות ליצירת גורם מפעיל של אירועי IoT Hub מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger) במידת הצורך.

1. הגדירו את מחרוזת החיבור של נקודת הקצה התואמת ל-Event Hub בקובץ `local.settings.json` , והשתמשו במפתח של הרשומה הזאת בקובץ `function.json` .

1. השתמשו באפליקציית Azurite כאמולטור אחסון מקומי

1. הריצו את אפליקציית הפונקציות שלכם כדי לוודא שהיא מקבלת אירועים מהתקן ה-GPS. ודאו שגם התקן ה-IoT שלכם פועל ושולח נתוני GPS.

    ```output
    Python EventHub trigger processed an event: {"gps": {"lat": 47.73481, "lon": -122.25701}}
    ```

## חשבונות אחסון של Azure

![הלוגו של Azure Storage](../../../../../translated_images/he/azure-storage-logo.605c0f602c640d48.webp)

Azure Storage הוא שירות אחסון לשימוש כללי, שיכול לאחסן נתונים במגוון דרכים. אפשר לאחסן נתונים כ־Blob, בתורים, בטבלאות או כקבצים, ובכל הדרכים האלה בו־זמנית.

### אחסון Blob

המילה *Blob* פירושה אובייקטים בינאריים גדולים, אך היא הפכה למונח שמתאר כל סוג של נתונים לא מובְנים. אפשר לאחסן באחסון Blob כל סוג של נתונים, ממסמכי JSON המכילים נתוני IoT ועד לקובצי תמונה וסרטים. באחסון Blob יש מושג של *מאגרים*, שנקראים גם דליים, שבהם אפשר לאחסן נתונים, בדומה לטבלאות במסד נתונים יחסי. במאגרים האלה יכולה להיות תיקייה אחת או יותר לאחסון Blobs, ובכל תיקייה יכולות להיות תיקיות נוספות, בדומה לאופן שבו קבצים מאוחסנים בכונן הקשיח של המחשב.

בשיעור הזה תשתמשו באחסון Blob כדי לאחסן נתוני IoT.

✅ ערכו מחקר: קראו על [Azure Blob Storage](https://docs.microsoft.com/azure/storage/blobs/storage-blobs-overview?WT.mc_id=academic-17441-jabenn)

### אחסון טבלאות

אחסון טבלאות מאפשר לאחסן נתונים מובְנים למחצה. למעשה, אחסון טבלאות הוא מסד נתונים מסוג NoSQL, ולכן אין צורך להגדיר מראש קבוצת טבלאות. עם זאת, הוא מתוכנן לאחסן נתונים בטבלה אחת או יותר, כאשר מפתחות ייחודיים מזהים כל שורה.

✅ ערכו מחקר: קראו על [Azure Table Storage](https://docs.microsoft.com/azure/storage/tables/table-storage-overview?WT.mc_id=academic-17441-jabenn)

### אחסון תורים

אחסון תורים מאפשר לאחסן בתור הודעות בגודל של עד 64KB. אפשר להוסיף הודעות לסוף התור ולקרוא אותן מתחילתו. ההודעות נשמרות בתורים ללא הגבלת זמן, כל עוד יש בהם מקום אחסון, ולכן אפשר לאחסן הודעות לטווח ארוך ואז לקרוא אותן כשצריך. לדוגמה, אם תרצו להריץ משימה חודשית לעיבוד נתוני GPS, תוכלו להוסיף הודעות לתור מדי יום במשך חודש, ואז בסוף החודש לעבד את כל ההודעות שבתור.

✅ ערכו מחקר: קראו על [Azure Queue Storage](https://docs.microsoft.com/azure/storage/queues/storage-queues-introduction?WT.mc_id=academic-17441-jabenn)

### אחסון קבצים

אחסון קבצים הוא אחסון של קבצים בענן, וכל אפליקציה או מכשיר יכולים להתחבר אליו באמצעות פרוטוקולים תקניים בתעשייה. אפשר לכתוב קבצים לאחסון הקבצים ואז למפות אותו ככונן במחשב PC או Mac.

✅ ערכו מחקר: קראו על [Azure File Storage](https://docs.microsoft.com/azure/storage/files/storage-files-introduction?WT.mc_id=academic-17441-jabenn)

## חיבור הקוד ללא שרת לאחסון

כעת אפליקציית הפונקציות שלכם צריכה להתחבר לאחסון Blob כדי לאחסן את ההודעות מ־IoT Hub. יש שתי דרכים לעשות זאת:

* להתחבר לאחסון Blob מתוך קוד הפונקציה באמצעות ה־SDK של Python לאחסון Blob, ולכתוב את הנתונים כ־Blobs
* להשתמש בקישור פלט של פונקציה כדי לקשר את ערך ההחזרה של הפונקציה לאחסון Blob, ולשמור את ה־Blob באופן אוטומטי

בשיעור הזה תשתמשו ב־SDK של Python כדי לראות כיצד לעבוד עם אחסון Blob.

![שליחת טלמטריית GPS ממכשיר IoT אל IoT Hub, משם אל Azure Functions באמצעות גורם מפעיל של event hub, ולבסוף שמירתה באחסון Blob](../../../../../translated_images/he/save-telemetry-to-storage-from-functions.ed3b1820980097f1.webp)

הנתונים יישמרו כ־Blob בפורמט JSON הבא:

```json
{
    "device_id": <device_id>,
    "timestamp" : <time>,
    "gps" :
    {
        "lat" : <latitude>,
        "lon" : <longitude>
    }
}
```

### משימה — חיבור הקוד ללא שרת לאחסון

1. צרו חשבון Azure Storage. תנו לו שם כגון `gps<your name>`.

    > ⚠️ אפשר להיעזר ב [הוראות ליצירת חשבון אחסון מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources)  אם צריך.

    אם עדיין יש לכם חשבון אחסון מהפרויקט הקודם, תוכלו להשתמש בו שוב.

    > 💁 תוכלו להשתמש באותו חשבון אחסון כדי לפרוס את אפליקציית Azure Functions בהמשך השיעור.

1. הריצו את הפקודה הבאה כדי לקבל את מחרוזת החיבור של חשבון האחסון:

    ```sh
    az storage account show-connection-string --output table \
                                              --name <storage_name>
    ```

    החליפו את `<storage_name>` בשם חשבון האחסון שיצרתם בשלב הקודם.

1. הוסיפו רשומה חדשה לקובץ ה־ `local.settings.json` עבור מחרוזת החיבור של חשבון האחסון, באמצעות הערך מהשלב הקודם. תנו לה את השם `STORAGE_CONNECTION_STRING`

1. הוסיפו את הדברים הבאים לקובץ ה־ `requirements.txt` כדי להתקין את חבילות Pip של Azure Storage:

    ```sh
    azure-storage-blob
    ```

    התקינו את החבילות מהקובץ הזה בסביבה הווירטואלית שלכם.

    > If you get an error, then upgrade your Pip version in your virtual environment to the latest version with the following command, then try again:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. בקובץ ה־ `__init__.py` עבור ה־ `iot-hub-trigger`הוסיפו את הצהרות הייבוא הבאות:

    ```python
    import json
    import os
    import uuid
    from azure.storage.blob import BlobServiceClient, PublicAccess
    ```

    המודול `json` system ישמש לקריאה ולכתיבה של JSON, המודול `os` system ישמש לקריאת מחרוזת החיבור, והמודול `uuid` system ישמש ליצירת מזהה ייחודי לקריאת ה־GPS.

    The `azure.storage.blob` package contains the Python SDK to work with blob storage.

1. לפני המתודה `main` הוסיפו את פונקציית העזר הבאה:

    ```python
    def get_or_create_container(name):
        connection_str = os.environ['STORAGE_CONNECTION_STRING']
        blob_service_client = BlobServiceClient.from_connection_string(connection_str)
    
        for container in blob_service_client.list_containers():
            if container.name == name:
                return blob_service_client.get_container_client(container.name)
        
        return blob_service_client.create_container(name, public_access=PublicAccess.Container)
    ```

    ב־SDK של Python ל־Blob אין מתודת עזר ליצירת מאגר אם הוא אינו קיים. הקוד הזה יטען את מחרוזת החיבור מקובץ ה־ `local.settings.json` או מהגדרות האפליקציה לאחר הפריסה בענן (לאחר הפריסה בענן)ואז ייצור מחלקה `BlobServiceClient` שממנה אפשר ליצור מופע כדי לעבוד עם חשבון האחסון של Blob. לאחר מכן הוא יעבור בלולאה על כל המאגרים בחשבון האחסון של Blob ויחפש מאגר בשם שסופק. אם ימצא כזה, הוא יחזיר מחלקה מסוג `ContainerClient` שיכולה לעבוד עם המאגר וליצור בו Blobs. אם המאגר לא יימצא, הוא ייווצר, והלקוח עבור המאגר החדש יוחזר.

    When the new container is created, public access is granted to query the blobs in the container. This will be used in the next lesson to visualize the GPS data on a map.

1. בניגוד למקרה של לחות הקרקע, בקוד הזה אנחנו רוצים לאחסן כל אירוע, לכן הוסיפו את הקוד הבא בתוך לולאת ה־ `for event in events:` בפונקציית ה־ `main` מתחת להצהרת ה־ `logging` :

    ```python
    device_id = event.iothub_metadata['connection-device-id']
    blob_name = f'{device_id}/{str(uuid.uuid1())}.json'
    ```

    הקוד הזה מקבל את מזהה המכשיר ממטא־נתוני האירוע, ואז משתמש בו כדי ליצור שם ל־Blob. אפשר לאחסן Blobs בתיקיות, ומזהה המכשיר ישמש כשם התיקייה, כך שלכל מכשיר יהיו כל אירועי ה־GPS שלו בתיקייה אחת. שם ה־Blob הוא שם התיקייה ואחריו שם מסמך, כשהם מופרדים בקווים נטויים, בדומה לנתיבים ב־Linux וב־macOS (וגם ב־Windows, אך ב־Windows משתמשים בקווים נטויים לאחור). שם המסמך הוא מזהה ייחודי שנוצר באמצעות מודול ה־Python `uuid` עם סוג הקובץ `json`.

    For example, for the `gps-sensor` device ID, the blob name might be `gps-sensor/a9487ac2-b9cf-11eb-b5cd-1e00621e3648.json`.

1. הוסיפו את הקוד הבא מתחת לזה:

    ```python
    container_client = get_or_create_container('gps-data')
    blob = container_client.get_blob_client(blob_name)
    ```

    הקוד הזה מקבל את לקוח המאגר באמצעות מחלקת העזר `get_or_create_container` ואז מקבל אובייקט לקוח Blob באמצעות שם ה־Blob. לקוחות Blob אלה יכולים להפנות ל־Blobs קיימים או, כמו במקרה הזה, ל־Blob חדש.

1. הוסיפו את הקוד הבא אחר כך:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    blob_body = {
        'device_id' : device_id,
        'timestamp' : event.iothub_metadata['enqueuedtime'],
        'gps': event_body['gps']
    }
    ```

    הקוד הזה בונה את גוף ה־Blob שייכתב לאחסון Blob. מדובר במסמך JSON שמכיל את מזהה המכשיר, את השעה שבה הטלמטריה נשלחה אל IoT Hub ואת קואורדינטות ה־GPS מתוך הטלמטריה.

    > 💁 It is important to use the enqueued time of the message as opposed to the current time to get the time that the message was sent. It could be sitting on the hub for a while before being picked up if the Functions App is not running.

1. הוסיפו את הקוד הבא מתחת לקוד הזה:

    ```python
    logging.info(f'Writing blob to {blob_name} - {blob_body}')
    blob.upload_blob(json.dumps(blob_body).encode('utf-8'))
    ```

    הקוד הזה מתעד ביומן שעומדים לכתוב Blob יחד עם פרטיו, ואז מעלה את גוף ה־Blob בתור התוכן של ה־Blob החדש.

1. הריצו את אפליקציית Functions. בפלט תראו שנכתבים Blobs עבור כל אירועי ה־GPS:

    ```output
    [2021-05-21T01:31:14.325Z] Python EventHub trigger processed an event: {"gps": {"lat": 47.73092, "lon": -122.26206}}
    ...
    [2021-05-21T01:31:14.351Z] Writing blob to gps-sensor/4b6089fe-ba8d-11eb-bc7b-1e00621e3648.json - {'device_id': 'gps-sensor', 'timestamp': '2021-05-21T00:57:53.878Z', 'gps': {'lat': 47.73092, 'lon': -122.26206}}
    ```

    > 💁 הקפידו שלא להפעיל במקביל את צג האירועים של IoT Hub.

> 💁 תוכלו למצוא את הקוד הזה בתיקיית [הקוד/functions](../../../../../3-transport/lessons/2-store-location-data/code/functions) .

### משימה — אימות ה־Blobs שהועלו

1. כדי להציג את ה־Blobs שנוצרו, תוכלו להשתמש ב־ [Azure Storage Explorer](https://azure.microsoft.com/features/storage-explorer/?WT.mc_id=academic-17441-jabenn), כלי חינמי שמאפשר להציג ולנהל את חשבונות האחסון שלכם, או להשתמש ב־CLI.

    1. כדי להשתמש ב־CLI, תחילה תצטרכו מפתח חשבון. הריצו את הפקודה הבאה כדי לקבל את המפתח:

        ```sh
        az storage account keys list --output table \
                                     --account-name <storage_name>
        ```

        החליפו את `<storage_name>` בשם חשבון האחסון.

        Copy the value of `key1`.

    1. Run the following command to list the blobs in the container:

        ```sh
        az storage blob list --container-name gps-data \
                             --output table \
                             --account-name <storage_name> \
                             --account-key <key1>
        ```

        החליפו את `<storage_name>` בשם חשבון האחסון, ואת `<key1>` בערך של `key1` שהעתקתם בשלב הקודם.

        This will list out all the blobs in the container:

        ```output
        Name                                                  Blob Type    Blob Tier    Length    Content Type              Last Modified              Snapshot
        ----------------------------------------------------  -----------  -----------  --------  ------------------------  -------------------------  ----------
        gps-sensor/1810d55e-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:27+00:00
        gps-sensor/18293e46-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1844549c-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        gps-sensor/1894d714-b9cf-11eb-9f5b-1e00621e3648.json  BlockBlob    Hot          45        application/octet-stream  2021-05-21T00:54:28+00:00
        ```

    1. הורידו את אחד ה־Blobs באמצעות הפקודה הבאה:

        ```sh
        az storage blob download --container-name gps-data \
                                 --account-name <storage_name> \
                                 --account-key <key1> \
                                 --name <blob_name> \
                                 --file <file_name>
        ```

        החליפו את `<storage_name>` בשם חשבון האחסון, ואת `<key1>` בערך של `key1` שהעתקתם בשלב הקודם.

        Replace `<blob_name>` with the full name from the `Name` column of the output of the last step, including the folder name. Replace `<file_name>` with the name of a local file to save the blob to.

    Once downloaded, you can open the JSON file in VS Code, and you will see the blob containing the GPS location details:

    ```json
    {"device_id": "gps-sensor", "timestamp": "2021-05-21T00:57:53.878Z", "gps": {"lat": 47.73092, "lon": -122.26206}}
    ```

### משימה — פריסת אפליקציית Functions שלכם בענן

כעת, לאחר שאפליקציית Functions שלכם פועלת, תוכלו לפרוס אותה בענן.

1. צרו אפליקציית Azure Functions חדשה באמצעות חשבון האחסון שיצרתם קודם. תנו לה שם כגון `gps-sensor-` והוסיפו בסוף מזהה ייחודי, למשל כמה מילים אקראיות או את השם שלכם.

    > ⚠️ אפשר להיעזר ב [הוראות ליצירת אפליקציית Functions מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---create-the-cloud-resources) אם צריך.

1. העלו את הערכים של `IOT_HUB_CONNECTION_STRING` ושל `STORAGE_CONNECTION_STRING` אל הגדרות האפליקציה

    > ⚠️ אפשר להיעזר ב [הוראות להעלאת הגדרות האפליקציה מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings) אם צריך.

1. פרסו את אפליקציית Functions המקומית שלכם בענן.

    > ⚠️ אפשר להיעזר ב [הוראות לפריסת אפליקציית Functions מפרויקט 2, שיעור 5](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud) אם צריך.

---

## 🚀 אתגר

נתוני GPS אינם מדויקים לחלוטין, והמיקומים שמזוהים עלולים לסטות בכמה מטרים, ולעיתים אף יותר, במיוחד במנהרות ובאזורים עם בניינים גבוהים.

חשבו כיצד ניווט לווייני יכול להתגבר על כך. אילו נתונים יש למכשיר הניווט שלכם שיכולים לאפשר לו לחזות טוב יותר את מיקומכם?

## בוחן לאחר השיעור

[בוחן לאחר השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/24)

## חזרה ולימוד עצמי

* קראו על נתונים מובְנים ב [דף מודל הנתונים בוויקיפדיה](https://wikipedia.org/wiki/Data_model)
* קראו על נתונים מובְנים למחצה ב [דף הנתונים המובְנים למחצה בוויקיפדיה](https://wikipedia.org/wiki/Semi-structured_data)
* קראו על נתונים לא מובְנים ב [דף הנתונים הלא מובְנים בוויקיפדיה](https://wikipedia.org/wiki/Unstructured_data)
* קראו עוד על Azure Storage ועל סוגי האחסון השונים בתיעוד של [Azure Storage](https://docs.microsoft.com/azure/storage/?WT.mc_id=academic-17441-jabenn)

## מטלה

[בדקו קישורי פונקציות](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->