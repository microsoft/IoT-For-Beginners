# הגדרת המיקרופון והרמקולים - Raspberry Pi

בחלק זה של השיעור תוסיפו מיקרופון ורמקולים ל-Raspberry Pi.

## חומרה

ה-Raspberry Pi זקוק למיקרופון.

ל-Pi אין מיקרופון מובנה, ולכן תצטרכו להוסיף מיקרופון חיצוני. יש כמה דרכים לעשות זאת:

* מיקרופון USB
* אוזניות USB עם מיקרופון
* טלפון ועידה משולב USB
* מתאם שמע USB ומיקרופון עם שקע 3.5 מ״מ
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 לא כל המיקרופונים מבוססי Bluetooth נתמכים ב-Raspberry Pi, ולכן אם יש לכם מיקרופון או אוזניות Bluetooth, ייתכן שתיתקלו בבעיות בצימוד או בקליטת שמע.

למחשבי Raspberry Pi יש שקע אוזניות 3.5 מ״מ. אפשר להשתמש בו כדי לחבר אוזניות, אוזניות עם מיקרופון או רמקול. אפשר גם להוסיף רמקולים באמצעות:

* שמע דרך HDMI באמצעות מסך או טלוויזיה
* רמקולים USB
* אוזניות USB עם מיקרופון
* טלפון ועידה משולב USB
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) עם רמקול מחובר, לשקע 3.5 מ״מ או ליציאת JST

## חיבור והגדרה של המיקרופון והרמקולים

יש לחבר ולהגדיר את המיקרופון והרמקולים.

### משימה - חיבור והגדרה של המיקרופון

1. חברו את המיקרופון בשיטה המתאימה. לדוגמה, חברו אותו לאחת מיציאות ה-USB.

1. אם אתם משתמשים ב-ReSpeaker 2-Mics Pi HAT, תוכלו להסיר את Grove base hat ולהרכיב במקומו את ReSpeaker hat.

    ![Raspberry Pi עם ReSpeaker hat](../../../../../translated_images/he/pi-respeaker-hat.f00fabe7dd039a93.webp)

    בהמשך השיעור תצטרכו כפתור Grove, אך אחד כבר מובנה ב-hat הזה, ולכן אין צורך ב-Grove base hat.

    לאחר התקנת ה-hat, תצטרכו להתקין כמה מנהלי התקנים. עיינו ב [הוראות ההתחלה של Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) לקבלת הוראות להתקנת מנהלי ההתקנים.

    > ⚠️ ההוראות משתמשות ב `git` כדי לשכפל מאגר. אם `git` לא מותקן ב-Pi שלכם, תוכלו להתקין אותו באמצעות הפקודה הבאה:
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. הריצו את הפקודה הבאה במסוף, ב-Pi עצמו או בחיבור באמצעות VS Code והפעלת SSH מרחוק, כדי לראות מידע על המיקרופון המחובר:

    ```sh
    arecord -l
    ```

    תופיע רשימה של המיקרופונים המחוברים. היא תיראה בערך כך:

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    בהנחה שיש לכם מיקרופון אחד בלבד, אמורה להופיע רק רשומה אחת. הגדרת המיקרופונים ב-Linux עלולה להיות מסובכת, ולכן הכי קל להשתמש במיקרופון אחד בלבד ולנתק כל מיקרופון אחר.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### משימה - חיבור והגדרה של הרמקול

1. חברו את הרמקולים בשיטה המתאימה.

1. הריצו את הפקודה הבאה במסוף, ב-Pi עצמו או בחיבור באמצעות VS Code והפעלת SSH מרחוק, כדי לראות מידע על הרמקולים המחוברים:

    ```sh
    aplay -l
    ```

    תופיע רשימה של הרמקולים המחוברים. היא תיראה בערך כך:

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    תמיד תראו את `card 0: Headphones` מכיוון שזהו שקע האוזניות המובנה. אם הוספתם רמקולים נוספים, כגון רמקול USB, גם הם יופיעו ברשימה.

1. אם אתם משתמשים ברמקול נוסף, ולא ברמקול או באוזניות שמחוברים לשקע האוזניות המובנה, עליכם להגדיר אותו כברירת המחדל. כדי לעשות זאת, הריצו את הפקודה הבאה:

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    הפעולה תפתח קובץ הגדרות ב- `nano`, עורך טקסט שפועל במסוף. גללו מטה באמצעות מקשי החצים במקלדת עד שתמצאו את השורה הבאה:

    ```output
    defaults.pcm.card 0
    ```

    שנו את הערך מ- `0` למספר הכרטיס שברצונכם להשתמש בו, מתוך הרשימה שהתקבלה בהרצת `aplay -l`. לדוגמה, בפלט שלמעלה מופיע כרטיס קול שני בשם `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, שמספרו 1. כדי להשתמש בו, אשנה את השורה כך:

    ```output
    defaults.pcm.card 1
    ```

    הגדירו את הערך למספר הכרטיס המתאים. תוכלו לנווט למספר באמצעות מקשי החצים במקלדת, ואז למחוק אותו ולהקליד את המספר החדש כרגיל בעת עריכת קובצי טקסט.

1. שמרו את השינויים וסגרו את הקובץ בלחיצה על `Ctrl+x`. לחצו על `y` כדי לשמור את הקובץ, ואז על `return` כדי לבחור את שם הקובץ.

### משימה - בדיקת המיקרופון והרמקול

1. הריצו את הפקודה הבאה כדי להקליט 5 שניות של שמע באמצעות המיקרופון:

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    בזמן שהפקודה פועלת, השמיעו צלילים במיקרופון, למשל דיבור, שירה, ביטבוקס, נגינה בכלי או כל דבר אחר שמתחשק לכם.

1. לאחר 5 שניות ההקלטה תיפסק. הריצו את הפקודה הבאה כדי להשמיע את השמע:

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    תשמעו את השמע מושמע דרך הרמקולים. כוונו את עוצמת הקול של הרמקול לפי הצורך.

1. אם עליכם לכוונן את עוצמת הקול של כניסת המיקרופון המובנית או את ההגבר של המיקרופון, תוכלו להשתמש בכלי השירות `alsamixer` . תוכלו לקרוא עוד על כלי השירות הזה ב [דף המדריך של Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. אם מופיעות שגיאות בעת השמעת השמע, בדקו שהכרטיס שהגדרתם בתור `defaults.pcm.card` ב `alsa.conf` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**כתב ויתור**:
מסמך זה תורגם באמצעות שירות תרגום אוטומטי [Co-op Translator](https://github.com/Azure/co-op-translator). למרות שאנו שואפים לדיוק, יש לקחת בחשבון שתרגומים אוטומטיים עלולים להכיל שגיאות או אי-דיוקים. יש להחשיב את המסמך המקורי בשפתו הטבעית כמקור הסמכות. למידע קריטי מומלץ להשתמש בתרגום מקצועי על ידי מתרגם אדם. אנו לא אחראים לכל אי-הבנה או פירוש שגוי הנובע מהשימוש בתרגום זה.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->