# מחשב חד-לוחי וירטואלי

במקום לרכוש התקן IoT, יחד עם חיישנים ומפעילים, אפשר להשתמש במחשב כדי לדמות חומרת IoT. [פרויקט CounterFit](https://github.com/CounterFit-IoT/CounterFit) מאפשר להריץ מקומית אפליקציה המדמה חומרת IoT, כגון חיישנים ומפעילים, ולגשת לחיישנים ולמפעילים מתוך קוד Python מקומי שנכתב באותו אופן שבו היית כותב קוד ב-Raspberry Pi עם חומרה פיזית.

## הגדרה

כדי להשתמש ב-CounterFit, צריך להתקין כמה תוכנות חינמיות במחשב.

### משימה

התקינו את התוכנות הנדרשות.

1. התקינו את Python. להוראות, עיינו ב [דף ההורדות של Python](https://www.python.org/downloads/) להוראות להתקנת הגרסה העדכנית ביותר של Python.

1. התקינו את Visual Studio Code (VS Code). זהו עורך הטקסט שבו תכתבו את קוד ההתקן הווירטואלי ב-Python. להוראות, עיינו ב [תיעוד VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) להוראות להתקנת VS Code.

    > 💁 אפשר להשתמש בכל סביבת פיתוח משולבת או עורך Python שנוחים לכם במהלך השיעורים, אבל ההוראות בשיעורים מבוססות על השימוש ב-VS Code.

1. התקינו את התוסף Pylance של VS Code. זהו תוסף ל-VS Code שמספק תמיכה בשפת Python. להוראות, עיינו ב [תיעוד התוסף Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) להוראות להתקנת התוסף הזה ב-VS Code.

ההוראות להתקנה ולהגדרה של אפליקציית CounterFit יופיעו במועד המתאים בהוראות המטלה, מכיוון שהיא מותקנת בנפרד עבור כל פרויקט.

## שלום עולם

נהוג להתחיל ללמוד שפת תכנות או טכנולוגיה חדשה ביצירת אפליקציית 'שלום עולם' — אפליקציה קטנה שמציגה משהו כמו הטקסט `"Hello World"` כדי להראות שכל הכלים הוגדרו כראוי.

אפליקציית שלום עולם לחומרת IoT וירטואלית תוודא שהתקנתם את Python ואת Visual Studio Code כראוי. היא גם תתחבר ל-CounterFit עבור חיישני ה-IoT והמפעילים הווירטואליים. היא לא תשתמש בחומרה כלשהי; היא רק תתחבר כדי לוודא שהכול פועל.

האפליקציה הזאת תהיה בתיקייה בשם `nightlight`, וישתמשו בה שוב עם קוד שונה בחלקים מאוחרים יותר של המטלה, כדי לבנות את אפליקציית תאורת הלילה.

### הגדרת סביבה וירטואלית של Python

אחת התכונות העוצמתיות של Python היא היכולת להתקין [חבילות Pip](https://pypi.org) — אלה חבילות קוד שנכתבו על ידי אנשים אחרים ופורסמו באינטרנט. אפשר להתקין חבילת Pip במחשב באמצעות פקודה אחת, ואז להשתמש בה בקוד. תשתמשו ב-Pip כדי להתקין חבילה שמאפשרת לתקשר עם CounterFit.

כברירת מחדל, כשמתקינים חבילה היא זמינה בכל מקום במחשב, והדבר עלול לגרום לבעיות בגרסאות של חבילות — למשל, כשאפליקציה תלויה בגרסה מסוימת של חבילה, והיא מפסיקה לפעול לאחר שמתקינים גרסה חדשה עבור אפליקציה אחרת. כדי לפתור את הבעיה הזאת, אפשר להשתמש ב [סביבה וירטואלית של Python](https://docs.python.org/3/library/venv.html), שהיא למעשה עותק של Python בתיקייה ייעודית. כשמתקינים חבילות Pip, הן מותקנות רק באותה תיקייה.

> 💁 אם אתם משתמשים ב-Raspberry Pi, לא הגדרתם במכשיר הזה סביבה וירטואלית לניהול חבילות Pip. במקום זאת, אתם משתמשים בחבילות גלובליות, משום שחבילות Grove מותקנות גלובלית באמצעות סקריפט ההתקנה.

#### משימה — הגדרת סביבה וירטואלית של Python

הגדירו סביבה וירטואלית של Python והתקינו את חבילות Pip עבור CounterFit.

1. במסוף או בשורת הפקודה, הריצו את הפקודה הבאה במיקום שתבחרו כדי ליצור תיקייה חדשה ולעבור אליה:

    ```sh
    mkdir nightlight
    cd nightlight
    ```

1. כעת הריצו את הפקודה הבאה כדי ליצור סביבה וירטואלית בתיקיית ה `.venv` ה

    ```sh
    python3 -m venv .venv
    ```

    > צריך לקרוא במפורש ל `python3` כדי ליצור את הסביבה הווירטואלית, למקרה שמותקן אצלכם גם Python 2 לצד Python 3 (הגרסה העדכנית ביותר). אם מותקן אצלכם Python2, קריאה ל `python` תפעיל את Python 2 במקום את Python 3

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

            > אם מתקבלת שגיאה שלפיה הפעלת סקריפטים מושבתת במערכת, צריך לאפשר הפעלת סקריפטים באמצעות הגדרת מדיניות ביצוע מתאימה. אפשר לעשות זאת על ידי פתיחת PowerShell כמנהל מערכת, ואז הרצת הפקודה הבאה:

            ```powershell
            Set-ExecutionPolicy -ExecutionPolicy Unrestricted
            ```

            הזינו `Y` כשתתבקשו לאשר. לאחר מכן פתחו מחדש את PowerShell ונסו שוב.

            You can reset this execution policy at a later date if needed. You can read more on this in the [Execution Policies page on Microsoft Docs](https://docs.microsoft.com/powershell/module/microsoft.powershell.core/about/about_execution_policies?WT.mc_id=academic-17441-jabenn).

    * On macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 יש להריץ את הפקודות האלה מאותו מיקום שבו הרצתם את הפקודה ליצירת הסביבה הווירטואלית. לעולם אין צורך לעבור לתיקיית ה `.venv` ; תמיד יש להריץ את פקודת ההפעלה וכל פקודה להתקנת חבילות או להרצת קוד מהתיקייה שבה הייתם כשיצרתם את הסביבה הווירטואלית.

1. לאחר הפעלת הסביבה הווירטואלית, פקודת ברירת המחדל של `python` תריץ את גרסת Python ששימשה ליצירת הסביבה הווירטואלית. הריצו את הפקודה הבאה כדי לבדוק את הגרסה:

    ```sh
    python --version
    ```

    הפלט אמור לכלול את הדברים הבאים:

    ```output
    (.venv) ➜  nightlight python --version
    Python 3.9.1
    ```

    > 💁 גרסת Python שלכם עשויה להיות שונה — כל עוד מדובר בגרסה 3.6 ומעלה, הכול בסדר. אם לא, מחקו את התיקייה הזאת, התקינו גרסה חדשה יותר של Python ונסו שוב.

1. הריצו את הפקודות הבאות כדי להתקין את חבילות Pip עבור CounterFit. החבילות האלה כוללות את אפליקציית CounterFit הראשית וגם מתאמים לחומרת Grove. המתאמים האלה מאפשרים לכתוב קוד כאילו אתם מתכנתים עם חיישנים ומפעילים פיזיים מהמערכת האקולוגית של Grove, אך כשהם מחוברים להתקני IoT וירטואליים.

    ```sh
    pip install CounterFit
    pip install counterfit-connection
    pip install counterfit-shims-grove
    ```

    חבילות Pip האלה יותקנו רק בסביבה הווירטואלית, ולא יהיו זמינות מחוצה לה.

### כתיבת הקוד

לאחר שהסביבה הווירטואלית של Python מוכנה, אפשר לכתוב את הקוד עבור אפליקציית 'שלום עולם'.

#### משימה — כתיבת הקוד

צרו אפליקציית Python שמדפיסה את `"Hello World"` למסוף.

1. במסוף או בשורת הפקודה, הריצו את הפקודה הבאה בתוך הסביבה הווירטואלית כדי ליצור קובץ Python בשם `app.py`:

    * ב-Windows הריצו:

        ```cmd
        type nul > app.py
        ```

    * ב-macOS או ב-Linux, הריצו:

        ```cmd
        touch app.py
        ```

1. פתחו את התיקייה הנוכחית ב-VS Code:

    ```sh
    code .
    ```

    > 💁 אם המסוף מציג את `command not found` ב-macOS, פירוש הדבר הוא ש-VS Code לא נוסף ל-PATH שלכם. אפשר להוסיף את VS Code ל-PATH באמצעות ההוראות שב [בקטע הפעלה משורת הפקודה בתיעוד של VS Code](https://code.visualstudio.com/docs/setup/mac?WT.mc_id=academic-17441-jabenn#_launching-from-the-command-line) ואז להריץ את הפקודה. ב-Windows וב-Linux, VS Code נוסף ל-PATH כברירת מחדל.

1. כש-VS Code מופעל, הוא יפעיל את הסביבה הווירטואלית של Python. הסביבה הווירטואלית שנבחרה תופיע בשורת המצב התחתונה:

    ![VS Code מציג את הסביבה הווירטואלית שנבחרה](../../../../../translated_images/he/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. אם מסוף VS Code כבר פועל כש-VS Code מופעל, הסביבה הווירטואלית לא תהיה פעילה בו. הדרך הקלה ביותר היא לסגור את המסוף באמצעות הלחצן **סגירת מופע המסוף הפעיל** :

    ![הלחצן לסגירת מופע המסוף הפעיל ב-VS Code](../../../../../translated_images/he/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

    אפשר לדעת אם הסביבה הווירטואלית פעילה במסוף לפי שם הסביבה הווירטואלית, שיופיע בתחילת שורת הפקודה. לדוגמה, ייתכן שיופיע:

    ```sh
    (.venv) ➜  nightlight
    ```

    אם לא מופיע `.venv` בתחילת שורת הפקודה, הסביבה הווירטואלית אינה פעילה במסוף.

1. פתחו מסוף חדש ב-VS Code על ידי בחירה באפשרות *מסוף -> מסוף חדש, או לחיצה על `` CTRL+` ``. המסוף החדש יטען את הסביבה הווירטואלית, ופקודת ההפעלה שלה תופיע במסוף. גם שם הסביבה הווירטואלית יופיע בשורת הפקודה (`.venv`):

    ```output
    ➜  nightlight source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. פתחו את הקובץ `app.py` בסייר של VS Code והוסיפו את הקוד הבא:

    ```python
    print('Hello World!')
    ```

    הפונקציה `print` מדפיסה למסוף כל ערך שמועבר אליה.

1. במסוף של VS Code, הריצו את הפקודה הבאה כדי להריץ את אפליקציית Python:

    ```sh
    python app.py
    ```

    הדברים הבאים יופיעו בפלט:

    ```output
    (.venv) ➜  nightlight python app.py 
    Hello World!
    ```

😀 תוכנית 'שלום עולם' שלכם פעלה בהצלחה!

### חיבור ה'חומרה'

בשלב השני של 'שלום עולם', תפעילו את אפליקציית CounterFit ותחברו אליה את הקוד שלכם. זהו המקבילה הווירטואלית לחיבור חומרת IoT לערכת פיתוח.

#### משימה — חיבור ה'חומרה'

1. במסוף של VS Code, הפעילו את אפליקציית CounterFit באמצעות הפקודה הבאה:

    ```sh
    counterfit
    ```

    האפליקציה תתחיל לפעול ותיפתח בדפדפן האינטרנט שלכם:

    ![The Counter Fit app running in a browser](../../../../../translated_images/he/counterfit-first-run.433326358b669b31.webp)

    It will be marked as *Disconnected*, with the LED in the top-right corner turned off.

1. הוסיפו את הקוד הבא בתחילת הקובץ `app.py`:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

    הקוד הזה מייבא את המחלקה `CounterFitConnection` מהמודול `counterfit_connection` , שמגיע מחבילת ה- `counterfit-connection` שהתקנתם קודם. לאחר מכן הוא מאתחל חיבור לאפליקציית CounterFit שפועלת בכתובת `127.0.0.1`, שהיא כתובת IP שתמיד אפשר להשתמש בה כדי לגשת למחשב המקומי שלכם (המכונה לעיתים קרובות *localhost*), ביציאה 5000.

    > 💁 If you have other apps running on port 5000, you can change this by updating the port in the code, and running CounterFit using `CounterFit --port <port_number>`, replacing `<port_number>` with the port you want to use.

1. צריך לפתוח מסוף חדש ב-VS Code באמצעות בחירה בלחצן **יצירת מסוף משולב חדש** . הסיבה לכך היא שאפליקציית CounterFit פועלת במסוף הנוכחי.

    ![הלחצן ליצירת מסוף משולב חדש ב-VS Code](../../../../../translated_images/he/vscode-new-terminal.77db8fc0f9cd3182.webp)

1. במסוף החדש הזה, הריצו את הקובץ `app.py` כמו קודם. המצב של CounterFit ישתנה ל **מחובר** והנורית תידלק.

    ![CounterFit מוצג כמחובר](../../../../../translated_images/he/counterfit-connected.ed30b46d8f79b092.webp)

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code/virtual-device](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/virtual-device) .

😀 החיבור שלכם לחומרה הצליח!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->