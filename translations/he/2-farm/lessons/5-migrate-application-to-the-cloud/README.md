# העברת לוגיקת היישום שלך לענן

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-9.dfe99c8e891f48e1.webp)

> סקיצה מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות גרסה גדולה יותר.


השיעור הזה הועבר במסגרת [סדרה 2 של פרויקט למתחילים בנושא IoT – חקלאות דיגיטלית](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) מאת [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![שליטה במכשיר ה-IoT שלך באמצעות קוד ללא שרת](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## מבוא

בשיעור הקודם למדתם כיצד לחבר את הניטור של לחות האדמה בצמח ואת בקרת הממסר לשירות IoT מבוסס ענן. השלב הבא הוא להעביר לענן את קוד השרת ששולט בתזמון הממסר. בשיעור הזה תלמדו כיצד לעשות זאת באמצעות פונקציות ללא שרת.

בשיעור הזה נעסוק בנושאים הבאים:

* [מהי מחשוב ללא שרת?](#what-is-serverless)
* [יצירת יישום ללא שרת](#create-a-serverless-application)
* [יצירת גורם מפעיל לאירועי IoT Hub](#create-an-iot-hub-event-trigger)
* [שליחת בקשות לשיטות ישירות מקוד ללא שרת](#send-direct-method-requests-from-serverless-code)
* [פריסת הקוד ללא שרת שלך בענן](#deploy-your-serverless-code-to-the-cloud)

## מהי מחשוב ללא שרת?

מחשוב ללא שרת כרוך ביצירת בלוקים קטנים של קוד שרצים בענן בתגובה לסוגים שונים של אירועים. כשהאירוע מתרחש, הקוד שלך מופעל ומקבל נתונים על האירוע. אירועים אלה יכולים להגיע ממקורות רבים ושונים, כולל בקשות אינטרנט, הודעות שנוספו לתור, שינויים בנתונים במסד נתונים או הודעות שנשלחו לשירות IoT על ידי התקני IoT.

![אירועים שנשלחים משירות IoT לשירות ללא שרת, וכולם מעובדים בו-זמנית על ידי כמה פונקציות שרצות](../../../../../translated_images/he/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 אם השתמשתם בעבר בגורמים מפעילים של מסדי נתונים, אפשר לחשוב על זה כאותו רעיון: קוד שמופעל בעקבות אירוע, כמו הוספת שורה.

![כשאירועים רבים נשלחים בו-זמנית, השירות ללא שרת גדל כדי להפעיל את כולם בו-זמנית](../../../../../translated_images/he/serverless-scaling.f8c769adf0413fd1.webp)

הקוד שלך מופעל רק כשהאירוע מתרחש; בזמנים אחרים אין שום דבר שמשאיר אותו פעיל. האירוע מתרחש, הקוד שלך נטען ומופעל. כך אפשר להרחיב שירותים ללא שרת בקלות רבה: אם אירועים רבים מתרחשים בו-זמנית, ספק הענן יכול להפעיל את הפונקציה שלך פעמים רבות ככל שיידרש, בו-זמנית, בכל השרתים הזמינים לו. החיסרון הוא שאם צריך לשתף מידע בין אירועים, צריך לשמור אותו במקום כלשהו, כמו במסד נתונים, במקום לאחסן אותו בזיכרון.

הקוד שלך נכתב כפונקציה שמקבלת פרטים על האירוע כפרמטר. אפשר להשתמש במגוון רחב של שפות תכנות כדי לכתוב את הפונקציות ללא שרת האלה.

> 🎓 מחשוב ללא שרת מכונה גם פונקציות כשירות (FaaS) מכיוון שכל גורם מפעיל של אירוע ממומש כפונקציה בקוד.

למרות השם, מחשוב ללא שרת אכן משתמש בשרתים. השם נובע מכך שכמפתחים, אינכם צריכים לדאוג לשרתים הדרושים להרצת הקוד שלכם; כל מה שחשוב הוא שהקוד יופעל בתגובה לאירוע. לספק הענן יש סביבת *זמן ריצה* ללא שרת, שמנהלת את הקצאת השרתים, הרשת, האחסון, המעבד, הזיכרון וכל השאר הדרושים להרצת הקוד שלכם. במודל הזה אי אפשר לשלם עבור כל שרת בנפרד, מכיוון שאין שרת מסוים. במקום זאת, משלמים על זמן הריצה של הקוד ועל כמות הזיכרון שבה הוא משתמש.

> 💰 מחשוב ללא שרת הוא אחת הדרכים הזולות ביותר להריץ קוד בענן. לדוגמה, בזמן כתיבת הדברים, ספק ענן אחד מאפשר לכל הפונקציות ללא שרת שלכם לרוץ יחד מיליון פעמים בחודש לפני שהוא מתחיל לגבות תשלום; לאחר מכן הוא גובה מכם$0.20 דולר לכל מיליון הרצות. כשהקוד שלכם אינו פועל, אינכם משלמים.

למפתחי IoT, מודל המחשוב ללא שרת הוא אידיאלי. אפשר לכתוב פונקציה שנקראת בתגובה להודעות שנשלחות מכל התקן IoT המחובר לשירות ה-IoT שלכם שמתארח בענן. הקוד יטפל בכל ההודעות שנשלחות, אך יפעל רק כשיש בכך צורך.

✅ חזרו לקוד שכתבתם כקוד שרת המאזין להודעות דרך MQTT. איך אפשר להריץ אותו בענן באמצעות מחשוב ללא שרת? איך לדעתכם יהיה צורך לשנות את הקוד כדי לתמוך במחשוב ללא שרת?

> 💁 מודל המחשוב ללא שרת מתרחב לשירותי ענן נוספים, מעבר להרצת קוד. לדוגמה, יש בענן מסדי נתונים ללא שרת המשתמשים במודל תמחור ללא שרת, שבו משלמים עבור כל בקשה למסד הנתונים, כגון שאילתה או הוספה. התמחור מבוסס בדרך כלל על כמות העבודה הנדרשת לטיפול בבקשה. לדוגמה, בחירה של שורה אחת לפי מפתח ראשי תעלה פחות מפעולה מורכבת שמצרפת טבלאות רבות ומחזירה אלפי שורות.

## יצירת יישום ללא שרת

שירות המחשוב ללא שרת של Microsoft נקרא Azure Functions.

![הלוגו של Azure Functions](../../../../../translated_images/he/azure-functions-logo.1cfc8e3204c9c44a.webp)

הסרטון הקצר שלהלן מציג סקירה כללית של Azure Functions

[![סרטון סקירה כללית של Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 לחצו על התמונה שלמעלה כדי לצפות בסרטון

✅ הקדישו רגע למחקר וקראו את הסקירה הכללית של Azure Functions בתיעוד של [תיעוד Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

כדי לכתוב Azure Functions, מתחילים ביישום Azure Functions בשפה לבחירתכם. כברירת מחדל, Azure Functions תומך ב-Python, ב-JavaScript, ב-TypeScript, ב-C#, ב-F#, ב-Java וב-Powershell. בשיעור הזה תלמדו לכתוב יישום Azure Functions ב-Python.

> 💁 Azure Functions תומך גם במטפלים מותאמים אישית, כך שאפשר לכתוב פונקציות בכל שפה שתומכת בבקשות HTTP, כולל שפות ותיקות כמו COBOL.

יישומי Functions מורכבים מגורם מפעיל אחד או יותר *גורמים מפעילים* — פונקציות שמגיבות לאירועים. אפשר לכלול כמה גורמים מפעילים באותו יישום Functions, וכולם ישתפו הגדרות תצורה משותפות. לדוגמה, בקובץ התצורה של יישום Functions אפשר להגדיר את פרטי החיבור ל-IoT Hub, וכל הפונקציות ביישום יוכלו להשתמש בהם כדי להתחבר ולהאזין לאירועים.

### משימה – התקנת כלי Azure Functions

> בזמן כתיבת הדברים, כלי הקוד של Azure Functions עדיין אינם פועלים באופן מלא בפרויקטים של Python במחשבי Apple Silicon. יהיה עליכם להשתמש במחשב Mac מבוסס Intel, במחשב Windows או במחשב Linux.

אחד היתרונות הגדולים של Azure Functions הוא שאפשר להריץ אותן באופן מקומי. אפשר להריץ במחשב את אותה סביבת זמן ריצה שמשמשת בענן, וכך לכתוב קוד שמגיב להודעות IoT ולהריץ אותו באופן מקומי. אפשר אפילו לנפות שגיאות בקוד בזמן הטיפול באירועים. כשתהיו מרוצים מהקוד, תוכלו לפרוס אותו בענן.

הכלים של Azure Functions זמינים כממשק שורת פקודה (CLI), שנקרא Azure Functions Core Tools.

1. התקינו את כלי הליבה של Azure Functions לפי ההוראות שב [תיעוד Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. התקינו את ההרחבה של Azure Functions עבור VS Code. ההרחבה הזאת מספקת תמיכה ביצירה, בניפוי שגיאות ובפריסה של פונקציות Azure. עיינו ב [תיעוד ההרחבה של Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) לקבלת הוראות להתקנת ההרחבה הזאת ב-VS Code.

כשפורסים את יישום Azure Functions שלכם לענן, הוא זקוק לכמות קטנה של אחסון בענן כדי לשמור דברים כמו קובצי יישום וקובצי יומן. כשמריצים את יישום Functions באופן מקומי, עדיין צריך להתחבר לאחסון בענן, אך במקום להשתמש באחסון ענן אמיתי אפשר להשתמש באמולטור אחסון שנקרא [Azurite](https://github.com/Azure/Azurite). הוא פועל באופן מקומי, אך מתנהג כמו אחסון בענן.

> 🎓 ב-Azure, האחסון שבו משתמש Azure Functions הוא חשבון Azure Storage. חשבונות אלה יכולים לאחסן קבצים, אובייקטי blob, נתונים בטבלאות או נתונים בתורים. אפשר לשתף חשבון אחסון אחד בין יישומים רבים, כמו יישום Functions ויישום אינטרנט.

1. Azurite הוא יישום Node.js, ולכן יהיה עליכם להתקין את Node.js. הוראות ההורדה וההתקנה נמצאות באתר [Node.js](https://nodejs.org/). אם אתם משתמשים ב-Mac, תוכלו גם להתקין אותו באמצעות [Homebrew](https://formulae.brew.sh/formula/node).

1. התקינו את Azurite באמצעות הפקודה הבאה (`npm` הוא כלי שמותקן בעת התקנת Node.js):

    ```sh
    npm install -g azurite
    ```

1. צרו תיקייה בשם `azurite` כדי ש-Azurite ישתמש בה לאחסון נתונים:

    ```sh
    mkdir azurite
    ```

1. הפעילו את Azurite והעבירו לו את התיקייה החדשה:

    ```sh
    azurite --location azurite
    ```

    אמולטור האחסון Azurite יופעל ויהיה מוכן להתחבר לסביבת זמן הריצה המקומית של Functions.

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### משימה – יצירת פרויקט Azure Functions

אפשר להשתמש בממשק שורת הפקודה של Azure Functions כדי ליצור יישום Functions חדש.

1. צרו תיקייה עבור יישום Functions ונווטו אליה. קראו לה `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. צרו סביבה וירטואלית של Python בתוך התיקייה הזאת:

    ```sh
    python3 -m venv .venv
    ```

1. הפעילו את הסביבה הווירטואלית:

    * ב-Windows:
        * אם אתם משתמשים בשורת הפקודה, או בשורת הפקודה דרך Windows Terminal, הריצו:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * אם אתם משתמשים ב-PowerShell, הריצו:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * ב-macOS או ב-Linux, הריצו:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 יש להריץ את הפקודות האלה מאותו מיקום שבו הרצתם את הפקודה ליצירת הסביבה הווירטואלית. לעולם לא תצטרכו לנווט לתוך התיקייה `.venv` , תמיד עליכם להריץ את פקודת ההפעלה וכל פקודה להתקנת חבילות או להרצת קוד מתוך התיקייה שבה הייתם כשיצרתם את הסביבה הווירטואלית.

1. הריצו את הפקודה הבאה כדי ליצור יישום Functions בתיקייה הזאת:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    הפעולה הזאת תיצור שלושה קבצים בתיקייה הנוכחית:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. לקובץ `local.settings.json` יש הגדרה עבור חשבון האחסון שבו ישתמש יישום Functions. כברירת מחדל, ההגדרה הזאת ריקה, ולכן צריך להגדיר לה ערך. כדי להתחבר לאמולטור האחסון המקומי Azurite, הגדירו את הערך הבא:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. התקינו את חבילות Pip הנדרשות באמצעות קובץ הדרישות:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 חבילות Pip הנדרשות צריכות להופיע בקובץ הזה, כדי שכאשר יישום Functions ייפרס לענן, סביבת זמן הריצה תוכל לוודא שהחבילות הנכונות מותקנות.

1. כדי לבדוק שהכול פועל כראוי, אפשר להפעיל את סביבת זמן הריצה של Functions. הריצו את הפקודה הבאה:

    ```sh
    func start
    ```

    תראו את סביבת זמן הריצה מופעלת ומדווחת שלא נמצאו פונקציות משימה (גורמים מפעילים).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ אם מופיעה הודעה מחומת האש, אשרו גישה, מכיוון שה `func` יישום צריך להיות מסוגל לקרוא ולכתוב ברשת שלכם.

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > אפשר להתעלם מהאזהרות האלה כל עוד יישום Functions מופעל כראוי ומציג את הפונקציות הפועלות. כפי שמצוין ב [השאלה הזאת בפורום Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) אפשר להתעלם מהן.

1. עצרו את יישום Functions באמצעות לחיצה על `ctrl+c`.

1. פתחו את התיקייה הנוכחית ב-VS Code: פתחו את VS Code ואז פתחו את התיקייה, או הריצו את הפקודה הבאה:

    ```sh
    code .
    ```

    VS Code יזהה את פרויקט Functions שלכם ויציג הודעה שאומרת:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![ההודעה](../../../../../translated_images/he/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. ודא שסביבת Python הווירטואלית פועלת במסוף של VS Code. סיים אותה והפעל אותה מחדש במידת הצורך.

## יצירת גורם מפעיל אירועים של IoT Hub

אפליקציית Functions היא המעטפת של הקוד שלך ללא שרת. כדי להגיב לאירועים של IoT Hub, אפשר להוסיף לאפליקציה גורם מפעיל של IoT Hub. גורם מפעיל זה צריך להתחבר לזרם ההודעות שנשלחות אל IoT Hub ולהגיב להן. כדי לקבל את זרם ההודעות הזה, גורם המפעיל צריך להתחבר אל נקודת הקצה של IoT Hub התואמת ל־ *נקודת קצה תואמת ל־Event Hubs*.

IoT Hub מבוסס על שירות Azure אחר שנקרא Azure Event Hubs. Event Hubs הוא שירות שמאפשר לשלוח ולקבל הודעות, ו־IoT Hub מרחיב אותו כדי להוסיף תכונות עבור מכשירי IoT. אופן ההתחברות לקריאת הודעות מ־IoT Hub זהה לאופן שבו היית מתחבר אילו השתמשת ב־Event Hubs.

✅ ערוך מחקר: קרא את הסקירה הכללית של Event Hubs בתיעוד של [Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn). כיצד התכונות הבסיסיות משתוות לאלה של IoT Hub?

כדי שמכשיר IoT יתחבר אל IoT Hub, עליו להשתמש במפתח סודי שמבטיח שרק מכשירים מורשים יוכלו להתחבר. הדבר נכון גם בעת התחברות לקריאת הודעות: הקוד שלך יצטרך מחרוזת חיבור שמכילה מפתח סודי, וכן פרטים של IoT Hub.

> 💁 למחרוזת החיבור שמתקבלת כברירת מחדל יש הרשאות **iothubowner** , שמעניקות לכל קוד שמשתמש בה הרשאות מלאות ב־IoT Hub. רצוי להתחבר עם רמת ההרשאות הנמוכה ביותר הנדרשת. הנושא יידון בשיעור הבא.

לאחר שגורם המפעיל יתחבר, הקוד שבתוך הפונקציה ייקרא עבור כל הודעה שנשלחת אל IoT Hub, ללא קשר למכשיר שממנו נשלחה. ההודעה תועבר לגורם המפעיל כפרמטר.

### משימה - קבלת מחרוזת החיבור של נקודת הקצה התואמת ל־Event Hubs

1. הפעל את הפקודה הבאה במסוף של VS Code כדי לקבל את מחרוזת החיבור של נקודת הקצה של IoT Hub התואמת ל־Event Hubs:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור IoT Hub.

1. ב־VS Code, פתח את `local.settings.json` קובץ. הוסף את הערך הנוסף הבא בתוך המקטע `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    החלף את `<connection string>` בערך מהשלב הקודם. כדי שה־JSON יהיה תקין, יהיה עליך להוסיף פסיק אחרי השורה שלמעלה.

### משימה - יצירת גורם מפעיל אירועים

כעת אפשר ליצור את גורם מפעיל האירועים.

1. הפעל את הפקודה הבאה במסוף של VS Code מתוך התיקייה `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    פעולה זו יוצרת Function חדשה בשם `iot-hub-trigger`. גורם המפעיל יתחבר לנקודת הקצה של IoT Hub התואמת ל־Event Hubs, ולכן אפשר להשתמש בגורם מפעיל של event hub. אין גורם מפעיל ייעודי ל־IoT Hub.

פעולה זו תיצור תיקייה בתוך התיקייה `soil-moisture-trigger` בשם `iot-hub-trigger` שמכילה את הפונקציה הזאת. התיקייה תכיל את הקבצים הבאים:

* `__init__.py` - זהו קובץ קוד Python שמכיל את גורם המפעיל, ומשתמש במוסכמת השמות הסטנדרטית של קובצי Python כדי להפוך את התיקייה למודול Python.

    הקובץ הזה יכיל את הקוד הבא:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ליבת גורם המפעיל היא הפונקציה `main` . זו הפונקציה שנקראת עם האירועים מ־IoT Hub. לפונקציה הזאת יש פרמטר בשם `event` שמכיל `EventHubEvent`. בכל פעם שנשלחת הודעה אל IoT Hub, הפונקציה נקראת וההודעה מועברת אליה בתור `event`, יחד עם מאפיינים הזהים להערות שראית בשיעור הקודם.

    The core of this function logs the event.

* `function.json` - הקובץ הזה מכיל את התצורה של גורם המפעיל. התצורה העיקרית נמצאת במקטע שנקרא `bindings`. Binding הוא המונח לחיבור בין Azure Functions לשירותי Azure אחרים. לפונקציה הזאת יש binding של קלט אל event hub — היא מתחברת ל־event hub ומקבלת נתונים.

    > 💁 אפשר גם להגדיר bindings של פלט, כך שפלט של פונקציה יישלח לשירות אחר. לדוגמה, אפשר להוסיף binding של פלט למסד נתונים ולהחזיר את האירוע של IoT Hub מהפונקציה, והוא יוכנס אוטומטית למסד הנתונים.

    ✅ ערוך מחקר: קרא על bindings בתיעוד המושגים של [Azure Functions: גורמי מפעיל ו־bindings](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    המקטע `bindings` כולל את תצורת ה־binding. הערכים הרלוונטיים הם:

  * `"type": "eventHubTrigger"` - ערך זה מציין לפונקציה שעליה להאזין לאירועים מ־Event Hub
  * `"name": "events"` - זהו שם הפרמטר שיש להשתמש בו עבור אירועי Event Hub. הוא תואם לשם הפרמטר בפונקציה `main` בקוד Python.
  * `"direction": "in"` - זהו binding של קלט; הנתונים מ־event hub נכנסים לפונקציה
  * `"connection": ""` - ערך זה מגדיר את שם ההגדרה שממנה יש לקרוא את מחרוזת החיבור. בעת הפעלה מקומית, ההגדרה תיקרא מקובץ `local.settings.json` .

    > 💁 אי אפשר לאחסן את מחרוזת החיבור בקובץ `function.json` , יש לקרוא אותה מההגדרות. כך נמנע חשיפה מקרית של מחרוזת החיבור.

1. בגלל [באג בתבנית Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250), לערך של `function.json` יש ערך שגוי עבור השדה `cardinality` . עדכן את השדה הזה מ־ `many` ל־ `one`:

    ```json
    "cardinality": "one",
    ```

1. עדכן את הערך של `"connection"` בקובץ `function.json` כך שיפנה לערך החדש שהוספת לקובץ `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 זכור — עליו להפנות להגדרה, ולא להכיל את מחרוזת החיבור עצמה.

1. מחרוזת החיבור מכילה את הערך `eventHubName` , ולכן יש לנקות את הערך עבורו בקובץ `function.json` . עדכן את הערך הזה למחרוזת ריקה:

    ```json
    "eventHubName": "",
    ```

### משימה - הפעלת גורם מפעיל האירועים

1. ודא שאינך מפעיל את צג האירועים של IoT Hub. אם הוא פועל במקביל לאפליקציית Functions, האפליקציה לא תוכל להתחבר ולצרוך אירועים.

    > 💁 אפליקציות מרובות יכולות להתחבר לנקודות הקצה של IoT Hub באמצעות קבוצות *צרכנים*. הנושא יידון בשיעור מאוחר יותר.

1. כדי להפעיל את אפליקציית Functions, הרץ את הפקודה הבאה במסוף של VS Code

    ```sh
    func start
    ```

    אפליקציית Functions תופעל ותאתר את הפונקציה `iot-hub-trigger` . לאחר מכן היא תעבד את כל האירועים שנשלחו ל־IoT Hub במהלך היום האחרון.

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    כל קריאה לפונקציה תהיה תחומה בבלוק `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` בפלט, כך שתוכל לראות כמה הודעות עובדו בכל קריאה לפונקציה.

1. ודא שמכשיר ה־IoT שלך פועל. הודעות חדשות על לחות הקרקע יופיעו באפליקציית Functions.

1. עצור והפעל מחדש את אפליקציית Functions. תראה שהיא לא תעבד שוב הודעות שכבר עובדו; היא תעבד רק הודעות חדשות.

> 💁 VS Code תומך גם בניפוי שגיאות של Functions. אפשר להגדיר נקודות עצירה בלחיצה על השוליים לצד תחילת כל שורת קוד, או להציב את הסמן בשורה ולבחור *הפעלה -> החלפת נקודת עצירה*, או ללחוץ על `F9`. אפשר להפעיל את מנפה השגיאות בבחירה באפשרות *הפעלה -> התחלת ניפוי שגיאות*, בלחיצה על `F5`, או בבחירה בחלונית *הפעלה וניפוי שגיאות* ובחירה בלחצן **התחלת ניפוי שגיאות** . כך אפשר לראות את פרטי האירועים שנמצאים בעיבוד.

#### פתרון בעיות

* אם מתקבלת השגיאה הבאה:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    בדוק ש־Azurite פועל ושהגדרת את הערך `AzureWebJobsStorage` בקובץ `local.settings.json` ל־ `UseDevelopmentStorage=true`.

* אם מתקבלת השגיאה הבאה:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    בדוק שהגדרת את הערך `cardinality` בקובץ `function.json` ל־ `one`.

* אם מתקבלת השגיאה הבאה:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    בדוק שהגדרת את הערך `eventHubName` בקובץ `function.json` למחרוזת ריקה.

## שליחת בקשות לשיטות ישירות מקוד ללא שרת

עד כה, אפליקציית Functions שלך מאזינה להודעות מ־IoT Hub באמצעות נקודת הקצה התואמת ל־Event Hubs. כעת עליך לשלוח פקודות למכשיר ה־IoT. הדבר נעשה באמצעות חיבור אחר ל־IoT Hub דרך *מנהל הרישום*. מנהל הרישום הוא כלי שמאפשר לראות אילו מכשירים רשומים ב־IoT Hub ולתקשר איתם באמצעות שליחת הודעות מהענן למכשיר, בקשות לשיטות ישירות או עדכון התאום של המכשיר. אפשר גם להשתמש בו כדי לרשום, לעדכן או למחוק מכשירי IoT ב־IoT Hub.

כדי להתחבר למנהל הרישום, דרושה לך מחרוזת חיבור.

### משימה - קבלת מחרוזת החיבור של מנהל הרישום

1. כדי לקבל את מחרוזת החיבור, הרץ את הפקודה הבאה:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור IoT Hub.

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. ב־VS Code, פתח את `local.settings.json` קובץ. הוסף את הערך הנוסף הבא בתוך המקטע `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    החלף את `<connection string>` בערך מהשלב הקודם. כדי שה־JSON יהיה תקין, יהיה עליך להוסיף פסיק אחרי השורה שלמעלה.

### משימה - שליחת בקשה לשיטה ישירה למכשיר

1. ה־SDK של מנהל הרישום זמין כחבילת Pip. הוסף את השורה הבאה לקובץ `requirements.txt` כדי להוסיף תלות בחבילה הזאת:

    ```sh
    azure-iot-hub
    ```

1. ודא שהסביבה הווירטואלית מופעלת במסוף של VS Code, והריץ את הפקודה הבאה כדי להתקין את חבילות Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. הוסף את פקודות הייבוא הבאות לקובץ `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    פעולה זו מייבאת כמה ספריות מערכת, וכן את הספריות הדרושות לתקשורת עם מנהל הרישום ולשליחת בקשות לשיטות ישירות.

1. הסר את הקוד מתוך המתודה `main` , אך השאר את המתודה עצמה.

1. במתודה `main` , הוסף את הקוד הבא:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    הקוד הזה מחלץ את גוף האירוע, שמכיל את הודעת JSON שנשלחה ממכשיר ה־IoT.

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. מתחת לכך, הוסף את הקוד הבא:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    הקוד הזה מקבל את לחות הקרקע מההודעה. לאחר מכן הוא בודק את לחות הקרקע, ובהתאם לערך יוצר מחלקת עזר עבור בקשת השיטה הישירה של `relay_on` או `relay_off` . בקשת השיטה אינה זקוקה למטען, ולכן נשלח מסמך JSON ריק.

1. הוסף מתחת לכך את הקוד הבא:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    הקוד הזה טוען את `REGISTRY_MANAGER_CONNECTION_STRING` מקובץ `local.settings.json` . הערכים שבקובץ הזה זמינים כמשתני סביבה, ואפשר לקרוא אותם באמצעות הפונקציה `os.environ` , פונקציה שמחזירה מילון של כל משתני הסביבה.

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. הוסף מתחת לזה את הקוד הבא:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    הקוד הזה מורה למנהל הרישום לשלוח את בקשת השיטה הישירה למכשיר ששלח את נתוני הטלמטריה.

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. הפעל את אפליקציית Functions, וודא שמכשיר ה-IoT שלך שולח נתונים. תראה את ההודעות מעובדות ואת בקשות השיטה הישירה נשלחות. הזז את חיישן הלחות בקרקע פנימה והחוצה מהקרקע כדי לראות את הערכים משתנים ואת הממסר נדלק ונכבה

> 💁 אפשר למצוא את הקוד הזה בתיקייה [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) .

## פריסת הקוד ללא שרת שלך בענן

הקוד שלך פועל כעת באופן מקומי, ולכן השלב הבא הוא לפרוס את אפליקציית Functions בענן.

### משימה - יצירת המשאבים בענן

יש לפרוס את אפליקציית Functions שלך למשאב Functions App ב-Azure, שנמצא בתוך קבוצת המשאבים שיצרת עבור IoT Hub. כמו כן, יהיה עליך ליצור חשבון אחסון ב-Azure שיחליף את החשבון המדומה שפועל אצלך באופן מקומי.

1. הפעל את הפקודה הבאה כדי ליצור חשבון אחסון:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    החלף את `<storage_name>` בשם עבור חשבון האחסון שלך. השם חייב להיות ייחודי ברחבי העולם, מכיוון שהוא חלק מכתובת ה-URL המשמשת לגישה לחשבון האחסון. בשם הזה ניתן להשתמש רק באותיות קטנות ובספרות, ללא תווים אחרים, והוא מוגבל ל-24 תווים. השתמש במשהו כמו `sms` והוסף בסופו מזהה ייחודי, כמו כמה מילים אקראיות או את שמך.

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. הפעל את הפקודה הבאה כדי ליצור Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    החלף את `<location>` במיקום שבו השתמשת בעת יצירת קבוצת המשאבים בשיעור הקודם.

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### משימה - העלאת הגדרות היישום שלך

כשפיתחת את אפליקציית Functions שלך, שמרת הגדרות בקובץ `local.settings.json` עבור מחרוזות החיבור של IoT Hub. יש לכתוב אותן בהגדרות היישום של Function App שלך ב-Azure, כדי שהקוד שלך יוכל להשתמש בהן.

> 🎓 הקובץ `local.settings.json` מיועד להגדרות של פיתוח מקומי בלבד, ואין להעלות אותו למערכת לניהול קוד מקור, כגון GitHub. בפריסה לענן משתמשים בהגדרות היישום. הגדרות היישום הן צמדי מפתח/וערך המאוחסנים בענן, ונקראים מתוך משתני סביבה בקוד שלך או על ידי סביבת הריצה בעת חיבור הקוד שלך ל-IoT Hub.

1. הפעל את הפקודה הבאה כדי להגדיר את ההגדרה `IOT_HUB_CONNECTION_STRING` בהגדרות היישום של Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    החלף את `<functions_app_name>` בשם שבו השתמשת עבור Functions App שלך.

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. חזור על השלב שלמעלה, אך הגדר את הערך של `REGISTRY_MANAGER_CONNECTION_STRING` לערך המתאים מתוך הקובץ `local.settings.json` שלך.

בעת הפעלת הפקודות האלה, הן גם יציגו רשימה של כל הגדרות היישום עבור אפליקציית הפונקציות. אפשר להשתמש בה כדי לבדוק שהערכים הוגדרו כראוי.

> 💁 תראה שכבר הוגדר ערך עבור `AzureWebJobsStorage`. בקובץ `local.settings.json` שלך, הערך הזה נועד לשימוש עם אמולטור האחסון המקומי. בעת יצירת Functions App, העברת את חשבון האחסון כפרמטר, והערך הזה מוגדר אוטומטית בהגדרה זו.

### משימה - פריסת Functions App שלך בענן

כעת, כשאפליקציית Functions מוכנה, אפשר לפרוס את הקוד שלך.

1. הפעל את הפקודה הבאה ממסוף VS Code כדי לפרסם את Functions App שלך:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    החלף את `<functions_app_name>` בשם שבו השתמשת עבור Functions App שלך.

הקוד יארוז ויישלח אל Functions App, שם הוא ייפרס ויופעל. יופיע פלט רב במסוף, שיסתיים באישור הפריסה וברשימת הפונקציות שנפרסו. במקרה הזה, הרשימה תכיל רק את גורם ההפעלה.

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ודא שמכשיר ה-IoT שלך פועל. שנה את רמות הלחות על ידי התאמת הלחות בקרקע או הזזת החיישן פנימה והחוצה מהקרקע. תראה את הממסר נדלק ונכבה כשהלחות בקרקע משתנה.

---

## 🚀 אתגר

בשיעור הקודם ניהלת את התזמון של הממסר על ידי ביטול ההרשמה להודעות MQTT בזמן שהממסר היה מופעל ולמשך זמן קצר לאחר כיבויו. כאן אי אפשר להשתמש בשיטה הזאת — אי אפשר לבטל את ההרשמה של גורם ההפעלה של IoT Hub.

חשוב על דרכים שונות שבהן תוכל לטפל בכך ב-Functions App שלך.

## בוחן לאחר ההרצאה

[בוחן לאחר ההרצאה](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## חזרה ולימוד עצמי

* קרא על מחשוב ללא שרתים ב [דף המחשוב ללא שרתים בוויקיפדיה](https://wikipedia.org/wiki/Serverless_computing)
* קרא על שימוש במחשוב ללא שרתים ב-Azure, כולל דוגמאות נוספות, בפוסט בבלוג [Go serverless לצורכי ה-IoT שלך](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* למד עוד על Azure Functions בערוץ היוטיוב [Azure Functions](https://www.youtube.com/c/AzureFunctions)

## מטלה

[הוספת שליטה ידנית בממסר](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->