# Raspberry Pi

ה- [Raspberry Pi](https://raspberrypi.org) הוא מחשב בעל לוח יחיד. אפשר להוסיף חיישנים ומפעילים באמצעות מגוון רחב של התקנים ומערכות אקולוגיות, ובשיעורים האלה נשתמש במערכת חומרה בשם [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html). תכתבו קוד ל-Pi ותיגשו לחיישני Grove באמצעות Python.

![Raspberry Pi 4](../../../../../translated_images/he/raspberry-pi-4.fd4590d308c3d456.webp)

## הגדרה

אם אתם משתמשים ב-Raspberry Pi כחומרת ה-IoT שלכם, יש לכם שתי אפשרויות - תוכלו לעבור על כל השיעורים האלה ולכתוב קוד ישירות ב-Pi, או להתחבר מרחוק ל-Pi ללא מסך ולכתוב קוד מהמחשב שלכם.

לפני שתתחילו, עליכם גם לחבר את Grove Base Hat ל-Pi.

### משימה - הגדרה

התקינו את Grove base hat על ה-Pi והגדירו את ה-Pi

1. חברו את Grove base hat ל-Pi. השקע שעל הכובע מתאים לכל פיני ה-GPIO ב-Pi; החליקו אותו לאורך הפינים עד למטה כך שיישב היטב על הבסיס. הוא יושב מעל ה-Pi ומכסה אותו.

    ![התקנת כובע Grove](../../../../../images/pi-grove-hat-fitting.gif)

1. החליטו כיצד תרצו לתכנת את ה-Pi, ועברו לסעיף המתאים להלן:

    * [עבודה ישירות על ה-Pi](#work-directly-on-your-pi)
    * [גישה מרחוק לתכנות ה-Pi](#remote-access-to-code-the-pi)

### עבודה ישירות על ה-Pi

אם תרצו לעבוד ישירות על ה-Pi, תוכלו להשתמש בגרסת שולחן העבודה של Raspberry Pi OS ולהתקין את כל הכלים הדרושים.

#### משימה - עבודה ישירות על ה-Pi

הגדירו את ה-Pi לפיתוח.

1. עקבו אחר ההוראות ב- [מדריך ההגדרה של Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) כדי להגדיר את ה-Pi, לחבר אליו מקלדת/עכבר/וצג, לחבר אותו לרשת ה-WiFi או ה-Ethernet ולעדכן את התוכנה.

כדי לתכנת את ה-Pi באמצעות חיישני ומפעילי Grove, יהיה עליכם להתקין עורך שיאפשר לכם לכתוב את קוד ההתקן, וכן ספריות וכלים שונים שמתקשרים עם חומרת Grove.

1. לאחר שה-Pi הופעל מחדש, הפעילו את Terminal בלחיצה על סמל ה- **Terminal** בשורת התפריטים העליונה, או בחרו ב- *Menu -> Accessories -> Terminal*

1. הריצו את הפקודה הבאה כדי לוודא שמערכת ההפעלה והתוכנות המותקנות מעודכנות:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. הריצו את הפקודות הבאות כדי להתקין את כל הספריות הדרושות לחומרת Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    פעולה זו מתחילה בהתקנת Git, וכן Pip להתקנת חבילות Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. הפעילו מחדש את ה-Pi באמצעות התפריט או הרצת הפקודה הבאה ב-Terminal:

    ```sh
    sudo reboot
    ```

1. לאחר שה-Pi הופעל מחדש, הפעילו שוב את Terminal והריצו את הפקודה הבאה כדי להתקין את [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) - זהו העורך שבו תשתמשו לכתיבת קוד ההתקן שלכם ב-Python.

    ```sh
    sudo apt install code
    ```

    לאחר ההתקנה, VS Code יהיה זמין מהתפריט העליון.

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. התקינו את Pylance. זוהי הרחבה ל-VS Code שמספקת תמיכה בשפת Python. עיינו ב- [תיעוד ההרחבה Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) לקבלת הוראות להתקנת ההרחבה הזאת ב-VS Code.

### גישה מרחוק לתכנות ה-Pi

במקום לכתוב קוד ישירות על ה-Pi, אפשר להפעיל אותו ללא מסך, כלומר ללא חיבור למקלדת/עכבר/וצג, ולהגדיר ולתכנת אותו מהמחשב שלכם באמצעות Visual Studio Code.

#### הגדרת מערכת ההפעלה של ה-Pi

כדי לכתוב קוד מרחוק, יש להתקין את מערכת ההפעלה של ה-Pi בכרטיס SD.

##### משימה - הגדרת מערכת ההפעלה של ה-Pi

הגדירו את מערכת ההפעלה של ה-Pi להפעלה ללא מסך.

1. הורידו את **Raspberry Pi Imager** מ- [דף התוכנה של Raspberry Pi OS](https://www.raspberrypi.org/software/) והתקינו אותה

1. הכניסו כרטיס SD למחשב שלכם, באמצעות מתאם במידת הצורך

1. הפעילו את Raspberry Pi Imager

1. ב-Raspberry Pi Imager, בחרו בלחצן **CHOOSE OS** ואז בחרו ב- *Raspberry Pi OS (Other)*, ולאחר מכן ב- *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager כש-Raspberry Pi OS Lite נבחרה](../../../../../translated_images/he/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite היא גרסה של Raspberry Pi OS שאינה כוללת ממשק שולחן עבודה או כלים מבוססי ממשק משתמש. אין בהם צורך עבור Pi שפועל ללא מסך, והיעדרם מקטין את ההתקנה ומקצר את זמן האתחול.

1. בחרו בלחצן **CHOOSE STORAGE** ואז בחרו בכרטיס ה-SD שלכם

1. פתחו את **Advanced Options** בלחיצה על `Ctrl+Shift+X`. אפשרויות אלה מאפשרות להגדיר מראש כמה הגדרות של Raspberry Pi OS לפני כתיבתה לכרטיס ה-SD.

    1. סמנו את תיבת הסימון **Enable SSH** והגדירו סיסמה עבור ה- `pi` משתמש. זו הסיסמה שבה תשתמשו כדי להתחבר ל-Pi בהמשך.

    1. אם אתם מתכננים להתחבר ל-Pi דרך WiFi, סמנו את תיבת הסימון **Configure WiFi** והזינו את מזהה הרשת האלחוטית והסיסמה שלכם, ובחרו גם את המדינה שבה אתם משתמשים ב-WiFi. אין צורך לעשות זאת אם תשתמשו בכבל Ethernet. ודאו שהרשת שאליה אתם מתחברים היא אותה רשת שאליה מחובר המחשב שלכם.

    1. סמנו את תיבת הסימון **Set locale settings** והגדירו את המדינה ואת אזור הזמן שלכם

    1. בחרו בלחצן **SAVE** שמירה

1. בחרו בלחצן **WRITE** כדי לכתוב את מערכת ההפעלה לכרטיס ה-SD. אם אתם משתמשים ב-macOS, תתבקשו להזין את הסיסמה שלכם, מכיוון שלכלי הבסיסי שכותב את תמונות הדיסק נדרשת גישה מורשית.

מערכת ההפעלה תיכתב לכרטיס ה-SD, ולאחר השלמת הפעולה מערכת ההפעלה תוציא את הכרטיס ותופיע הודעה. הוציאו את כרטיס ה-SD מהמחשב, הכניסו אותו ל-Pi, הפעילו את ה-Pi והמתינו כשתי דקות כדי לאפשר לו להשלים את האתחול.

#### התחברות ל-Pi

השלב הבא הוא לגשת ל-Pi מרחוק. תוכלו לעשות זאת באמצעות `ssh`, שזמין ב-macOS, ב-Linux ובגרסאות עדכניות של Windows.

##### משימה - התחברות ל-Pi

התחברו מרחוק ל-Pi.

1. פתחו Terminal או שורת פקודה והזינו את הפקודה הבאה כדי להתחבר ל-Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    אם אתם משתמשים בגרסה ישנה של Windows שבה `ssh` אינו מותקן, תוכלו להשתמש ב-OpenSSH. תוכלו למצוא את הוראות ההתקנה ב- [תיעוד התקנת OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. פעולה זו אמורה לחבר אתכם ל-Pi ולבקש את הסיסמה.

    היכולת למצוא מחשבים ברשת באמצעות `<hostname>.local` נוספה ל-Linux ול-Windows רק לאחרונה יחסית. אם אתם משתמשים ב-Linux או ב-Windows ומקבלים שגיאות על כך שלא ניתן למצוא את שם המארח, יהיה עליכם להתקין תוכנה נוספת כדי לאפשר עבודה ברשת באמצעות ZeroConf (ש-Apple מכנה גם Bonjour):

    1. אם אתם משתמשים ב-Linux, התקינו את Avahi באמצעות הפקודה הבאה:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. אם אתם משתמשים ב-Windows, הדרך הקלה ביותר להפעיל את ZeroConf היא להתקין את [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999). אפשר גם להתקין את [iTunes for Windows](https://www.apple.com/itunes/download/) כדי לקבל גרסה חדשה יותר של כלי השירות (שאינה זמינה בנפרד).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. הזינו את הסיסמה שהגדרתם באפשרויות המתקדמות של Raspberry Pi Imager

#### הגדרת תוכנות ב-Pi

לאחר שתתחברו ל-Pi, עליכם לוודא שמערכת ההפעלה מעודכנת ולהתקין ספריות וכלים שונים שמתקשרים עם חומרת Grove.

##### משימה - הגדרת תוכנות ב-Pi

הגדירו את התוכנות המותקנות ב-Pi והתקינו את ספריות Grove.

1. מתוך הפעלת ה- `ssh` שלכם, הריצו את הפקודה הבאה כדי לעדכן את ה-Pi ואז להפעיל אותו מחדש:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    ה-Pi יתעדכן ויופעל מחדש. הפעלת ה- `ssh` תסתיים כשה-Pi יופעל מחדש, לכן המתינו כ-30 שניות ואז התחברו שוב.

1. מתוך הפעלת ה- `ssh` שהתחברתם אליה מחדש, הריצו את הפקודות הבאות כדי להתקין את כל הספריות הדרושות לחומרת Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    פעולה זו מתחילה בהתקנת Git, וכן Pip להתקנת חבילות Python.

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. הפעילו מחדש את ה-Pi באמצעות הפקודה הבאה:

    ```sh
    sudo reboot
    ```

    הפעלת ה- `ssh` תסתיים כשה-Pi יופעל מחדש. אין צורך להתחבר מחדש.

#### הגדרת VS Code לגישה מרחוק

לאחר הגדרת ה-Pi, תוכלו להתחבר אליו באמצעות Visual Studio Code (VS Code) מהמחשב שלכם - זהו עורך טקסט למפתחים בחינם, שבו תשתמשו לכתיבת קוד ההתקן שלכם ב-Python.

##### משימה - הגדרת VS Code לגישה מרחוק

התקינו את התוכנות הדרושות והתחברו מרחוק ל-Pi.

1. התקינו את VS Code במחשב שלכם לפי ההוראות ב- [תיעוד VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. עקבו אחר ההוראות ב- [תיעוד VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) כדי להתקין את הרכיבים הדרושים

1. בהתאם לאותן הוראות, חברו את VS Code ל-Pi

1. לאחר ההתחברות, עקבו אחר ההוראות בנושא [ניהול הרחבות](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) כדי להתקין את [הרחבת Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) מרחוק ב-Pi

## שלום, עולם

מקובל כשמתחילים ללמוד שפת תכנות או טכנולוגיה חדשה ליצור יישום Hello World - יישום קטן שמציג משהו כמו הטקסט `"Hello World"` כדי להראות שכל הכלים מוגדרים כראוי.

יישום Hello World עבור ה-Pi יבטיח ש-Python ו-Visual Studio Code מותקנים כראוי.

היישום הזה יהיה בתיקייה בשם `nightlight`, וישמש שוב עם קוד שונה בחלקים הבאים של המשימה לבניית יישום תאורת הלילה.

### משימה - שלום, עולם

צרו את יישום Hello World.

1. הפעילו את VS Code ישירות ב-Pi, או במחשב שלכם כשהוא מחובר ל-Pi באמצעות ההרחבה Remote SSH

1. הפעילו את מסוף VS Code על ידי בחירה ב- *מסוף -> מסוף חדש, או על ידי לחיצה על `` CTRL+` ``. `pi` . הוא ייפתח בתיקיית הבית של המשתמש.

1. הריצו את הפקודות הבאות כדי ליצור תיקייה עבור הקוד שלכם וליצור קובץ Python בשם `app.py` בתוך התיקייה הזו:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. פתחו את התיקייה הזו ב-VS Code על ידי בחירה ב- *קובץ -> פתיחה...* ובחירה בתיקיית *nightlight* , ואז בחירה ב- **אישור**

    ![תיבת הדו-שיח לפתיחת תיקייה ב-VS Code, המציגה את התיקייה nightlight](../../../../../translated_images/he/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. פתחו את `app.py` הקובץ מתוך סייר VS Code והוסיפו את הקוד הבא:

    ```python
    print('Hello World!')
    ```

    הפונקציה `print` מדפיסה למסוף את כל מה שמועבר אליה.

1. במסוף של VS Code, הריצו את הפקודה הבאה כדי להפעיל את אפליקציית Python שלכם:

    ```sh
    python app.py
    ```

    > 💁 ייתכן שתצטרכו לקרוא במפורש ל- `python3` כדי להריץ את הקוד הזה אם מותקנת אצלכם Python 2 בנוסף ל-Python 3 (הגרסה העדכנית). אם מותקנת אצלכם Python 2, קריאה ל- `python` תשתמש ב-Python 2 במקום ב-Python 3. כברירת מחדל, בגרסאות העדכניות של Raspberry Pi OS מותקנת רק Python 3.

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) .

😀 תוכנית 'Hello World' שלכם הצליחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->