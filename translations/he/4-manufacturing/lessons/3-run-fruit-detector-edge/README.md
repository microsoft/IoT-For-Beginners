# הפעלת גלאי הפירות שלך בקצה

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-17.bc333c3c35ba8e42.webp)

> איור מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות גרסה גדולה יותר.

הסרטון הזה מציג סקירה של הפעלת מסווגי תמונות במכשירי IoT, הנושא שנלמד בשיעור הזה.

[![Custom Vision AI ב-Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## מבוא

בשיעור הקודם השתמשתם במסווג התמונות שלכם כדי לסווג פירות בשלים ולא בשלים, ושלחתם תמונה שצולמה במצלמה שבמכשיר ה-IoT שלכם דרך האינטרנט לשירות ענן. הקריאות האלה אורכות זמן, עולות כסף, ובהתאם לסוג נתוני התמונה שבהם אתם משתמשים, עלולות גם להשפיע על הפרטיות.

בשיעור הזה תלמדו כיצד להפעיל מודלים של למידת מכונה (ML) בקצה — במכשירי IoT שפועלים ברשת שלכם, ולא בענן. תלמדו מהם היתרונות והחסרונות של מחשוב קצה לעומת מחשוב ענן, כיצד לפרוס את מודל ה-AI שלכם בקצה וכיצד לגשת אליו ממכשיר ה-IoT שלכם.

בשיעור הזה נעסוק בנושאים הבאים:

* [מחשוב קצה](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [רישום מכשיר IoT Edge](#register-an-iot-edge-device)
* [הגדרת מכשיר IoT Edge](#set-up-an-iot-edge-device)
* [ייצוא המודל שלכם](#export-your-model)
* [הכנת הקונטיינר לפריסה](#prepare-your-container-for-deployment)
* [פריסת הקונטיינר](#deploy-your-container)
* [שימוש במכשיר IoT Edge שלכם](#use-your-iot-edge-device)

## מחשוב קצה

מחשוב קצה הוא עיבוד נתוני IoT קרוב ככל האפשר למקום שבו הנתונים נוצרים. במקום לבצע את העיבוד הזה בענן, הוא מועבר לקצה הענן — לרשת הפנימית שלכם.

![תרשים ארכיטקטורה המציג שירותי אינטרנט בענן ומכשירי IoT ברשת מקומית](../../../../../translated_images/he/cloud-without-edge.b4da641f6022c95e.webp)

בשיעורים עד כה, המכשירים שלכם אספו נתונים ושלחו אותם לענן לצורך ניתוח, הפעלת פונקציות ללא שרת או הפעלת מודלים של AI בענן.

![תרשים ארכיטקטורה המציג מכשירי IoT ברשת מקומית שמתחברים למכשירי קצה, ומכשירי הקצה האלה מתחברים לענן](../../../../../translated_images/he/cloud-with-edge.1e26462c62c126fe.webp)

מחשוב קצה כולל העברת חלק משירותי הענן אל מחוץ לענן, למחשבים שפועלים באותה רשת כמו מכשירי ה-IoT, ומתקשרים עם הענן רק בעת הצורך. לדוגמה, אפשר להפעיל מודלי AI במכשירי קצה כדי לנתח את בשלות הפירות, ולשלוח לענן רק נתונים אנליטיים, כגון מספר הפירות הבשלים לעומת הלא בשלים.

✅ חשבו על יישומי ה-IoT שבניתם עד כה. אילו חלקים מהם אפשר להעביר לקצה?

### יתרונות

היתרונות של מחשוב קצה הם:

1. **מהירות** - מחשוב קצה אידיאלי לנתונים רגישים לזמן, משום שהפעולות מתבצעות באותה רשת כמו המכשיר, במקום לשלוח בקשות דרך האינטרנט. כך מתאפשרת מהירות גבוהה יותר, שכן רשתות פנימיות יכולות לפעול במהירויות גבוהות בהרבה מחיבורי אינטרנט, והנתונים עוברים מרחק קצר בהרבה.

    > 💁 למרות השימוש בכבלים אופטיים לחיבורי אינטרנט, המאפשרים לנתונים לנוע במהירות האור, העברת נתונים לספקי ענן ברחבי העולם עשויה לארוך זמן. לדוגמה, אם אתם שולחים נתונים מאירופה לשירותי ענן בארה״ב, לנתונים יידרשו לפחות 28ms כדי לחצות את האוקיינוס האטלנטי בכבל אופטי. וזה עוד בלי להביא בחשבון את הזמן שנדרש להגיע אל הכבל הטרנס-אטלנטי, להמיר את האותות החשמליים לאותות אור ובחזרה בצד השני, ואז לעבור מהכבל האופטי לספק הענן.

    מחשוב קצה גם דורש פחות תעבורת רשת, וכך מפחית את הסיכון שהנתונים שלכם יאטו בגלל עומס ברוחב הפס המוגבל הזמין לחיבור לאינטרנט.

1. **נגישות מרחוק** - מחשוב קצה פועל גם כשיש לכם קישוריות מוגבלת או שאין לכם קישוריות כלל, או כשהקישוריות יקרה מדי לשימוש רציף. לדוגמה, בעבודה באזורי אסון הומניטריים שבהם התשתיות מוגבלות, או במדינות מתפתחות.

1. **עלויות נמוכות יותר** - איסוף, אחסון וניתוח של נתונים, והפעלת פעולות במכשיר הקצה, מפחיתים את השימוש בשירותי ענן, ועשויים להוזיל את העלות הכוללת של יישום ה-IoT שלכם. לאחרונה חלה עלייה במספר המכשירים המיועדים למחשוב קצה, כגון לוחות מאיצי AI כמו ה- [Jetson Nano של NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), שיכול להריץ עומסי עבודה של AI בעזרת חומרה המבוססת על GPU במכשירים שמחירם נמוך מ-$100 ארה״ב.$100.

1. **פרטיות ואבטחה** - במחשוב קצה, הנתונים נשארים ברשת שלכם ואינם מועלים לענן. לרוב מעדיפים זאת כשמדובר במידע רגיש ובמידע המזהה אישית, במיוחד משום שאין צורך לאחסן נתונים לאחר ניתוחם, דבר שמפחית במידה ניכרת את הסיכון לדליפת נתונים. דוגמאות לכך הן נתונים רפואיים וצילומים ממצלמות אבטחה.

1. **טיפול במכשירים לא מאובטחים** - אם יש לכם מכשירים עם פגמי אבטחה ידועים שאינכם רוצים לחבר ישירות לרשת שלכם או לאינטרנט, תוכלו לחבר אותם לרשת נפרדת ממכשיר שער של IoT Edge. למכשיר הקצה הזה יכול להיות גם חיבור לרשת הרחבה יותר שלכם או לאינטרנט, והוא יכול לנהל את זרימת הנתונים הלוך ושוב.

1. **תמיכה במכשירים שאינם תואמים** - אם יש לכם מכשירים שאינם יכולים להתחבר ל-IoT Hub, למשל מכשירים שיכולים להתחבר רק באמצעות HTTP או מכשירים המתחברים באמצעות Bluetooth בלבד, תוכלו להשתמש במכשיר IoT Edge כמכשיר שער, ולהעביר באמצעותו הודעות ל-IoT Hub.

✅ חקרו: אילו יתרונות נוספים עשויים להיות למחשוב קצה?

### חסרונות

למחשוב קצה יש גם חסרונות, ובמקרים מסוימים הענן עשוי להיות האפשרות המועדפת:

1. **יכולת הרחבה וגמישות** - מחשוב ענן יכול להתאים את עצמו בזמן אמת לצורכי הרשת והנתונים, באמצעות הוספה או צמצום של שרתים ומשאבים אחרים. הוספת מחשבי קצה נוספים מחייבת הוספה ידנית של מכשירים נוספים.

1. **אמינות ועמידות** - מחשוב ענן מספק כמה שרתים, לעיתים קרובות בכמה מיקומים, לצורך יתירות והתאוששות מאסון. כדי להשיג את אותה רמת יתירות בקצה נדרשות השקעות גדולות ועבודת הגדרה רבה.

1. **תחזוקה** - ספקי שירותי ענן מספקים תחזוקת מערכת ועדכונים.

✅ חקרו: אילו חסרונות נוספים עשויים להיות למחשוב קצה?

החסרונות הם למעשה ההפך מהיתרונות של שימוש בענן — עליכם לבנות ולנהל את המכשירים האלה בעצמכם, במקום להסתמך על המומחיות ועל היכולת להתרחב של ספקי הענן.

חלק מהסיכונים מצטמצמים מעצם אופיו של מחשוב הקצה. לדוגמה, אם יש לכם מכשיר קצה במפעל שאוסף נתונים ממכונות, אינכם צריכים להתחשב בתרחישים מסוימים של התאוששות מאסון. אם אספקת החשמל למפעל נפסקת, אין צורך במכשיר קצה לגיבוי, משום שגם המכונות שמייצרות את הנתונים שמעבד מכשיר הקצה יהיו ללא חשמל.

במערכות IoT, לרוב תרצו לשלב מחשוב ענן ומחשוב קצה, תוך ניצול כל שירות בהתאם לצורכי המערכת, לקוחותיה והאחראים לתחזוקתה.

## Azure IoT Edge

![הלוגו של Azure IoT Edge](../../../../../translated_images/he/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge הוא שירות שיכול לעזור לכם להעביר עומסי עבודה מהענן אל הקצה. מגדירים מכשיר כמכשיר קצה, ואז אפשר לפרוס אליו קוד מהענן. כך ניתן לשלב את היכולות של הענן ושל הקצה.

> 🎓 *עומסי עבודה* הוא מונח המתאר כל שירות שמבצע עבודה כלשהי, כגון מודלים של AI, יישומים או פונקציות ללא שרת.

לדוגמה, תוכלו לאמן מסווג תמונות בענן, ואז לפרוס אותו מהענן למכשיר קצה. לאחר מכן מכשיר ה-IoT שלכם ישלח תמונות למכשיר הקצה לסיווג, במקום לשלוח אותן דרך האינטרנט. אם תצטרכו לפרוס גרסה חדשה של המודל, תוכלו לאמן אותו בענן ולהשתמש ב-IoT Edge כדי לעדכן את המודל במכשיר הקצה לגרסה החדשה.

> 🎓 תוכנה שנפרסת ל-IoT Edge נקראת *מודולים*. כברירת מחדל, IoT Edge מריץ מודולים שמתקשרים עם IoT Hub, כגון מודולי `edgeAgent` ו- `edgeHub` . כשפורסים מסווג תמונות, הוא נפרס כמודול נוסף.

IoT Edge מובנה ב-IoT Hub, ולכן אפשר לנהל מכשירי קצה באמצעות אותו שירות שבו משתמשים לניהול מכשירי IoT, ובאותה רמת אבטחה.

IoT Edge מריץ קוד מתוך *קונטיינרים* - יישומים עצמאיים הפועלים בבידוד משאר היישומים במחשב. כשמריצים קונטיינר, הוא מתנהג כמו מחשב נפרד שפועל בתוך המחשב שלכם, עם תוכנה, שירותים ויישומים משלו. ברוב המקרים, קונטיינרים אינם יכולים לגשת לשום דבר במחשב שלכם, אלא אם בחרתם לשתף איתם פריטים כמו תיקייה. לאחר מכן הקונטיינר חושף שירותים דרך יציאה פתוחה, שאליה תוכלו להתחבר או שאותה תוכלו לחשוף לרשת שלכם.

![בקשת אינטרנט שמנותבת מחדש לקונטיינר](../../../../../translated_images/he/container-web-browser.4ee81dd4f0d8838c.webp)

לדוגמה, תוכלו להפעיל אתר בקונטיינר ביציאה 80, יציאת HTTP המוגדרת כברירת מחדל, ואז לחשוף אותו מהמחשב שלכם גם ביציאה 80.

✅ חקרו: קראו על קונטיינרים ועל שירותים כגון Docker או Moby.

אפשר להשתמש ב-Custom Vision כדי להוריד מסווגי תמונות ולפרוס אותם כקונטיינרים, בין אם הם פועלים ישירות במכשיר ובין אם הם נפרסים באמצעות IoT Edge. לאחר שהם פועלים בקונטיינר, אפשר לגשת אליהם באמצעות אותו REST API כמו בגרסת הענן, אבל עם נקודת קצה שמצביעה על מכשיר ה-Edge שבו פועל הקונטיינר.

## רישום מכשיר IoT Edge

כדי להשתמש במכשיר IoT Edge, יש לרשום אותו ב-IoT Hub.

### משימה — רישום מכשיר IoT Edge

1. צרו IoT Hub בקבוצת `fruit-quality-detector` המשאבים. העניקו לו שם ייחודי המבוסס על `fruit-quality-detector`.

1. רשמו ב-IoT Hub מכשיר IoT Edge בשם `fruit-quality-detector-edge` הפקודה לביצוע דומה לזו המשמשת לרישום מכשיר שאינו מכשיר קצה, למעט העובדה שיש להעביר את הדגל `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    החליפו את `<hub_name>` בשם ה-IoT Hub שלכם.

1. אחזרו את מחרוזת החיבור של המכשיר שלכם באמצעות הפקודה הבאה:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    החליפו את `<hub_name>` בשם ה-IoT Hub שלכם.

    Take a copy of the connection string that is shown in the output.

## הגדרת מכשיר IoT Edge

לאחר שיצרתם את רישום מכשיר הקצה ב-IoT Hub, תוכלו להגדיר את מכשיר הקצה.

### משימה — התקנת סביבת זמן הריצה של IoT Edge והפעלתה

**סביבת זמן הריצה של IoT Edge פועלת רק עם קונטיינרים של Linux.** אפשר להפעיל אותה ב-Linux, או ב-Windows באמצעות מכונות וירטואליות של Linux.

* אם אתם משתמשים ב-Raspberry Pi כמכשיר ה-IoT שלכם, הוא מריץ גרסה נתמכת של Linux ויכול לארח את סביבת זמן הריצה של IoT Edge. פעלו לפי המדריך [להתקנת Azure IoT Edge עבור Linux בתיעוד של Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) כדי להתקין את IoT Edge ולהגדיר את מחרוזת החיבור.

    > 💁 זכרו, Raspberry Pi OS היא גרסה של Debian Linux.

* אם אינכם משתמשים ב-Raspberry Pi, אבל יש לכם מחשב Linux, תוכלו להריץ בו את סביבת זמן הריצה של IoT Edge. פעלו לפי המדריך [להתקנת Azure IoT Edge עבור Linux בתיעוד של Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) כדי להתקין את IoT Edge ולהגדיר את מחרוזת החיבור.

* אם אתם משתמשים ב-Windows, תוכלו להתקין את סביבת זמן הריצה של IoT Edge במכונה וירטואלית של Linux, בהתאם להוראות שבמקטע [התקנה והפעלה של סביבת זמן הריצה של IoT Edge במדריך המהיר לפריסת מודול IoT Edge ראשון במכשיר Windows, בתיעוד של Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). תוכלו לעצור כשתגיעו למקטע *פריסת מודול* .

* אם אתם משתמשים ב-macOS, תוכלו ליצור מכונה וירטואלית (VM) בענן כדי להשתמש בה כמכשיר IoT Edge. אלה מחשבים שאפשר ליצור בענן ולגשת אליהם דרך האינטרנט. תוכלו ליצור VM של Linux שבה IoT Edge מותקן. פעלו לפי המדריך [ליצירת מכונה וירטואלית שבה פועל IoT Edge](vm-iotedge.md) לקבלת הוראות לביצוע הפעולה.

## ייצוא המודל שלכם

כדי להפעיל את המסווג בקצה, צריך לייצא אותו מ-Custom Vision. ‏Custom Vision יכולה ליצור שני סוגים של מודלים — מודלים רגילים ומודלים קומפקטיים. מודלים קומפקטיים משתמשים בטכניקות שונות כדי להקטין את גודל המודל, כך שיהיה קטן מספיק להורדה ולפריסה במכשירי IoT.

כשיצרתם את מסווג התמונות, השתמשתם בתחום *מזון* , גרסה של המודל שמוטבת לאימון על תמונות של מזון. ב-Custom Vision משנים את התחום של הפרויקט, ומשתמשים בנתוני האימון שלכם כדי לאמן מודל חדש בתחום החדש. כל התחומים הנתמכים ב-Custom Vision זמינים בגרסאות רגילות וקומפקטיות.

### משימה — אמנו את המודל באמצעות תחום המזון (הקומפקטי) ‏Food compact

1. פתחו את פורטל Custom Vision בכתובת [CustomVision.ai](https://customvision.ai) והיכנסו לחשבון אם הפורטל עדיין אינו פתוח. לאחר מכן פתחו את `fruit-quality-detector` הפרויקט שלכם.

1. בחרו בלחצן **הגדרות** (Settings) (סמל ⚙)

1. ברשימה *תחומים* בחרו *מזון (קומפקטי)*

1. תחת *יכולות ייצוא*, ודא ש *פלטפורמות בסיסיות (Tensorflow, CoreML, ONNX, ...)* נבחרה.

1. בתחתית דף ההגדרות, בחר **שמור שינויים**.

1. אמן מחדש את המודל באמצעות הלחצן **אימון** ובחר באפשרות *אימון מהיר*.

### משימה - ייצוא המודל

לאחר אימון המודל, יש לייצא אותו כמכולה.

1. בחר בכרטיסייה **ביצועים** ומצא את האיטרציה האחרונה שלך שאומנה באמצעות התחום הקומפקטי.

1. בחר בלחצן **ייצוא** שבחלק העליון.

1. בחר באפשרות **DockerFile**, ולאחר מכן בחר גרסה שמתאימה למכשיר הקצה שלך:

    * אם IoT Edge פועל במחשב Linux, במחשב Windows או במכונה וירטואלית, בחר בגרסת *Linux* .
    * אם IoT Edge פועל ב-Raspberry Pi, בחר בגרסת *ARM (Raspberry Pi 3)* .

    > 🎓 Docker הוא אחד הכלים הפופולריים ביותר לניהול מכולות, ו-DockerFile הוא אוסף הוראות להגדרת המכולה.

1. בחר **ייצוא** כדי ש-Custom Vision ייצור את הקבצים הרלוונטיים, ואז **הורד** כדי להוריד אותם בקובץ zip.

1. שמור את הקבצים במחשב שלך, ולאחר מכן חלץ את תוכן התיקייה.

## הכנת המכולה לפריסה

![המכולות נבנות ולאחר מכן נדחפות אל מאגר מכולות, ומשם נפרסות במכשיר קצה באמצעות IoT Edge](../../../../../translated_images/he/container-edge-flow.c246050dd60ceefd.webp)

לאחר שהורדת את המודל, יש לבנות אותו כמכולה ולאחר מכן לדחוף אותו אל מאגר מכולות — מיקום מקוון שבו אפשר לאחסן מכולות. לאחר מכן IoT Edge יכול להוריד את המכולה מהמאגר ולדחוף אותה למכשיר שלך.

![הסמל של Azure Container Registry](../../../../../translated_images/he/azure-container-registry-logo.09494206991d4b29.webp)

מאגר המכולות שבו תשתמש בשיעור הזה הוא Azure Container Registry. זהו שירות בתשלום, ולכן כדי לחסוך כסף הקפד [לנקות את הפרויקט שלך](../../../clean-up.md) לאחר שתסיים.

> 💁 אפשר לראות את העלויות של השימוש ב-Azure Container Registry ב [דף התמחור של Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### משימה - התקנת Docker

כדי לבנות ולפרוס את המסווג, ייתכן שיהיה עליך להתקין את [Docker](https://www.docker.com/).

יהיה עליך לעשות זאת רק אם בכוונתך לבנות את המכולה במכשיר אחר מזה שבו התקנת את IoT Edge — במהלך התקנת IoT Edge, Docker מותקן עבורך.

1. אם אתה בונה את מכולת Docker במכשיר אחר ממכשיר ה-IoT Edge שלך, פעל לפי הוראות ההתקנה של Docker ב [דף ההתקנה של Docker](https://www.docker.com/products/docker-desktop) כדי להתקין את Docker Desktop או את מנוע Docker. ודא שהוא פועל לאחר ההתקנה.

### משימה - יצירת משאב של מאגר מכולות

1. הפעל את הפקודה הבאה מהמסוף או משורת הפקודה כדי ליצור משאב של Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    החלף את `<Container registry name>` בשם ייחודי למאגר המכולות שלך, באמצעות אותיות ומספרים בלבד. בחר שם המבוסס על `fruitqualitydetector`. השם הזה יהפוך לחלק מכתובת ה-URL לגישה למאגר המכולות, ולכן עליו להיות ייחודי בכל העולם.

1. התחבר אל Azure Container Registry באמצעות הפקודה הבאה:

    ```sh
    az acr login --name <Container registry name>
    ```

    החלף את `<Container registry name>` בשם שבו השתמשת עבור מאגר המכולות שלך.

1. העבר את מאגר המכולות למצב מנהל מערכת כדי שתוכל ליצור סיסמה באמצעות הפקודה הבאה:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    החלף את `<Container registry name>` בשם שבו השתמשת עבור מאגר המכולות שלך.

1. צור סיסמאות למאגר המכולות שלך באמצעות הפקודה הבאה:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    החלף את `<Container registry name>` בשם שבו השתמשת עבור מאגר המכולות שלך.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### משימה - בניית המכולה

מה שהורדת מ-Custom Vision היה DockerFile שמכיל הוראות לבניית המכולה, לצד קוד היישום שיפעל בתוך המכולה כדי לארח את מודל ה-Custom Vision שלך, וכן REST API לקריאה אליו. אפשר להשתמש ב-Docker כדי לבנות מכולה מתויגת מתוך DockerFile, ואז לדחוף אותה אל מאגר המכולות שלך.

> 🎓 למכולות מוקצה תג שמגדיר את שמן ואת גרסתן. כשצריך לעדכן מכולה, אפשר לבנות אותה עם אותו תג, אך בגרסה חדשה יותר.

1. פתח את המסוף או את שורת הפקודה ונווט אל המודל שחילצת והורדת מ-Custom Vision.

1. הפעל את הפקודה הבאה כדי לבנות ולתייג את התמונה:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    החלף את `<platform>` בפלטפורמה שבה המכולה הזו תפעל. אם IoT Edge פועל ב-Raspberry Pi, הגדר זאת ל `linux/armhf`, אחרת הגדר זאת ל `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### משימה - דחיפת המכולה אל מאגר המכולות שלך

1. השתמש בפקודה הבאה כדי לדחוף את המכולה אל מאגר המכולות שלך:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    החלף את `<Container registry name>` בשם שבו השתמשת עבור מאגר המכולות שלך.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. כדי לאמת את פעולת הדחיפה, אפשר להציג את רשימת המכולות במאגר באמצעות הפקודה הבאה:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    החלף את `<Container registry name>` בשם שבו השתמשת עבור מאגר המכולות שלך.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    המסווג שלך יופיע בפלט.

## פריסת המכולה

כעת אפשר לפרוס את המכולה במכשיר ה-IoT Edge שלך. לשם כך, יש להגדיר מניפסט פריסה — מסמך JSON שמפרט את המודולים שייפרסו במכשיר הקצה.

### משימה - יצירת מניפסט הפריסה

1. צור קובץ חדש בשם `deployment.json` במיקום כלשהו במחשב שלך.

1. הוסף לקובץ את התוכן הבא:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 אפשר למצוא את הקובץ בתיקייה [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. מתוך התיקייה שמכילה את מניפסט הפריסה שלך, הפעל את הפקודה הבאה:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם של IoT Hub שלך.

    The image classifier module will be deployed to your edge device.

### משימה - אימות שהמסווג פועל

1. התחבר למכשיר IoT Edge:

    * אם אתה משתמש ב-Raspberry Pi להפעלת IoT Edge, התחבר באמצעות ssh מהמסוף שלך או דרך הפעלת SSH מרוחקת ב-VS Code
    * אם IoT Edge פועל במכולת Linux ב-Windows, פעל לפי השלבים במדריך [לאימות תצורה מוצלחת](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) כדי להתחבר למכשיר IoT Edge.
    * אם IoT Edge פועל במכונה וירטואלית, תוכל להתחבר אליה באמצעות SSH בעזרת `adminUsername` ו `password` שהגדרת בעת יצירת המכונה הווירטואלית, ובאמצעות כתובת ה-IP או שם ה-DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        או:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        כשתתבקש, הזן את הסיסמה שלך

1. לאחר שתתחבר, הפעל את הפקודה הבאה כדי לקבל את רשימת המודולים של IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 ייתכן שיהיה עליך להפעיל את הפקודה הזו באמצעות `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. בדוק את יומני הרישום של מודול מסווג התמונות באמצעות הפקודה הבאה:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 ייתכן שיהיה עליך להפעיל את הפקודה הזו באמצעות `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### משימה - בדיקת מסווג התמונות

1. אפשר להשתמש ב-CURL כדי לבדוק את מסווג התמונות, באמצעות כתובת ה-IP או שם המחשב שמפעיל את סוכן IoT Edge. מצא את כתובת ה-IP:

    * אם אתה משתמש באותו מחשב שבו IoT Edge פועל, אפשר להשתמש ב `localhost` כשם המארח.
    * אם אתה משתמש במכונה וירטואלית, אפשר להשתמש בכתובת ה-IP או בשם ה-DNS של המכונה הווירטואלית
    * אחרת, אפשר לקבל את כתובת ה-IP של המחשב שבו IoT Edge פועל:
      * ב-Windows 10, פעל לפי המדריך [למציאת כתובת ה-IP שלך](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * ב-macOS, פעל לפי המדריך [איך למצוא את כתובת ה-IP שלך ב-Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * ב-Linux, פעל לפי הסעיף בנושא מציאת כתובת ה-IP הפרטית שלך במדריך [איך למצוא את כתובת ה-IP שלך ב-Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. אפשר לבדוק את המכולה באמצעות קובץ מקומי על ידי הפעלת פקודת ה-curl הבאה:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    החלף את `<IP address or name>` בכתובת ה-IP או בשם המארח של המחשב שבו IoT Edge פועל. החלף את `<file_Name>` בשם הקובץ לבדיקה.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 אין צורך לספק כאן מפתח חיזוי, מכיוון שהפעולה אינה משתמשת במשאב Azure. במקום זאת, יש להגדיר את האבטחה ברשת הפנימית בהתאם לצורכי האבטחה שלה, ולא להסתמך על נקודת קצה ציבורית ועל מפתח API.

## שימוש במכשיר IoT Edge שלך

כעת, לאחר שמסווג התמונות שלך נפרס במכשיר IoT Edge, אפשר להשתמש בו ממכשיר ה-IoT שלך.

### משימה - שימוש במכשיר IoT Edge שלך

פעל לפי המדריך המתאים לסיווג תמונות באמצעות המסווג של IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [מחשב בעל לוח יחיד - Raspberry Pi/מכשיר IoT וירטואלי](single-board-computer.md)

### אימון מחדש של המודל

אחד החסרונות בהפעלת מסווגי תמונות ב-IoT Edge הוא שהם אינם מחוברים לפרויקט Custom Vision שלך. אם תעיין בכרטיסייה **חיזויים** ב-Custom Vision, לא תראה את התמונות שסווגו באמצעות המסווג שפועל ב-Edge.

זו ההתנהגות הצפויה — תמונות אינן נשלחות לענן לצורך סיווג, ולכן הן לא יהיו זמינות בענן. אחד היתרונות של השימוש ב-IoT Edge הוא הפרטיות: התמונות אינן יוצאות מהרשת שלך. יתרון נוסף הוא האפשרות לעבוד במצב לא מקוון, בלי להסתמך על העלאת תמונות כשהמכשיר אינו מחובר לאינטרנט. החיסרון הוא בשיפור המודל — יהיה עליך לממש דרך אחרת לאחסון תמונות, כדי שאפשר יהיה לסווג אותן מחדש באופן ידני ולשפר ולאמן מחדש את מסווג התמונות.

✅ חשוב על דרכים להעלות תמונות כדי לאמן מחדש את המסווג.

---

## 🚀 אתגר

הפעלת מודלים של AI במכשירי קצה עשויה להיות מהירה יותר מאשר בענן — הדרך שהנתונים עוברים ברשת קצרה יותר. היא גם עשויה להיות איטית יותר, משום שהחומרה שעליה פועל המודל עשויה להיות חלשה יותר מזו שבענן.

בצע מדידות והשווה אם הקריאה למכשיר הקצה שלך מהירה או איטית יותר מהקריאה לענן. חשוב על סיבות אפשריות להבדל, או להיעדרו. חקור דרכים להאיץ מודלים של AI בקצה באמצעות חומרה ייעודית.

## שאלון לאחר ההרצאה

[שאלון לאחר ההרצאה](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## סקירה ולימוד עצמי

* קרא עוד על מכולות ב [דף הווירטואליזציה ברמת מערכת ההפעלה בוויקיפדיה](https://wikipedia.org/wiki/OS-level_virtualization)
* קרא עוד על מחשוב קצה, בדגש על האופן שבו 5G יכול לסייע בהרחבת מחשוב הקצה, במאמר [מהו מחשוב קצה ולמה הוא חשוב? באתר NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* למד עוד על הפעלת שירותי AI ב-IoT Edge, בצפייה בפרק [למד כיצד להשתמש ב-Azure IoT Edge עם שירות AI מוכן מראש בקצה לזיהוי שפה, מתוך Learn Live בערוץ Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## מטלה

[הפעלת שירותים אחרים בקצה](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->