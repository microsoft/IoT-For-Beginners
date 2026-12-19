# העבירו את הצמח שלכם לענן

![סקירה מאוירת של השיעור](../../../../../translated_images/he/lesson-8.3f21f3c11159e6a0.webp)

> איור מאת [Nitya Narasimhan](https://github.com/nitya). לחצו על התמונה כדי לראות אותה בגרסה גדולה יותר.

השיעור הזה הועבר במסגרת [פרויקט 2 של IoT למתחילים – חקלאות דיגיטלית](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) של [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![חברו את המכשיר שלכם לענן באמצעות Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## בוחן לפני השיעור

[בוחן לפני השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## מבוא

בשיעור הקודם למדתם כיצד לחבר את הצמח שלכם למתווך MQTT ולשלוט בממסר באמצעות קוד שרת שפעל באופן מקומי. זהו הבסיס למערכת השקיה אוטומטית המחוברת לאינטרנט, שמשמשת הן לצמחים בודדים בבית והן לחוות מסחריות.

מכשיר ה-IoT תקשר עם מתווך MQTT ציבורי כדי להדגים את העקרונות, אך זו אינה הדרך האמינה או המאובטחת ביותר. בשיעור הזה תלמדו על הענן ועל יכולות ה-IoT שמספקים שירותי ענן ציבוריים. תלמדו גם כיצד להעביר את הצמח שלכם ממתווך MQTT ציבורי לאחד משירותי הענן האלה.

בשיעור הזה נעסוק בנושאים הבאים:

* [מהו הענן?](#what-is-the-cloud)
* [יצירת מנוי לענן](#create-a-cloud-subscription)
* [שירותי IoT בענן](#cloud-iot-services)
* [יצירת שירות IoT בענן](#create-an-iot-service-in-the-cloud)
* [תקשורת עם IoT Hub](#communicate-with-iot-hub)
* [חיבור המכשיר שלכם לשירות IoT](#connect-your-device-to-the-iot-service)

## מהו הענן?

לפני עידן הענן, כאשר חברה רצתה לספק שירותים לעובדיה (כמו מסדי נתונים או אחסון קבצים), או לציבור (כמו אתרי אינטרנט), היא הייתה בונה ומפעילה מרכז נתונים. מרכז כזה יכול היה להיות חדר עם כמה מחשבים, או בניין עם מחשבים רבים. החברה הייתה מנהלת את כל הנושאים, ובהם:

* רכישת מחשבים
* תחזוקת חומרה
* חשמל וקירור
* רשתות
* אבטחה, כולל אבטחת הבניין ואבטחת התוכנות במחשבים
* התקנה ועדכון של תוכנות

הדבר עלול להיות יקר מאוד, לדרוש מגוון רחב של עובדים מיומנים ולהקשות על ביצוע שינויים מהירים בעת הצורך. לדוגמה, אם חנות מקוונת הייתה צריכה להיערך לעונת חגים עמוסה, היה עליה לתכנן חודשים מראש את רכישת החומרה הנוספת, הגדרתה והתקנתה, וכן את התקנת התוכנה להפעלת תהליך המכירה. לאחר עונת החגים, כשהמכירות היו יורדות שוב, היו נשארים לה מחשבים ששילמה עליהם אך הם לא היו בשימוש עד לעונה העמוסה הבאה.

✅ לדעתכם, האם הדבר היה מאפשר לחברות לפעול במהירות? אם קמעונאית בגדים מקוונת הייתה נעשית לפתע פופולרית בעקבות ידוען שנראה לובש את בגדיה, האם היא הייתה יכולה להגדיל את כוח המחשוב שלה במהירות מספקת כדי להתמודד עם הזינוק הפתאומי בהזמנות?

### המחשב של מישהו אחר

לעיתים מתארים את הענן בהומור כ״המחשב של מישהו אחר״. הרעיון הראשוני היה פשוט: במקום לקנות מחשבים, שוכרים מחשב של מישהו אחר. אותו מישהו אחר, ספק שירותי מחשוב ענן, מנהל מרכזי נתונים עצומים. הוא אחראי לרכישה ולהתקנה של החומרה, לניהול החשמל והקירור, לרשתות, לאבטחת הבניינים ולעדכוני חומרה ותוכנה — להכול. כלקוחות, אתם שוכרים את המחשבים שאתם צריכים, שוכרים עוד כשהביקוש מזנק ומצמצמים את מספר המחשבים השכורים כשהביקוש יורד. מרכזי הנתונים האלה נמצאים בכל רחבי העולם.

![מרכז נתונים של Microsoft בענן](../../../../../translated_images/he/azure-region-existing.73f704604f2aa6cb.webp)
![הרחבה מתוכננת של מרכז נתונים של Microsoft בענן](../../../../../translated_images/he/azure-region-planned-expansion.a5074a1e8af74f15.webp)

מרכזי הנתונים האלה יכולים להשתרע על פני כמה קילומטרים רבועים. התמונות למעלה צולמו לפני כמה שנים במרכז נתונים של Microsoft בענן, והן מציגות את גודלו המקורי ואת ההרחבה המתוכננת. השטח שפונה לקראת ההרחבה עולה על 5 קילומטרים רבועים.

> 💁 מרכזי הנתונים האלה צורכים כמויות חשמל כה גדולות, שלחלקם יש תחנות כוח משלהם. בזכות גודלם וההשקעה של ספקי הענן, הם בדרך כלל ידידותיים מאוד לסביבה. הם יעילים יותר ממספר עצום של מרכזי נתונים קטנים, פועלים בעיקר באמצעות אנרגיה מתחדשת, וספקי הענן עושים מאמצים להפחית פסולת, לצמצם את צריכת המים ולנטוע מחדש יערות במקום אלה שנכרתו כדי לפנות מקום לבניית מרכזי נתונים. תוכלו לקרוא עוד על מאמצי הקיימות של אחד מספקי הענן באתר [הקיימות של Azure](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ ערכו מחקר: קראו על ספקיות הענן הגדולות, כגון [Azure של Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) או [GCP של Google](https://cloud.google.com). כמה מרכזי נתונים יש להן, והיכן הם נמצאים בעולם?

השימוש בענן מצמצם את העלויות של חברות ומאפשר להן להתמקד במה שהן עושות הכי טוב, תוך השארת מומחיות מחשוב הענן בידי הספק. חברות כבר לא צריכות לשכור או לקנות שטח במרכזי נתונים, לשלם לספקים שונים עבור קישוריות וחשמל או להעסיק מומחים. במקום זאת, הן יכולות לשלם חשבון חודשי אחד לספק הענן ולקבל את כל השירותים הנדרשים.

ספק הענן יכול לנצל יתרונות לגודל כדי להוזיל עלויות: לרכוש מחשבים בכמויות גדולות ובמחיר נמוך יותר, להשקיע בכלים שמפחיתים את עומס התחזוקה, ואפילו לתכנן ולבנות חומרה משלו כדי לשפר את שירותי הענן שלו.

### Microsoft Azure

Azure הוא ענן המפתחים של Microsoft, וזהו הענן שבו תשתמשו בשיעורים האלה. הסרטון שלהלן מציג סקירה קצרה של Azure:

[![סרטון סקירה על Azure](../../../../../translated_images/he/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## יצירת מנוי לענן

כדי להשתמש בשירותים בענן, תצטרכו להירשם למנוי אצל ספק ענן. בשיעור הזה תירשמו למנוי של Microsoft Azure. אם כבר יש לכם מנוי Azure, תוכלו לדלג על המשימה הזאת. פרטי המנויים המתוארים כאן נכונים למועד כתיבת הדברים, אך עשויים להשתנות.

> 💁 אם אתם לומדים את השיעורים האלה דרך בית הספר שלכם, ייתכן שכבר יש לכם מנוי Azure זמין. בדקו זאת עם המורה שלכם.

יש שני סוגים שונים של מנויי Azure בחינם שאפשר להירשם אליהם:

* **Azure לסטודנטים** - זהו מנוי המיועד לסטודנטים בני 18 ומעלה. אין צורך בכרטיס אשראי כדי להירשם, ומשתמשים בכתובת הדוא״ל של בית הספר כדי לאמת את היותכם סטודנטים. בעת ההרשמה תקבלו$100 להוצאה על משאבי ענן, וכן שירותים בחינם, כולל גרסה חינמית של שירות IoT. המנוי תקף למשך 12 חודשים, ואפשר לחדש אותו בכל שנה שבה אתם עדיין סטודנטים.

* **מנוי Azure בחינם** - זהו מנוי לכל מי שאינו סטודנט. תצטרכו כרטיס אשראי כדי להירשם למנוי, אך לא יחייבו את הכרטיס. הוא משמש רק לאימות שאתם בני אדם ולא בוטים. תקבלו $200 באשראי לשימוש בכל שירות במהלך 30 הימים הראשונים, וכן גישה לרמות שימוש בחינם של שירותי Azure. לאחר ניצול האשראי, לא תחויבו בכרטיס אלא אם תעברו למנוי בתשלום לפי שימוש.

> 💁 Microsoft מציעה גם מנוי Azure for Students Starter לסטודנטים מתחת לגיל 18, אך במועד כתיבת הדברים הוא אינו תומך בשירותי IoT.

### משימה – הרשמה למנוי ענן בחינם

אם אתם סטודנטים בני 18 ומעלה, תוכלו להירשם למנוי Azure for Students. תצטרכו לאמת את זכאותכם באמצעות כתובת דוא״ל של בית הספר. יש שתי דרכים לעשות זאת:

* הירשמו לחבילת GitHub Student Developer Pack בכתובת [education.github.com/pack](https://education.github.com/pack). החבילה מעניקה גישה למגוון כלים והטבות, כולל GitHub ו-Microsoft Azure. לאחר ההרשמה לחבילת המפתחים, תוכלו להפעיל את ההטבה של Azure for Students.

* הירשמו ישירות לחשבון Azure for Students בכתובת [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ אם כתובת הדוא״ל של בית הספר שלכם אינה מזוהה, פתחו [בעיה במאגר הזה](https://github.com/Microsoft/IoT-For-Beginners/issues) ונבדוק אם אפשר להוסיף אותה לרשימת הכתובות המורשות של Azure for Students.

אם אינכם סטודנטים, או שאין לכם כתובת דוא״ל תקפה של בית הספר, תוכלו להירשם למנוי Azure Free.

* הירשמו למנוי Azure Free בכתובת [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## שירותי IoT בענן

מתווך MQTT הציבורי לבדיקה שבו השתמשתם הוא כלי מצוין ללמידה, אך יש לו כמה חסרונות כאשר משתמשים בו בסביבה מסחרית:

* אמינות — זהו שירות חינמי ללא התחייבות לזמינות, וניתן להפסיק את פעילותו בכל עת
* אבטחה — השירות ציבורי, ולכן כל אחד יכול להאזין לטלמטריה שלכם או לשלוח פקודות לשליטה בחומרה
* ביצועים — השירות מיועד למספר קטן של הודעות בדיקה, ולכן לא יוכל להתמודד עם כמות גדולה של הודעות
* גילוי — אין דרך לדעת אילו מכשירים מחוברים

שירותי IoT בענן פותרים את הבעיות האלה. ספקי ענן גדולים מתחזקים אותם ומשקיעים רבות באמינות, וזמינים לטיפול בכל בעיה שעלולה להתעורר. מנגנוני האבטחה המובנים בהם מונעים מהאקרים לקרוא את הנתונים שלכם או לשלוח פקודות זדוניות. הם גם בעלי ביצועים גבוהים ויכולים לטפל במיליוני הודעות ביום, תוך ניצול הענן להגדלת הקיבולת לפי הצורך.

> 💁 אמנם משלמים על היתרונות האלה בתשלום חודשי, אך רוב ספקי הענן מציעים גרסה חינמית של שירות ה-IoT שלהם, עם הגבלה על מספר ההודעות היומי או על מספר המכשירים שיכולים להתחבר. הגרסה החינמית הזאת בדרך כלל מספיקה בהחלט למפתחים שרוצים ללמוד על השירות. בשיעור הזה תשתמשו בגרסה חינמית.

מכשירי IoT מתחברים לשירות ענן באמצעות ערכת SDK למכשירים (ספרייה שמספקת קוד לעבודה עם היכולות של השירות), או ישירות באמצעות פרוטוקול תקשורת כגון MQTT או HTTP. בדרך כלל, שימוש בערכת SDK למכשירים הוא הדרך הפשוטה ביותר, כי היא מטפלת בהכול עבורכם, למשל בקביעה לאילו נושאים לפרסם או להירשם, ובאופן הטיפול באבטחה.

![מכשירים מתחברים לשירות באמצעות ערכת SDK למכשירים. קוד השרת מתחבר גם הוא לשירות באמצעות ערכת SDK](../../../../../translated_images/he/iot-service-connectivity.7e873847921a5d6f.webp)

לאחר מכן, המכשיר שלכם מתקשר עם חלקים אחרים של היישום דרך השירות הזה — בדומה לאופן שבו שלחתם טלמטריה וקיבלתם פקודות באמצעות MQTT. בדרך כלל משתמשים לשם כך בערכת SDK של השירות או בספרייה דומה. הודעות נשלחות מהמכשיר שלכם אל השירות, ורכיבים אחרים של היישום יכולים לקרוא אותן. לאחר מכן אפשר לשלוח הודעות בחזרה למכשיר שלכם.

![מכשירים ללא מפתח סודי תקף אינם יכולים להתחבר לשירות ה-IoT](../../../../../translated_images/he/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

השירותים האלה מיישמים אבטחה באמצעות מעקב אחר כל המכשירים שמורשים להתחבר ולשלוח נתונים. אפשר לרשום את המכשירים בשירות מראש, או לתת להם מפתחות סודיים או אישורים שבעזרתם יוכלו לרשום את עצמם בשירות בחיבור הראשון. מכשירים לא מוכרים אינם יכולים להתחבר; אם ינסו, השירות ידחה את החיבור ויתעלם מההודעות שיישלחו מהם.

✅ ערכו מחקר: מה החיסרון בשירות IoT פתוח שכל מכשיר או קוד יכולים להתחבר אליו? האם תוכלו למצוא דוגמאות ספציפיות להאקרים שניצלו זאת?

רכיבים אחרים של היישום שלכם יכולים להתחבר לשירות ה-IoT, לברר אילו מכשירים מחוברים או רשומים ולתקשר איתם ישירות, בבת אחת או בנפרד.

> 💁 שירותי IoT כוללים גם יכולות נוספות, ולספקי הענן יש שירותים ויישומים נוספים שאפשר לחבר אליהם. לדוגמה, אם רוצים לאחסן במסד נתונים את כל הודעות הטלמטריה שנשלחות מכל המכשירים, בדרך כלל מספיקות כמה לחיצות בכלי התצורה של ספק הענן כדי לחבר את השירות למסד נתונים ולהזרים אליו את הנתונים.

## יצירת שירות IoT בענן

כעת, כשיש לכם מנוי Azure, תוכלו להירשם לשירות IoT. שירות ה-IoT של Microsoft נקרא Azure IoT Hub.

![הלוגו של Azure IoT Hub](../../../../../translated_images/he/azure-iot-hub-logo.28a19de76d0a1932.webp)

הסרטון שלהלן מציג סקירה קצרה של Azure IoT Hub:

[![סרטון סקירה על Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 לחצו על התמונה למעלה כדי לצפות בסרטון

✅ הקדישו רגע למחקר וקראו את הסקירה של IoT Hub בתיעוד של [Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

אפשר להגדיר את שירותי הענן הזמינים ב-Azure דרך פורטל מבוסס אינטרנט או באמצעות ממשק שורת פקודה (CLI). במשימה הזאת תשתמשו ב-CLI.

### משימה – התקנת Azure CLI

כדי להשתמש ב-Azure CLI, צריך להתקין אותו תחילה במחשב PC או Mac.

1. פעלו לפי ההוראות שבתיעוד של [Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) כדי להתקין את ה-CLI.

1. Azure CLI תומך במספר הרחבות שמוסיפות יכולות לניהול מגוון רחב של שירותי Azure. התקינו את הרחבת IoT באמצעות הרצת הפקודה הבאה בשורת הפקודה או במסוף:

    ```sh
    az extension add --name azure-iot
    ```

1. הריצו את הפקודה הבאה בשורת הפקודה או במסוף כדי להתחבר למנוי Azure שלכם באמצעות Azure CLI.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. אם יש לך כמה מינויים של Azure, למשל מינוי שסופק על ידי בית הספר ומינוי Azure for Students משלך, תצטרך לבחור באיזה מהם ברצונך להשתמש. הרץ את הפקודה הבאה כדי להציג את כל המינויים שיש לך גישה אליהם:

    ```sh
    az account list --output table
    ```

    בפלט תראה את השם של כל מינוי לצד הערך שלו `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    כדי לבחור את המינוי שבו ברצונך להשתמש, השתמש בפקודה הבאה:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    החלף את `<SubscriptionId>` במזהה של המינוי שבו ברצונך להשתמש. לאחר הרצת הפקודה, הרץ שוב את הפקודה להצגת החשבונות שלך. תראה שהעמודה `IsDefault` תסומן בתור `True` עבור המינוי שהגדרת זה עתה.

### משימה – יצירת קבוצת משאבים

שירותי Azure, כגון מופעי IoT Hub, מכונות וירטואליות, מסדי נתונים או שירותי בינה מלאכותית, נקראים **משאבים**. כל משאב חייב להימצא בתוך **קבוצת משאבים**, קיבוץ לוגי של משאב אחד או יותר.

> 💁 שימוש בקבוצות משאבים מאפשר לך לנהל כמה שירותים בבת אחת. לדוגמה, לאחר שתסיים את כל השיעורים בפרויקט הזה, תוכל למחוק את קבוצת המשאבים, וכל המשאבים שבה יימחקו אוטומטית.

1. יש מרכזי נתונים רבים של Azure ברחבי העולם, והם מחולקים לאזורים. כשאתה יוצר משאב או קבוצת משאבים של Azure, עליך לציין היכן ברצונך ליצור אותם. הרץ את הפקודה הבאה כדי לקבל את רשימת המיקומים:

    ```sh
    az account list-locations --output table
    ```

    תוצג לך רשימת מיקומים. הרשימה תהיה ארוכה.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    רשום את הערך שבעמודה `Name` של האזור הקרוב ביותר אליך. אפשר למצוא את האזורים על מפה בדף [האזורים הגאוגרפיים של Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. הרץ את הפקודה הבאה כדי ליצור קבוצת משאבים בשם `soil-moisture-sensor`. שמות של קבוצות משאבים חייבים להיות ייחודיים במינוי שלך.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    החלף את `<location>` במיקום שבחרת בשלב הקודם.

### משימה – יצירת IoT Hub

עכשיו אפשר ליצור משאב IoT Hub בקבוצת המשאבים שלך.

1. השתמש בפקודה הבאה כדי ליצור את משאב ה-IoT Hub שלך:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    החלף את `<hub_name>` בשם עבור ה-hub שלך. השם חייב להיות ייחודי בכל העולם — כלומר, לאף IoT Hub אחר שנוצר על ידי מישהו לא יכול להיות אותו שם. השם משמש בכתובת URL שמצביעה אל ה-hub, ולכן עליו להיות ייחודי. השתמש במשהו כמו `soil-moisture-sensor-` והוסף בסופו מזהה ייחודי, למשל כמה מילים אקראיות או את שמך.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

ה-IoT Hub ייווצר. ייתכן שהפעולה תימשך דקה או שתיים.

## תקשורת עם IoT Hub

בשיעור הקודם השתמשת ב-MQTT ושלחת הודעות הלוך ושוב בנושאים שונים, שלכל אחד מהם הייתה מטרה אחרת. במקום לשלוח הודעות בנושאים שונים, ל-IoT Hub יש כמה דרכים מוגדרות לתקשורת של המכשיר עם ה-hub, או של ה-hub עם המכשיר.

> 💁 מאחורי הקלעים, התקשורת הזאת בין IoT Hub למכשיר שלך יכולה להשתמש ב-MQTT, ב-HTTPS או ב-AMQP.

* מהמכשיר לענן (() ) הודעות — אלו הודעות שנשלחות ממכשיר אל IoT Hub, כגון נתוני טלמטריה. לאחר מכן, קוד היישום שלך יכול לקרוא אותן מ-IoT Hub.

    > 🎓 מאחורי הקלעים, IoT Hub משתמש בשירות Azure שנקרא [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). כשכותבים קוד לקריאת הודעות שנשלחו אל ה-hub, הן נקראות לעיתים קרובות אירועים.

* מהענן למכשיר (() ) הודעות — אלו הודעות שנשלחות מקוד יישום, דרך IoT Hub, אל מכשיר IoT

* בקשות לשיטות ישירות — אלו הודעות שנשלחות מקוד יישום דרך IoT Hub אל מכשיר IoT, כדי לבקש מהמכשיר לבצע פעולה, כגון הפעלת רכיב מפעיל. הודעות אלו דורשות תגובה, כדי שקוד היישום שלך יוכל לדעת אם הן עובדו בהצלחה.

* תאומי מכשיר — אלו מסמכי JSON שנשמרים מסונכרנים בין המכשיר ל-IoT Hub, ומשמשים לאחסון הגדרות או מאפיינים אחרים שדווחו על ידי המכשיר או שיש להגדיר במכשיר (ונקראים מאפיינים רצויים) על ידי IoT Hub.

IoT Hub יכול לאחסן הודעות ובקשות לשיטות ישירות למשך פרק זמן שניתן להגדיר (ברירת המחדל היא יום אחד), כך שאם מכשיר או קוד יישום מאבדים את החיבור, הם עדיין יכולים לקבל לאחר ההתחברות מחדש הודעות שנשלחו בזמן שהיו לא מקוונים. תאומי מכשיר נשמרים לצמיתות ב-IoT Hub, ולכן מכשיר יכול להתחבר מחדש בכל עת ולקבל את תאום המכשיר העדכני ביותר.

✅ כדאי לחקור: קרא עוד על סוגי ההודעות האלה בהנחיות בנושא [תקשורת ממכשיר לענן](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn), ובהנחיות בנושא [תקשורת מענן למכשיר](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) בתיעוד של IoT Hub.

## חיבור המכשיר שלך לשירות IoT

לאחר יצירת ה-hub, מכשיר ה-IoT שלך יוכל להתחבר אליו. רק מכשירים רשומים יכולים להתחבר לשירות, ולכן תחילה עליך לרשום את המכשיר שלך. בעת הרישום אפשר לקבל מחרוזת חיבור שבה המכשיר יוכל להשתמש כדי להתחבר. מחרוזת החיבור ייחודית למכשיר, והיא מכילה מידע על IoT Hub, על המכשיר ועל מפתח סודי שיאפשר למכשיר הזה להתחבר.

> 🎓 מחרוזת חיבור היא מונח כללי לקטע טקסט שמכיל פרטי חיבור. משתמשים בה בעת התחברות ל-IoT Hubs, למסדי נתונים ולשירותים רבים אחרים. בדרך כלל היא כוללת מזהה של השירות, כגון כתובת URL, ופרטי אבטחה כגון מפתח סודי. פרטים אלה מועברים לערכות SDK לצורך התחברות לשירות.

> ⚠️ יש לשמור על הסודיות של מחרוזות חיבור! נעסוק באבטחה ביתר פירוט בשיעור עתידי.

### משימה – רישום מכשיר ה-IoT שלך

אפשר לרשום את מכשיר ה-IoT ב-IoT Hub באמצעות Azure CLI.

1. הרץ את הפקודה הבאה כדי לרשום מכשיר:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור ה-IoT Hub שלך.

    This will create a device with an ID of `soil-moisture-sensor`.

1. כשהמכשיר שלך מתחבר ל-IoT Hub באמצעות ערכת ה-SDK, הוא צריך להשתמש במחרוזת חיבור שמספקת את כתובת ה-URL של ה-hub יחד עם מפתח סודי. הרץ את הפקודה הבאה כדי לקבל את מחרוזת החיבור:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור ה-IoT Hub שלך.

1. שמור את מחרוזת החיבור שמופיעה בפלט, כי תזדקק לה בהמשך.

### משימה – חיבור מכשיר ה-IoT שלך לענן

פעל לפי המדריך המתאים כדי לחבר את מכשיר ה-IoT שלך לענן:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [מחשב בלוח יחיד – Raspberry Pi/מכשיר IoT וירטואלי](single-board-computer-connect-hub.md)

### משימה – ניטור אירועים

בשלב זה לא תעדכן את קוד השרת שלך. במקום זאת, תוכל להשתמש ב-Azure CLI כדי לנטר אירועים ממכשיר ה-IoT שלך.

1. ודא שמכשיר ה-IoT שלך פועל ושולח ערכי טלמטריה של לחות הקרקע

1. הרץ את הפקודה הבאה בשורת הפקודה או במסוף כדי לנטר הודעות שנשלחות אל IoT Hub שלך:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור ה-IoT Hub שלך.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    התוכן של `payload` יתאים להודעה שנשלחה ממכשיר ה-IoT שלך.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. להודעות האלה מצורפים אוטומטית כמה מאפיינים, כגון חותמת הזמן שבה נשלחו. מאפיינים אלה נקראים *הערות*. כדי להציג את כל הערות ההודעה, השתמש בפקודה הבאה:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור ה-IoT Hub שלך.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    ערכי הזמן בהערות מציינים את [זמן UNIX](https://wikipedia.org/wiki/Unix_time), ומייצגים את מספר השניות שחלפו מאז חצות הלילה של 1<sup>בינואר</sup> 1970.

    Exit the event monitor when you are done.

### משימה – שליטה במכשיר ה-IoT שלך

אפשר גם להשתמש ב-Azure CLI כדי לקרוא לשיטות ישירות במכשיר ה-IoT שלך.

1. הרץ את הפקודה הבאה בשורת הפקודה או במסוף כדי להפעיל את השיטה `relay_on` במכשיר ה-IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    החלף את `<hub_name>` בשם שבו השתמשת עבור ה-IoT Hub שלך.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. חזור על השלב הקודם, אבל הגדר את `--method-name` לערך `relay_off`. תראה שהממסר יכבה, ותופיע תגובה מתאימה ממכשיר ה-IoT.

---

## 🚀 אתגר

הרמה החינמית של IoT Hub מאפשרת 8,000 הודעות ביום. הקוד שכתבת שולח הודעות טלמטריה כל 10 שניות. כמה הודעות ביום נשלחות אם שולחים הודעה אחת בכל 10 שניות?

חשוב באיזו תדירות כדאי לשלוח מדידות של לחות הקרקע. איך אפשר לשנות את הקוד כך שיישאר במסגרת הרמה החינמית ויבדוק בתדירות הנדרשת, אך לא לעיתים קרובות מדי? מה אם תרצה להוסיף מכשיר שני?

## בוחן לאחר השיעור

[בוחן לאחר השיעור](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## חזרה ולימוד עצמי

ערכת ה-SDK של IoT Hub היא בקוד פתוח הן עבור Arduino והן עבור Python. במאגרי הקוד ב-GitHub יש כמה דוגמאות שמראות איך לעבוד עם תכונות שונות של IoT Hub.

* אם אתה משתמש ב-Wio Terminal, עיין בדוגמאות [של Arduino ב-GitHub](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* אם אתה משתמש ב-Raspberry Pi או במכשיר וירטואלי, עיין בדוגמאות [של Python ב-GitHub](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## מטלה

[למד על שירותי ענן](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->