# הבנת שפה

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-22.6148ea28500d9e00.webp)

> איור מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות גרסה גדולה יותר.

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## מבוא

בשיעור הקודם המרתם דיבור לטקסט. כדי להשתמש בכך לתכנות טיימר חכם, הקוד שלכם יצטרך להבין את הנאמר. תוכלו להניח שהמשתמש ידבר בביטוי קבוע, כגון "הגדר טיימר ל-3 דקות", ולנתח את הביטוי כדי להבין כמה זמן צריך להגדיר לטיימר, אבל זה לא ידידותי במיוחד למשתמש. אם משתמש היה אומר "הגדר טיימר למשך 3 דקות", אתם או אני היינו מבינים למה הוא מתכוון, אבל הקוד שלכם לא היה מבין זאת, כי הוא היה מצפה לביטוי קבוע.

כאן נכנסת לתמונה הבנת שפה: משתמשים במודלים של בינה מלאכותית כדי לפרש טקסט ולהחזיר את הפרטים הדרושים. כך, למשל, אפשר לקבל גם את "הגדר טיימר ל-3 דקות" וגם את "הגדר טיימר למשך 3 דקות", ולהבין שנדרש טיימר למשך 3 דקות.

בשיעור הזה תלמדו על מודלים להבנת שפה, כיצד ליצור ולאמן אותם, וכיצד להשתמש בהם בקוד שלכם.

בשיעור הזה נעסוק בנושאים הבאים:

