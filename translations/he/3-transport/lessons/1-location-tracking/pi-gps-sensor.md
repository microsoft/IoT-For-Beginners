# קריאת נתוני GPS – Raspberry Pi

בחלק זה של השיעור תוסיף חיישן GPS ל-Raspberry Pi שלך ותקרא ממנו ערכים.

## חומרה

ה-Raspberry Pi זקוק לחיישן GPS.

החיישן שבו תשתמש הוא [חיישן Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). חיישן זה יכול להתחבר למספר מערכות GPS כדי לאפשר איתור מהיר ומדויק. החיישן מורכב משני חלקים: הרכיבים האלקטרוניים של החיישן ואנטנה חיצונית שמחוברת באמצעות חוט דק כדי לקלוט את גלי הרדיו מהלוויינים.

זהו חיישן UART, ולכן הוא שולח נתוני GPS באמצעות UART.

## חיבור חיישן ה-GPS

ניתן לחבר את חיישן Grove GPS ל-Raspberry Pi.

### משימה - חיבור חיישן ה-GPS

חבר את חיישן ה-GPS.

![חיישן GPS של Grove](../../../../../translated_images/he/grove-gps-sensor.247943bf69b03f0d.webp)

1. הכנס קצה אחד של כבל Grove לשקע שבחיישן ה-GPS. ניתן להכניס אותו בכיוון אחד בלבד.

1. כשה-Raspberry Pi כבוי, חבר את הקצה השני של כבל Grove לשקע UART המסומן **UART** שעל Grove Base hat המחובר ל-Pi. השקע הזה נמצא בשורה האמצעית, בצד הקרוב לחריץ כרטיס ה-SD, בצד הנגדי ליציאות ה-USB ולשקע ה-Ethernet.

    ![חיישן Grove GPS מחובר לשקע UART](../../../../../translated_images/he/pi-gps-sensor.1f99ee2b2f652891.webp)

1. מקם את חיישן ה-GPS כך שלאנטנה המחוברת אליו תהיה חשיפה לשמיים — רצוי ליד חלון פתוח או בחוץ. קל יותר לקבל אות ברור כשהאנטנה אינה מוסתרת.

## תכנות חיישן ה-GPS

כעת ניתן לתכנת את ה-Raspberry Pi להשתמש בחיישן ה-GPS המחובר אליו.

### משימה - תכנות חיישן ה-GPS

תכנת את ההתקן.

1. הפעל את ה-Pi והמתן לאתחול שלו

1. בחיישן ה-GPS יש שתי נוריות LED: נורית כחולה מהבהבת בעת שידור נתונים, ונורית ירוקה מהבהבת מדי שנייה בעת קבלת נתונים מלוויינים. ודא שהנורית הכחולה מהבהבת כשאתה מפעיל את ה-Pi. לאחר כמה דקות הנורית הירוקה תהבהב — אם לא, ייתכן שיהיה עליך לשנות את מיקום האנטנה.

1. הפעל את VS Code ישירות ב-Pi, או התחבר באמצעות התוסף Remote SSH.

    > ⚠️ ניתן לעיין ב [ההוראות להגדרה ולהפעלה של VS Code בשיעור 1, אם צריך](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. בגרסאות חדשות יותר של Raspberry Pi שתומכות ב-Bluetooth, יש התנגשות בין היציאה הטורית שבה משתמש Bluetooth לבין זו שבה משתמשת יציאת Grove UART. כדי לפתור זאת, בצע את הפעולות הבאות:

    1. במסוף של VS Code, ערוך את הקובץ `/boot/config.txt` באמצעות `nano`, עורך טקסט מובנה למסוף, באמצעות הפקודה הבאה:

        ```sh
        sudo nano /boot/config.txt
        ```

        > אי אפשר לערוך את הקובץ הזה באמצעות VS Code, כי צריך לערוך אותו עם `sudo` הרשאות, כלומר הרשאות מוגברות. VS Code אינו פועל בהרשאה זו.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        אפשר להדביק באמצעות קיצורי המקשים הרגילים במכשיר שלך (`Ctrl+v` ב-Windows, Linux או Raspberry Pi OS, `Cmd+v` ב-macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. בקובץ זה יש כמה זוגות של מפתח/וערך, המופרדים ברווחים. הסר זוגות של מפתח/וערך עבור המפתח `console`. הם כנראה ייראו בערך כך:

        ```output
        console=serial0,115200 console=tty1 
        ```

        אפשר לנווט לערכים האלה באמצעות מקשי החצים, ואז למחוק אותם באמצעות המקשים הרגילים `del` או `backspace` מקשים.

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        הגרסה החדשה תיראה כך:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. בצע את השלבים שלמעלה כדי לשמור את הקובץ ולצאת מ-nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. במסוף, צור תיקייה חדשה בספריית `pi` הבית של המשתמש בשם `gps-sensor`. צור בתיקייה זו קובץ בשם `app.py`.

1. פתח את התיקייה הזו ב-VS Code

1. מודול ה-GPS שולח נתוני UART דרך יציאה טורית. התקן את חבילת `pyserial` Pip כדי לתקשר עם היציאה הטורית מתוך קוד ה-Python שלך:

    ```sh
    pip3 install pyserial
    ```

1. הוסף את הקוד הבא לקובץ `app.py` שלך:

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    קוד זה מייבא את המודול `serial` מתוך חבילת `pyserial` Pip. לאחר מכן הוא מתחבר ליציאה הטורית `/dev/ttyAMA0` — זוהי הכתובת של היציאה הטורית שבה משתמש Grove Pi Base Hat עבור יציאת ה-UART שלו. לאחר מכן הוא מנקה את כל הנתונים הקיימים בחיבור הטורי הזה.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. הרץ את הקוד הזה. תראה את הפלט הגולמי מחיישן ה-GPS, משהו כמו הדוגמה הבאה:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > אם מופיעה אחת מהשגיאות הבאות בעת עצירה והפעלה מחדש של הקוד, הוסף בלוק `try - except` ללולאת ה-while שלך.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 אפשר למצוא את הקוד הזה בתיקיית [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 תוכנית חיישן ה-GPS שלך פעלה בהצלחה!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->