* [הבנת שפה](#language-understanding)
* [יצירת מודל להבנת שפה](#create-a-language-understanding-model)
* [כוונות וישויות](#intents-and-entities)
* [שימוש במודל להבנת שפה](#use-the-language-understanding-model)

## הבנת שפה

בני אדם משתמשים בשפה כדי לתקשר כבר מאות אלפי שנים. אנחנו מתקשרים באמצעות מילים, צלילים או פעולות ומבינים את הנאמר — גם את משמעות המילים, הצלילים או הפעולות, וגם את ההקשר שלהם. אנחנו מבינים כנות וסרקזם, ולכן אותן מילים יכולות להתפרש אחרת בהתאם לטון הדיבור.

✅ חשבו על כמה מהשיחות שניהלתם לאחרונה. איזה חלק מהשיחה יהיה קשה למחשב להבין כי הוא דורש הקשר?

הבנת שפה, המכונה גם הבנת שפה טבעית, היא חלק מתחום בבינה מלאכותית שנקרא עיבוד שפה טבעית (או NLP), ועוסקת בהבנת הנקרא ובניסיון להבין את הפרטים שבמילים או במשפטים. אם השתמשתם בעוזרת קולית כגון Alexa או Siri, השתמשתם בשירותי הבנת שפה. אלה שירותי בינה מלאכותית הפועלים מאחורי הקלעים וממירים את הפקודה "Alexa, play the latest album by Taylor Swift" לבת שלי שרוקדת בסלון לצלילי השירים האהובים עליה.

> 💁 למרות כל ההתקדמות שלהם, למחשבים עדיין יש דרך ארוכה לעבור עד שיוכלו להבין טקסט באמת. כשאנחנו מדברים על הבנת שפה באמצעות מחשבים, אנחנו לא מתכוונים למשהו שמתקרב אפילו ליכולות התקשורת האנושית, אלא לנטילת מילים מסוימות ולחילוץ פרטים מרכזיים מהן.

כבני אדם, אנחנו מבינים שפה בלי לחשוב על כך במיוחד. אם הייתי מבקש מאדם אחר "להשמיע את האלבום האחרון של Taylor Swift", הוא היה מבין באופן אינסטינקטיבי למה התכוונתי. למחשב זה קשה יותר. עליו לקחת את המילים שהומרו מדיבור לטקסט ולחלץ את פרטי המידע הבאים:

* צריך להשמיע מוזיקה
* המוזיקה היא של האמנית Taylor Swift
* המוזיקה המסוימת היא אלבום שלם הכולל כמה רצועות בסדר מסוים
* ל-Taylor Swift יש אלבומים רבים, ולכן צריך למיין אותם לפי סדר כרונולוגי ולבחור את האלבום שיצא לאחרונה

✅ חשבו על משפטים אחרים שאמרתם כשביקשתם משהו, למשל בהזמנת קפה או בבקשה מבן משפחה להעביר לכם משהו. נסו לפרק אותם לפרטי המידע שמחשב יצטרך לחלץ כדי להבין את המשפט.

מודלים להבנת שפה הם מודלים של בינה מלאכותית שאומנו לחלץ פרטים מסוימים מתוך שפה, ולאחר מכן אומנו למשימות מסוימות באמצעות למידת העברה, בדומה לאופן שבו אימנתם מודל Custom Vision באמצעות אוסף קטן של תמונות. אפשר לקחת מודל ולאמן אותו באמצעות הטקסט שרוצים שיבין.

## יצירת מודל להבנת שפה

![הלוגו של LUIS](../../../../../translated_images/he/luis-logo.5cb4f3e88c020ee6.webp)

אפשר ליצור מודלים להבנת שפה באמצעות LUIS, שירות של Microsoft להבנת שפה שהוא חלק מ-Cognitive Services.

### משימה — יצירת משאב עריכה

כדי להשתמש ב-LUIS, צריך ליצור משאב עריכה.

1. השתמשו בפקודה הבאה כדי ליצור משאב עריכה בקבוצת המשאבים שלכם `smart-timer` :

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    החליפו את `<location>` במיקום שבו השתמשתם בעת יצירת קבוצת המשאבים.

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > בחרו אזור אחר.

    This will create a free-tier LUIS authoring resource.

### משימה — יצירת אפליקציה להבנת שפה

1. פתחו את פורטל LUIS בכתובת [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) בדפדפן והיכנסו באמצעות אותו חשבון שבו השתמשתם עבור Azure.

1. פעלו לפי ההוראות בתיבת הדו-שיח כדי לבחור את מנוי Azure שלכם, ולאחר מכן בחרו את `smart-timer-luis-authoring` המשאב שיצרתם זה עתה.

1. ברשימת *אפליקציות שיחה* בחרו בלחצן **אפליקציה חדשה** כדי ליצור אפליקציה חדשה. תנו לאפליקציה החדשה את השם `smart-timer`, והגדירו את *השפה* לשפה שלכם.

    > 💁 יש שדה עבור משאב חיזוי. תוכלו ליצור משאב שני המיועד לחיזוי, אבל משאב העריכה החינמי מאפשר 1,000 חיזויים בחודש, וזה אמור להספיק לפיתוח, כך שאפשר להשאיר את השדה ריק.

1. קראו את המדריך שמופיע לאחר יצירת האפליקציה כדי להבין את השלבים שעליכם לבצע כדי לאמן את מודל הבנת השפה. סגרו את המדריך כשתסיימו.

## כוונות וישויות

הבנת שפה מבוססת על *כוונות* ועל *ישויות*. כוונות הן המטרה של המילים, למשל השמעת מוזיקה, הגדרת טיימר או הזמנת אוכל. ישויות הן הדברים שאליהם מתייחסת הכוונה, כגון האלבום, משך הטיימר או סוג האוכל. לכל משפט שהמודל מפרש צריכה להיות לפחות כוונה אחת, ואפשר שיהיו לו גם ישות אחת או יותר.

כמה דוגמאות:

| משפט                                            | כוונה           | ישויות                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "השמע את האלבום האחרון של Taylor Swift"             | *השמעת מוזיקה*     | *האלבום האחרון של Taylor Swift*         |
| "הגדר טיימר ל-3 דקות"                              | *הגדרת טיימר*    | *3 דקות*                                |
| "בטל את הטיימר שלי"                                   | *ביטול טיימר* | אין                                       |
| "הזמן 3 פיצות גדולות עם אננס וסלט קיסר" | *הזמנת אוכל*     | *3 פיצות גדולות עם אננס*, *סלט קיסר* |

✅ לגבי המשפטים שחשבתם עליהם קודם, מהי הכוונה ומהן הישויות, אם ישנן, בכל משפט?

כדי לאמן את LUIS, תחילה מגדירים את הישויות. הן יכולות להיות רשימה קבועה של מונחים או להילמד מתוך הטקסט. לדוגמה, אפשר לספק רשימה קבועה של מאכלים מהתפריט, עם וריאציות (או מילים נרדפות) לכל מילה, כגון *חציל* ו- *aubergine* כגרסאות של *חציל*. ל-LUIS יש גם ישויות מובנות מראש שאפשר להשתמש בהן, כגון מספרים ומיקומים.

להגדרת טיימר, אפשר להשתמש בישות אחת המבוססת על ישויות המספרים המובנות מראש עבור הזמן, ובישות אחרת עבור היחידות, כגון דקות ושניות. לכל יחידה יהיו כמה וריאציות כדי לכלול צורות יחיד ורבים — למשל דקה ודקות.

לאחר שמגדירים את הישויות, יוצרים כוונות. המודל לומד אותן על סמך משפטים לדוגמה שאתם מספקים (המכונים אמירות). לדוגמה, עבור כוונת *הגדרת טיימר* אפשר לספק את המשפטים הבאים:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

לאחר מכן אומרים ל-LUIS אילו חלקים במשפטים האלה מתאימים לישויות:

![המשפט 'הגדר טיימר למשך דקה אחת ו-12 שניות' מחולק לישויות](../../../../../translated_images/he/sentence-as-intent-entities.301401696f992259.webp)

למשפט `set a timer for 1 minute and 12 seconds` יש את הכוונה `set timer`. יש בו גם 2 ישויות, שלכל אחת מהן 2 ערכים:

|            | זמן | יחידה   |
| ---------- | ---: | ------ |
| דקה אחת   | 1    | דקה |
| 12 שניות | 12   | שנייה |

כדי לאמן מודל טוב, צריך מגוון של משפטים לדוגמה, שיכסו את הדרכים הרבות שבהן אנשים עשויים לבקש את אותו הדבר.

> 💁 כמו בכל מודל של בינה מלאכותית, ככל שכמות הנתונים שבהם משתמשים לאימון גדולה יותר וככל שהנתונים מדויקים יותר, כך המודל טוב יותר.

✅ חשבו על הדרכים השונות שבהן אפשר לבקש את אותו הדבר ולצפות שאדם יבין אתכם.

### משימה — הוספת ישויות למודלים להבנת שפה

עבור הטיימר, צריך להוסיף 2 ישויות — אחת עבור יחידת הזמן (דקות או שניות), ואחת עבור מספר הדקות או השניות.

תוכלו למצוא הוראות לשימוש בפורטל LUIS ב [מדריך למתחילים: בניית האפליקציה בפורטל LUIS, בתיעוד Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. בפורטל LUIS, בחרו בכרטיסייה *ישויות* והוסיפו את הישות המובנית מראש *מספר* באמצעות בחירה בלחצן **הוספת ישות מובנית מראש** ולאחר מכן בחירה ב- *מספר* מהרשימה.

1. צרו ישות חדשה עבור יחידת הזמן באמצעות הלחצן **יצירה** תנו לישות את השם `time unit` והגדירו את הסוג כ- *רשימה*. הוסיפו ערכים עבור `minute` ו- `second` לרשימת *הערכים המנורמלים* והוסיפו את צורות היחיד והרבים לרשימת *המילים הנרדפות* לחצו על `return` לאחר הוספת כל מילה נרדפת כדי להוסיף אותה לרשימה.

    | ערך מנורמל | מילים נרדפות        |
    | ---------------- | --------------- |
    | דקה           | דקה, דקות |
    | שנייה           | שנייה, שניות |

### משימה — הוספת כוונות למודלים להבנת שפה

1. בכרטיסייה *כוונות* בחרו בלחצן **יצירה** כדי ליצור כוונה חדשה. תנו לכוונה את השם `set timer`.

1. בדוגמאות, הזינו דרכים שונות להגדיר טיימר באמצעות דקות, שניות ושילוב של דקות ושניות. לדוגמה:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    ערבבו בין מספרים הכתובים במילים לבין ספרות, כדי שהמודל ילמד לטפל בשתי הצורות.

1. כשתזינו כל דוגמה, LUIS יתחיל לזהות ישויות, ויסמן בקו תחתון ויתייג את הישויות שהוא מוצא.

    ![הדוגמאות שבהן המספרים ויחידות הזמן מסומנים בקו תחתון על ידי LUIS](../../../../../translated_images/he/luis-intent-examples.25716580b2d2723c.webp)

### משימה — אימון ובדיקה של המודל

1. לאחר הגדרת הישויות והכוונות, אפשר לאמן את המודל באמצעות הלחצן **אימון** בתפריט העליון. בחרו בלחצן הזה, והמודל אמור להתאמן בתוך כמה שניות. הלחצן יהיה אפור במהלך האימון ויופעל מחדש בסיומו.

1. בחרו בלחצן **בדיקה** בתפריט העליון כדי לבדוק את מודל הבנת השפה. הזינו טקסט כגון `set a timer for 5 minutes and 4 seconds` ולחצו על Enter. המשפט יופיע בתיבה שמתחת לתיבת הטקסט שבה הקלדתם אותו, ומתחתיו תופיע *הכוונה המובילה*, או הכוונה שזוהתה כבעלת ההסתברות הגבוהה ביותר. היא אמורה להיות `set timer`. אחרי שם הכוונה תופיע ההסתברות לכך שהכוונה שזוהתה היא הנכונה.

1. בחרו באפשרות **בדיקה מפורטת** כדי לראות פירוט של התוצאות. תראו את הכוונה שקיבלה את הניקוד הגבוה ביותר ואת אחוז ההסתברות שלה, יחד עם רשימות של הישויות שזוהו.

1. סגרו את חלונית *הבדיקה* כשתסיימו לבדוק.

### משימה — פרסום המודל

כדי להשתמש במודל הזה בקוד, צריך לפרסם אותו. בעת פרסום מ-LUIS אפשר לפרסם אותו בסביבת Staging לבדיקה או בסביבת Production להפצה מלאה. עבור השיעור הזה, סביבת Staging מספיקה.

1. בפורטל LUIS, בחרו בלחצן **פרסום** בתפריט העליון.

1. ודאו שהאפשרות *משבצת Staging* נבחרה, ולאחר מכן בחרו ב- **סיום**. כשהאפליקציה תפורסם, תופיע הודעה.

1. אפשר לבדוק זאת באמצעות curl. כדי לבנות את פקודת curl, דרושים שלושה ערכים — נקודת הקצה, מזהה האפליקציה (מזהה אפליקציה) ומפתח API. אפשר למצוא אותם בכרטיסייה **ניהול** שניתן לבחור בתפריט העליון.

    1. במקטע *הגדרות* העתיקו את מזהה האפליקציה

    1. במקטע *משאבי Azure* בחרו ב- *משאב עריכה*, והעתיקו את *המפתח הראשי* ואת *כתובת ה-URL של נקודת הקצה*

1. הריצו את פקודת curl הבאה בשורת הפקודה או במסוף:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    החליפו את `<endpoint url>` בכתובת ה-URL של נקודת הקצה מתוך מקטע *משאבי Azure* .

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. הפלט של הקריאה הזאת יהיה מסמך JSON שיפרט את השאילתה, את הכוונה המובילה ורשימת ישויות המחולקת לפי סוג.

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    ה-JSON שלמעלה התקבל משאילתה באמצעות `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## השתמשו במודל הבנת השפה

לאחר הפרסום, ניתן לקרוא למודל LUIS מתוך קוד. בשיעורים הקודמים השתמשתם ב-IoT Hub כדי לטפל בתקשורת עם שירותי ענן, לשלוח נתוני טלמטריה ולהאזין לפקודות. התקשורת הזאת אסינכרונית מאוד — לאחר שליחת נתוני טלמטריה, הקוד שלכם לא ממתין לתגובה, ואם שירות הענן אינו זמין, לא תדעו על כך.

עבור טיימר חכם, אנחנו רוצים לקבל תגובה מיד, כדי שנוכל לומר למשתמש שהטיימר הוגדר או להודיע לו ששירותי הענן אינם זמינים. לשם כך, מכשיר ה-IoT שלנו יפנה ישירות לנקודת קצה באינטרנט, במקום להסתמך על IoT Hub.

במקום לקרוא ל-LUIS ממכשיר ה-IoT, אפשר להשתמש בקוד ללא שרת עם סוג אחר של גורם מפעיל — גורם מפעיל HTTP. כך אפליקציית הפונקציות שלכם יכולה להאזין לבקשות REST ולהגיב להן. הפונקציה הזאת תהיה נקודת קצה של REST שהמכשיר שלכם יוכל לקרוא לה.

> 💁 אף שאפשר לקרוא ל-LUIS ישירות ממכשיר ה-IoT, עדיף להשתמש במשהו כמו קוד ללא שרת. כך, כשתרצו לשנות את אפליקציית LUIS שאליה אתם קוראים — למשל, כשאתם מאמנים מודל טוב יותר או מאמנים מודל בשפה אחרת — תצטרכו לעדכן רק את קוד הענן שלכם, ולא לפרוס מחדש קוד לאלפי או למיליוני מכשירי IoT.

### משימה — יצירת אפליקציית פונקציות ללא שרת

1. צרו אפליקציית Azure Functions בשם `smart-timer-trigger`, ופתחו אותה ב-VS Code

1. הוסיפו לאפליקציה גורם מפעיל HTTP בשם `speech-trigger` באמצעות הפקודה הבאה מתוך מסוף VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    פעולה זו תיצור גורם מפעיל HTTP בשם `text-to-timer`.

1. בדקו את גורם המפעיל של HTTP באמצעות הפעלת אפליקציית הפונקציות. כשהיא תפעל, נקודת הקצה תופיע בפלט:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    בדקו זאת על ידי טעינת ה- [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL בדפדפן שלכם.

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### משימה — שימוש במודל הבנת השפה

1. ערכת ה-SDK של LUIS זמינה כחבילת Pip. הוסיפו את השורה הבאה לקובץ `requirements.txt` כדי להוסיף תלות בחבילה הזאת:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. ודאו שהסביבה הווירטואלית מופעלת במסוף VS Code, והפעילו את הפקודה הבאה כדי להתקין את חבילות Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 אם מתקבלות שגיאות, ייתכן שיהיה עליכם לשדרג את pip באמצעות הפקודה הבאה:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. הוסיפו רשומות חדשות לקובץ `local.settings.json` עבור מפתח ה-API, כתובת ה-Endpoint URL ומזהה האפליקציה של LUIS מהכרטיסייה **MANAGE** בפורטל LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    החליפו את `<endpoint url>` בכתובת ה-Endpoint URL מתוך המקטע *Azure Resources* במקטע **MANAGE** בכרטיסייה. הערך יהיה `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. הוסיפו את הייבואים הבאים לקובץ `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    פעולה זו מייבאת כמה ספריות מערכת, וכן ספריות המשמשות לתקשורת עם LUIS.

1. מחקו את התוכן של המתודה `main` והוסיפו את הקוד הבא:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    פעולה זו טוענת את הערכים שהוספתם לקובץ `local.settings.json` עבור אפליקציית LUIS שלכם, יוצרת אובייקט אישורים עם מפתח ה-API שלכם, ואז יוצרת אובייקט לקוח של LUIS לצורך תקשורת עם אפליקציית LUIS שלכם.

1. לגורם המפעיל הזה של HTTP תועבר הטקסט שיש להבין כ-JSON, כשהטקסט נמצא במאפיין בשם `text`. הקוד הבא מחלץ את הערך מגוף בקשת ה-HTTP ורושם אותו במסוף. הוסיפו את הקוד הזה לפונקציה `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. מבקשים תחזיות מ-LUIS באמצעות שליחת בקשת תחזית — מסמך JSON המכיל את הטקסט שעבורו יש ליצור תחזית. צרו אותה באמצעות הקוד הבא:

    ```python
    prediction_request = { 'query' : text }
    ```

1. לאחר מכן אפשר לשלוח את הבקשה הזאת ל-LUIS, באמצעות משבצת הביניים שאליה פורסמה האפליקציה:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. תגובת התחזית מכילה את הכוונה המובילה — הכוונה עם ציון התחזית הגבוה ביותר — וכן את הישויות. אם הכוונה המובילה היא `set timer`, אפשר לקרוא את הישויות כדי לקבל את הזמן הדרוש לטיימר:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    ישויות מסוג `number` יהיו מערך של מספרים. לדוגמה, אם אמרתם *"הגדר טיימר לארבע דקות ו-17 שניות."*, אז המערך `number` יכיל שני מספרים שלמים — 4 ו-17.

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    הקוד הזה גם מגדיר משתנה לספירת משך הזמן הכולל של הטיימר בשניות. ערכו ייקבע לפי הערכים שבישויות.

1. הישויות אינן מקושרות זו לזו, אך אפשר להניח כמה הנחות לגביהן. הן יופיעו לפי סדר הדיבור, ולכן אפשר להשתמש במיקום במערך כדי לקבוע איזה מספר מתאים לאיזו יחידת זמן. לדוגמה:

    * *"הגדר טיימר ל-30 שניות"* — תהיה בו ספרה אחת, `30`ויחידת זמן אחת, `second` ולכן המספר היחיד יתאים ליחידת הזמן היחידה.
    * *"הגדר טיימר ל-2 דקות ו-30 שניות"* — יהיו בו שני מספרים, `2` ו- `30`, וכן שתי יחידות זמן, `minute` ו- `second` ולכן המספר הראשון יהיה עבור יחידת הזמן הראשונה (2 דקות), והמספר השני יהיה עבור יחידת הזמן השנייה (30 שניות).

    הקוד הבא מקבל את מספר הפריטים בישויות המספר, ומשתמש בו כדי לחלץ את הפריט הראשון מכל מערך, ואז את השני וכן הלאה. הוסיפו אותו בתוך בלוק `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    עבור *"הגדר טיימר לארבע דקות ו-17 שניות."*, הלולאה תרוץ פעמיים, ותפיק את הערכים הבאים:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. בתוך הלולאה הזאת, השתמשו במספר וביחידת הזמן כדי לחשב את הזמן הכולל של הטיימר: הוסיפו 60 שניות עבור כל דקה, ואת מספר השניות עבור כל משך בשניות.

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. מחוץ ללולאה הזאת שעוברת על הישויות, רשמו ביומן את הזמן הכולל של הטיימר:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. יש להחזיר את מספר השניות מהפונקציה כתגובת HTTP. בסוף בלוק `if` הוסיפו את הקוד הבא:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    הקוד הזה יוצר מטען נתונים שמכיל את מספר השניות הכולל של הטיימר, ממיר אותו למחרוזת JSON ומחזיר אותו כתוצאת HTTP עם קוד מצב 200, המציין שהקריאה הצליחה.

1. לבסוף, מחוץ לבלוק `if` טפלו במקרה שבו הכוונה לא זוהתה, באמצעות החזרת קוד שגיאה:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 הוא קוד המצב עבור *לא נמצא*.

1. הפעילו את אפליקציית הפונקציות ובדקו אותה באמצעות curl.

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    החליפו את `<text>` בטקסט הבקשה שלכם, לדוגמה `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    הקריאה ל-curl תחזיר את הפלט הבא:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    מספר השניות של הטיימר נמצא בערך `"seconds"` .

> 💁 אפשר למצוא את הקוד הזה בתיקיית [הקוד/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### משימה — הפיכת הפונקציה לזמינה למכשיר ה-IoT שלכם

1. כדי שמכשיר ה-IoT שלכם יוכל לקרוא לנקודת הקצה של REST, עליו לדעת את כתובת ה-URL. כשניגשתם אליה קודם, השתמשתם ב- `localhost`, קיצור דרך לגישה לנקודות קצה של REST במחשב המקומי שלכם. כדי לאפשר למכשיר ה-IoT שלכם לגשת אליה, עליכם לפרסם אותה בענן או לקבל את כתובת ה-IP שלכם כדי לגשת אליה באופן מקומי.

    > ⚠️ אם אתם משתמשים ב-Wio Terminal, קל יותר להפעיל את אפליקציית הפונקציות באופן מקומי, מכיוון שיש לה תלות בספריות שמונעת פריסה של אפליקציית הפונקציות באותה דרך שבה פרסתם אותה בעבר. הפעילו את אפליקציית הפונקציות באופן מקומי וגשו אליה באמצעות כתובת ה-IP של המחשב שלכם. אם תרצו לפרוס אותה בענן, בשיעור מאוחר יותר יסופק מידע כיצד לעשות זאת.

    * פרסמו את אפליקציית Functions — פעלו לפי ההוראות שבשיעורים הקודמים כדי לפרסם את אפליקציית הפונקציות שלכם בענן. לאחר הפרסום, כתובת ה-URL תהיה `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`, כאשר `<APP_NAME>` יהיה שם אפליקציית הפונקציות שלכם. הקפידו לפרסם גם את ההגדרות המקומיות.

      בעת שימוש בגורמי מפעיל של HTTP, הם מאובטחים כברירת מחדל באמצעות מפתח של אפליקציית פונקציות. כדי לקבל את המפתח הזה, הפעילו את הפקודה הבאה:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      העתיקו את הערך של הרשומה `default` מהמקטע `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      יש להוסיף את המפתח הזה כפרמטר שאילתה לכתובת ה-URL, כך שכתובת ה-URL הסופית תהיה `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`, כאשר `<APP_NAME>` יהיה שם אפליקציית הפונקציות שלכם, ו-  `<FUNCTION_KEY>` יהיה מפתח הפונקציה שמוגדר כברירת מחדל.

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. בדקו את נקודת הקצה על ידי גישה אליה באמצעות curl.

---

## 🚀 אתגר

יש דרכים רבות לבקש את אותו הדבר, למשל להגדיר טיימר. חשבו על דרכים שונות לעשות זאת והשתמשו בהן כדוגמאות באפליקציית LUIS שלכם. בדקו אותן כדי לראות עד כמה המודל שלכם מצליח להתמודד עם דרכים שונות לבקש להגדיר טיימר.

## חידון לאחר ההרצאה

[חידון לאחר ההרצאה](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## סקירה ולימוד עצמי

* קראו עוד על LUIS ועל היכולות שלו ב [הבנת שפה (LUIS) בדף התיעוד ב-Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* קראו עוד על הבנת שפה ב [דף הבנת השפה הטבעית בוויקיפדיה](https://wikipedia.org/wiki/Natural-language_understanding)
* קראו עוד על HTTP triggers ב [תיעוד HTTP trigger של Azure Functions ב-Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## מטלה

[בטלו את הטיימר](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->